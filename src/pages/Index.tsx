import { motion } from "framer-motion";
import { ArrowRight, Brain, Scale, Lightbulb, AlertTriangle, Sparkles, CheckCircle, Download, Newspaper, Images, MessageCircle, MapPin, Award } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ProfileCard from "@/components/ProfileCard";
import { Button } from "@/components/ui/button";
import { newsClippings } from "@/data/newsClippings";

const sections = [
  {
    icon: Brain,
    title: "AI Tools For Professionals",
    description: "170+ curated AI tools mapped to real professional workflows",
    link: "/ai-tools",
  },
  {
    icon: Lightbulb,
    title: "New Practice Areas",
    description: "Emerging opportunities beyond traditional compliance services",
    link: "/new-practice-areas",
  },
  {
    icon: Download,
    title: "Download Tool",
    description: "Utilities, templates and AI tools built for professionals",
    link: "/download-tools",
  },
  {
    icon: Newspaper,
    title: "In News",
    description: "Press coverage of sessions across India",
    link: "/in-news",
  },
  {
    icon: Scale,
    title: "Responsible AI",
    description: "Ethical AI use and Data Protection Act compliance",
    link: "/responsible-ai",
  },
  {
    icon: AlertTriangle,
    title: "AI Risks & Importance",
    description: "Opportunities and challenges of AI adoption",
    link: "/ai-risks",
  },
  {
    icon: Scale,
    title: "Code of Ethics (Amendments)",
    description: "Search clause-wise comparisons of the 2019 regime and 2026 edition",
    link: "/code-of-ethics",
  },
  {
    icon: Images,
    title: "Gallery",
    description: "Moments from 150+ sessions, workshops and events",
    link: "/gallery",
  },
  {
    icon: MessageCircle,
    title: "AI Learning Cycle",
    description: "Join the WhatsApp Channel for regular AI learning",
    link: "https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08",
    external: true,
  },
];

const roles = [
  "Co-Opted Member — AI Committee, CIRC of ICAI (2026-27)",
  "Founder — CA Circle India",
  "Treasurer — Federation of Indian Economic Affairs (FIEA)",
  "ICAI Visiting Faculty",
];

const benefits = [
  "30-50% reduction in manual work",
  "AI-powered validation and anomaly detection",
  "Automated GST reconciliation and filing",
  "Manage 2-3x more clients with same team",
  "Shift 40% of time to strategic consulting",
  "100% transaction review vs. sampling",
];

const Index = () => {
  const previewNews = newsClippings.slice(0, 4);

  return (
    <Layout>
      {/* Hero — personal introduction */}
      <section className="hero-gradient min-h-[85vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary-foreground/10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary-foreground/5 rounded-full" />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary-foreground"
            >
              <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium">FCA · LL.B · B.Com · AI Evangelist</span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                CA. Uttam Modi
                <span className="block text-gradient text-3xl md:text-4xl lg:text-5xl mt-2">
                  AI Learning Cycle for Professionals
                </span>
              </h1>

              <p className="text-lg text-primary-foreground/80 mb-6 max-w-xl">
                Chartered Accountant, speaker and AI evangelist — sharing new practice areas,
                developing AI tools, and helping professionals integrate Artificial Intelligence
                into everyday practice.
              </p>

              <ul className="space-y-2 mb-8">
                {roles.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-primary-foreground/90">
                    <Award className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4">
                <Link to="/about">
                  <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-gold-light gold-glow">
                    About Uttam Modi
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <a
                  href="https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="bg-secondary/20 border border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                    <MessageCircle className="mr-2 w-5 h-5" />
                    Join AI Learning Cycle
                  </Button>
                </a>
              </div>
            </motion.div>

            <div className="flex justify-center lg:justify-end">
              <ProfileCard />
            </div>
          </div>
        </div>
      </section>

      {/* About snapshot */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-5">
                Bridging finance and emerging technology
              </h2>
              <p className="text-muted-foreground mb-4">
                Fellow Member of The ICAI and Designated Partner at a reputed CA firm, based in
                Jaipur. With a background spanning forensic accounting, concurrent bank audit,
                law and AI automation, he approaches professional assignments with analytical
                depth and strategic clarity.
              </p>
              <p className="text-muted-foreground mb-8">
                Creator of the "50 AI Tools in 50 Days" initiative on the FIEA platform and
                speaker at 150+ sessions across ICAI branches, colleges, corporates and industry
                forums.
              </p>
              <Link to="/about">
                <Button className="bg-primary text-primary-foreground hover:bg-navy-light">
                  Read Full Profile
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { stat: "150+", label: "Sessions Delivered" },
                { stat: "170+", label: "AI Tools Curated" },
                { stat: "19", label: "New Practice Areas" },
                { stat: "50/50", label: "AI Tools in 50 Days" },
              ].map((s) => (
                <div key={s.label} className="p-6 rounded-xl bg-card border border-border card-gradient text-center">
                  <div className="font-serif text-3xl font-bold text-primary">{s.stat}</div>
                  <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore sections */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore the Knowledge Hub
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tools, guidance, new opportunities, downloads and media — everything in one place.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sections.map((item, index) => {
              const card = (
                <div className="group h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 card-gradient">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              );
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (index % 4) * 0.1, duration: 0.5 }}
                >
                  {item.external ? (
                    <a href={item.link} target="_blank" rel="noopener noreferrer">{card}</a>
                  ) : (
                    <Link to={item.link}>{card}</Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* In News preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                In News
              </h2>
              <p className="text-muted-foreground">Press coverage of AI sessions across India.</p>
            </div>
            <Link to="/in-news">
              <Button variant="outline">
                View All Clippings
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {previewNews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <Link to="/in-news" className="block group rounded-xl overflow-hidden border border-border bg-card">
                  <div className="aspect-[3/4] overflow-hidden bg-muted">
                    <img
                      src={item.url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="p-3 text-xs text-muted-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AI matters */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why AI Matters for Professionals
              </h2>
              <p className="text-muted-foreground mb-8">
                The Institute of Chartered Accountants of India (ICAI) has explicitly recognized
                that the future of the profession lies in moving from compliance-focused services
                to value-added advisory and strategic engagement.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground text-sm">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl p-8 border border-border shadow-lg"
            >
              <div className="text-center">
                <div className="text-6xl font-serif font-bold text-primary mb-2">170+</div>
                <p className="text-muted-foreground mb-6">AI Tools For Professionals</p>

                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">23</div>
                    <p className="text-xs text-muted-foreground">Tool Categories</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">19</div>
                    <p className="text-xs text-muted-foreground">New Practice Areas</p>
                  </div>
                </div>

                <Link to="/ai-tools" className="mt-6 inline-block">
                  <Button className="bg-primary text-primary-foreground hover:bg-navy-light">
                    Browse All Tools
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet & connect */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Let's Connect
            </h2>
            <p className="flex items-center justify-center gap-2 text-primary-foreground/80 mb-8">
              <MapPin className="w-4 h-4 text-secondary" />
              F7, 1st Floor, Krishna Mall, Tonk Road, Jaipur (Raj)-302015
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-gold-light gold-glow">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Join AI Learning Cycle Channel
                </Button>
              </a>
              <a href="tel:+916376484217">
                <Button size="lg" className="bg-secondary/20 border border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                  Call +91 6376484217
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
