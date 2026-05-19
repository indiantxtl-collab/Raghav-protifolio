import { motion } from "motion/react";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/backgrounds/AnimatedBackground";
import { SplitText, FadeUp } from "@/components/ui/AnimatedText";

const cards = [
  { title: "Curiosity", desc: "I explore deeply — from local markets to AI, from ancient knowledge to future systems." },
  { title: "Structure", desc: "I convert rough ideas into roles, screens, flows, features and product blueprints." },
  { title: "Motion", desc: "I believe design, animation and storytelling make digital products feel alive." },
  { title: "Impact", desc: "I want to build systems that help students, shops, workers, creators and small businesses." }
];

export default function About() {
  return (
    <PageTransition>
      <AnimatedBackground type="ArchiveBackground" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative">
        <FadeUp><span className="font-sans text-xs font-semibold tracking-widest uppercase text-amber-500/80 mb-6 block">ABOUT RAGHAV</span></FadeUp>
        <h1 className="font-serif italic text-4xl md:text-6xl lg:text-[6rem] leading-[0.9] tracking-tighter mb-16 max-w-4xl text-amber-100">
          <SplitText text="Not a normal portfolio." delay={0.2} /><br /><SplitText text="A living archive of attempts." delay={0.4} />
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10">
          <div className="lg:col-span-6 space-y-8">
            <FadeUp delay={0.6}><p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed">Raghav Kashyap is a young Indian student, entrepreneur, creator and digital product thinker who keeps building, testing and imagining ambitious ideas. His work is not limited to one app or one niche. He explores AI products, local economy platforms, education technology, luxury commerce, Sanskrit-native computing, digital property systems and creator-first tools.</p></FadeUp>
            <FadeUp delay={0.7}><p className="text-lg md:text-xl font-light text-white/60 leading-relaxed">He has shaped ideas like LOCAS, Xova, OvaAI, MAURYA, education + earning platforms, WhatsApp-based app generators, digital land systems, Sanskrit computing concepts like सूत्र तंत्र and BRAHMA, and multiple app/website visions.</p></FadeUp>
            <FadeUp delay={0.8}><p className="text-lg md:text-xl font-light text-white/60 leading-relaxed">For Raghav, building is not only about code. It is about seeing a problem, imagining a system, designing the screens, defining the flow, creating the brand, and pushing the idea closer to reality.</p></FadeUp>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <FadeUp key={card.title} delay={0.8 + i * 0.1}>
                <motion.div className="glass-card p-8 h-full flex flex-col justify-between border-amber-500/10 hover:border-amber-500/30 hover:bg-amber-500/5 group" whileHover={{ y: -5 }}>
                  <h3 className="font-serif italic text-3xl text-amber-200 mb-6">{card.title}</h3>
                  <p className="font-sans text-sm text-white/60 leading-relaxed">{card.desc}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
