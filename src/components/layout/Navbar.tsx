import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import logoImg from "@assets/logo.jpeg";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { 
    name: "Services", 
    href: "#",
    subLinks: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "App Development", href: "/services/app-development" },
      { name: "E-Commerce", href: "/services/ecommerce" },
      { name: "System Software", href: "/services/system-software" },
      { name: "SEO & Marketing", href: "/services/seo-digital-marketing" },
      { name: "AI Chatbot", href: "/services/ai-chatbot-development" },
    ]
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-2xl border-b border-purple-900/40 shadow-[0_4px_30px_rgba(161,0,255,0.1)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-[#A100FF] to-[#C300FF] opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300" />
            <img
              src={logoImg}
              alt="TCG Technology Logo"
              className="w-10 h-10 object-contain relative z-10"
              style={{ borderRadius: "10px" }}
            />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            TCG <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">Technology</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => link.subLinks && setActiveDropdown(link.name)}
              onMouseLeave={() => link.subLinks && setActiveDropdown(null)}
            >
              {link.subLinks ? (
                <div className="flex items-center gap-1 cursor-pointer text-sm font-medium text-gray-300 hover:text-[#C300FF] transition-colors py-2">
                  {link.name} <ChevronDown className="w-4 h-4" />
                </div>
              ) : (
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors py-2 ${
                    location === link.href
                      ? "text-[#C300FF]"
                      : "text-gray-300 hover:text-[#C300FF]"
                  }`}
                >
                  {link.name}
                </Link>
              )}

              {link.subLinks && (
                <AnimatePresence>
                  {activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-64 pt-2"
                    >
                      <div className="bg-[#0D0D0D] border border-purple-900/40 shadow-[0_8px_32px_rgba(161,0,255,0.15)] rounded-2xl p-2 flex flex-col gap-1 backdrop-blur-xl">
                        {link.subLinks.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="px-4 py-2.5 text-sm rounded-xl hover:bg-purple-900/30 transition-colors text-gray-300 hover:text-white"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="bg-gradient-to-r from-[#A100FF] to-[#C300FF] hover:opacity-90 text-white rounded-full px-6 transition-all duration-300 hover:scale-105 border-0 shadow-[0_0_20px_rgba(161,0,255,0.4)]">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-gray-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A0A0A] border-b border-purple-900/30 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col space-y-2">
                  {link.subLinks ? (
                    <>
                      <div className="font-semibold text-white px-2">{link.name}</div>
                      <div className="flex flex-col pl-4 space-y-2 border-l-2 border-purple-900/40 ml-2">
                        {link.subLinks.map((sub) => (
                          <Link key={sub.name} href={sub.href} className="text-gray-400 hover:text-[#C300FF]">
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Link href={link.href} className="font-semibold text-white px-2 hover:text-[#C300FF]">
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-purple-900/30">
                <Button asChild className="w-full bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white rounded-full">
                  <Link href="/contact">Get Started</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
