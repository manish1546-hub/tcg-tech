import { Link } from "wouter";
import { Twitter, Linkedin, Instagram } from "lucide-react";
import logoImg from "@assets/logo.jpeg";

export function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-purple-900/30 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#A100FF] rounded-full blur-[180px] opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#C300FF] rounded-full blur-[160px] opacity-5 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              <img
                src={logoImg}
                alt="TCG Technology"
                className="w-10 h-10 object-contain"
                style={{ borderRadius: "10px" }}
              />
              <span className="text-lg font-bold text-white">
                TCG <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">Technology</span>
              </span>
            </Link>
            <p className="text-gray-500 mb-6 max-w-xs text-sm leading-relaxed">
              Innovation. Integration. Evolution. Transforming businesses into national digital presences.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#A100FF] hover:border-[#A100FF] hover:text-white transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#A100FF] hover:border-[#A100FF] hover:text-white transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#A100FF] hover:border-[#A100FF] hover:text-white transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map(({ label, href }) => (
                <li key={href}><Link href={href} className="text-gray-500 hover:text-[#C300FF] transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm tracking-widest uppercase">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Web Development", href: "/services/web-development" },
                { label: "App Development", href: "/services/app-development" },
                { label: "E-Commerce", href: "/services/ecommerce" },
                { label: "System Software", href: "/services/system-software" },
                { label: "AI Chatbot", href: "/services/ai-chatbot-development" },
                { label: "SEO & Marketing", href: "/services/seo-digital-marketing" },
              ].map(({ label, href }) => (
                <li key={href}><Link href={href} className="text-gray-500 hover:text-[#C300FF] transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm tracking-widest uppercase">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="mailto:contact@tcgtech.in" className="hover:text-[#C300FF] transition-colors">contact@tcgtech.in</a></li>
              <li><a href="tel:+919791962802" className="hover:text-[#C300FF] transition-colors">+91 9791962802</a></li>
              <li>Tamil Nadu, India</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="TCG" className="w-5 h-5 object-contain opacity-50" style={{ borderRadius: "4px" }} />
            <p>© 2025 TCG Technology. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-[#C300FF] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#C300FF] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
