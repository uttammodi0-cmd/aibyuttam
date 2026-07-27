import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Images, Camera, Presentation, Users, X } from "lucide-react";
import Layout from "@/components/Layout";
import { leaderPhotos } from "@/data/leaderPhotos";
import { sessionPhotos } from "@/data/sessionPhotos";

const planned = [
  { icon: Users, title: "Events & Felicitations", desc: "Moments from professional forums, conferences and award functions." },
];

type Active = { url: string; title: string } | null;

const GalleryPage = () => {
  const [active, setActive] = useState<Active>(null);

  return (
    <Layout>
      <section className="hero-gradient py-16 lg:py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-2 mb-6">
            <Images className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">Photo Gallery</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Gallery</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            A visual journey through 150+ sessions, workshops and professional events.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Camera className="w-6 h-6 text-primary" />
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">With Leaders</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {leaderPhotos.map((photo, i) => (
              <motion.button
                key={photo.url}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 5) * 0.05, duration: 0.4 }}
                onClick={() => setActive(photo)}
                className="group relative rounded-xl overflow-hidden bg-card border border-border text-left focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-44 md:h-48 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-primary-foreground text-xs font-medium leading-snug">{photo.title}</p>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-8 mt-16">
            <Presentation className="w-6 h-6 text-primary" />
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Sessions &amp; Seminars</h2>
          </div>
          <p className="text-muted-foreground text-sm mb-6 -mt-4">
            Photographs from AI sessions at ICAI branches, study circles and corporates.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {sessionPhotos.map((photo, i) => (
              <motion.button
                key={photo.url}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.04, duration: 0.35 }}
                onClick={() => setActive({ url: photo.url, title: `Session & Seminar ${i + 1}` })}
                className="group relative rounded-lg overflow-hidden bg-card border border-border focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <img
                  src={photo.url}
                  alt={`AI session and seminar by CA. Uttam Modi ${i + 1}`}
                  loading="lazy"
                  className="w-full h-32 md:h-36 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-14">
            {planned.map((item) => (
              <div key={item.title} className="rounded-xl overflow-hidden bg-card border border-dashed border-border p-6 flex gap-4">
                <item.icon className="w-8 h-8 text-primary/50 shrink-0" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc} Photos coming soon.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <button
              aria-label="Close"
              className="absolute top-5 right-5 text-background hover:text-secondary"
              onClick={() => setActive(null)}
            >
              <X className="w-7 h-7" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.url}
                alt={active.title}
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />
              <p className="text-background text-center mt-4 font-medium">{active.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default GalleryPage;
