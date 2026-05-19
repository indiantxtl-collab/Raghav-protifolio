import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";

export default function Contact() {
  return (
    <PageTransition>
      <AnimatedBackground type="ContactSignalBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative flex flex-col items-center justify-center min-h-[85vh]">
        <div className="text-center mb-16 w-full">
          <FadeUp><span className="font-sans text-xs font-semibold tracking-widest uppercase text-white/50 mb-6 block">CONTACT</span></FadeUp>
          <h1 className="font-serif italic text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter mb-8 text-white">
            <SplitText text="Let's talk," delay={0.2} /><br /><SplitText text="build or explore." delay={0.4} />
          </h1>
          <FadeUp delay={0.6}>
            <p className="text-lg md:text-xl font-light text-white/60 leading-relaxed max-w-2xl mx-auto">
              If you want to discuss an app, website, AI product, local business system, student platform, Sanskrit-tech idea, collaboration or digital product, message me directly.
            </p>
          </FadeUp>
        </div>
        <FadeUp delay={0.8} className="w-full max-w-lg">
          <motion.div className="w-full glass-card p-8 md:p-12 relative overflow-hidden" whileHover={{ y: -5 }}>
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <svg viewBox="0 0 40 40" className="w-32 h-32 fill-none stroke-white stroke-[0.5]"><circle cx="20" cy="20" r="18" /><circle cx="20" cy="20" r="10" /></svg>
            </div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <h3 className="font-serif italic text-4xl mb-2">Raghav Kashyap</h3>
              <p className="font-sans text-[10px] tracking-widest uppercase text-white/50 mb-8 pb-8 border-b border-white/10 w-full">Student • Entrepreneur • Builder</p>
              <div className="w-full space-y-4 mb-12 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-white/40 tracking-wider uppercase text-[10px]">Focus</span><span className="text-white/80 font-light text-right">AI Apps • Local Economy<br/>Sanskrit Tech • Digital Products</span></div>
                <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-white/40 tracking-wider uppercase text-[10px]">Location</span><span className="text-white/80 font-light">India</span></div>
                <div className="flex justify-between items-center py-2 border-b border-white/5"><span className="text-white/40 tracking-wider uppercase text-[10px]">Phone</span><span className="text-white/80 font-mono tracking-wider">+91 9693747328</span></div>
              </div>
              <div className="w-full flex flex-col gap-4">
                <a href="https://wa.me/919693747328" target="_blank" rel="noreferrer" data-cursor="WHATSAPP" className="group relative w-full py-4 bg-green-500 hover:bg-green-400 text-black font-semibold tracking-widest uppercase text-xs rounded-full overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)]">Let's Talk on WhatsApp</a>
                <a href="https://www.instagram.com/raghavkashyap78?igsh=amE2MDltd2VzOGdz" target="_blank" rel="noreferrer" data-cursor="INSTAGRAM" className="group relative w-full py-4 glass text-white font-semibold tracking-widest uppercase text-xs rounded-full overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center hover:border-pink-500/50 hover:bg-pink-500/10">Instagram</a>
                <Link to="/websites" data-cursor="VIEW" className="group relative w-full py-4 text-white/60 hover:text-white font-semibold tracking-widest uppercase text-xs rounded-full transition-all flex items-center justify-center gap-2">
                   View Websites <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
            </div>
          </motion.div>
        </FadeUp>
      </main>
    </PageTransition>
  );
}
