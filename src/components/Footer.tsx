import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <span className="text-secondary-foreground font-serif font-bold text-lg">AI</span>
              </div>
              <div>
                <span className="font-serif font-semibold text-lg">AI Advise</span>
                <span className="block text-xs text-primary-foreground/70 -mt-1">from CA. Uttam Modi</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Empowering Chartered Accountants with AI knowledge, tools, and ethical guidance 
              for the future of finance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/ai-tools" className="text-primary-foreground/80 hover:text-secondary transition-colors">AI Tools for CAs</Link></li>
              <li><Link to="/responsible-ai" className="text-primary-foreground/80 hover:text-secondary transition-colors">Responsible AI Use</Link></li>
              <li><Link to="/new-practice-areas" className="text-primary-foreground/80 hover:text-secondary transition-colors">New Practice Areas</Link></li>
              <li><Link to="/ai-risks" className="text-primary-foreground/80 hover:text-secondary transition-colors">AI Risks & Importance</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:+916376484217" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  +91 6376484217
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary" />
                <a href="mailto:umco.info@gmail.com" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  umco.info@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} AI Advise from CA. Uttam Modi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;