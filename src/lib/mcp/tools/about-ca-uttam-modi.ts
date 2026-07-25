import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "about_ca_uttam_modi",
  title: "About CA Uttam Modi",
  description:
    "Returns background information about CA Uttam Modi and the AI Learning Cycle site, including site sections and social links.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = {
      name: "CA Uttam Modi",
      site: "AI Learning Cycle with CA. Uttam Modi",
      description:
        "AI advisor for Chartered Accountants. Curated AI tools directory, responsible AI guidance, emerging practice areas, and AI risk education for the CA profession.",
      sections: [
        { path: "/about", label: "About CA. Uttam Modi" },
        { path: "/ai-tools", label: "AI Tools For Professionals (170+)" },
        { path: "/responsible-ai", label: "Responsible AI" },
        { path: "/new-practice-areas", label: "New Practice Areas" },
        { path: "/ai-risks", label: "AI Risks & Importance" },
        { path: "/download-tools", label: "Download Tool" },
        { path: "/in-news", label: "In News" },
        { path: "/gallery", label: "Gallery" },
      ],
      address: "F7, 1st Floor, Krishna Mall, Tonk Road, Jaipur (Raj)-302015",
      whatsappChannel: "https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08",
      roles: [
        "Co-Opted Member, AI Committee of CIRC of ICAI (2026-27)",
        "Founder, CA Circle India",
        "Treasurer, Federation of Indian Economic Affairs (FIEA)",
        "AURA Faculty, BOS-ICAI",
      ],
      social: {
        facebook: "https://www.facebook.com/share/1DEsjv9yuL/",
        instagram: "https://www.instagram.com/ca_uttam_modi",
        linkedin: "https://www.linkedin.com/in/ca-uttam-modi-1a1223b0",
      },
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
