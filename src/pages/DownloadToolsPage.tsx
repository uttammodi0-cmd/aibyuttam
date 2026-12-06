import { motion } from "framer-motion";
import { Download, FileSpreadsheet, FileText, Bot, Clock, FileEdit, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

const aiPoweredTools = [
  {
    icon: FileEdit,
    title: "Offline PDF Editor",
    desc: "A standalone offline utility to edit, merge and manage PDF files — no internet or subscription required.",
    href: "https://drive.google.com/file/d/1ATR48gUXeKOkDHd1QrKdBwqkeE8rJ6rk/view?usp=sharing",
  },
  {
    icon: Bot,
    title: "Claude-Tally Connector",
    desc: "Download the Claude-Tally Connector utility.",
    href: "https://drive.google.com/file/d/1L6QMmkq4kik6-SBNE4pTsaQORyCg1iOT/view?usp=sharing",
  },
  {
    icon: FileSpreadsheet,
    title: "Bulk ITR Downloader",
    desc: "Download the Bulk ITR Downloader utility.",
    href: "https://drive.google.com/file/d/1hyBFx4yWnzaR1OAOQ6FTK6xsg2j2iJLP/view?usp=drive_link",
  },
];

const upcoming = [
  { icon: FileSpreadsheet, title: "Audit & Compliance Utilities", desc: "Intelligent utilities and automation templates for audit and compliance work." },
  { icon: FileText, title: "Checklists & Formats", desc: "Ready-to-use formats, checklists and handbooks for professional practice." },
  { icon: Bot, title: "Prompt Libraries", desc: "Curated prompt packs for CAs — drafting, review, research and reporting." },
];


const DownloadToolsPage = () => {
  return (
    <Layout>
      <section className="hero-gradient py-16 lg:py-20">
        <div className="container mx-auto px-4 text-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-2 mb-6">
            <Download className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">Resources</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Download <span className="text-gradient">Tools</span>
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Practical AI tools and utilities for Chartered Accountants and finance professionals.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-2">AI Powered Tools</h2>
          <p className="text-muted-foreground text-sm mb-6">Available now for download</p>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {aiPoweredTools.map((tool, i) => (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl bg-card border border-secondary/40 card-gradient flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                  <tool.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{tool.title}</h3>
                <p className="text-muted-foreground text-sm flex-1">{tool.desc}</p>
                <Button asChild className="mt-5 w-full">
                  <a href={tool.href} target="_blank" rel="noopener noreferrer">
                    <Download className="w-4 h-4" /> Download
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>

          <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Coming Soon</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {upcoming.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl bg-card border border-border card-gradient"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center p-10 rounded-2xl border border-dashed border-border bg-muted">
            <Clock className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Downloads coming soon</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              This section is reserved for tool files and templates. They will be published here
              as soon as they are uploaded.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DownloadToolsPage;
