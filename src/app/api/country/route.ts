/**
 * The visitor's country, as the hosting network reports it from the
 * connection (Vercel's x-vercel-ip-country). Used only so the pricing page can
 * open on the right currency: it is answered per request, never stored, and
 * is empty when the site runs anywhere else.
 */
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const country = (request.headers.get("x-vercel-ip-country") ?? "").toUpperCase().slice(0, 2);
  return Response.json({ country }, { headers: { "cache-control": "private, no-store" } });
}
