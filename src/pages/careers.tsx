import { PageWrapper } from "@/components/layout/PageWrapper";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Briefcase, MapPin, Clock, Rocket, Zap, TrendingUp, Globe } from "lucide-react";
import { motion } from "framer-motion";

interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  description: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

export default function Careers() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      if (!supabase) { setLoading(false); return; }
      try {
        const { data, error } = await supabase.from('job_postings').select('*').order('created_at', { ascending: false });
        if (!error && data) setJobs(data);
      } catch { } finally { setLoading(false); }
    }
    fetchJobs();
  }, []);

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(161,0,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(161,0,255,0.12) 0%, transparent 70%)" }}
        />
        {/* 3D elements */}
        <motion.div
          className="absolute top-20 right-[10%] w-24 h-24 border border-[#A100FF]/25 rounded-3xl pointer-events-none"
          animate={{ rotateZ: 360, rotateY: 180 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />
        <motion.div
          className="absolute bottom-16 left-[8%] w-10 h-10 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle at 35% 35%, rgba(195,0,255,0.7), rgba(161,0,255,0.3), transparent)", boxShadow: "0 0 25px rgba(161,0,255,0.4)" }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Join Us
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
          >
            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">future</span><br />with us
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-white/50"
          >
            Join a team of passionate innovators transforming India's digital landscape.
          </motion.p>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-[#080808]">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-12"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-4">
              Open Roles
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white">Current Openings</h2>
          </motion.div>

          {loading ? (
            <div className="space-y-4">
              {[1,2,3].map(i => (
                <div key={i} className="h-28 rounded-3xl bg-white/[0.03] border border-white/8 animate-pulse" />
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <div className="space-y-4">
              {jobs.map((job, i) => (
                <motion.div key={job.id} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                  whileHover={{ y: -2 }}
                  className="group p-6 bg-white/[0.03] rounded-3xl border border-white/8 hover:border-purple-700/50 hover:bg-purple-950/20 transition-all flex flex-col md:flex-row gap-6 justify-between items-start md:items-center"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-[#C300FF] transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {job.type}</span>
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-2">{job.description}</p>
                  </div>
                  <Button asChild className="shrink-0 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white rounded-full border-0 shadow-[0_0_20px_rgba(161,0,255,0.3)]">
                    <Link href={`/careers/apply?position=${encodeURIComponent(job.title)}`}>Apply Now</Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-center py-20 bg-white/[0.02] rounded-3xl border border-white/8"
            >
              <div className="w-16 h-16 rounded-2xl bg-purple-900/30 border border-purple-800/30 flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-8 h-8 text-[#C300FF]" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">No open positions right now</h3>
              <p className="text-gray-500 mb-6">Check back soon or send us an open application via our contact page.</p>
              <Button asChild variant="outline" className="border-purple-800/40 text-white hover:bg-purple-900/20 rounded-full">
                <Link href="/contact">Send Open Application</Link>
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-24 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(161,0,255,0.05) 0%, transparent 60%)" }}
        />
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6">
              Culture
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Why work with us?</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Rocket, title: "Young Team", desc: "Vibrant culture full of fresh ideas and high energy that moves fast." },
              { icon: Zap, title: "Innovation First", desc: "We constantly experiment with the latest technologies." },
              { icon: TrendingUp, title: "Rapid Growth", desc: "Fast-track your career with hands-on responsibilities." },
              { icon: Globe, title: "Remote Friendly", desc: "Flexible working hours and locations that suit your lifestyle." },
            ].map((item, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-3xl bg-white/[0.03] border border-white/8 hover:border-purple-700/40 hover:bg-purple-950/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-purple-900/30 border border-purple-800/30 flex items-center justify-center text-[#C300FF] mb-5 group-hover:bg-purple-900/50 transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
