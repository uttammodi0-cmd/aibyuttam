import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { newsClippings, newsCategories } from "@/data/newsClippings";

const InNewsPage = () => {
  const [category, setCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    category === "All"
      ? newsClippings
      : newsClippings.filter((n) => n.category === category);

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  const step = (dir: number) => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + dir + filtered.length) % filtered.length);
  };

  return (
    <Layout>
      <section className="hero-gradient py-16 lg:py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-2 mb-6">
            <Newspaper className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">Media & Press</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            In <span className="text-gradient">News</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Newspaper cuttings and press coverage of CA. Uttam Modi's sessions on
            Artificial Intelligence, automation and emerging practice areas for professionals.
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {newsCategories.map((c) => (
              <Button
                key={c}
                variant={category === c ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setCategory(c);
                  setActiveIndex(null);
                }}
                className={category === c ? "bg-primary text-primary-foreground" : ""}
              >
                {c}
              </Button>
            ))}
          </div>

          <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4 [column-fill:_balance]">
            {filtered.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
                onClick={() => setActiveIndex(index)}
                className="mb-4 block w-full break-inside-avoid text-left group rounded-lg overflow-hidden border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative overflow-hidden bg-muted">
                  <img
                    src={item.url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-auto max-h-56 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </div>
                <div className="p-3">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1.5">
                    <MapPin className="w-3 h-3" /> {item.place}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveIndex(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setActiveIndex(null)}
            >
              <X className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-2 md:left-6 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>

            <motion.div
              key={active.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.url}
                alt={active.title}
                className="w-full max-h-[75vh] object-contain rounded-xl"
              />
              <div className="text-center mt-4 text-primary-foreground">
                <h3 className="font-serif text-lg font-semibold">{active.title}</h3>
                <p className="text-primary-foreground/70 text-sm">
                  {active.place} · {active.category} · {(activeIndex ?? 0) + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 md:right-6 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default InNewsPage;
