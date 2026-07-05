import { defineTool } from "@lovable.dev/mcp-js";
import { aiTools, aiToolCategories } from "../../../data/aiTools";

export default defineTool({
  name: "list_ai_tool_categories",
  title: "List AI tool categories",
  description: "List all AI tool categories in the directory along with the number of tools in each.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const categories = aiToolCategories.map((c) => ({
      category: c,
      count: aiTools.filter((t) => t.category === c).length,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify({ total: aiTools.length, categories }, null, 2) }],
      structuredContent: { total: aiTools.length, categories },
    };
  },
});
