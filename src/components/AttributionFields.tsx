"use client";

import { useEffect, useState } from "react";
import { ATTRIBUTION_KEYS, captureAttribution, hasAttribution, type Attribution } from "@/lib/attribution";

/**
 * Campaign tags for a lead form, as hidden fields plus the sentence that says so. Same fields, names and rules as
 * the contact form: nothing at all is added for a visit without tags. See src/lib/attribution.ts.
 */
export default function AttributionFields() {
  const [attribution, setAttribution] = useState<Attribution>({});
  useEffect(() => setAttribution(captureAttribution()), []);
  if (!hasAttribution(attribution)) return null;
  return (
    <>
      {ATTRIBUTION_KEYS.map((k) =>
        attribution[k] ? <input key={k} type="hidden" name={k} value={attribution[k]} data-testid="attribution-field" /> : null,
      )}
      <p className="text-center text-[13px] text-ink-2 leading-[1.5]" data-testid="attribution-note">
        It also includes the campaign tags of the link you followed here, so we know which ad or link it came from.
      </p>
    </>
  );
}
