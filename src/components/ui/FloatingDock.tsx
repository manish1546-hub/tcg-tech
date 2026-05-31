import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Home, Info, Briefcase, Phone, Star, Mail } from "lucide-react";

const dockItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Info, label: "About", href: "/about" },
  { icon: Briefcase, label: "Portfolio", href: "/portfolio" },
  { icon: Star, label: "Services", href: "/services/web-development" },
  { icon: Mail, label: "Careers", href: "/careers" },
  { icon: Phone, label: "Contact", href: "/contact" },
];

export function FloatingDock() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 hidden md:flex">
      <motion.div
        className="flex items-end gap-2 px-4 py-3 rounded-2xl border border-purple-900/40 backdrop-blur-2xl"
        style={{ background: "rgba(5,5,5,0.85)", boxShadow: "0 8px 40px rgba(161,0,255,0.2), 0 0 0 1px rgba(161,0,255,0.1)" }}
      >
        {dockItems.map((item, i) => {
          const isHovered = hoveredIdx === i;
          const isNear = hoveredIdx !== null && Math.abs(hoveredIdx - i) === 1;
          const scale = isHovered ? 1.6 : isNear ? 1.25 : 1;

          return (
            <Link href={item.href} key={i}>
              <motion.div
                className="relative flex flex-col items-center"
                onHoverStart={() => setHoveredIdx(i)}
                onHoverEnd={() => setHoveredIdx(null)}
                animate={{ scale, y: isHovered ? -12 : isNear ? -6 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute -top-8 px-2 py-1 rounded-lg text-xs font-medium text-white whitespace-nowrap"
                      style={{ background: "rgba(161,0,255,0.9)", boxShadow: "0 0 10px rgba(161,0,255,0.5)" }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{
                    background: isHovered
                      ? "linear-gradient(135deg, #A100FF, #C300FF)"
                      : "rgba(161,0,255,0.1)",
                    boxShadow: isHovered ? "0 0 20px rgba(161,0,255,0.6)" : "none",
                  }}
                >
                  <item.icon className="w-5 h-5 text-white" />
                </div>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
}
