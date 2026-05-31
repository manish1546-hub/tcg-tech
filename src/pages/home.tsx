import { PageWrapper } from "@/components/layout/PageWrapper";
import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Code, Smartphone, ShoppingCart, Settings, Megaphone, Bot, Star, ChevronRight, Zap, Globe, Cpu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logoImg from "@assets/logo.jpeg";
import { Card3D } from "@/components/ui/Card3D";
import { ParticleField } from "@/components/ui/ParticleField";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { GlitchHover } from "@/components/ui/GlitchText";
import { HolographicCard } from "@/components/ui/HolographicCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NeonBorder } from "@/components/ui/NeonBorder";

// ── Floating orb ──────────────────────────────
const FloatingOrb = ({ style, size, color, delay }: { style?: React.CSSProperties; size: string; color: string; delay: number }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ width: size, height: size, background: color, filter: "blur(80px)", ...style }}
    animate={{ y: [0, -30, 0], scale: [1, 1.05, 1], opacity: [0.4, 0.6, 0.4] }}
    transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  />
);

// ── 3D Rotating ring ───────────────────────────
const Ring3D = ({ className, delay, size = 120 }: { className?: string; delay: number; size?: number }) => (
  <motion.div
    className={`absolute pointer-events-none ${className}`}
    animate={{ rotateX: [0, 360], rotateY: [0, 180] }}
    transition={{ duration: 14 + delay, repeat: Infinity, ease: "linear", delay }}
    style={{ transformStyle: "preserve-3d", perspective: "600px", width: size, height: size }}
  >
    <div className="w-full h-full rounded-full border-2 border-[#A100FF]/40"
      style={{ boxShadow: "0 0 30px rgba(161,0,255,0.2), inset 0 0 20px rgba(161,0,255,0.05)" }} />
    <div className="absolute inset-3 rounded-full border border-[#C300FF]/25" />
  </motion.div>
);

// ── Torus ──────────────────────────────────────
const TorusMesh = ({ className, delay }: { className?: string; delay: number }) => (
  <motion.div
    className={`absolute pointer-events-none ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 20 + delay, repeat: Infinity, ease: "linear" }}
  >
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
      <ellipse cx="40" cy="40" rx="35" ry="12" stroke="rgba(161,0,255,0.35)" strokeWidth="1.5" fill="none" />
      <ellipse cx="40" cy="40" rx="35" ry="12" stroke="rgba(195,0,255,0.2)" strokeWidth="0.5" fill="none"
        transform="rotate(60 40 40)" />
      <ellipse cx="40" cy="40" rx="35" ry="12" stroke="rgba(161,0,255,0.2)" strokeWidth="0.5" fill="none"
        transform="rotate(120 40 40)" />
      <circle cx="40" cy="40" r="6" fill="rgba(195,0,255,0.4)"
        style={{ filter: "drop-shadow(0 0 6px rgba(195,0,255,0.8))" }} />
    </svg>
  </motion.div>
);

// ── Animated counter ───────────────────────────
const Counter = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = end / 60;
        const t = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(t); }
          else setCount(Math.floor(start));
        }, 25);
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return <div ref={ref}>{count}{suffix}</div>;
};

// ── Data ───────────────────────────────────────
const clientLogos = [
  { name: "Mali Enterprises", img: "/Images/mali.png" },
  { name: "Manjunath Enterprises", img: "/Images/manjunath.png" },
  { name: "Adhirasam", img: "/Images/adhirasam.png" },
  { name: "Metro Fire Safety", img: "/Images/metrosafe.png" },
  { name: "Kaumara Dental", img: "/Images/kaumara.jpeg" },
  { name: "Trek India", img: "/Images/trekindia.png" },
  { name: "Knitinfo", img: "/Images/knitinfo.png" },
  { name: "Pugazh Overseas", img: "/Images/pugazh.png" },
];

const testimonials = [
  { name: "Mali Enterprises", role: "MD", img: "/Images/mali.png", text: "TCG TECH transformed our Farming Equipment business into National Digital Market. Now we are getting more sales from all over India." },
  { name: "Manjunath Enterprises", role: "Founder", img: "/Images/manjunath.png", text: "Through their Advanced Web solutions they provided a drastic increase of sales through online for our farming products." },
  { name: "அதிரசம்", role: "MD", img: "/Images/adhirasam.png", text: "TCG Tech developed a website for my homemade traditional sweets which beautifully showcases our products and has helped us reach customers across Tamil Nadu." },
  { name: "Metro Fire Safety Solutions", role: "Safety Director", img: "/Images/metrosafe.png", text: "TCG Technology's custom software solutions for fire safety products helped us to easily grow in the market." },
  { name: "Kaumara Dental Clinic", role: "Dr. Niddhish Krishna", img: "/Images/kaumara.jpeg", text: "Their web development team delivered an outstanding website that perfectly represents our brand. The user experience is exceptional." },
  { name: "Trek India", role: "Founder", img: "/Images/trekindia.png", text: "Their technical team guided us in the digital marketing pathway to gain more trekkers and travelers from all over India." },
  { name: "Knitinfo", role: "MD", img: "/Images/knitinfo.png", text: "TCG TECH technical team is very good with full of young blood and their dedication is huge. They built me a Hybrid Web App that is awesome." },
  { name: "Pugazh Overseas", role: "Director", img: "/Images/pugazh.png", text: "We are satisfied with the TCG team's work. They delivered our requirements and fulfilled them completely." },
];

const services = [
  { icon: Code, title: "Web Development", desc: "Modern, responsive, and scalable web applications built for performance and conversion.", href: "/services/web-development", span: "md:col-span-2", featured: true, tag: "Most Popular" },
  { icon: Smartphone, title: "App Development", desc: "Native & cross-platform mobile experiences.", href: "/services/app-development", span: "md:col-span-1", featured: false },
  { icon: ShoppingCart, title: "E-Commerce", desc: "High-conversion online stores with seamless UX.", href: "/services/ecommerce", span: "md:col-span-1", featured: false },
  { icon: Bot, title: "AI Chatbot", desc: "Intelligent automated customer support.", href: "/services/ai-chatbot-development", span: "md:col-span-1", featured: false, tag: "Trending" },
  { icon: Settings, title: "System Software", desc: "Custom business management tools.", href: "/services/system-software", span: "md:col-span-1", featured: false },
  { icon: Megaphone, title: "SEO & Digital Marketing", desc: "Data-driven growth strategies that put your brand in front of millions.", href: "/services/seo-digital-marketing", span: "md:col-span-3", featured: true },
];

const techPills = ["React", "Next.js", "Node.js", "Flutter", "Python", "TypeScript", "PostgreSQL", "AWS", "Firebase", "Supabase", "TailwindCSS", "Docker"];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -80]);

  return (
    <PageWrapper>
      {/* ── HERO ──────────────────────────────── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#030303]">
        {/* Particle canvas */}
        <ParticleField count={70} />

        {/* Grid background */}
        <div className="absolute inset-0 z-0"
          style={{
            backgroundImage: "linear-gradient(rgba(161,0,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.05) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />

        {/* Gradient vignette */}
        <div className="absolute inset-0 z-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 0%, #030303 100%)" }}
        />

        {/* Ambient orbs */}
        <FloatingOrb size="700px" color="radial-gradient(circle, #A100FF 0%, transparent 70%)" style={{ top: "5%", left: "-5%", opacity: 0.2 }} delay={0} />
        <FloatingOrb size="500px" color="radial-gradient(circle, #C300FF 0%, transparent 70%)" style={{ top: "20%", right: "-5%", opacity: 0.15 }} delay={2} />
        <FloatingOrb size="400px" color="radial-gradient(circle, #7000BB 0%, transparent 70%)" style={{ bottom: "5%", left: "25%", opacity: 0.25 }} delay={4} />

        {/* 3D decorative elements */}
        <Ring3D className="top-[12%] right-[12%]" delay={0} size={140} />
        <Ring3D className="top-[60%] left-[5%]" delay={3} size={80} />
        <Ring3D className="bottom-[18%] right-[20%]" delay={1.5} size={60} />
        <TorusMesh className="top-[30%] left-[15%]" delay={0} />
        <TorusMesh className="bottom-[25%] right-[10%]" delay={2} />

        {/* Floating cubes */}
        <motion.div
          className="absolute top-[22%] right-[8%] w-16 h-16 border border-[#A100FF]/30 pointer-events-none"
          animate={{ rotateZ: 360, rotateY: 180 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "500px" }}
        />
        <motion.div
          className="absolute bottom-[22%] left-[10%] w-10 h-10 border border-[#C300FF]/25 pointer-events-none"
          animate={{ rotateZ: -360, rotateX: 180 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="container mx-auto px-4 z-10 text-center flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <NeonBorder className="rounded-full">
              <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md">
                <img src={logoImg} alt="TCG" className="w-5 h-5 object-contain rounded" />
                <span className="text-sm font-medium tracking-wide text-gray-300">TCG Technology — Building the future of digital</span>
                <span className="w-2 h-2 rounded-full bg-[#A100FF] animate-pulse" />
              </div>
            </NeonBorder>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-[8rem] font-black tracking-tighter leading-[0.92] mb-6 max-w-5xl text-white"
          >
            Innovation.<br />Integration.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] via-[#C300FF] to-[#E800FF]">
              Evolution.
            </span>
          </motion.h1>

          {/* Typewriter sub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-white/40 max-w-2xl mb-12 font-light leading-relaxed"
          >
            We build{" "}
            <TypewriterText
              words={["blazing-fast web apps", "AI-powered chatbots", "e-commerce stores", "mobile experiences", "digital brands"]}
              className="text-white/80 font-medium"
            />
            {" "}for India's boldest businesses.
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <MagneticButton>
              <Link href="/contact">
                <button className="group relative h-14 px-10 text-base bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white border-0 rounded-full overflow-hidden font-semibold transition-all duration-300"
                  style={{ boxShadow: "0 0 40px rgba(161,0,255,0.5)" }}>
                  <span className="relative z-10 flex items-center gap-2">
                    Start Your Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                </button>
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link href="/portfolio">
                <button className="h-14 px-10 text-base bg-white/5 border border-white/15 hover:bg-white/10 text-white backdrop-blur-md transition-all duration-300 rounded-full font-semibold hover:border-[#A100FF]/50"
                  style={{ boxShadow: "0 0 0 0 rgba(161,0,255,0)" }}>
                  View Our Work
                </button>
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Tech pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-2 mt-14 max-w-2xl"
          >
            {techPills.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0 + i * 0.05 }}
                className="px-3 py-1 rounded-full text-xs font-medium text-gray-500 border border-white/8 bg-white/[0.03] hover:text-[#C300FF] hover:border-[#A100FF]/40 transition-colors cursor-default"
              >
                {t}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-3 bg-gradient-to-b from-[#A100FF] to-transparent rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS ─────────────────────────────── */}
      <section className="py-24 bg-[#080808] border-y border-purple-900/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#A100FF]/5 via-transparent to-[#C300FF]/5 pointer-events-none" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projects Delivered", end: 50, suffix: "+", icon: Globe },
              { label: "Active Clients", end: 30, suffix: "+", icon: Star },
              { label: "Years Experience", end: 5, suffix: "+", icon: Zap },
              { label: "Client Satisfaction", end: 100, suffix: "%", icon: Cpu },
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction="up">
                <Card3D className="p-6 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-[#A100FF]/30 text-center group">
                  <div className="w-10 h-10 rounded-2xl bg-purple-900/30 border border-purple-800/40 flex items-center justify-center mx-auto mb-4 text-[#C300FF]">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF] mb-2">
                    <Counter end={stat.end} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES BENTO ─────────────────────── */}
      <section className="py-28 bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <ScrollReveal className="mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              What We Do
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-white">
              End-to-end digital<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">solutions</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl">Crafted with precision, built for scale, delivered with quality.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {services.map((service, i) => (
              <Link key={i} href={service.href}>
                <ScrollReveal delay={i * 0.07} direction="up">
                  <Card3D
                    className={`group relative p-8 rounded-3xl border transition-all duration-300 cursor-pointer h-full overflow-hidden ${service.span} ${
                      service.featured
                        ? "bg-gradient-to-br from-purple-950/40 to-black border-purple-800/40 hover:border-[#A100FF]/70"
                        : "bg-white/[0.03] border-white/8 hover:border-[#A100FF]/40 hover:bg-purple-950/20"
                    }`}
                  >
                    {service.featured && (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#A100FF]/5 to-transparent pointer-events-none rounded-[inherit]" />
                    )}
                    {service.tag && (
                      <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#A100FF]/20 border border-[#A100FF]/40 text-[#C300FF] text-[10px] font-bold tracking-widest uppercase">
                        {service.tag}
                      </span>
                    )}
                    <div className="w-12 h-12 rounded-2xl bg-purple-900/30 border border-purple-800/40 flex items-center justify-center mb-6 text-[#C300FF] group-hover:scale-110 group-hover:bg-purple-900/50 transition-all relative z-10"
                      style={{ boxShadow: "0 0 0 0 rgba(161,0,255,0)" }}>
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 flex items-center justify-between text-white relative z-10">
                      <GlitchHover text={service.title} />
                      <ChevronRight className="w-5 h-5 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C300FF]" />
                    </h3>
                    <p className="text-gray-500 relative z-10">{service.desc}</p>
                  </Card3D>
                </ScrollReveal>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT LOGOS MARQUEE ─────────────────── */}
      <section className="py-16 overflow-hidden bg-[#060606] border-y border-purple-900/20">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-600 mb-12">
          Trusted by forward-thinking companies
        </p>
        <div className="relative">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...clientLogos, ...clientLogos].map((client, i) => (
              <div key={i} className="flex items-center gap-3 shrink-0 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-purple-800/40 transition-colors group cursor-default min-w-[180px]">
                <img
                  src={client.img} alt={client.name}
                  className="w-10 h-10 object-contain rounded-[10px] grayscale group-hover:grayscale-0 transition-all duration-300 bg-white/10 p-1"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                <span className="text-sm font-semibold text-gray-500 group-hover:text-gray-300 transition-colors truncate">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOLOGRAPHIC TESTIMONIALS ─────────────── */}
      <section className="py-28 bg-[#080808]">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              Client Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
              What our clients say
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">Real results from real businesses we have transformed.</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.07} direction="up">
                <HolographicCard
                  className="p-6 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-purple-800/40 transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, k) => <Star key={k} className="w-3.5 h-3.5 fill-[#C300FF] text-[#C300FF]" />)}
                    </div>
                    <p className="text-gray-400 mb-6 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">&ldquo;{t.text}&rdquo;</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.img} alt={t.name}
                      className="w-9 h-9 rounded-[10px] object-contain bg-white/10 p-1"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                    <div>
                      <div className="font-semibold text-sm text-white">{t.name}</div>
                      <div className="text-xs text-gray-600">{t.role}</div>
                    </div>
                  </div>
                </HolographicCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US — BENTO FEATURE GRID ───── */}
      <section className="py-28 bg-[#060606] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(rgba(161,0,255,0.06) 1px, transparent 1px)", backgroundSize: "30px 30px" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal className="mb-16 text-center">
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              Why TCG
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
              Built different,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">delivered better.</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Speed First", desc: "From kickoff to launch in record time. We move fast without breaking things.", icon: Zap, big: true },
              { title: "AI-Powered", desc: "We integrate cutting-edge AI into every solution.", icon: Cpu, big: false },
              { title: "Tamil Nadu Roots, National Reach", desc: "India-based team with a pan-India client base.", icon: Globe, big: false },
              { title: "Full-Stack Expertise", desc: "Design, dev, deployment — all in-house. No hand-offs, no miscommunication.", icon: Code, big: false },
              { title: "Transparent Pricing", desc: "No hidden costs. You know exactly what you're paying for.", icon: Star, big: false },
              { title: "Post-Launch Support", desc: "We don't disappear after go-live. Your growth is ongoing.", icon: ArrowRight, big: true },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08} direction={i % 2 === 0 ? "left" : "right"}>
                <Card3D
                  className={`p-8 rounded-3xl border border-white/8 hover:border-[#A100FF]/40 transition-all duration-300 group h-full ${
                    item.big ? "bg-gradient-to-br from-purple-950/30 to-black" : "bg-white/[0.03]"
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-900/30 border border-purple-800/40 flex items-center justify-center mb-6 text-[#C300FF] group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="py-32 relative overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(161,0,255,0.1) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.1, 1], rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <Ring3D className="top-10 right-24" delay={0} size={160} />
          <Ring3D className="bottom-10 left-24" delay={2} size={100} />
          <TorusMesh className="top-20 left-48" delay={1} />
          <TorusMesh className="bottom-16 right-48" delay={2.5} />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal direction="scale">
            <motion.img src={logoImg} alt="TCG"
              className="w-16 h-16 object-contain mx-auto mb-10"
              style={{ borderRadius: "14px", boxShadow: "0 0 40px rgba(161,0,255,0.5)" }}
              animate={{ boxShadow: ["0 0 30px rgba(161,0,255,0.4)", "0 0 60px rgba(195,0,255,0.6)", "0 0 30px rgba(161,0,255,0.4)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <h2 className="text-5xl md:text-7xl font-black mb-6 text-white leading-tight">
              Ready to go<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">digital?</span>
            </h2>
            <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
              Let's build something extraordinary together. Book a free consultation call with our team.
            </p>
            <MagneticButton className="inline-block">
              <Link href="/contact">
                <button
                  className="h-16 px-14 text-lg bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white rounded-full font-bold transition-all duration-300 hover:scale-105"
                  style={{ boxShadow: "0 0 60px rgba(161,0,255,0.5)" }}
                >
                  Contact Us Now <ArrowRight className="inline ml-2 w-5 h-5" />
                </button>
              </Link>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />
    </PageWrapper>
  );
}
