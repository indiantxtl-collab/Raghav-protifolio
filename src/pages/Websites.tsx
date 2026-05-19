import { motion } from "motion/react";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";

export default function Websites() {
  const websites = projects.filter(p => p.url);
  return (
    <PageTransition>
      <AnimatedBackground type="WebNetworkBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative">
        <FadeUp><span className="font-sans text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-6 block">LIVE WEBSITES</span></FadeUp>
        <h1 className="font-serif italic text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter mb-24 max-w-4xl text-cyan-50">
          <SplitText text="Web identities already in motion." delay={0.2} />
        </h1>
        <div className="space-y-32">
          {websites.map((site, i) => (
            <FadeUp key={site.slug} delay={0.4}>
              <motion.div className="w-full rounded-2xl glass border-cyan-500/20 overflow-hidden group" whileHover={{ rotateX: 2, scale: 1.01 }} style={{ transformPerspective: 1000 }}>
                <div className="bg-white/5 border-b border-white/10 p-4 flex items-center gap-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-red-400/80 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-yellow-400/80 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-green-400/80 transition-colors" />
                  </div>
                  <div className="flex-1 max-w-md mx-auto relative hidden md:block">
                    <div className="w-full bg-black/40 rounded-full px-4 py-1.5 text-center text-xs text-white/40 font-mono">{site.url}</div>
                  </div>
                </div>
                <div className="p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 relative overflow-hidden">
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-br ${site.color} pointer-events-none`} />
                  <div className="relative z-10 flex flex-col justify-center">
                    <div className="inline-flex px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] tracking-widest uppercase text-white/60 mb-6 w-fit">{site.subtitle}</div>
                    <h2 className="font-serif italic text-4xl md:text-5xl mb-6">{site.title}</h2>
                    <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">{site.shortDescription}</p>
                    <div className="flex flex-wrap gap-2 mb-12">
                      {site.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-black/40 rounded border border-white/5 text-[10px] uppercase tracking-wider text-white/50">{tag}</span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-auto">
                      <a href={site.url} target="_blank" rel="noreferrer" className="px-6 py-3 bg-white text-black font-semibold uppercase tracking-widest text-xs rounded-full hover:scale-105 active:scale-95 transition-all">Visit Site</a>
                      <Link to={`/projects/${site.slug}`} className="px-6 py-3 glass rounded-full font-medium uppercase tracking-widest text-xs hover:bg-white/10 hover:scale-105 active:scale-95 transition-all">Open Project Page</Link>
                    </div>
                  </div>
                  <div className="relative z-10 hidden lg:flex items-center justify-center min-h-[300px]">
                     <div className="relative w-full h-full glass-soft rounded-xl overflow-hidden border-white/5 p-6 flex flex-col group-hover:border-white/20 transition-colors">
                        <div className="w-full h-full flex items-center justify-center">
                          {site.slug === "locas" && (
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="w-32 h-32 rounded-full border border-dashed border-blue-500/50 flex items-center justify-center">
                               <div className="w-16 h-16 rounded bg-amber-500/20 blur-xl absolute" />
                               <span className="font-serif italic text-2xl text-blue-200">L</span>
                            </motion.div>
                          )}
                          {site.slug === "xova" && (
                            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 4, repeat: Infinity }} className="w-32 h-32 rounded flex items-center justify-center bg-gradient-to-tr from-purple-600/40 to-transparent p-1">
                               <div className="w-full h-full bg-black rounded flex items-center justify-center">
                                 <span className="font-serif italic text-2xl text-purple-200">X</span>
                               </div>
                            </motion.div>
                          )}
                          {site.slug === "ovaai" && (
                             <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="w-24 h-32 rounded-full border border-cyan-500/30 flex items-center justify-center bg-cyan-900/20">
                               <span className="font-serif italic text-2xl text-cyan-200">O</span>
                             </motion.div>
                          )}
                        </div>
                     </div>
                  </div>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </main>
    </PageTransition>
  );
}
