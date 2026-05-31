import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface HolographicCardProps {
  children: React.ReactNode;
  className?: string;
}

export function HolographicCard({ children, className = "" }: HolographicCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, shine: 0
  });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setStyle({
      rotateX: (0.5 - y) * 20,
      rotateY: (x - 0.5) * 20,
      glowX: x * 100,
      glowY: y * 100,
      shine: 1,
    });
  };

  const handleLeave = () => {
    setStyle({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, shine: 0 });
  };

  return (
    <div ref={ref} className={`relative ${className}`} style={{ perspective: "800px" }}
      onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <motion.div
        animate={{ rotateX: style.rotateX, rotateY: style.rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full rounded-[inherit]"
      >
        {/* Holographic shimmer */}
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300"
          style={{
            opacity: style.shine * 0.5,
            background: `radial-gradient(circle at ${style.glowX}% ${style.glowY}%, 
              rgba(161,0,255,0.5) 0%, 
              rgba(195,0,255,0.3) 20%, 
              rgba(100,0,180,0.1) 50%, 
              transparent 70%)`,
          }}
        />
        {/* Rainbow foil effect */}
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 mix-blend-overlay"
          style={{
            opacity: style.shine * 0.3,
            background: `linear-gradient(${style.rotateY * 3 + 135}deg, 
              rgba(255,0,255,0.4) 0%, 
              rgba(0,255,255,0.4) 25%, 
              rgba(255,255,0,0.4) 50%, 
              rgba(0,255,0,0.4) 75%, 
              rgba(255,0,255,0.4) 100%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}
