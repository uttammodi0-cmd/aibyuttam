import { motion } from "framer-motion";
import { Scale, Shield, Lock, Eye, Users, FileCheck, AlertCircle, BookOpen } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const aiGuidelines = [
  {
    icon: Shield,
    title: "Data Security & Confidentiality",
    points: [
      "Ensure GDPR, CCPA, and India's data privacy compliance",
      "Verify end-to-end encryption for sensitive financial data",
      "Review data residency requirements for client information",
      "Implement role-based access control across tools"
    ]
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance",
    points: [
      "Verify tools comply with ICAI guidelines and ethical standards",
      "Ensure audit trail maintenance for all automated processes",
      "Maintain independence of audit functions separate from AI recommendations",
      "Document AI usage in audit working papers for compliance"
    ]
  },
  {
    icon: Users,
    title: "Client Communication",
    points: [
      "Disclose AI usage in services (required under auditing standards)",
      "Educate clients on AI benefits, limitations, and human oversight",
      "Maintain human review layer for all critical decisions",
      "Position AI as augmentation, not replacement of professional judgment"
    ]
  },
  {
    icon: BookOpen,
    title: "Training & Change Management",
    points: [
      "Allocate 2-4 weeks for team training per major tool implementation",
      "Develop internal processes and SOPs for AI tool workflows",
      "Create escalation procedures for AI-generated anomalies",
      "Foster culture of continuous learning and tool optimization"
    ]
  }
];

const dpdpActProvisions = [
  {
    title: "Key Definitions",
    content: "The Act defines 'personal data' as any data about an individual who is identifiable. 'Processing' includes collection, storage, use, and sharing of such data."
  },
  {
    title: "Data Fiduciary Obligations",
    content: "CAs acting as Data Fiduciaries must process personal data lawfully and transparently, implement appropriate security safeguards, and ensure data accuracy."
  },
  {
    title: "Consent Requirements",
    content: "Processing of personal data requires free, specific, informed, unconditional, and unambiguous consent from the Data Principal (individual)."
  },
  {
    title: "Rights of Data Principals",
    content: "Individuals have rights to access, correction, erasure, and portability of their personal data. They can withdraw consent and seek grievance redressal."
  },
  {
    title: "Cross-Border Data Transfer",
    content: "Personal data can be transferred outside India except to countries specifically notified as restricted by the Central Government."
  },
  {
    title: "Significant Data Fiduciaries",
    content: "Large data processors may be designated as 'Significant Data Fiduciaries' with additional obligations including appointing a Data Protection Officer."
  },
  {
    title: "Penalties",
    content: "Non-compliance can attract penalties up to ₹250 crores. Specific penalties apply for different types of violations including data breaches and consent violations."
  },
  {
    title: "Exemptions",
    content: "Certain exemptions apply for state security, public order, research, and archiving purposes. Legal proceedings and court functions are also exempted."
  }
];

const ResponsibleAIPage = () => {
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
              <Scale className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-primary-foreground">Ethics & Compliance</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Responsible Use of <span className="text-gradient">AI</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Guidelines for ethical AI adoption and compliance with India's Digital Personal 
              Data Protection Act 2023 for Chartered Accountants.
            </p>
          </motion.div>
        </div>
      </section>

      {/* AI Guidelines */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Critical Considerations for AI Adoption
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Essential guidelines for CAs to ensure responsible and ethical use of AI tools in their practice.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {aiGuidelines.map((guideline, index) => (
              <motion.div
                key={guideline.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-border hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <guideline.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="font-serif text-xl">{guideline.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {guideline.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-sm">{point}</span>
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

      {/* DPDP Act Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Lock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Data Protection</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Digital Personal Data Protection Act 2023
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Key provisions of India's landmark data protection legislation that every 
              Chartered Accountant must understand and comply with.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dpdpActProvisions.map((provision, index) => (
              <motion.div
                key={provision.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <Card className="h-full bg-card border-border hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="font-serif text-lg text-foreground">{provision.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">{provision.content}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                    Key Takeaways for CA Practice
                  </h3>
                  <p className="text-muted-foreground">
                    Practical steps to ensure compliance and responsible AI use in your practice.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Eye className="w-4 h-4 text-primary" />
                    Transparency
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Always disclose AI tool usage to clients</li>
                    <li>• Maintain clear documentation of AI-assisted work</li>
                    <li>• Explain AI limitations in engagement letters</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary" />
                    Security
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Use only trusted and verified AI tools</li>
                    <li>• Never share client data with unsecured AI platforms</li>
                    <li>• Implement data encryption and access controls</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-primary" />
                    Accountability
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Always review AI-generated outputs</li>
                    <li>• Maintain human oversight for all decisions</li>
                    <li>• Document AI usage in audit working papers</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    Training
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Train staff on AI tools and their limitations</li>
                    <li>• Stay updated on ICAI guidelines and DPDP Act</li>
                    <li>• Develop internal SOPs for AI tool usage</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ResponsibleAIPage;