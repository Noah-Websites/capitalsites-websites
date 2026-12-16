#!/bin/bash
# Release check on this Mac: builds the committed version in its own clean copy, serves it on http://localhost:3100,
# then runs Lighthouse (phone) on the main pages. Sends no forms and deploys nothing. Ctrl+C stops the site.
#
#   bash scripts/qa/release-check.sh
#
# The copy lives outside the project, so another build there (or iCloud syncing the Desktop) can't remove files
# halfway through. Lighthouse is fetched by npx (free) and uses the installed Chrome. Reports: $QA_DIR/reports
REPO="$(cd "$(dirname "$0")/../.." && pwd)" || exit 1
QA_DIR="${QA_DIR:-/tmp/capitalsites-release-qa}"
LOCK="$QA_DIR.lock"
export NEXT_TELEMETRY_DISABLED=1

if curl -s -o /dev/null -m 3 http://localhost:3100/; then
  echo "Port 3100 is in use. Press Ctrl+C in that window, then run this again."; exit 1
fi
if ! mkdir "$LOCK" 2>/dev/null; then
  if kill -0 "$(cat "$LOCK/pid" 2>/dev/null)" 2>/dev/null; then echo "Another release check is already running."; exit 1; fi
  mkdir -p "$LOCK"
fi
echo $$ > "$LOCK/pid"
SERVER=
trap '[ -n "$SERVER" ] && kill "$SERVER" 2>/dev/null; rm -rf "$LOCK"' EXIT
trap 'exit 130' INT TERM

rm -rf "$QA_DIR"
git clone -q --no-hardlinks "$REPO" "$QA_DIR" || exit 1
ln -s "$(cd "$REPO/node_modules" && pwd -P)" "$QA_DIR/node_modules"
cd "$QA_DIR" || exit 1
echo "Checking commit $(git log -1 --format='%h %s')"
NEXT=node_modules/next/dist/bin/next
node $NEXT build || { echo "BUILD FAILED"; exit 1; }
node scripts/check-site.mjs && node --no-warnings scripts/check-prices.mjs || { echo "CHECKS FAILED"; exit 1; }
[ -n "$BUILD_ONLY" ] && exit 0

node $NEXT start -p 3100 & SERVER=$!
until curl -s -o /dev/null http://localhost:3100/; do kill -0 $SERVER 2>/dev/null || { echo "THE SITE DIDN'T START"; exit 1; }; sleep 1; done
mkdir -p reports
for p in / /services /pricing /contact /audit /assessment /portfolio /solutions/contractors /services/online-booking \
         /resources/admin-cost-calculator /resources/small-business-website-checklist; do
  n=$(echo "${p#/}" | tr / _); n=${n:-home}
  npx -y lighthouse@12 "http://localhost:3100$p" --quiet --chrome-flags="--headless=new" \
    --output=json --output-path="reports/$n.json" 2>"reports/$n.log"
  node -e 'try{const c=require(process.argv[1]).categories,s=k=>Math.round(c[k].score*100);console.log(process.argv[2].padEnd(48),"speed",s("performance"),"accessibility",s("accessibility"),"practices",s("best-practices"),"seo",s("seo"))}catch{console.log(process.argv[2].padEnd(48),"NO REPORT")}' \
    "$PWD/reports/$n.json" "$p"
done
echo; echo "DONE. The site is still running at http://localhost:3100. Leave this window open while you check it."
wait $SERVER
