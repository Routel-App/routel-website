"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Remembers, for the visit, the campaign link the visitor arrived by (see lib/attribution.ts). */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
