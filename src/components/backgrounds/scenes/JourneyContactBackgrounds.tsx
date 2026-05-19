import { motion } from "motion/react";

export function TimelineStreamScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1000px]">
       {/* 1. Huge vertical glowing timeline */}
       <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[4px] bg-gradient-to-b from-transparent via-blue-500/30 to-transparent">
          {/* Light particles traveling */}
          {[...Array(5)].map((_, i) => (
             <motion.div key={i} className="absolute left-1/2 -translate-x-1/2 w-2 h-16 bg-blue-300 rounded-full blur-[2px] shadow-[0_0_20px_blue]" animate={{ top: ['-10%', '110%'] }} transition={{ repeat: Infinity, duration: 8, ease: "linear", delay: i * (8/5) }} />
          ))}
       </div>

       {/* 3. Floating archive snapshots */}
       <div className="absolute inset-0">
          {['Digital Curiosity', 'App Ideas', 'Local Economy', 'AI Products', 'Sanskrit Tech', 'Future Internet'].map((snap, i) => {
             const isLeft = i % 2 === 0;
             return (
               <motion.div key={snap} className={`absolute w-64 h-32 bg-white/5 backdrop-blur-md rounded-xl border border-blue-500/20 flex flex-col justify-end p-6 shadow-[0_0_30px_rgba(59,130,246,0.15)] ${isLeft ? 'left-[10%]' : 'right-[10%]'}`} style={{ top: `${15 + i*12}%` }} animate={{ y: [-10, 10, -10], rotate: [isLeft ? -2 : 2, isLeft ? 2 : -2, isLeft ? -2 : 2] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: i }}>
                  <div className="text-blue-300 font-serif italic text-xl mb-1">{snap}</div>
                  <div className="h-1 w-1/4 bg-blue-500/50 rounded" />
               </motion.div>
             )
          })}
       </div>

       {/* 2. Memory portals */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] max-w-[1000px] max-h-[1000px] rounded-full border border-blue-500/10 opacity-30" style={{ transform: 'rotateX(70deg)' }}>
          <motion.div className="absolute inset-0 rounded-full border-4 border-dashed border-blue-400" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 100, ease: "linear" }} />
       </div>
    </div>
  )
}

export function ContactSignalScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none flex items-center justify-center perspective-[1000px]">
       {/* 1. Large signal rings */}
       {[1,2,3,4,5].map(i => (
          <motion.div key={i} className="absolute rounded-full border border-white/20" style={{ width: `${i*20}vw`, height: `${i*20}vw` }} animate={{ scale: [0.8, 1.2], opacity: [0.4, 0] }} transition={{ repeat: Infinity, duration: 4, delay: i * 0.8, ease: "easeOut" }} />
       ))}

       {/* 2. WhatsApp message wave */}
       <div className="absolute top-0 bottom-0 left-[10%] w-[300px] flex flex-col justify-around py-20 opacity-30 mix-blend-screen">
          {[1,2,3,4].map(i => (
             <motion.div key={i} className="w-48 bg-green-500/20 backdrop-blur-md rounded-2xl rounded-bl-sm p-4 border border-green-500/30" animate={{ x: [-50, 0, -50], opacity: [0.2, 0.8, 0.2] }} transition={{ repeat: Infinity, duration: 6, delay: i }}>
                <div className="h-2 w-3/4 bg-green-400/50 rounded" />
             </motion.div>
          ))}
       </div>

       {/* 3. Instagram orbit frame */}
       <motion.div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-64 h-64 border border-pink-500/30 rounded-[3rem] shadow-[0_0_50px_rgba(236,72,153,0.15)] flex justify-center items-center opacity-40 mix-blend-screen bg-pink-900/10" animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }} transition={{ rotate: { repeat: Infinity, duration: 40, ease: "linear" }, scale: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}>
          <div className="w-24 h-24 border-4 border-pink-400/50 rounded-full" />
          <div className="absolute top-10 right-10 w-4 h-4 rounded-full bg-pink-400/50" />
       </motion.div>

       {/* 4. Connection beams */}
       <svg className="absolute inset-0 w-full h-full opacity-40">
          <motion.path d="M 20vw 50vh Q 50vw 20vh 80vw 50vh" fill="transparent" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="10 10" animate={{ strokeDashoffset: [0, 100] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
       </svg>
    </div>
  )
}

export default function JourneyContactBackgrounds({ type }: { type: string }) {
  if (type === 'TimelineStreamBackground') return <TimelineStreamScene />;
  if (type === 'ContactSignalBackground') return <ContactSignalScene />;
  return null;
}
