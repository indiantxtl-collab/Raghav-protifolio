import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";
import { projects } from "@/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find(p => p.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  return (
    <PageTransition>
      <AnimatedBackground type={project.bgType} className="!opacity-100" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-black via-black/80 to-black opacity-80 z-[0]" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative z-10">
        <FadeUp><Link to="/projects" className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-white/50 hover:text-white transition-colors mb-16 group"><span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Projects</Link></FadeUp>
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
           <div className="lg:col-span-7">
             <FadeUp delay={0.1}><div className={`px-4 py-1.5 glass rounded-full text-[10px] font-semibold tracking-widest uppercase inline-block mb-8 ${project.textColor}`}>{project.subtitle}</div></FadeUp>
             <h1 className={`font-serif italic text-6xl md:text-8xl lg:text-[8rem] leading-[0.9] tracking-tighter mb-12 ${project.textColor}`}><SplitText text={project.title} delay={0.2} /></h1>
             <FadeUp delay={0.5}><p className="text-xl md:text-2xl font-light leading-relaxed text-white/80 max-w-2xl">{project.heroText}</p></FadeUp>
             <FadeUp delay={0.7} className="mt-12 flex flex-wrap gap-4">
               {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="px-8 py-4 bg-white text-black font-semibold uppercase tracking-widest text-xs rounded-full hover:scale-105 active:scale-95 transition-all">Visit {project.title}</a>}
               <a href="https://wa.me/919693747328" target="_blank" rel="noreferrer" className="px-8 py-4 glass text-white font-semibold uppercase tracking-widest text-xs rounded-full hover:bg-white/10 hover:scale-105 active:scale-95 transition-all">Contact Raghav</a>
             </FadeUp>
           </div>
           <div className="lg:col-span-5 h-[400px] lg:h-[600px] glass-card relative overflow-hidden border-white/5 group">
             <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-20 mix-blend-screen group-hover:opacity-40 transition-opacity duration-1000`} />
             <div className="absolute inset-0 flex items-center justify-center">
               <motion.div animate={{ rotateY: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} style={{ transformStyle: 'preserve-3d' }} className="w-48 h-48">
                 <div className="absolute inset-0 border border-white/20 rounded-full" style={{ transform: 'rotateX(45deg)' }} />
                 <div className="absolute inset-0 border border-white/20 rounded-full" style={{ transform: 'rotateX(-45deg)' }} />
                 <div className={`absolute inset-0 bg-gradient-to-br ${project.color} blur-3xl opacity-50 rounded-full`} />
               </motion.div>
             </div>
           </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          {project.purpose && (<div><FadeUp><h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/40 mb-6">Purpose</h2><p className="font-serif italic text-3xl md:text-4xl leading-tight text-white/90">{project.purpose}</p></FadeUp></div>)}
          {(project.coreFeatures?.length > 0 || project.coreIdeas?.length > 0) && (
            <div>
              <FadeUp>
                <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/40 mb-6">{project.coreFeatures?.length > 0 ? 'Core Features' : 'Core Ideas'}</h2>
                <ul className="space-y-4">
                  {(project.coreFeatures || project.coreIdeas || []).map((feature, i) => (
                    <motion.li key={i} className="flex items-start gap-4 text-white/70" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <span className={`mt-1 font-mono text-[10px] ${project.textColor}`}>0{i + 1}</span><span className="font-light text-lg">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </FadeUp>
            </div>
          )}
        </section>
        {project.userRoles && (
          <section className="mb-32">
             <FadeUp><h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/40 mb-12">User Roles</h2></FadeUp>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {(project.userRoles).map((role, i) => (
                 <FadeUp key={role.role} delay={i * 0.1}>
                   <div className="glass-card p-8 h-full border-t border-t-white/10 border-l border-l-white/5">
                     <h3 className={`font-serif italic text-3xl mb-4 ${project.textColor}`}>{role.role}</h3>
                     <p className="text-white/60 font-light leading-relaxed">{role.description}</p>
                   </div>
                 </FadeUp>
               ))}
             </div>
          </section>
        )}
        {project.systemFlow && (
          <section className="mb-32">
             <FadeUp>
               <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/40 mb-12">System Flow</h2>
               <div className="glass p-8 md:p-12 rounded-2xl border-white/5">
                 <p className="font-serif italic text-2xl md:text-4xl text-center leading-relaxed text-white/80">
                   {project.systemFlow.split('→').map((step, i, arr) => (
                     <span key={i}>{step.trim()}{i < arr.length - 1 && <span className={`inline-block mx-4 ${project.textColor}`}>→</span>}</span>
                   ))}
                 </p>
               </div>
             </FadeUp>
          </section>
        )}
        <section>
           <FadeUp><h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-white/40 mb-12">Future Roadmap</h2></FadeUp>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
             {project.futureRoadmap.map((item, i) => (
               <FadeUp key={i} delay={i * 0.1}>
                 <div className="flex items-center gap-4 group">
                    <div className={`w-1 h-1 rounded-full ${project.textColor} bg-current group-hover:scale-150 transition-transform`} />
                    <span className="font-light text-white/70 group-hover:text-white transition-colors">{item}</span>
                 </div>
               </FadeUp>
             ))}
           </div>
        </section>
      </main>
    </PageTransition>
  );
}
