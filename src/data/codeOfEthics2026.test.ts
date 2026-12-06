import { filterEthicsTopics } from "./codeOfEthics2026";

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

const clauseSearch = filterEthicsTopics("Clause (8)", "All topics");
assert(clauseSearch.some((topic) => topic.id === "previous-auditor"), "Clause search should find Clause (8) guidance");

const keywordSearch = filterEthicsTopics("automation bias", "All topics");
assert(keywordSearch.some((topic) => topic.id === "technology-and-bias"), "Keyword search should find automation-bias guidance");

const categorySearch = filterEthicsTopics("60", "Audits & fees");
assert(categorySearch.some((topic) => topic.id === "tax-audit-limit"), "Category and keyword filters should find tax-audit guidance");
assert(categorySearch.every((topic) => topic.category === "Audits & fees"), "Category filter should exclude unrelated topics");

const noResults = filterEthicsTopics("not-a-real-ethics-topic", "All topics");
assert(noResults.length === 0, "Unmatched searches should return no topics");

console.log("Code of Ethics search checks passed.");