import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { LucideIcon, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ServicePageProps {
  title: string;
  icon: LucideIcon;
  description: string;
  features: string[];
  whyChooseUs: { title: string; desc: string }[];
  process: { step: number; title: string; desc: string }[];
  technologies: string[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

export function ServicePage({
  title, icon: Icon, description, features, whyChooseUs, process, technologies
}: ServicePageProps) {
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
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(161,0,255,0.15) 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(195,0,255,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        {/* 3D elements */}
        <motion.div
          className="absolute top-24 right-[10%] w-24 h-24 border border-[#A100FF]/25 rounded-3xl pointer-events-none"
          animate={{ rotateZ: 360, rotateY: 180 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />
        <motion.div
          className="absolute bottom-16 left-[8%] w-14 h-14 border border-[#C300FF]/20 rounded-2xl pointer-events-none"
          animate={{ rotateZ: -360, rotateX: 180 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />
        <motion.div
          className="absolute top-40 right-[30%] w-8 h-8 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(195,0,255,0.8), rgba(161,0,255,0.3), transparent)", boxShadow: "0 0 30px rgba(161,0,255,0.5)" }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#A100FF] to-[#C300FF] flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(161,0,255,0.5)]"
            >
              <Icon className="w-8 h-8 text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
            >
              Service
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight text-white"
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/50 mb-10 leading-relaxed"
            >
              {description}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Button asChild size="lg" className="h-14 px-8 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white border-0 rounded-full hover:scale-105 transition-all shadow-[0_0_30px_rgba(161,0,255,0.4)]">
                <Link href="/contact">Start Your Project <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features + Why us */}
      <section className="py-24 bg-[#080808]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="mb-8"
              >
                <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-4">
                  What We Offer
                </div>
                <h2 className="text-3xl font-black text-white">Everything you need</h2>
              </motion.div>
              <div className="space-y-3">
                {features.map((feature, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-4 p-4 bg-white/[0.03] border border-white/8 rounded-2xl hover:border-purple-800/40 transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C300FF] shrink-0 mt-0.5" />
                    <p className="text-gray-300 text-sm leading-relaxed">{feature}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="mb-8"
              >
                <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-4">
                  Why Choose Us
                </div>
                <h2 className="text-3xl font-black text-white">The TCG advantage</h2>
              </motion.div>
              <div className="space-y-6">
                {whyChooseUs.map((item, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                    className="border-l-2 border-[#A100FF]/50 pl-6 hover:border-[#C300FF] transition-colors"
                  >
                    <h3 className="text-lg font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(161,0,255,0.04) 0%, transparent 60%)" }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              How We Work
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white">Our process</h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="relative p-6 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-purple-800/40 hover:bg-purple-950/20 transition-all"
              >
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#A100FF]/30 to-transparent mb-4">
                  0{step.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-24 bg-[#080808]">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-12"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              Stack
            </div>
            <h2 className="text-3xl font-black text-white">Technologies we use</h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, i) => (
              <motion.span key={i} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: "rgba(161,0,255,0.6)" }}
                className="px-5 py-2.5 bg-white/[0.03] border border-white/10 rounded-full font-medium text-gray-300 text-sm cursor-default transition-all"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(161,0,255,0.08) 0%, transparent 60%)" }}
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-6"
          >
            Ready to get started?
          </motion.h2>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Button asChild size="lg" className="h-14 px-10 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white border-0 rounded-full hover:scale-105 transition-all shadow-[0_0_40px_rgba(161,0,255,0.4)]">
              <Link href="/contact">Contact Us Now <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
