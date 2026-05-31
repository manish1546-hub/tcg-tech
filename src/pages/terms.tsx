import { PageWrapper } from "@/components/layout/PageWrapper";
import { motion } from "framer-motion";

const sections = [
  {
    num: "01",
    title: "Use of Services",
    text: "By engaging TCG Technology for web development, app development, digital marketing, or other related services, you agree to these terms. We strive to deliver high-quality work according to agreed specifications and project scope."
  },
  {
    num: "02",
    title: "Intellectual Property",
    text: "Upon full payment, the client owns the final deliverables (website, code, assets). TCG Technology retains the right to display the completed work in our portfolio unless a Non-Disclosure Agreement (NDA) is signed by both parties."
  },
  {
    num: "03",
    title: "Privacy & Data",
    text: "We respect your privacy and protect your data. Any information shared with us during the project lifecycle is kept confidential and used solely for the purpose of completing the project. We do not sell or share your data with third parties."
  },
  {
    num: "04",
    title: "Liability",
    text: "TCG Technology is not liable for any indirect, special, or consequential damages arising from the use of our services or products delivered. Our liability is limited to the value of the project contracted."
  },
  {
    num: "05",
    title: "Governing Law",
    text: "These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Tamil Nadu, India. Both parties agree to resolve disputes through good-faith negotiation first."
  },
];

export default function Terms() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(161,0,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(161,0,255,0.08) 0%, transparent 70%)" }}
        />
        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Legal
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black mb-6 tracking-tight"
          >
            Terms &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">Conditions</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-500 text-sm"
          >
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-[#080808]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-4">
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className="group p-8 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-purple-800/40 hover:bg-purple-950/10 transition-all"
              >
                <div className="flex gap-6 items-start">
                  <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#A100FF]/40 to-transparent shrink-0 w-12">
                    {section.num}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-[#C300FF] transition-colors">{section.title}</h2>
                    <p className="text-gray-400 leading-relaxed">{section.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
