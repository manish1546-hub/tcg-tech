import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Target, Eye, Zap, Shield, Users, Star, Lightbulb, Award } from "lucide-react";
import logoImg from "@assets/logo.jpeg";

const FloatingOrb = ({ style }: { style?: React.CSSProperties }) => (
  <div className="absolute rounded-full pointer-events-none" style={style} />
);

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "We constantly push boundaries and embrace emerging technologies." },
  { icon: Shield, title: "Quality", desc: "Every line of code, every pixel — crafted with uncompromising standards." },
  { icon: Users, title: "Client Focus", desc: "Your success is our success. We build lasting partnerships." },
  { icon: Zap, title: "Agility", desc: "Fast iterations, quick pivots, always ahead of the curve." },
  { icon: Eye, title: "Transparency", desc: "Open communication and clear milestones at every step." },
  { icon: Award, title: "Excellence", desc: "We don't stop until the work is extraordinary." },
];

const techStack = [
  "React", "Next.js", "Node.js", "Flutter", "Python",
  "TypeScript", "PostgreSQL", "MongoDB", "AWS", "Firebase",
  "Supabase", "TailwindCSS", "GraphQL", "Docker",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

export default function About() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-40 pb-28 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(161,0,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        <FloatingOrb style={{ width: 500, height: 500, top: "-100px", left: "-100px", background: "radial-gradient(circle, rgba(161,0,255,0.15) 0%, transparent 70%)" }} />
        <FloatingOrb style={{ width: 400, height: 400, bottom: "-80px", right: "5%", background: "radial-gradient(circle, rgba(195,0,255,0.12) 0%, transparent 70%)" }} />

        {/* 3D floating shapes */}
        <motion.div
          className="absolute top-20 right-[15%] w-20 h-20 border border-[#A100FF]/30 rounded-2xl pointer-events-none"
          animate={{ rotateZ: 360, rotateY: 180 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />
        <motion.div
          className="absolute bottom-20 left-[10%] w-14 h-14 border border-[#C300FF]/25 rounded-xl pointer-events-none"
          animate={{ rotateZ: -360, rotateX: 180 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />
        <motion.div
          className="absolute top-32 left-[25%] w-8 h-8 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle at 35% 35%, rgba(195,0,255,0.7), rgba(161,0,255,0.3) 50%, transparent)", boxShadow: "0 0 30px rgba(161,0,255,0.4)" }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <img src={logoImg} alt="TCG Technology" className="w-16 h-16 object-contain" style={{ borderRadius: "10px" }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            About Us
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">TCG Technology</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/50 leading-relaxed"
          >
            We are a team of passionate technologists building the digital backbone for forward-thinking enterprises across India and beyond.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#080808] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#A100FF]/3 via-transparent to-[#C300FF]/3 pointer-events-none" />
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Target, label: "Our Mission", text: "To democratize enterprise-grade technology for businesses of all sizes — transforming traditional operations into scalable digital experiences that compete nationally and globally.", color: "from-[#A100FF]/20 to-transparent" },
              { icon: Eye, label: "Our Vision", text: "To be the most trusted technology partner in India, known for relentless innovation, uncompromised quality, and a proven track record of making businesses grow.", color: "from-[#C300FF]/20 to-transparent" },
            ].map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className={`relative p-8 rounded-3xl border border-purple-900/30 bg-gradient-to-br ${item.color} bg-[#0D0D0D] overflow-hidden group`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(161,0,255,0.08), transparent 60%)" }}
                />
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A100FF] to-[#C300FF] flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{item.label}</h3>
                <p className="text-gray-400 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-purple-800/50 to-transparent" />
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              Our Values
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">What drives us</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {values.map((val, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                viewport={{ once: true }}
                whileHover={{ y: -4, borderColor: "rgba(161,0,255,0.5)" }}
                className="p-6 rounded-3xl bg-white/[0.03] border border-white/8 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-900/30 border border-purple-800/30 flex items-center justify-center mb-4 text-[#C300FF] group-hover:bg-purple-900/50 transition-colors">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white mb-2">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 bg-[#080808]">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              Tech Stack
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Technologies we master</h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: "rgba(161,0,255,0.6)" }}
                className="px-5 py-2.5 bg-white/[0.03] border border-white/10 rounded-full font-medium text-gray-300 text-sm cursor-default transition-all duration-200"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(161,0,255,0.1) 0%, transparent 70%)" }}
          />
        </div>
        <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-6 text-white"
          >
            Ready to transform<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">your business?</span>
          </motion.h2>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Button asChild size="lg" className="h-14 px-10 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white border-0 rounded-full hover:scale-105 transition-all shadow-[0_0_40px_rgba(161,0,255,0.4)]">
              <Link href="/contact">Get in touch</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
