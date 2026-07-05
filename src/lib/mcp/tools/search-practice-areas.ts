import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { practiceAreas } from "../../../data/practiceAreas";

export default defineTool({
  name: "search_practice_areas",
  title: "Search CA practice areas",
  description:
    "Search CA practice areas (traditional, emerging, and AI-era) by keyword and optional category. Returns title, description, key services, and revenue range.",
  inputSchema: {
    query: z.string().trim().default("").describe("Free-text search across title, description, and services."),
    category: z
      .enum(["traditional", "emerging", "ai-era"])
      .optional()
      .describe("Filter by practice area category."),
    limit: z.number().int().min(1).max(100).default(20),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query, category, limit }) => {
    const q = query.toLowerCase();
    const results = practiceAreas
      .filter((p) => {
        const matchQ =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.keyServices.some((s) => s.toLowerCase().includes(q));
        const matchC = !category || p.category === category;
        return matchQ && matchC;
      })
      .slice(0, limit);
    return {
      content: [{ type: "text", text: JSON.stringify({ count: results.length, results }, null, 2) }],
      structuredContent: { count: results.length, results },
    };
  },
});
