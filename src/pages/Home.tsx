import { Link } from "react-router-dom";
import { motion } from "motion/react";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <PageTransition>
      <AnimatedBackground type="ParticleNetworkBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24">
        <section className="min-h-[85vh] flex flex-col md:flex-row items-center gap-16 relative">
          <div className="flex-1 z-10 w-full">
             <FadeUp delay={0.1}>
              <div className="inline-flex items-center gap-3 px-4 py-2 glass-soft rounded-full mb-8" data-cursor="IDENTITY">
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
                <span className="text-xs font-semibold tracking-widest uppercase text-white/80">Independent Builder • Student • Entrepreneur</span>
              </div>
            </FadeUp>
            <h1 className="font-serif italic text-5xl md:text-8xl lg:text-[7rem] leading-[0.9] tracking-tighter mb-8 max-w-3xl">
              <SplitText text="Raghav Kashyap builds digital systems from raw imagination." />
            </h1>
            <FadeUp delay={0.6}>
              <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-12">
                I create and imagine future-focused digital products — from LOCAS, Xova and OvaAI to Sanskrit-native computing, education systems, AI tools, luxury commerce and digital property concepts.
              </p>
            </FadeUp>
            <FadeUp delay={0.8} className="flex flex-wrap items-center gap-4">
              <a href="https://wa.me/919693747328" target="_blank" rel="noreferrer" data-cursor="TALK" className="group relative px-6 py-4 bg-white text-black font-semibold tracking-widest uppercase rounded-full overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.98]">
                <div className="absolute inset-0 bg-white/50 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">Let's Talk <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></span>
              </a>
              <Link to="/projects" data-cursor="OPEN" className="group px-6 py-4 glass rounded-full font-medium tracking-widest uppercase text-white hover:bg-white/10 transition-all hover:scale-[1.03] active:scale-[0.98]">
                View My Work
              </Link>
            </FadeUp>
          </div>
          <div className="flex-1 w-full flex justify-center md:justify-end perspective-1000">
            <FadeUp delay={1} className="w-full max-w-sm">
               <motion.div className="w-full glass-card p-8 glow-border relative overflow-hidden" whileHover={{ rotateX: 3, rotateY: -3, y: -8 }}>
                 <div className="absolute top-0 right-0 p-6 opacity-20 pointer-events-none">
                    <svg viewBox="0 0 40 40" className="w-24 h-24 fill-none stroke-white stroke-1"><path d="M12 28V12C12 12 24 12 24 15.5C24 19 12 20 12 20M16 20L28 28M28 12V28" /></svg>
                 </div>
                 <div className="relative z-10">
                   <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-16">
                     <svg viewBox="0 0 40 40" className="w-6 h-6 fill-none stroke-white stroke-2"><path d="M12 28V12C12 12 24 12 24 15.5C24 19 12 20 12 20M16 20L28 28M28 12V28" /></svg>
                   </div>
                   <h3 className="font-serif italic text-3xl mb-1">Raghav Kashyap</h3>
                   <p className="font-sans text-xs tracking-widest uppercase text-white/40 mb-8 border-b border-white/10 pb-8">Founder / Builder / Creator</p>
                   <div className="flex flex-wrap gap-2">
                     {["AI Apps", "Local Economy", "Sanskrit Tech", "Digital Property"].map(tag => (
                       <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-medium tracking-wider uppercase text-white/70">{tag}</span>
                     ))}
                   </div>
                 </div>
               </motion.div>
            </FadeUp>
          </div>
        </section>
        <section className="py-24 border-t border-white/5 mt-24">
           <FadeUp><h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/50 mb-12">Featured Websites</h2></FadeUp>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {projects.slice(0, 3).map((project, i) => (
               <FadeUp key={project.slug} delay={i * 0.1}>
                 <Link to={`/projects/${project.slug}`} data-cursor="VIEW" className="block glass-card p-6 h-full flex flex-col group">
                   <div className="flex items-center justify-between mb-8">
                     <span className="text-[10px] tracking-widest uppercase text-white/40">{project.id}</span>
                     <svg className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                   </div>
                   <h3 className="font-serif italic text-3xl mb-3 flex-1">{project.title}</h3>
                   <p className="text-white/50 text-sm">{project.subtitle}</p>
                 </Link>
               </FadeUp>
             ))}
           </div>
        </section>
      </main>
    </PageTransition>
  );
}
