import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { MapPin, Mail, Phone, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";

const contactInfo = [
  { icon: Mail, title: "Email", value: "contact@tcgtech.in", href: "mailto:contact@tcgtech.in" },
  { icon: Phone, title: "Phone", value: "+91 9791962802", href: "tel:+919791962802" },
  { icon: MapPin, title: "Location", value: "Tamil Nadu, India", href: null },
  { icon: Clock, title: "Business Hours", value: "Mon–Sat: 9 AM – 6 PM IST", href: null },
];

export default function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      service: formData.get("service") as string,
      message: formData.get("message") as string,
    };
    try {
      if (supabase) await supabase.from('enquiries').insert([data]);
      toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
      const whatsappText = encodeURIComponent(`Hi, I'm ${data.name}. I'm interested in ${data.service}. ${data.message}`);
      window.open(`https://wa.me/918072099570?text=${whatsappText}`, '_blank');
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
      <section className="relative pt-40 pb-20 overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(161,0,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,0,255,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(161,0,255,0.1) 0%, transparent 70%)" }}
        />
        {/* 3D elements */}
        <motion.div
          className="absolute top-20 right-[12%] w-20 h-20 border border-[#A100FF]/25 rounded-2xl pointer-events-none"
          animate={{ rotateZ: 360, rotateY: 180 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformStyle: "preserve-3d", perspective: "400px" }}
        />
        <motion.div
          className="absolute bottom-10 left-[10%] w-10 h-10 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(195,0,255,0.7), rgba(161,0,255,0.3), transparent)", boxShadow: "0 0 25px rgba(161,0,255,0.4)" }}
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-purple-900/20 border border-purple-800/30 text-[#C300FF] text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Contact
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight"
          >
            Let's build something<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A100FF] to-[#C300FF]">extraordinary</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xl text-white/50"
          >
            Fill out the form below and we'll get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-20 bg-[#080808]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 bg-white/[0.03] border border-white/8 rounded-3xl p-8 md:p-12"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Full Name</label>
                    <Input name="name" required placeholder="John Doe" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Email Address</label>
                    <Input name="email" type="email" required placeholder="john@company.com" className={inputClass} />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Phone Number</label>
                    <Input name="phone" required placeholder="+91 98765 43210" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Service of Interest</label>
                    <select name="service" required
                      className="flex h-12 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A100FF]/60"
                    >
                      <option value="" disabled className="bg-[#111]">Select a service...</option>
                      <option value="Web Development" className="bg-[#111]">Web Development</option>
                      <option value="App Development" className="bg-[#111]">App Development</option>
                      <option value="E-Commerce" className="bg-[#111]">E-Commerce</option>
                      <option value="System Software" className="bg-[#111]">System Software</option>
                      <option value="SEO & Marketing" className="bg-[#111]">SEO & Digital Marketing</option>
                      <option value="AI Chatbot" className="bg-[#111]">AI Chatbot Development</option>
                      <option value="UI/UX Design" className="bg-[#111]">UI/UX Design</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Project Details</label>
                  <Textarea name="message" required placeholder="Tell us about your project..." className={`min-h-[150px] resize-none ${inputClass}`} />
                </div>
                <Button type="submit" size="lg" disabled={loading}
                  className="h-14 px-10 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white border-0 rounded-full hover:scale-105 transition-all shadow-[0_0_30px_rgba(161,0,255,0.4)] disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"} <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="flex items-start gap-4 p-5 bg-white/[0.03] rounded-2xl border border-white/8 hover:border-purple-800/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-purple-900/30 border border-purple-800/30 flex items-center justify-center text-[#C300FF] shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-0.5">{item.title}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-gray-400 text-sm hover:text-[#C300FF] transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-gray-400 text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <motion.a
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                href="https://wa.me/918072099570"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 p-5 rounded-2xl bg-gradient-to-br from-green-900/30 to-[#0D0D0D] border border-green-900/30 hover:border-green-700/50 transition-all cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-green-900/40 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-green-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-0.5">WhatsApp</h4>
                  <p className="text-gray-400 text-sm">+91 8072099570</p>
                </div>
              </motion.a>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
