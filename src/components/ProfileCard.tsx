import { Mail, Phone, Award, Briefcase, Facebook, Instagram, Linkedin, MapPin, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import profilePhoto from "@/assets/uttam-modi.jpg.asset.json";

const ProfileCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="bg-card rounded-2xl shadow-xl overflow-hidden card-gradient border border-border"
    >
      <div className="hero-gradient p-6 text-center">
        <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-4 gold-glow border-4 border-secondary bg-secondary">
          <img
            src={profilePhoto.url}
            alt="CA. Uttam Modi"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <h2 className="font-serif text-2xl font-bold text-primary-foreground">CA. Uttam Modi</h2>
        <p className="text-primary-foreground/90 text-sm mt-1">FCA, LL.B, B.Com, C-FAFD, CCA</p>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3 text-foreground">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Award className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Qualifications</p>
            <p className="font-medium text-sm">FCA, LL.B, B.Com, C-FAFD, CCA</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-foreground">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Specialization</p>
            <p className="font-medium text-sm">AI Tools &amp; Advisory for Professionals</p>
          </div>
        </div>

        <div className="flex items-start gap-3 text-foreground">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Meeting Address</p>
            <p className="font-medium text-sm">F7, 1st Floor, Krishna Mall, Tonk Road, Jaipur (Raj)-302015</p>
          </div>
        </div>

        <div className="border-t border-border pt-4 space-y-3">
          <a 
            href="tel:+916376484217" 
            className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium">+91 6376484217</span>
          </a>

          <a 
            href="mailto:umco.info@gmail.com" 
            className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium">umco.info@gmail.com</span>
          </a>

          <a
            href="https://whatsapp.com/channel/0029Vb8BwNf6RGJFRko2qg08"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium">AI Learning Cycle Channel</span>
          </a>
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-xs text-muted-foreground mb-3">Connect with me</p>
          <div className="flex items-center gap-3">
            <a 
              href="https://www.facebook.com/share/1DEsjv9yuL/" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors group"
            >
              <Facebook className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://www.instagram.com/ca_uttam_modi?utm_source=qr&igsh=MThsNHFlYzllZmZkeg==" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors group"
            >
              <Instagram className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://www.linkedin.com/in/ca-uttam-modi-1a1223b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors group"
            >
              <Linkedin className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileCard;