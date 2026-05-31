import { motion } from "framer-motion";

interface NeonBorderProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
  animate?: boolean;
}

export function NeonBorder({ children, className = "", color = "#A100FF", animate = true }: NeonBorderProps) {
  return (
    <div className={`relative ${className}`}>
      {animate && (
        <>
          <motion.div
            className="absolute inset-0 rounded-[inherit] pointer-events-none"
            style={{
              background: `conic-gradient(from 0deg, transparent 0%, ${color} 25%, transparent 50%, ${color} 75%, transparent 100%)`,
              padding: "1px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <div
            className="absolute inset-0 rounded-[inherit] pointer-events-none opacity-30"
            style={{ boxShadow: `0 0 20px ${color}, 0 0 40px ${color}40` }}
          />
        </>
      )}
      {children}
    </div>
  );
}
