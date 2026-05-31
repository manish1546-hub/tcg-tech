import { PageWrapper } from "@/components/layout/PageWrapper";
import { ArrowUpRight, Globe, Megaphone } from "lucide-react";
import { motion } from "framer-motion";
import { HolographicCard } from "@/components/ui/HolographicCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { NeonBorder } from "@/components/ui/NeonBorder";
import { ParticleField } from "@/components/ui/ParticleField";

const webClients = [
  { name: "Adhirasam", url: "adhirasam.in", desc: "Traditional sweets & snacks delivered to your doorstep", img: "/Images/adhirasam.png", tag: "E-Commerce" },
  { name: "Pugazh Overseas", url: "pugazhoverseas.in", desc: "Global export and import solutions", img: "/Images/pugazh.png", tag: "Corporate" },
  { name: "Mali Enterprises", url: "malienterprises.in", desc: "Industrial and engineering services", img: "/Images/mali.png", tag: "Industrial" },
  { name: "Knitinfo", url: "knitinfo.in", desc: "Textile industry insights and digital solutions", img: "/Images/knitinfo.png", tag: "Hybrid App" },
  { name: "Kaumara Dental", url: "kaumaradental.com", desc: "Advanced dental care and healthcare services", img: "/Images/kaumara.jpeg", tag: "Healthcare" },
  { name: "Manjunath Enterprises", url: "manjunathenterprises.in", desc: "Comprehensive business solutions", img: "/Images/manjunath.png", tag: "Corporate" },
  { name: "Metro Fire Safe", url: "metrosafe.in", desc: "Fire safety equipment and solutions", img: "/Images/metrosafe.png", tag: "Safety" },
  { name: "Trek India", url: "trekindia.co", desc: "Adventure trekking and outdoor experiences", img: "/Images/trekindia.png", tag: "Travel" },
];

const marketingClients = [
  { name: "Trek India", desc: "Adventure trekking and outdoor experiences", img: "/Images/trekindia.png", stat: "3x Growth" },
  { name: "Pugazh Overseas", desc: "Digital presence for global trade", img: "/Images/pugazh.png", stat: "5x Reach" },
  { name: "Metro Fire Safe", desc: "Fire safety equipment and solutions", img: "/Images/metrosafe.png", stat: "2x Leads" },
];

export default function Portfolio() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[#030303] min-h-[50vh] flex items-center">
        <ParticleField count={40} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "linear-gradient(rgba(161,0,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(161,0,255,0.12) 0%, transparent 70%)" }}
        />

        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Our Work
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">Portfolio</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-white/50"
          >
            Digital transformations we've delivered for forward-thinking brands across India.
          </motion.p>
        </div>
      </section>

      {/* Web Development */}
      <section className="py-24 bg-[#080808]">
        <div className="container mx-auto px-4">
          <ScrollReveal className="flex items-center gap-6 mb-16">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C300FF] mb-2 flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" /> Category 01
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">Web Development</h2>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-purple-800/50 to-transparent" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {webClients.map((client, i) => (
              <ScrollReveal key={i} delay={i * 0.07} direction="up">
                <HolographicCard className="h-full">
                  <a
                    href={`https://${client.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative bg-white/[0.03] border border-white/8 rounded-3xl p-6 hover:border-purple-700/50 hover:bg-purple-950/20 transition-all duration-300 overflow-hidden flex flex-col h-full"
                  >
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#A100FF] to-[#C300FF] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-purple-900/30 border border-purple-800/30 text-[10px] font-bold text-[#C300FF] uppercase tracking-wider">
                      {client.tag}
                    </div>
                    <div className="flex items-center gap-3 mb-5 mt-4">
                      <NeonBorder className="rounded-[14px]" animate={false}>
                        <div className="w-12 h-12 rounded-[14px] bg-white/10 flex items-center justify-center overflow-hidden border border-white/10">
                          <img src={client.img} alt={client.name}
                            className="w-full h-full object-contain p-1 grayscale group-hover:grayscale-0 transition-all duration-300"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                          />
                        </div>
                      </NeonBorder>
                      <h3 className="text-base font-bold text-white group-hover:text-[#C300FF] transition-colors leading-tight">{client.name}</h3>
                    </div>
                    <p className="text-gray-500 text-sm mb-6 flex-1 leading-relaxed">{client.desc}</p>
                    <div className="flex items-center justify-between text-xs text-gray-600 group-hover:text-gray-400 transition-colors border-t border-white/5 pt-4 mt-auto">
                      <span className="truncate">{client.url}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 ml-2 group-hover:text-[#C300FF] transition-colors" />
                    </div>
                  </a>
                </HolographicCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Marketing */}
      <section className="py-24 bg-[#050505]">
        <div className="container mx-auto px-4">
          <ScrollReveal className="flex items-center gap-6 mb-16">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#C300FF] mb-2 flex items-center gap-2">
                <Megaphone className="w-3.5 h-3.5" /> Category 02
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white">Digital Marketing</h2>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-purple-800/50 to-transparent" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketingClients.map((client, i) => (
              <ScrollReveal key={i} delay={i * 0.12} direction="scale">
                <div className="relative p-8 rounded-3xl border border-purple-900/30 bg-gradient-to-br from-purple-950/30 to-[#0D0D0D] overflow-hidden group h-full hover:border-[#A100FF]/40 transition-all duration-300">
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#A100FF]/20 border border-[#A100FF]/30 text-[#C300FF] text-xs font-bold tracking-wider">
                    {client.stat}
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ background: "radial-gradient(circle at 50% 0%, rgba(161,0,255,0.08), transparent 60%)" }}
                  />
                  <div className="flex items-center gap-4 mb-5 mt-6">
                    <div className="w-14 h-14 rounded-[14px] bg-white/10 border border-white/10 flex items-center justify-center overflow-hidden">
                      <img src={client.img} alt={client.name} className="w-full h-full object-contain p-1.5"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    </div>
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">{client.name}</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{client.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
