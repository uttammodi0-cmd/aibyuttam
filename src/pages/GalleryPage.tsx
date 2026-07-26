import { motion } from "framer-motion";
import { Images, Camera, Presentation, Users } from "lucide-react";
import Layout from "@/components/Layout";

const planned = [
  { icon: Presentation, title: "Sessions & Seminars", desc: "Photographs from AI sessions at ICAI branches, study circles and corporates." },
  { icon: Users, title: "Events & Felicitations", desc: "Moments from professional forums, conferences and award functions." },
  { icon: Camera, title: "With Leaders", desc: "Moments with industry leaders, dignitaries and senior professionals." },
];

const GalleryPage = () => {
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
            Photographs will be added here shortly.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {planned.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-xl overflow-hidden bg-card border border-border"
              >
                <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                  <item.icon className="w-10 h-10 text-primary/40" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center p-10 rounded-2xl border border-dashed border-border bg-muted">
            <Images className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Photos coming soon</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Meanwhile, you can view press coverage of these events in the In News section.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GalleryPage;
