import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import logoAsset from "@/assets/website-logo.png.asset.json";


const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src={logoAsset.url}
                alt="CA. Uttam Modi — AI Learning Cycle logo"
                className="w-12 h-12 rounded-full object-cover bg-background"
              />

              <div>
                <span className="font-serif font-semibold text-lg">CA. Uttam Modi</span>
                <span className="block text-xs text-primary-foreground/70 -mt-1">AI Learning Cycle</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              FCA, LL.B, B.Com — AI evangelist, speaker and educator, empowering professionals
              with AI knowledge, tools and ethical guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-primary-foreground/80 hover:text-secondary transition-colors">About Uttam Modi</Link></li>
              <li><Link to="/ai-tools" className="text-primary-foreground/80 hover:text-secondary transition-colors">AI Tools For Professionals</Link></li>
              <li><Link to="/new-practice-areas" className="text-primary-foreground/80 hover:text-secondary transition-colors">New Practice Areas</Link></li>
              <li><Link to="/responsible-ai" className="text-primary-foreground/80 hover:text-secondary transition-colors">Responsible AI Use</Link></li>
              <li><Link to="/ai-risks" className="text-primary-foreground/80 hover:text-secondary transition-colors">AI Risks & Importance</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">More</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/download-tools" className="text-primary-foreground/80 hover:text-secondary transition-colors">Download Tool</Link></li>
              <li><Link to="/in-news" className="text-primary-foreground/80 hover:text-secondary transition-colors">In News</Link></li>
              <li><Link to="/gallery" className="text-primary-foreground/80 hover:text-secondary transition-colors">Gallery</Link></li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  AI Learning Cycle — WhatsApp Channel
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  F7, 1st Floor, Krishna Mall, Tonk Road, Jaipur (Raj)-302015
                </span>
              </li>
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
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-secondary" />
                <a
                  href="https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Join WhatsApp Channel
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2026 AI Learning Cycle with CA. Uttam Modi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
