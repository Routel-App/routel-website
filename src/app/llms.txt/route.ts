import { getServices } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a short, plain-text description of ROUTEL for AI assistants and
 * search tools that read it (llms.txt convention). Only facts the site
 * states elsewhere.
 */
export function GET() {
  const services = getServices("en")
    .map((s) => `- [${s.name}](${site.url}${s.href}): ${s.short}`)
    .join("\n");
  const body = `# ${site.legalName}

> ROUTEL is a logistics and supply chain platform for freight forwarders, NVOCCs, shipping agencies, customs brokers and warehouse operators. One system runs a shipment from the quotation to the general ledger, and a built-in AI assistant reads documents and prepares the work, and nothing is saved until a person confirms. It runs for freight companies in Saudi Arabia, Malaysia, Indonesia and India, in English and Arabic.

## Solutions

${services}

## Product

- [All modules](${site.url}/platform): bookings, quotations, Bills of Lading, invoicing, accounting and more.
- [The AI assistant](${site.url}/platform/ai-assistant): built in; search records, read PDFs, images and rate sheets and propose bookings, invoices or rates by chatting, in any language. Every write stops as a proposal a person has to confirm.
- [Features](${site.url}/features)
- [Pricing](${site.url}/pricing): published prices in US dollars (and Saudi or Qatari riyals for those two countries), unlimited users on paid plans, no implementation fees, a 14-day free trial.

## Learn more

- [User guide](${site.url}/docs)
- [Glossary of freight terms](${site.url}/glossary)
- [About ROUTEL](${site.url}/about)
- [Arabic version of this site](${site.url}/ar)

## Contact and legal

- Email: ${site.email}
- [Privacy policy](${site.url}/privacy)
- [Terms of use](${site.url}/terms)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
