import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Send, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";

const positions = [
  "Frontend Developer", "Backend Developer", "Full Stack Developer",
  "UI/UX Designer", "Digital Marketing Executive", "SEO Specialist",
  "Mobile App Developer", "AI/ML Engineer", "Sales Executive", "Other"
];

export default function JobApplication() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const searchParams = new URLSearchParams(window.location.search);
  const positionQuery = searchParams.get('position') || '';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      position: formData.get("position"),
      linkedin_url: formData.get("linkedin"),
      portfolio_url: formData.get("portfolio"),
      cover_letter: formData.get("coverLetter"),
    };
    try {
      if (supabase) {
        await (supabase as any).from('job_applications').insert([data]);
      }
      toast({ title: "Application Submitted!", description: "We'll review your application and get back to you soon." });
      const msg = encodeURIComponent(`Hi, I'm ${data.name} applying for ${data.position} at TCG Technology.`);
      window.open(`https://wa.me/919791962802?text=${msg}`, '_blank');
      (e.target as HTMLFormElement).reset();
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "h-12 bg-white/[0.04] border-white/10 text-white placeholder:text-gray-600 focus:border-[#A100FF]/60 focus:ring-0 rounded-xl";

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative pt-40 pb-16 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(161,0,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(161,0,255,0.1) 0%, transparent 70%)" }}
        />
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
            <Link href="/careers" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Careers
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Apply Now
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-4 tracking-tight"
          >
            Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">TCG Technology</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-white/50 text-lg"
          >
            Tell us about yourself and why you'd be a great fit.
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-[#080808]">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white/[0.03] border border-white/8 rounded-3xl p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Full Name *</label>
                  <Input name="name" required placeholder="John Doe" className={inputClass} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email Address *</label>
                  <Input name="email" type="email" required placeholder="john@example.com" className={inputClass} />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Phone Number *</label>
                  <Input name="phone" required placeholder="+91 98765 43210" className={inputClass} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Position Applying For *</label>
                  <select name="position" required defaultValue={positionQuery}
                    className="flex h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A100FF]/60"
                  >
                    <option value="" className="bg-[#111]">Select a position...</option>
                    {positions.map(p => <option key={p} value={p} className="bg-[#111]">{p}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">LinkedIn URL <span className="text-gray-600">(optional)</span></label>
                  <Input name="linkedin" type="url" placeholder="https://linkedin.com/in/..." className={inputClass} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Portfolio URL <span className="text-gray-600">(optional)</span></label>
                  <Input name="portfolio" type="url" placeholder="https://yourportfolio.com" className={inputClass} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Cover Letter *</label>
                <Textarea name="coverLetter" required placeholder="Tell us why you want to join TCG Technology and what you bring to the team..."
                  className={`min-h-[160px] resize-none ${inputClass}`}
                />
              </div>

              <Button type="submit" size="lg" disabled={loading}
                className="w-full h-14 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white border-0 rounded-full hover:scale-[1.02] transition-all shadow-[0_0_30px_rgba(161,0,255,0.4)] disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Application"} <Send className="w-4 h-4 ml-2" />
              </Button>

              <p className="text-center text-xs text-gray-600">
                By submitting, you agree to our <Link href="/terms" className="text-[#C300FF] hover:underline">Terms & Conditions</Link>.
                Your application will be reviewed within 3-5 business days.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
