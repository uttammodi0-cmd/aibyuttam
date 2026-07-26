import { motion } from "framer-motion";
import { Award, GraduationCap, Mic, BookOpen, Users, Sparkles, Quote, MapPin, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import profilePhoto from "@/assets/uttam-modi.jpg.asset.json";

const credentials = [
  "FCA — Fellow Member of The ICAI",
  "LL.B, B.Com",
  "Cert. on Forensic Accounting & Fraud Detection (ICAI)",
  "Cert. on Concurrent Audit of Banks (ICAI)",
  "Deep expertise in AI & Automation",
];

const positions = [
  { icon: Award, title: "Co-Opted Member — AI Committee, CIRC of ICAI (2026-27)", desc: "Contributing to the regional council's AI agenda for the profession." },
  { icon: Users, title: "Founder — CA Circle India", desc: "A knowledge community for Chartered Accountants and finance professionals." },
  { icon: Award, title: "Treasurer — Federation of Indian Economic Affairs (FIEA)", desc: "Serving on the national platform for economic and professional affairs." },
  { icon: GraduationCap, title: "ICAI Visiting Faculty", desc: "Visiting faculty for ICAI programmes and training sessions." },
  { icon: Sparkles, title: "Designated Partner — Chartered Accountant Firm", desc: "Leading practice with a focus on technology-enabled professional services." },
  { icon: Mic, title: "Public Speaker & AI Evangelist", desc: "150+ sessions on AI, automation and professional skills." },
];

const highlights = [
  { icon: Mic, stat: "150+", label: "Sessions Delivered", desc: "Across ICAI branches, study circles, colleges, corporates and industry forums." },
  { icon: GraduationCap, stat: "Career", label: "Counselling & Mentoring", desc: "Guiding CA students and young professionals for an AI-driven profession." },
  { icon: BookOpen, stat: "Monthly", label: "Publications", desc: "Regular contributor to TaxGuru and other platforms on AI, taxation and practice." },
  { icon: Sparkles, stat: "50 in 50", label: "AI Tools in 50 Days", desc: "Creator of the popular initiative on the FIEA platform." },
];

const expertise = [
  "AI-based presentations",
  "Business automation using chatbots",
  "AI-assisted coding",
  "Intelligent spreadsheets",
  "Advanced data visualization",
  "AI-driven image & video generation",
  "New practice areas for professionals",
  "Development of AI tools for professionals",
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Intro */}
      <section className="hero-gradient py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[320px_1fr] gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mx-auto lg:mx-0"
            >
              <div className="w-56 h-56 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border-4 border-secondary gold-glow bg-card">
                <img
                  src={profilePhoto.url}
                  alt="CA. Uttam Modi — AI advisor and speaker"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary-foreground"
            >
              <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 rounded-full px-4 py-2 mb-5">
                <Sparkles className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium">About</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                CA. <span className="text-gradient">Uttam Modi</span>
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed mb-4">
                Fellow Member of The ICAI and Designated Partner at a reputed Chartered
                Accountant firm. Hailing from a small town in the Bikaner district and now
                based in Jaipur, Rajasthan, his journey reflects a strong blend of grassroots
                understanding and modern professional excellence.
              </p>
              <p className="text-primary-foreground/70 leading-relaxed">
                In the early stage of his career he gained valuable corporate exposure as a
                Senior Manager – Working Capital Credit with a leading private sector bank.
                Today he is engaged in sharing new practice areas with professionals and
                developing AI tools for the profession.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                A multidisciplinary foundation
              </h2>
              <p className="text-muted-foreground mb-6">
                His academic background equips him to bridge the worlds of finance and
                emerging technology, approaching assignments with both analytical depth and
                strategic clarity.
              </p>
              <ul className="space-y-3">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground text-sm">{c}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {highlights.map((h) => (
                <div key={h.label} className="p-5 rounded-xl bg-card border border-border card-gradient">
                  <h.icon className="w-6 h-6 text-primary mb-3" />
                  <div className="font-serif text-2xl font-bold text-foreground">{h.stat}</div>
                  <p className="text-sm font-medium text-foreground">{h.label}</p>
                  <p className="text-xs text-muted-foreground mt-2">{h.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
              Positions & Professional Roles
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Serving the profession through institutional roles, communities and education.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {positions.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking & teaching */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Public Speaking & AI Thought Leadership
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Recognised as a public speaker and AI evangelist, CA. Uttam Modi delivers
                sessions across professional and academic platforms on Artificial Intelligence
                tools and emerging opportunities for professionals.
              </p>
              <p>
                He regularly conducts workshops, seminars and knowledge sharing programmes,
                helping Chartered Accountants, finance professionals and students understand how
                AI can be practically integrated into professional practice.
              </p>
              <p>
                He has contributed to ICAI research papers and authored a simplified handbook on
                Financial Statements for Non-Corporate Entities. He also teaches through Udemy,
                YouTube and other digital platforms, with a style known for simplifying complex
                subjects with clarity and practicality.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Areas of AI Expertise
            </h2>
            <div className="flex flex-wrap gap-3">
              {expertise.map((e) => (
                <span
                  key={e}
                  className="px-4 py-2 rounded-full bg-muted border border-border text-sm text-foreground"
                >
                  {e}
                </span>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-xl bg-card border border-border space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Meeting Address</p>
                  <p className="text-sm text-foreground">
                    F7, 1st Floor, Krishna Mall, Tonk Road, Jaipur (Raj)-302015
                  </p>
                </div>
              </div>
              <a
                href="https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <MessageCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">AI Learning Cycle</p>
                  <p className="text-sm text-foreground group-hover:text-primary transition-colors">
                    Join the WhatsApp Channel
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4 max-w-3xl text-center text-primary-foreground">
          <Quote className="w-10 h-10 text-secondary mx-auto mb-6" />
          <p className="font-serif text-xl md:text-2xl leading-relaxed">
            "Artificial Intelligence is not the future of the finance profession — it is the
            present. The real future belongs to Chartered Accountants who combine ethics,
            expertise, and AI-driven intelligence."
          </p>
          <p className="text-secondary mt-6 font-medium">— CA. Uttam Modi</p>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
