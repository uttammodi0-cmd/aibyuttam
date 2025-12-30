import { motion } from "framer-motion";
import { ArrowRight, Brain, Scale, Lightbulb, AlertTriangle, Sparkles, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ProfileCard from "@/components/ProfileCard";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Brain,
    title: "170+ AI Tools",
    description: "Comprehensive directory of AI tools specifically curated for Chartered Accountants",
    link: "/ai-tools",
  },
  {
    icon: Scale,
    title: "Responsible AI",
    description: "Guidelines for ethical AI use and Data Protection Act compliance",
    link: "/responsible-ai",
  },
  {
    icon: Lightbulb,
    title: "New Practice Areas",
    description: "Emerging opportunities beyond traditional compliance services",
    link: "/new-practice-areas",
  },
  {
    icon: AlertTriangle,
    title: "AI Risks & Importance",
    description: "Understanding both the opportunities and challenges of AI adoption",
    link: "/ai-risks",
  },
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
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-gradient min-h-[90vh] flex items-center relative overflow-hidden">
        {/* Background decorations */}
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
                <span className="text-sm font-medium">Empowering CAs with AI</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                AI Advise for{" "}
                <span className="text-gradient">Chartered Accountants</span>
              </h1>
              
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl">
                Your comprehensive resource for AI tools, responsible AI practices, 
                emerging practice areas, and navigating the future of finance.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/ai-tools">
                  <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-gold-light gold-glow">
                    Explore AI Tools
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/responsible-ai">
                  <Button size="lg" className="bg-secondary/20 border border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300">
                    Responsible AI Guide
                  </Button>
                </Link>
              </div>
            </motion.div>

            <div className="flex justify-center lg:justify-end">
              <ProfileCard />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Your Complete AI Resource Hub
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to leverage AI in your CA practice – from tools and 
              guidelines to new opportunities and risk awareness.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link to={feature.link}>
                  <div className="group h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 card-gradient">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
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
                Why AI Matters for CAs in 2025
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
                    transition={{ delay: index * 0.1, duration: 0.4 }}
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
                <p className="text-muted-foreground mb-6">AI Tools Curated for CAs</p>
                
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

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Transform Your Practice?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Stay ahead of the curve with comprehensive AI knowledge, responsible usage 
              guidelines, and insights into emerging practice areas.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/ai-tools">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-gold-light gold-glow">
                  Start Exploring
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;