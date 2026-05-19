import { motion } from "motion/react";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";

const timeline = [
  { id: "01", title: "Digital Curiosity", desc: "Exploring apps, websites, online tools, content and digital identity." },
  { id: "02", title: "App Ideas", desc: "Planning education apps, commerce apps, AI tools and student-focused systems." },
  { id: "03", title: "Local Economy Vision", desc: "Shaping LOCAS as a platform for local shops, workers and customers." },
  { id: "04", title: "AI Product Direction", desc: "Exploring Xova, OvaAI, generation zones, AI chat and premium interfaces." },
  { id: "05", title: "Sanskrit-Tech Thinking", desc: "Imagining सूत्र तंत्र and BRAHMA as Sanskrit-native computing systems." },
  { id: "06", title: "Future Internet Concepts", desc: "Developing Digital Property, digital land, ownership and community spaces." },
  { id: "07", title: "Portfolio Identity", desc: "Bringing all ideas together into one animated founder portfolio." }
];

export default function Journey() {
  return (
    <PageTransition>
      <AnimatedBackground type="TimelineStreamBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative">
        <FadeUp><span className="font-sans text-xs font-semibold tracking-widest uppercase text-blue-400 mb-6 block">JOURNEY</span></FadeUp>
        <h1 className="font-serif italic text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter mb-24 max-w-4xl text-blue-50">
          <SplitText text="Attempts that" delay={0.2} /><br /><SplitText text="created direction." delay={0.4} />
        </h1>
        <div className="relative max-w-4xl mx-auto">
          <motion.div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/50 via-blue-400/20 to-transparent" initial={{ height: 0 }} whileInView={{ height: "100%" }} viewport={{ once: true }} transition={{ duration: 2, ease: "easeInOut" }} />
          <div className="space-y-12 md:space-y-24">
            {timeline.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={item.id} className="relative flex flex-col md:flex-row items-center">
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-black border-2 border-blue-400 z-10 flex items-center justify-center">
                    <motion.div className="w-1.5 h-1.5 bg-blue-300 rounded-full" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.2 }} />
                  </div>
                  <FadeUp delay={i * 0.1} className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}>
                    <div className={`glass-card p-8 border-blue-500/10 hover:border-blue-500/30 group relative overflow-hidden`}>
                       <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                       <span className="font-mono text-xs text-blue-400/50 mb-4 block group-hover:text-blue-400 transition-colors">{item.id}</span>
                       <h3 className="font-serif italic text-3xl text-blue-100 mb-4">{item.title}</h3>
                       <p className="text-white/60 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </FadeUp>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
