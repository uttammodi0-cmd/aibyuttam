import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { aiTools, aiToolCategories } from "../../../data/aiTools";

export default defineTool({
  name: "search_ai_tools",
  title: "Search AI tools for CAs",
  description:
    "Search the curated directory of AI tools for Chartered Accountants by keyword and/or category. Returns matching tools with description, category, use cases, and link when available.",
  inputSchema: {
    query: z
      .string()
      .trim()
      .default("")
      .describe("Free-text search across tool name, description, and category. Empty string returns all."),
    category: z
      .string()
      .optional()
      .describe(`Optional exact category name. One of: ${aiToolCategories.join(" | ")}`),
    limit: z.number().int().min(1).max(100).default(25).describe("Max results to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query, category, limit }) => {
    const q = query.toLowerCase();
    const results = aiTools
      .filter((t) => {
        const matchQ =
          !q ||
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q);
        const matchC = !category || t.category === category;
        return matchQ && matchC;
      })
      .slice(0, limit);

    return {
      content: [{ type: "text", text: JSON.stringify({ count: results.length, results }, null, 2) }],
      structuredContent: { count: results.length, results },
    };
  },
});
