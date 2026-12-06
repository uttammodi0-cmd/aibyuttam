import { useMemo } from "react";
import { ArrowRight, BookOpen, BriefcaseBusiness, CalendarDays, Check, ChevronRight, Eye, Layers3, Leaf, Scale, Search, ShieldCheck, Sparkles, Wallet } from "lucide-react";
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
} from "@/data/codeOfEthics2026";

const categoryPresentation = {
  Framework: { icon: Layers3, tone: "ethics-blue", caption: "The foundations" },
  Practice: { icon: BriefcaseBusiness, tone: "ethics-violet", caption: "Professional conduct" },
  Visibility: { icon: Eye, tone: "ethics-rose", caption: "Presence & promotion" },
  "Audits & fees": { icon: Wallet, tone: "ethics-amber", caption: "Engagements & earnings" },
  Independence: { icon: ShieldCheck, tone: "ethics-teal", caption: "Trust & objectivity" },
  Sustainability: { icon: Leaf, tone: "ethics-green", caption: "A changing profession" },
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
      <div className="ethics-page">
        <section className="ethics-hero relative overflow-hidden py-12 md:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full border-[60px] border-gold/10" aria-hidden="true" />
          <div className="container relative mx-auto grid items-center gap-10 px-4 lg:grid-cols-[1.4fr_1fr]">
            <div className="text-primary-foreground">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-semibold tracking-widest text-gold-light">
                <Sparkles className="h-4 w-4" /> THE PROFESSIONAL'S KNOWLEDGE GUIDE
              </div>
              <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl">
                ICAI Code of Ethics<br /><span className="text-gold-light">A new chapter. 2026.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">
                Understand what changed. Know what matters. Explore clause-wise comparisons with practical insights for your professional practice.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-lg bg-gold px-3 py-2 font-semibold text-secondary-foreground"><CalendarDays className="h-4 w-4" /> Applies from 1 April 2026</span>
                <span className="text-primary-foreground/70">2019 regime → 13th edition</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm rounded-3xl border border-primary-foreground/20 bg-primary-foreground/5 p-6 text-primary-foreground shadow-xl backdrop-blur-sm md:p-8">
              <div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-[0.2em] text-gold-light">CLARITY. CONFIDENCE. CONDUCT.</span><Scale className="h-6 w-6 text-gold-light" /></div>
              <div className="my-7 flex items-center gap-5"><div className="rounded-2xl border border-gold/40 bg-gold/10 p-5"><BookOpen className="h-12 w-12 text-gold-light" /></div><div><p className="font-serif text-3xl font-bold">Ethics, explained.</p><p className="mt-2 text-sm text-primary-foreground/65">Your guide to the amendments</p></div></div>
              <div className="grid grid-cols-3 divide-x divide-primary-foreground/20 border-t border-primary-foreground/20 pt-5 text-center">
                {[{ value: ethicsTopics.length, label: "Topics" }, { value: ethicsCategories.length, label: "Categories" }, { value: "2026", label: "Edition" }].map((stat) => <div key={stat.label}><p className="font-serif text-3xl font-bold text-gold-light">{stat.value}</p><p className="mt-1 text-xs text-primary-foreground/70">{stat.label}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="ethics-workspace py-9 md:py-12">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">Explore the amendments</p><h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Find a topic or clause</h2></div>
              <span className="shrink-0 rounded-full border border-border bg-card px-3 py-2 text-xs text-muted-foreground"><strong className="text-foreground">{filteredTopics.length}</strong> of {ethicsTopics.length} topics</span>
            </div>

            <div className="mb-6 rounded-2xl border border-border bg-card p-4 shadow-md md:p-6">
              <label htmlFor="ethics-search" className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground"><Search className="h-4 w-4 text-primary" /> Search this guide</label>
              <div className="relative"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/60" /><Input id="ethics-search" type="search" value={query} onChange={(event) => updateParameter("q", event.target.value || null, true)} placeholder="Try “Clause 8”, “tax audit”, “AI”, or “20%”" className="h-14 rounded-xl border-primary/15 bg-muted/40 pl-12 text-base" /></div>
            </div>

            <div className="mb-4 flex items-center justify-between"><p className="text-sm font-semibold text-foreground">Explore by category</p><Button type="button" variant="ghost" size="sm" aria-pressed={category === "All topics"} onClick={() => chooseCategory("All topics")} className="text-primary hover:bg-primary/10 hover:text-primary">All topics <ArrowRight className="ml-2 h-4 w-4" /></Button></div>
            <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6" aria-label="Filter by topic group">
              {ethicsCategories.map((item) => {
                const { icon: Icon, tone, caption } = categoryPresentation[item];
                return <button key={item} type="button" aria-pressed={category === item} onClick={() => chooseCategory(item)} className={`${tone} ethics-category rounded-2xl border p-4 text-left transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring ${category === item ? "ethics-category-selected" : ""}`}>
                  <div className="mb-3 flex items-center justify-between"><span className="ethics-icon rounded-xl p-2"><Icon className="h-5 w-5" /></span><span className="text-xs font-semibold text-muted-foreground">{ethicsTopics.filter((topic) => topic.category === item).length} topics</span></div>
                  <span className="block text-sm font-bold text-foreground">{item}</span><span className="mt-1 block text-[11px] text-muted-foreground">{caption}</span>
                </button>;
              })}
            </div>

            {activeTopic ? (
              <div className="grid items-start gap-6 lg:grid-cols-[minmax(17rem,0.8fr)_minmax(0,1.65fr)]">
                <aside className="overflow-hidden rounded-2xl border border-border bg-card shadow-md" aria-label="Matching Code of Ethics topics">
                  <div className="bg-primary p-5 text-primary-foreground"><p className="flex items-center gap-2 text-sm font-semibold"><BookOpen className="h-4 w-4 text-gold-light" /> Topics and references</p><p className="mt-1 text-xs text-primary-foreground/70">Choose a topic to compare the changes</p></div>
                  <div className="max-h-[40rem] overflow-y-auto p-2">
                    {filteredTopics.map((topic) => {
                      const selected = topic.id === activeTopic.id;
                      return <button key={topic.id} type="button" aria-pressed={selected} onClick={() => updateParameter("topic", topic.id)} className={`${categoryPresentation[topic.category].tone} ethics-topic mb-1 w-full rounded-xl border p-4 text-left transition-colors ${selected ? "ethics-topic-selected" : "border-transparent hover:bg-muted/70"}`}>
                        <div className="mb-2 flex items-center gap-2"><span className="ethics-dot h-2 w-2 shrink-0 rounded-full" /><span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{topic.category}</span>{selected && <ChevronRight className="ml-auto h-4 w-4 text-primary" />}</div>
                        <span className="block text-sm font-semibold leading-snug text-foreground">{topic.title}</span><span className="mt-2 block text-xs leading-relaxed text-muted-foreground">{topic.reference}</span>
                      </button>;
                    })}
                  </div>
                </aside>

                <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-md" aria-live="polite">
                  <header className={`${categoryPresentation[activeTopic.category].tone} ethics-detail-header border-b p-6 md:p-8`}>
                    <div className="mb-4 flex flex-wrap items-center gap-2"><span className="ethics-icon rounded-full px-3 py-1 text-[11px] font-bold tracking-wide">{activeTopic.direction}</span><Badge variant="outline" className="border-foreground/15 text-foreground">{activeTopic.category}</Badge></div>
                    <h2 className="font-serif text-2xl font-bold leading-tight text-foreground md:text-3xl">{activeTopic.title}</h2>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Reference: </span>{activeTopic.reference}</p>
                  </header>
                  <div className="p-5 md:p-7">
                    <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">The change at a glance <ArrowRight className="h-4 w-4" /></p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <section className="ethics-blue ethics-comparison rounded-2xl border p-5"><div className="mb-4 flex items-center gap-3"><span className="ethics-icon rounded-lg p-2"><BookOpen className="h-4 w-4" /></span><div><p className="text-xs font-bold uppercase tracking-wider text-foreground">2019 regime</p><p className="text-xs text-muted-foreground">The previous position</p></div></div><p className="text-sm leading-7 text-foreground">{activeTopic.previous}</p></section>
                      <section className="ethics-teal ethics-comparison rounded-2xl border p-5"><div className="mb-4 flex items-center gap-3"><span className="ethics-icon rounded-lg p-2"><Sparkles className="h-4 w-4" /></span><div><p className="text-xs font-bold uppercase tracking-wider text-foreground">13th edition • 2026</p><p className="text-xs text-muted-foreground">The updated position</p></div></div><p className="text-sm leading-7 text-foreground">{activeTopic.updated}</p></section>
                    </div>
                    <section className="ethics-violet ethics-comparison mt-5 rounded-2xl border p-5">
                      <h3 className="mb-4 flex items-center gap-2 font-semibold text-foreground"><ShieldCheck className="ethics-symbol h-5 w-5" /> Practical points</h3>
                      <ul className="space-y-3">{activeTopic.impact.map((point) => <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-foreground"><span className="ethics-icon mt-0.5 shrink-0 rounded-full p-1"><Check className="h-3 w-3" /></span><span>{point}</span></li>)}</ul>
                    </section>
                  </div>
                </article>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center"><Search className="mx-auto mb-4 h-8 w-8 text-primary" /><h3 className="font-serif text-xl font-bold text-foreground">No matching topics</h3><p className="mt-2 text-sm text-muted-foreground">Try another keyword or clear the current filters.</p><Button type="button" variant="outline" className="mt-5" onClick={clearFilters}>Clear search and filters</Button></div>
            )}
            <div className="ethics-amber ethics-comparison mt-8 rounded-2xl border p-5 md:p-6"><div className="flex items-start gap-3"><ShieldCheck className="ethics-symbol mt-0.5 h-5 w-5 shrink-0" /><div><h3 className="font-semibold text-foreground">Learning note and source limitations</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ethicsSourceNote}</p></div></div></div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default CodeOfEthicsPage;
