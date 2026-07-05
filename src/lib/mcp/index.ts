import { defineMcp } from "@lovable.dev/mcp-js";
import searchAiTools from "./tools/search-ai-tools";
import listAiToolCategories from "./tools/list-ai-tool-categories";
import searchPracticeAreas from "./tools/search-practice-areas";
import aboutCaUttamModi from "./tools/about-ca-uttam-modi";

export default defineMcp({
  name: "ai-learning-cycle-mcp",
  title: "AI Learning Cycle with CA. Uttam Modi",
  version: "0.1.0",
  instructions:
    "Tools for exploring CA Uttam Modi's AI Learning Cycle resource hub: search the curated AI tools directory for Chartered Accountants, browse emerging CA practice areas, and get profile/contact info.",
  tools: [searchAiTools, listAiToolCategories, searchPracticeAreas, aboutCaUttamModi],
});
