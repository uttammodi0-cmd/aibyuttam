import { describe, expect, it } from "vitest";
import { filterEthicsTopics } from "./codeOfEthics2026";

describe("Code of Ethics topic search", () => {
  it("finds clause references and topic keywords", () => {
    expect(filterEthicsTopics("Clause (8)", "All topics").map(({ id }) => id)).toContain("previous-auditor");
    expect(filterEthicsTopics("automation bias", "All topics").map(({ id }) => id)).toContain("technology-and-bias");
  });

  it("combines topic-group and keyword filters", () => {
    const results = filterEthicsTopics("60", "Audits & fees");
    expect(results.map(({ id }) => id)).toContain("tax-audit-limit");
    expect(results.every(({ category }) => category === "Audits & fees")).toBe(true);
  });

  it("returns no matches for an unknown term", () => {
    expect(filterEthicsTopics("not-a-real-ethics-topic", "All topics")).toHaveLength(0);
  });
});