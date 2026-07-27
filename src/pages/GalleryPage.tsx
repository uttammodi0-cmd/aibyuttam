import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Images,
  Users,
  Presentation,
  Award,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  ArrowLeft,
  FolderOpen,
} from "lucide-react";
import Layout from "@/components/Layout";
import { leaderPhotos } from "@/data/leaderPhotos";
import { sessionPhotos } from "@/data/sessionPhotos";

interface Photo {
  url: string;
  title: string;
}

interface Folder {
  id: string;
  name: string;
  desc: string;
  icon: typeof Users;
  photos: Photo[];
}

const folders: Folder[] = [
  {
    id: "leaders",
    name: "With Leaders",
    desc: "Moments with ICAI Presidents, Past Presidents and senior professionals.",
    icon: Users,
    photos: leaderPhotos.map((p) => ({ url: p.url, title: p.title })),
  },
  {
    id: "sessions",
    name: "Sessions & Seminars",
    desc: "AI sessions at ICAI branches, study circles and corporates.",
    icon: Presentation,
    photos: sessionPhotos.map((p, i) => ({ url: p.url, title: `Session & Seminar ${i + 1}` })),
  },
  {
    id: "events",
    name: "Events & Felicitations",
    desc: "Professional forums, conferences and award functions.",
    icon: Award,
    photos: [],
  },
];

const GalleryPage = () => {
  const [openFolder, setOpenFolder] = useState<Folder | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const photos = openFolder?.photos ?? [];
  const active = index !== null ? photos[index] : null;

  const next = useCallback(() => {
    setIndex((i) => (i === null ? i : (i + 1) % photos.length));
  }, [photos.length]);

  const prev = useCallback(() => {
    setIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") setIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, next, prev]);

  const download = async (photo: Photo) => {
    try {
      const res = await fetch(photo.url);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = `${photo.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
    } catch {
      window.open(photo.url, "_blank");
    }
  };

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
          {!openFolder ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {folders.map((folder, i) => {
                const cover = folder.photos[0]?.url;
                return (
                  <motion.button
                    key={folder.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    onClick={() => folder.photos.length && setOpenFolder(folder)}
                    disabled={!folder.photos.length}
                    className="group relative rounded-2xl overflow-hidden bg-card border border-border text-left focus:outline-none focus:ring-2 focus:ring-secondary disabled:cursor-not-allowed"
                  >
                    <div className="relative h-56 bg-muted">
                      {cover ? (
                        <img
                          src={cover}
                          alt={folder.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <FolderOpen className="w-12 h-12 text-muted-foreground/40" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <div className="flex items-center gap-2 mb-1">
                          <folder.icon className="w-5 h-5 text-secondary" />
                          <h2 className="font-serif text-xl font-bold text-primary-foreground">
                            {folder.name}
                          </h2>
                        </div>
                        <p className="text-primary-foreground/80 text-xs leading-snug">{folder.desc}</p>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {folder.photos.length ? `${folder.photos.length} photos` : "Coming soon"}
                      </span>
                      {!!folder.photos.length && (
                        <span className="text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                          View →
                        </span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
                <div className="flex items-center gap-3">
                  <openFolder.icon className="w-6 h-6 text-primary" />
                  <div>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                      {openFolder.name}
                    </h2>
                    <p className="text-muted-foreground text-sm">{openFolder.desc}</p>
                  </div>
                </div>
                <button
                  onClick={() => setOpenFolder(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> All folders
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
                {openFolder.photos.map((photo, i) => (
                  <motion.button
                    key={photo.url}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i % 6) * 0.04, duration: 0.35 }}
                    onClick={() => setIndex(i)}
                    className="group relative rounded-lg overflow-hidden bg-card border border-border focus:outline-none focus:ring-2 focus:ring-secondary"
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-32 md:h-36 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setIndex(null)}
          >
            <button
              aria-label="Close"
              className="absolute top-5 right-5 text-background hover:text-secondary"
              onClick={() => setIndex(null)}
            >
              <X className="w-7 h-7" />
            </button>

            <button
              aria-label="Previous photo"
              className="absolute left-3 md:left-6 text-background hover:text-secondary bg-foreground/40 rounded-full p-2"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            <button
              aria-label="Next photo"
              className="absolute right-3 md:right-6 text-background hover:text-secondary bg-foreground/40 rounded-full p-2"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
            >
              <ChevronRight className="w-7 h-7" />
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
                className="w-full max-h-[75vh] object-contain rounded-lg"
              />
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <p className="text-background text-center font-medium">
                  {active.title}
                  <span className="text-background/60 text-sm ml-2">
                    {(index ?? 0) + 1} / {photos.length}
                  </span>
                </p>
                <button
                  onClick={() => download(active)}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default GalleryPage;
