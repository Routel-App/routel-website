/**
 * Which campaign a visitor came from, kept for the visit only (sessionStorage)
 * so a demo request can say "Google Ads, campaign X" even when the visitor
 * browsed a few pages before asking. Campaign tags (utm_*), ad click ids, the
 * site they came from and the page they landed on; nothing about the person.
 */
const KEY = "routel_attribution";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid", "li_fat_id"];

export function captureAttribution(): void {
  try {
    const url = new URL(window.location.href);
    const found: Record<string, string> = {};
    for (const k of PARAMS) {
      const v = url.searchParams.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    const raw = sessionStorage.getItem(KEY);
    const existing: Record<string, string> | null = raw ? JSON.parse(raw) : null;
    // A tagged link wins over what was stored; an untagged page keeps the first touch of the visit.
    if (existing && Object.keys(found).length === 0) return;
    let referrer = "";
    if (document.referrer) {
      const r = new URL(document.referrer);
      if (r.host !== window.location.host) referrer = `${r.host}${r.pathname}`.slice(0, 200);
    }
    sessionStorage.setItem(
      KEY,
      JSON.stringify({ ...found, referrer: referrer || existing?.referrer || "", landing: url.pathname, at: new Date().toISOString() }),
    );
  } catch {
    /* storage blocked: the request simply carries no source */
  }
}

export function readAttribution(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
