#!/bin/bash
# Release check on this Mac. Builds the committed version in its own clean copy, then runs the site checks, the browser
# tests (Playwright) and Lighthouse against http://localhost:3100. It ends with one RESULT line and stops the site.
#
#   bash scripts/qa/release-check.sh              Chrome, Firefox and WebKit (Safari's engine)
#   KEEP=1 bash scripts/qa/release-check.sh       leave the site running afterwards
#
# RESULT and exit code: PASSED 0, FAILED 1, INCOMPLETE 2 (nothing failed, but something was not tested).
#
# It can't publish: the copy has no Git remote, deploy tokens are removed, and no deploy command is used.
# It can't send an enquiry: the tests answer the form's request themselves and block every other outside address.
# It downloads no tools: Playwright and Lighthouse come from the shared web toolkit. The build fetches Google Fonts.
REPO="$(cd "$(dirname "$0")/../.." && pwd)" || exit 1
QA_DIR="${QA_DIR:-/tmp/capitalsites-release-qa}"
TOOLKIT="${TOOLKIT:-$HOME/Desktop/Personal/capitalsites-web-toolkit}"
LOCK="$QA_DIR.lock"
BASE=http://localhost:3100
export NEXT_TELEMETRY_DISABLED=1
unset NETLIFY_AUTH_TOKEN NETLIFY_SITE_ID NETLIFY_BUILD_HOOK VERCEL_TOKEN GH_TOKEN GITHUB_TOKEN

FAILED=(); MISSED=(); PASSED=()
finish() {
  echo; echo "================ RELEASE CHECK ================"
  [ -n "$COMMIT" ] && echo "Commit: $COMMIT"
  for x in "${PASSED[@]}"; do echo "  passed      $x"; done
  for x in "${FAILED[@]}"; do echo "  FAILED      $x"; done
  for x in "${MISSED[@]}"; do echo "  NOT TESTED  $x"; done
  if [ ${#FAILED[@]} -gt 0 ]; then echo "RESULT: FAILED. Do not release."; code=1
  elif [ ${#MISSED[@]} -gt 0 ]; then echo "RESULT: INCOMPLETE. Nothing failed, but the items above were not tested."; code=2
  else echo "RESULT: PASSED. Publishing still needs the founder's approval."; code=0; fi
  echo "Reports: $QA_DIR/reports"
  if [ -n "$KEEP" ] && [ -n "$SERVER" ]; then echo "The site is still running at $BASE. Press Ctrl+C to stop it."; wait "$SERVER"; fi
  exit $code
}
stop() { FAILED+=("$1"); finish; }

# ---- before starting: everything needed is here ----
TOOLS="$TOOLKIT/node_modules"
for t in playwright axe-core lighthouse; do
  v=$(node -p "require('$TOOLS/$t/package.json').version" 2>/dev/null) || stop "$t is missing from $TOOLKIT. Run 'npm ci' there first"
  echo "Found $t $v"
done
LH="$TOOLS/lighthouse/cli/index.js"
node "$LH" --version >/dev/null 2>&1 || stop "Lighthouse is installed but doesn't start"
[ -d "/Applications/Google Chrome.app" ] || stop "Google Chrome is not installed"
[ -z "$(git -C "$REPO" status --porcelain)" ] || stop "there are uncommitted changes, and this only tests the commit. Commit first"
curl -s -o /dev/null -m 3 $BASE/ && stop "port 3100 is in use. Stop that site, then run this again"

if ! mkdir "$LOCK" 2>/dev/null; then
  kill -0 "$(cat "$LOCK/pid" 2>/dev/null)" 2>/dev/null && stop "another release check is already running"
  mkdir -p "$LOCK"
fi
echo $$ > "$LOCK/pid"
SERVER=
trap '[ -n "$SERVER" ] && kill "$SERVER" 2>/dev/null; rm -rf "$LOCK"' EXIT
trap 'echo; echo "RESULT: STOPPED before it finished. This is not a pass."; exit 130' INT TERM

# ---- a clean copy of the commit, with nowhere to push to ----
rm -rf "$QA_DIR"
git clone -q --no-hardlinks "$REPO" "$QA_DIR" || stop "could not copy the commit"
cd "$QA_DIR" || stop "could not open the copy"
git remote remove origin
[ -z "$(git remote)" ] || stop "the copy still has a Git remote"
ln -s "$(cd "$REPO/node_modules" && pwd -P)" node_modules
COMMIT=$(git log -1 --format='%h %s')
echo "Checking commit $COMMIT"
mkdir -p reports

NEXT=node_modules/next/dist/bin/next
node $NEXT build || stop "build"
PASSED+=("build")
for c in check-site check-prices check-registry; do
  if node --no-warnings scripts/$c.mjs; then PASSED+=("$c"); else FAILED+=("$c"); fi
done
if node --no-warnings --test scripts/qa/registry.test.mjs scripts/qa/enquiry-contract.test.mjs scripts/qa/attribution.test.mjs scripts/qa/calculators.test.mjs > reports/unit.log 2>&1
then PASSED+=("unit tests"); else FAILED+=("unit tests, see reports/unit.log"); fi
[ -n "$BUILD_ONLY" ] && MISSED+=("browser tests and Lighthouse (BUILD_ONLY)") && finish

node $NEXT start -p 3100 > reports/server.log 2>&1 & SERVER=$!
for _ in $(seq 60); do curl -s -o /dev/null $BASE/ && break; kill -0 $SERVER 2>/dev/null || stop "the site didn't start"; sleep 1; done
curl -s -o /dev/null $BASE/ || stop "the site didn't answer within a minute"

# ---- browser tests ----
for b in chrome firefox webkit; do
  if [ $b != chrome ] && ! NODE_PATH="$TOOLS" node -e "process.exit(require('fs').existsSync(require('playwright').$b.executablePath())?0:1)"; then
    MISSED+=("browser tests in $b: not installed"); continue
  fi
  echo; echo "--- Browser tests: $b"
  BROWSER=$b NODE_PATH="$TOOLS" node scripts/qa/ai-first-e2e.cjs $BASE "$PWD/reports/shots-$b" 2>&1 | tee "reports/e2e-$b.log"
  if [ "${PIPESTATUS[0]}" -eq 0 ] && grep -q "^[1-9][0-9]* passed, 0 failed" "reports/e2e-$b.log"
  then PASSED+=("browser tests in $b"); else FAILED+=("browser tests in $b, see reports/e2e-$b.log"); fi
done

# ---- Lighthouse, on a phone profile and on a desktop one ----
echo; echo "--- Lighthouse: speed 95 or more, the rest 100"
for form in mobile desktop; do
  preset=(); [ $form = desktop ] && preset=(--preset=desktop)
  echo "- $form"
  for p in / /hvac-automation /custom-ai /custom-ai/how-we-work /custom-ai/connect-your-software /faq /about /contact /audit /assessment /resources /resources/hvac-office-work-to-automate /resources/contractor-software-or-custom-automation \
           /resources/admin-cost-calculator /resources/missed-enquiry-calculator /resources/small-business-website-checklist /services /services/online-booking /pricing /portfolio /demo /privacy; do
    n=$(echo "${p#/}" | tr / _); n=${n:-home}-$form
    node "$LH" "$BASE$p" --quiet "${preset[@]}" --chrome-flags="--headless=new" --no-enable-error-reporting \
      --blocked-url-patterns="*formsubmit.co*" --blocked-url-patterns="*google-analytics.com*" --blocked-url-patterns="*googletagmanager.com*" --blocked-url-patterns="*calendly.com*" \
      --output=json --output-path="reports/$n.json" 2>"reports/$n.log"
    if node -e '
      let c; try { c = JSON.parse(require("fs").readFileSync(process.argv[1])).categories } catch { console.log(process.argv[2].padEnd(56), "NO REPORT"); process.exit(1) }
      const want = { performance: 95, accessibility: 100, "best-practices": 100, seo: 100 };
      const got = Object.keys(want).map((k) => [k, c[k]?.score == null ? -1 : Math.round(c[k].score * 100)]);
      const low = got.filter(([k, v]) => v < want[k]);
      console.log(process.argv[2].padEnd(56), got.map(([k, v]) => `${k} ${v < 0 ? "none" : v}`).join("  "), low.length ? "  BELOW TARGET" : "");
      process.exit(low.length ? 1 : 0)' "$PWD/reports/$n.json" "$p"
    then PASSED+=("Lighthouse $form $p"); else FAILED+=("Lighthouse $form $p"); fi
  done
done
finish
