"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, withAttribution } from "@/lib/attribution";

/**
 * Keeps the campaign tags of the link a visitor lands on, whatever the page, and adds them to our Calendly links
 * when one is opened (see src/lib/attribution.ts). Doing it on the click means every Calendly link is covered and
 * the links in the page stay as written. Renders nothing.
 */
export default function AttributionCapture() {
  const pathname = usePathname();
  useEffect(() => {
    captureAttribution();
  }, [pathname]);
  useEffect(() => {
    const onOpen = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="https://calendly.com/"]') : null;
      if (a) a.href = withAttribution(a.href, captureAttribution());
    };
    // click: mouse, touch and Enter. auxclick: middle button. contextmenu: "open in new tab".
    const kinds = ["click", "auxclick", "contextmenu"] as const;
    kinds.forEach((k) => document.addEventListener(k, onOpen, true));
    return () => kinds.forEach((k) => document.removeEventListener(k, onOpen, true));
  }, []);
  return null;
}
