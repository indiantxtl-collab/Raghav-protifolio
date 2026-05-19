import { motion } from "motion/react";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";

const cards = ["Language", "Commands", "Compiler", "VM", "OS Layer", "Creator System"];

export default function SanskritTech() {
  return (
    <PageTransition>
      <AnimatedBackground type="SanskritMandalaBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative">
        <FadeUp><span className="font-sans text-xs font-semibold tracking-widest uppercase text-orange-400 mb-6 block">SANSKRIT × COMPUTING</span></FadeUp>
        <h1 className="font-serif italic text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] tracking-tighter mb-16 max-w-4xl text-orange-50">
          <SplitText text="Ancient structure." delay={0.2} /><br /><SplitText text="Future systems." delay={0.4} />
        </h1>
        <FadeUp delay={0.6}>
          <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed max-w-3xl mb-24">
            Raghav Kashyap is exploring how Sanskrit-inspired logic can influence future computing. This vision includes Sanskrit-first commands, programming syntax, operating system ideas, compiler structure, virtual machine behavior and a complete native digital vocabulary.
          </p>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <FadeUp key={card} delay={0.8 + i * 0.1}>
              <motion.div className="glass-card p-12 flex flex-col items-center justify-center text-center relative overflow-hidden group border-orange-500/10 hover:border-orange-500/30" whileHover={{ y: -5 }}>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-16 h-16 mb-8 relative flex items-center justify-center">
                  <motion.div className="absolute w-full h-full border border-orange-500/30 rounded-full" animate={{ rotate: 360 }} transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}>
                    <div className="w-2 h-2 bg-orange-400 rounded-full absolute -top-1 left-1/2 -translate-x-1/2 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
                  </motion.div>
                  <span className="font-serif italic text-2xl text-orange-200">0{i+1}</span>
                </div>
                <h3 className="font-serif italic text-3xl text-orange-100 relative z-10">{card}</h3>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </main>
    </PageTransition>
  );
}
