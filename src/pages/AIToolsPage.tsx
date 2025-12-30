import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ExternalLink, Filter, X } from "lucide-react";
import Layout from "@/components/Layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { aiTools, aiToolCategories } from "@/data/aiTools";

const AIToolsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showCategories, setShowCategories] = useState(false);

  const filteredTools = useMemo(() => {
    return aiTools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || tool.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const toolsByCategory = useMemo(() => {
    const grouped: Record<string, typeof aiTools> = {};
    filteredTools.forEach((tool) => {
      if (!grouped[tool.category]) {
        grouped[tool.category] = [];
      }
      grouped[tool.category].push(tool);
    });
    
    // Sort categories according to aiToolCategories order
    const sortedEntries = Object.entries(grouped).sort(([catA], [catB]) => {
      const indexA = aiToolCategories.indexOf(catA);
      const indexB = aiToolCategories.indexOf(catB);
      return indexA - indexB;
    });
    
    return Object.fromEntries(sortedEntries);
  }, [filteredTools]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              AI Tools for <span className="text-gradient">Chartered Accountants</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Discover 170+ AI-powered tools curated specifically for CA practices – from 
              accounting automation to audit compliance and everything in between.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search tools by name, description, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg bg-background border-border rounded-xl shadow-lg"
              />
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <Badge variant="secondary" className="bg-secondary/20 text-primary-foreground border-secondary/30 px-4 py-2">
                {aiTools.length} Tools
              </Badge>
              <Badge variant="secondary" className="bg-secondary/20 text-primary-foreground border-secondary/30 px-4 py-2">
                {aiToolCategories.length} Categories
              </Badge>
              <Badge variant="secondary" className="bg-secondary/20 text-primary-foreground border-secondary/30 px-4 py-2">
                2025 Updated
              </Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 lg:top-20 z-40 bg-background border-b border-border py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center gap-4">
            <Button
              variant={showCategories ? "default" : "outline"}
              onClick={() => setShowCategories(!showCategories)}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Categories
            </Button>

            {selectedCategory && (
              <Badge variant="secondary" className="flex items-center gap-2 px-3 py-1.5">
                {selectedCategory}
                <button onClick={() => setSelectedCategory(null)}>
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            {(searchQuery || selectedCategory) && (
              <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground">
                Clear all filters
              </Button>
            )}

            <div className="ml-auto text-sm text-muted-foreground">
              Showing {filteredTools.length} of {aiTools.length} tools
            </div>
          </div>

          {/* Category Pills */}
          {showCategories && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 flex flex-wrap gap-2"
            >
              {aiToolCategories.map((category) => {
                const count = aiTools.filter((t) => t.category === category).length;
                return (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                    className="text-xs"
                  >
                    {category} ({count})
                  </Button>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12 bg-muted min-h-screen">
        <div className="container mx-auto px-4">
          {Object.keys(toolsByCategory).length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No tools found matching your search.</p>
              <Button variant="outline" onClick={clearFilters} className="mt-4">
                Clear filters
              </Button>
            </div>
          ) : (
            Object.entries(toolsByCategory).map(([category, tools], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.05, duration: 0.4 }}
                className="mb-12"
              >
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary rounded-full" />
                  {category}
                  <Badge variant="secondary" className="ml-2 font-normal">
                    {tools.length} tools
                  </Badge>
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tools.map((tool, toolIndex) => (
                    <motion.div
                      key={tool.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: toolIndex * 0.02, duration: 0.3 }}
                      className="group"
                    >
                      <div className="h-full bg-card rounded-xl border border-border p-5 hover:border-primary/50 hover:shadow-lg transition-all duration-300 flex flex-col">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                          {tool.name}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          {tool.description}
                        </p>
                        {tool.useCases && tool.useCases.length > 0 && (
                          <div className="mb-4 flex-1">
                            <h4 className="text-xs font-semibold text-primary mb-2">Use Cases for CAs:</h4>
                            <ul className="space-y-1">
                              {tool.useCases.slice(0, 4).map((useCase, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-muted-foreground text-xs">
                                  <div className="w-1 h-1 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                                  {useCase}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {tool.link && tool.link !== "#" && (
                          <a
                            href={tool.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:underline mt-auto"
                          >
                            Visit Tool
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </Layout>
  );
};

export default AIToolsPage;