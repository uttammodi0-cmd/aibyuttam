import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, ArrowRight, Cpu, Briefcase, Sparkles } from "lucide-react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { practiceAreas, practiceAreaCategories } from "@/data/practiceAreas";

const NewPracticeAreasPage = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredAreas = activeTab === "all" 
    ? practiceAreas 
    : practiceAreas.filter(area => area.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "ai-era": return <Cpu className="w-4 h-4" />;
      case "emerging": return <Sparkles className="w-4 h-4" />;
      default: return <Briefcase className="w-4 h-4" />;
    }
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
            <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2 mb-6">
              <Lightbulb className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-primary-foreground">Growth Opportunities</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              New <span className="text-gradient">Practice Areas</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              Emerging opportunities for Chartered Accountants beyond traditional compliance services. 
              The profession is evolving from numbers managers to trusted business advisors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
              <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
                The Paradigm Shift in CA Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The Institute of Chartered Accountants of India (ICAI) has explicitly recognized that the 
                future of the profession lies in moving from compliance-focused services to value-added 
                advisory and strategic engagement. The traditional role of CAs as numbers managers has 
                transformed into the role of trusted business advisors who navigate complex financial 
                landscapes, manage risks, and drive strategic growth.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              {practiceAreas.length} Practice Areas for CAs
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Comprehensive analysis of high-value practice areas including AI Era services where CAs can establish lucrative and high-impact services.
            </p>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-2 h-auto bg-transparent">
                <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  All ({practiceAreas.length})
                </TabsTrigger>
                <TabsTrigger value="traditional" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Briefcase className="w-3 h-3 mr-1" /> Core ({practiceAreas.filter(a => a.category === "traditional").length})
                </TabsTrigger>
                <TabsTrigger value="emerging" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Sparkles className="w-3 h-3 mr-1" /> Emerging ({practiceAreas.filter(a => a.category === "emerging").length})
                </TabsTrigger>
                <TabsTrigger value="ai-era" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Cpu className="w-3 h-3 mr-1" /> AI Era ({practiceAreas.filter(a => a.category === "ai-era").length})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredAreas.map((area, index) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <Card className="h-full border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-3xl">{area.icon}</span>
                      {area.revenueRange && (
                        <Badge variant="secondary" className="text-xs">
                          {area.revenueRange}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                      {area.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {area.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 text-primary" />
                      Key Services
                    </h4>
                    <ul className="space-y-2">
                      {area.keyServices.slice(0, 4).map((service, serviceIndex) => (
                        <li key={serviceIndex} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {service}
                        </li>
                      ))}
                      {area.keyServices.length > 4 && (
                        <li className="text-primary text-sm font-medium">
                          + {area.keyServices.length - 4} more services
                        </li>
                      )}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Framework */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Strategic Recommendations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Key steps for successfully building new practice areas.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Assessment",
                description: "Conduct honest assessment of current capabilities and identify specific skill gaps."
              },
              {
                step: "02",
                title: "Phased Approach",
                description: "Begin with 2-3 practice areas aligned with existing capabilities and client base."
              },
              {
                step: "03",
                title: "Professional Development",
                description: "Invest in relevant certifications, specialized courses, and industry networking."
              },
              {
                step: "04",
                title: "Build Credibility",
                description: "Develop case studies, publish thought leadership, and build referral networks."
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative"
              >
                <div className="bg-card border border-border rounded-xl p-6 h-full">
                  <div className="text-4xl font-serif font-bold text-primary/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NewPracticeAreasPage;