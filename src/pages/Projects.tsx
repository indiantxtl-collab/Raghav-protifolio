import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <PageTransition>
      <AnimatedBackground type="ProjectGalaxyBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative">
        <FadeUp><span className="font-sans text-xs font-semibold tracking-widest uppercase text-violet-400 mb-6 block">PROJECT UNIVERSE</span></FadeUp>
        <h1 className="font-serif italic text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter mb-24 max-w-4xl text-violet-50">
          <SplitText text="Ideas built," delay={0.2} /><br /><SplitText text="shaped and imagined." delay={0.4} />
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
          {projects.map((project, i) => (
            <FadeUp key={project.slug} delay={0.1 * i} className={`${i === 0 || i === 3 || i === 6 ? 'lg:col-span-2' : ''}`}>
              <Link to={`/projects/${project.slug}`} data-cursor="OPEN" className="block h-full w-full glass-card group overflow-hidden relative">
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-br ${project.color} pointer-events-none mix-blend-screen`} />
                <div className="absolute top-6 right-6 font-mono text-2xl font-light text-white/10 group-hover:text-white/30 transition-colors">{project.id}</div>
                <div className="p-8 flex flex-col h-full relative z-10">
                  <div className="w-12 h-12 rounded-xl glass border-white/10 flex items-center justify-center mb-auto text-white/50 group-hover:text-white group-hover:scale-110 transition-all group-hover:border-white/30">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <div>
                    <h3 className="font-serif italic text-3xl md:text-4xl mb-3 text-white transition-colors">{project.title}</h3>
                    <p className="text-white/50 text-sm mb-6 max-w-md line-clamp-2">{project.shortDescription}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.slice(0,3).map(tag => (
                        <span key={tag} className="px-2.5 py-1 bg-black/40 rounded text-[9px] uppercase tracking-wider text-white/40 group-hover:text-white/70 transition-colors">{tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-semibold tracking-widest uppercase text-white/40 group-hover:text-white transition-colors">
                       <span>Open Project</span><motion.span className="inline-block" variants={{ hover: { x: 5 } }}>→</motion.span>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </main>
    </PageTransition>
  );
}
