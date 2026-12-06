import { useMemo } from "react";
import { BookOpen, Check, Search, ShieldCheck } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ethicsCategories,
  ethicsSourceNote,
  ethicsTopics,
  filterEthicsTopics,
  type EthicsCategory,
  type EthicsFilterCategory,
  type EthicsTopic,
} from "@/data/codeOfEthics2026";

const directionVariant = (direction: EthicsTopic["direction"]) => {
  if (direction === "NEW" || direction === "TIGHTENED") return "secondary" as const;
  if (direction === "CORE RULE RETAINED") return "outline" as const;
  return "default" as const;
};

const CodeOfEthicsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const rawCategory = searchParams.get("category");
  const category: EthicsFilterCategory =
    rawCategory === "All topics" ||
    (rawCategory && ethicsCategories.includes(rawCategory as EthicsCategory))
      ? (rawCategory as EthicsFilterCategory)
      : "All topics";
  const activeTopicId = searchParams.get("topic");

  const filteredTopics = useMemo(
    () => filterEthicsTopics(query, category),
    [query, category],
  );
  const activeTopic = filteredTopics.find((topic) => topic.id === activeTopicId) ?? filteredTopics[0];

  const updateParameter = (key: string, value: string | null, clearTopic = false) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (clearTopic) next.delete("topic");
    setSearchParams(next, { replace: true });
  };

  const chooseCategory = (nextCategory: EthicsFilterCategory) => {
    updateParameter("category", nextCategory === "All topics" ? null : nextCategory, true);
  };

  const clearFilters = () => setSearchParams(new URLSearchParams(), { replace: true });

  return (
    <Layout>
      <section className="hero-gradient py-14 md:py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/20 px-4 py-2 mb-6">
            <BookOpen className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium">Knowledge • Amendments explained</span>
          </div>
          <h1 className="font-serif text-4xl font-bold md:text-5xl mb-4">
            ICAI Code of <span className="text-gradient">Ethics 2026</span>
          </h1>
          <p className="mx-auto max-w-3xl text-primary-foreground/80 md:text-lg">
            Explore clause-wise comparisons between the 2019 regime and the 13th edition, with practical points for professional practice.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Badge variant="secondary">Applies from 1 April 2026</Badge>
            <span className="text-primary-foreground/70">Search by clause, topic, keyword or reference</span>
          </div>
        </div>
      </section>

      <section className="bg-background py-10 md:py-14">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-7 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Browse the amendments</p>
              <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Find a topic or clause</h2>
            </div>
            <div className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredTopics.length}</span> of {ethicsTopics.length} topics
            </div>
          </div>

          <div className="mb-6 rounded-2xl border border-border bg-card p-4 shadow-sm md:p-5">
            <label htmlFor="ethics-search" className="mb-2 block text-sm font-medium text-foreground">
              Search this guide
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="ethics-search"
                type="search"
                value={query}
                onChange={(event) => updateParameter("q", event.target.value || null, true)}
                placeholder="Try “Clause 8”, “tax audit”, “AI”, or “20%”"
                className="h-12 pl-10"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by topic group">
              <Button
                type="button"
                variant={category === "All topics" ? "default" : "outline"}
                size="sm"
                aria-pressed={category === "All topics"}
                onClick={() => chooseCategory("All topics")}
              >
                All topics
              </Button>
              {ethicsCategories.map((item) => (
                <Button
                  key={item}
                  type="button"
                  variant={category === item ? "default" : "outline"}
                  size="sm"
                  aria-pressed={category === item}
                  onClick={() => chooseCategory(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          {activeTopic ? (
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(17rem,0.85fr)_minmax(0,1.65fr)]">
              <aside className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm" aria-label="Matching Code of Ethics topics">
                <div className="border-b border-border bg-muted/50 px-4 py-3">
                  <p className="text-sm font-semibold text-foreground">Topics and references</p>
                  <p className="text-xs text-muted-foreground">Choose a topic to compare the changes</p>
                </div>
                <div className="max-h-[38rem] overflow-y-auto p-2">
                  {filteredTopics.map((topic) => {
                    const selected = topic.id === activeTopic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => updateParameter("topic", topic.id)}
                        className={`mb-1 w-full rounded-xl border p-3 text-left transition-colors ${
                          selected
                            ? "border-primary/30 bg-primary/5"
                            : "border-transparent hover:border-border hover:bg-muted/60"
                        }`}
                      >
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className="text-[10px]">{topic.category}</Badge>
                          <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">{topic.direction}</span>
                        </div>
                        <span className="block text-sm font-semibold leading-snug text-foreground">{topic.title}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{topic.reference}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm" aria-live="polite">
                <header className="border-b border-border bg-muted/40 p-5 md:p-7">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <Badge variant={directionVariant(activeTopic.direction)}>{activeTopic.direction}</Badge>
                    <Badge variant="outline">{activeTopic.category}</Badge>
                  </div>
                  <h2 className="font-serif text-2xl font-bold leading-tight text-foreground md:text-3xl">{activeTopic.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">Reference: </span>{activeTopic.reference}
                  </p>
                </header>

                <div className="grid gap-4 p-5 md:grid-cols-2 md:p-7">
                  <section className="rounded-xl border border-border bg-muted/50 p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">2019 regime</p>
                    <p className="text-sm leading-7 text-foreground">{activeTopic.previous}</p>
                  </section>
                  <section className="rounded-xl border border-secondary/40 bg-secondary/10 p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-primary">13th edition • 2026</p>
                    <p className="text-sm leading-7 text-foreground">{activeTopic.updated}</p>
                  </section>
                </div>

                <section className="border-t border-border px-5 py-5 md:px-7 md:py-6">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-foreground">
                    <ShieldCheck className="h-5 w-5 text-primary" /> Practical points
                  </h3>
                  <ul className="space-y-3">
                    {activeTopic.impact.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </article>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/50 px-6 py-14 text-center">
              <Search className="mx-auto mb-4 h-8 w-8 text-muted-foreground" />
              <h3 className="font-serif text-xl font-bold text-foreground">No matching topics</h3>
              <p className="mt-2 text-sm text-muted-foreground">Try another keyword or clear the current filters.</p>
              <Button type="button" variant="outline" className="mt-5" onClick={clearFilters}>Clear search and filters</Button>
            </div>
          )}

          <div className="mt-8 rounded-2xl border border-secondary/40 bg-secondary/10 p-5 md:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">Learning note and source limitations</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ethicsSourceNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CodeOfEthicsPage;