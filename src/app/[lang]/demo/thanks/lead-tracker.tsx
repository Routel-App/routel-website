"use client";

import { useEffect } from "react";

/**
 * Counts the request as a lead in Google Analytics (the GA4 `generate_lead`
 * event) once the thank-you page is open. The page itself is the second
 * signal: an ad platform can count visits to /demo/thanks as its conversion.
 */
export function LeadTracker() {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    // gtag.js reads the `arguments` object, not an array.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (function gtag(..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    })("event", "generate_lead", { page_language: document.documentElement.lang });
  }, []);
  return null;
}
