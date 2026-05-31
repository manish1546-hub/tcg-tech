import { useState, useEffect } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
  trigger?: boolean;
}

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*";

export function GlitchText({ text, className = "", trigger = false }: GlitchTextProps) {
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    if (!trigger) return;
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayed(
        text.split("").map((char, i) => {
          if (char === " ") return " ";
          if (i < iteration) return text[i];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 0.5;
    }, 40);
    return () => clearInterval(interval);
  }, [trigger, text]);

  return <span className={className}>{displayed}</span>;
}

export function GlitchHover({ text, className = "" }: { text: string; className?: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <GlitchText text={text} trigger={hovered} />
    </span>
  );
}
