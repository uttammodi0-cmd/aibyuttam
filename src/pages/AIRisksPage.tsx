import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, Shield, Clock, Users, Zap, CheckCircle, XCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const risks = [
  {
    icon: Shield,
    title: "Data Security Concerns",
    description: "AI tools may process sensitive financial data, creating risks of data breaches, unauthorized access, and compliance violations with privacy regulations.",
    mitigation: "Use only trusted AI tools with end-to-end encryption and proper data handling practices."
  },
  {
    icon: AlertTriangle,
    title: "Accuracy & Reliability",
    description: "AI-generated outputs may contain errors, hallucinations, or outdated information that could lead to incorrect financial decisions or advice.",
    mitigation: "Always verify AI outputs through human review and maintain professional skepticism."
  },
  {
    icon: Users,
    title: "Over-reliance on AI",
    description: "Excessive dependence on AI tools may erode professional judgment and critical thinking skills essential for CA practice.",
    mitigation: "Use AI as an augmentation tool, not a replacement for professional expertise."
  },
  {
    icon: Clock,
    title: "Regulatory Uncertainty",
    description: "Evolving regulations around AI use in professional services may create compliance challenges and legal risks.",
    mitigation: "Stay updated on ICAI guidelines and regulatory developments regarding AI use."
  }
];

const benefits = [
  {
    icon: Zap,
    title: "Efficiency Gains",
    points: [
      "30-50% reduction in manual work across practices",
      "Automate repetitive tasks like data entry and reconciliation",
      "Process documents 10x faster with OCR and AI extraction",
      "Generate reports and analyses in minutes instead of hours"
    ]
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    points: [
      "Manage 2-3x more clients with the same team",
      "Handle peak workloads without hiring additional staff",
      "Expand service offerings without significant investment",
      "Serve clients across geographies with digital tools"
    ]
  },
  {
    icon: CheckCircle,
    title: "Quality Improvement",
    points: [
      "AI-powered validation reduces human errors",
      "100% transaction review vs. traditional sampling",
      "Anomaly detection catches issues before they escalate",
      "Consistent quality across all engagements"
    ]
  },
  {
    icon: Users,
    title: "Client Value",
    points: [
      "Shift 40% of time to strategic consulting",
      "Provide data-driven recommendations and forecasting",
      "Offer proactive insights instead of reactive reporting",
      "Differentiate through technology-enabled services"
    ]
  }
];

const comparisonData = [
  { aspect: "Data Entry", without: "Manual, time-consuming", with: "Automated OCR and categorization" },
  { aspect: "Reconciliation", without: "Hours of matching", with: "AI-powered instant matching" },
  { aspect: "Audit Sampling", without: "Limited sample testing", with: "100% transaction analysis" },
  { aspect: "Tax Research", without: "Days of research", with: "99% faster with AI research" },
  { aspect: "Document Processing", without: "Manual extraction", with: "Automated field extraction" },
  { aspect: "Client Advisory", without: "Historical reporting", with: "Predictive insights" }
];

const AIRisksPage = () => {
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
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 mb-6">
              <AlertTriangle className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-primary-foreground">Balanced Perspective</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              AI: <span className="text-gradient">Risks & Importance</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Understanding both the transformative potential and the inherent risks of AI 
              adoption is crucial for responsible implementation in CA practice.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Importance Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why AI is Critical for CAs in 2025
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The profession is at an inflection point. CAs who embrace AI will thrive, 
              while those who resist may find themselves left behind.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-border hover:border-primary/50 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-serif text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {benefit.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Before & After AI Adoption
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See the transformative impact of AI tools across key practice areas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              <div className="grid grid-cols-3 bg-primary text-primary-foreground p-4 font-semibold text-sm">
                <div>Aspect</div>
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4" />
                  Without AI
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  With AI
                </div>
              </div>
              {comparisonData.map((row, index) => (
                <div 
                  key={row.aspect}
                  className={`grid grid-cols-3 p-4 text-sm ${
                    index % 2 === 0 ? 'bg-card' : 'bg-muted/50'
                  }`}
                >
                  <div className="font-medium text-foreground">{row.aspect}</div>
                  <div className="text-muted-foreground">{row.without}</div>
                  <div className="text-primary font-medium">{row.with}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Risks Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Key Risks to Consider
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Understanding potential risks helps in implementing appropriate safeguards 
              and making informed decisions about AI adoption.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {risks.map((risk, index) => (
              <motion.div
                key={risk.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-border border-l-4 border-l-destructive">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                        <risk.icon className="w-6 h-6 text-destructive" />
                      </div>
                      <CardTitle className="font-serif text-lg">{risk.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">{risk.description}</p>
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                      <p className="text-sm">
                        <span className="font-semibold text-primary">Mitigation: </span>
                        <span className="text-foreground">{risk.mitigation}</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Balance Section */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              The Balanced Approach
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              The key is not to avoid AI but to adopt it responsibly. AI should augment 
              professional judgment, not replace it. CAs who master this balance will 
              lead the profession into the future.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Learn", description: "Invest in understanding AI capabilities and limitations" },
                { title: "Implement", description: "Start with low-risk tools and gradually expand" },
                { title: "Lead", description: "Position yourself as a trusted AI-enabled advisor" }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-xl p-6"
                >
                  <div className="text-4xl font-serif font-bold text-secondary mb-2">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-xl font-semibold text-primary-foreground mb-2">{item.title}</h3>
                  <p className="text-primary-foreground/70 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AIRisksPage;