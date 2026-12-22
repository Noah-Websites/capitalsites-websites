"use client";

import { useEffect } from "react";
import { noteConfirmed } from "@/lib/form-sent";

/** On the thank-you page: records that the last form went through. Renders nothing. */
export default function ThanksMarker() {
  useEffect(noteConfirmed, []);
  return null;
}
