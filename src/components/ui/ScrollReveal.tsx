import { motion } from "framer-motion";
import { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "none";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const dirMap: Record<Direction, object> = {
  up:    { opacity: 0, y: 40 },
  down:  { opacity: 0, y: -40 },
  left:  { opacity: 0, x: 60 },
  right: { opacity: 0, x: -60 },
  scale: { opacity: 0, scale: 0.85 },
  none:  { opacity: 0 },
};

export function ScrollReveal({
  children, direction = "up", delay = 0, duration = 0.6, className = "", once = true
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={dirMap[direction]}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, margin: "-50px" }}
      transition={{ duration, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
