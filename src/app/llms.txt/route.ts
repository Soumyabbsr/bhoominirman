import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { faqs } from "@/lib/content";

/* /llms.txt – plain-text summary of the business for AI search assistants (llmstxt.org format). */
export function GET() {
  const lines = [
    `# ${site.legalName}`,
    "",
    `> Water park, swimming pool and turnkey construction company in India. Head office in ${site.headOffice.locality}, Palghar (Mumbai region), Maharashtra; branches in ${site.branches.join(" and ")}. Projects delivered across India.`,
    "",
    "## Contact",
    `- Phone / WhatsApp: ${site.phoneDisplay}`,
    `- Email: ${site.email}`,
    `- Head office: ${site.headOffice.line1} ${site.headOffice.line2}`,
    `- Branches: ${site.branches.join(", ")}`,
    `- Service area: All India`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.menuLabel}](${site.url}/services/${s.slug}): ${s.short}`),
    "",
    "## Pages",
    `- [Home](${site.url}/)`,
    `- [About us](${site.url}/about)`,
    `- [All services](${site.url}/services)`,
    `- [Projects](${site.url}/projects)`,
    `- [Work process](${site.url}/process)`,
    `- [Careers](${site.url}/careers)`,
    `- [Contact & free consultation](${site.url}/contact)`,
    "",
    "## Frequently asked questions",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
