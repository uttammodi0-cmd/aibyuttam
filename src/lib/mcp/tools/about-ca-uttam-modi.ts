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
        { path: "/ai-tools", label: "AI Tools Directory (170+)" },
        { path: "/responsible-ai", label: "Responsible AI" },
        { path: "/new-practice-areas", label: "New Practice Areas" },
        { path: "/ai-risks", label: "AI Risks & Importance" },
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
