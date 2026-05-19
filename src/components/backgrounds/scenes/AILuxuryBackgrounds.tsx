import { motion } from "motion/react";

export function AICoreScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1000px]">
       {/* 1. Huge central AI orb */}
       <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] flex items-center justify-center">
          <motion.div className="absolute inset-0 rounded-full bg-purple-600/20 blur-[100px]" animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} />
          <motion.div className="absolute w-[400px] h-[400px] rounded-full border-[4px] border-dotted border-purple-400/50" animate={{ rotateX: 360, rotateZ: 180 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }} />
          <motion.div className="absolute w-[500px] h-[500px] rounded-full border border-purple-300/30" animate={{ rotateY: 360, rotateZ: -180 }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }} />
          <motion.div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-purple-800 to-indigo-400 opacity-80 mix-blend-screen shadow-[0_0_100px_rgba(168,85,247,0.8)]" animate={{ scale: [0.9, 1.1, 0.9] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
       </div>

       {/* 2. Prompt stream */}
       <div className="absolute left-0 top-0 bottom-0 w-[40%] flex flex-col justify-around py-20 px-10">
          {['Generate', 'Imagine', 'Chat', 'Image', 'Video', 'Upload', 'Create'].map((text, i) => (
             <motion.div key={text} className="text-4xl md:text-6xl font-serif italic text-purple-200/20"
               animate={{ x: [-50, window.innerWidth * 0.4], opacity: [0, 1, 0], scale: [0.8, 1.2, 0.5] }}
               transition={{ repeat: Infinity, duration: 6, delay: i * 0.8, ease: "easeInOut" }}>
               {text}
             </motion.div>
          ))}
       </div>

       {/* 3. Output frames */}
       {[{x:"60%",y:"20%"}, {x:"80%",y:"60%"}, {x:"70%",y:"80%"}].map((pos, i) => (
          <motion.div key={i} className="absolute w-64 h-48 bg-white/5 backdrop-blur-md rounded-xl border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.2)] flex items-center justify-center overflow-hidden" style={{ left: pos.x, top: pos.y }}
            animate={{ scale: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }} transition={{ repeat: Infinity, duration: 10, delay: i*3, times: [0, 0.2, 0.8, 1] }}>
             <motion.div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent" animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2 }} />
             <div className="text-xs text-purple-300 font-mono">GENERATING_OUTPUT...</div>
          </motion.div>
       ))}

       {/* 5. Bottom glowing input bar */}
       <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[800px] h-16 bg-white/5 border border-purple-500/40 rounded-full shadow-[0_0_50px_rgba(168,85,247,0.3)] flex items-center px-8">
          <div className="w-4 h-4 rounded-full bg-purple-400 animate-pulse mr-4" />
          <motion.div className="h-4 bg-purple-300/30 rounded" animate={{ width: ['0%', '100%'] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
       </div>
    </div>
  )
}

export function AIIdentityScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1200px]">
       {/* 3. AI halo */}
       <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border-[10px] border-cyan-500/10 blur-xl" animate={{ rotate: 360, scale: [1, 1.1, 1] }} transition={{ rotate: { repeat: Infinity, duration: 20, ease: "linear" }, scale: { repeat: Infinity, duration: 5, ease: "easeInOut" } }} />
       
       {/* 1. Large floating profile card */}
       <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[650px] bg-black/40 backdrop-blur-2xl rounded-3xl border border-cyan-500/30 shadow-[0_0_80px_rgba(6,182,212,0.2)] p-10 flex flex-col items-center justify-center z-10" animate={{ rotateX: [10, -10, 10], rotateY: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}>
          <div className="w-48 h-48 rounded-full border-4 border-cyan-400/50 p-2 mb-10 overflow-hidden relative">
             <div className="absolute inset-0 bg-cyan-900/50" />
             <motion.div className="w-full h-full bg-gradient-to-t from-cyan-400 to-transparent mix-blend-screen" animate={{ y: ['100%', '-100%'] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
          </div>
          <div className="w-3/4 h-8 bg-white/10 rounded-full mb-6" />
          <div className="w-1/2 h-4 bg-white/5 rounded-full mb-12" />
          <div className="w-full space-y-4">
             {[1,2,3].map(i => <div key={i} className="w-full h-12 bg-white/5 rounded-xl border border-cyan-500/20" /> )}
          </div>
       </motion.div>

       {/* 2. Smart link constellation */}
       <div className="absolute inset-0">
         {[ {l:"Bio", x:"20%", y:"30%"}, {l:"AI", x:"75%", y:"20%"}, {l:"Links", x:"80%", y:"50%"}, {l:"Identity", x:"25%", y:"70%"}, {l:"Creator", x:"65%", y:"80%"} ].map((node, i) => (
           <div key={node.l} className="absolute flex flex-col items-center" style={{ left: node.x, top: node.y }}>
             <motion.div className="w-16 h-16 rounded-full bg-cyan-900/40 border border-cyan-400/50 flex items-center justify-center shadow-[0_0_30px_cyan]" animate={{ y: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 6 + i, ease: "easeInOut" }}>
                <span className="text-cyan-200 text-xs font-mono uppercase">{node.l}</span>
             </motion.div>
             <svg className="absolute w-[400px] h-[400px] pointer-events-none opacity-30" style={{ left: '50%', top: '50%',  transform: 'translate(-50%, -50%)' }}>
               <motion.line x1="50%" y1="50%" x2={node.x > '50%' ? '0%' : '100%'} y2={node.y > '50%' ? '0%' : '100%'} stroke="cyan" strokeWidth="2" strokeDasharray="5 5" animate={{ strokeDashoffset: [0, -100] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
             </svg>
           </div>
         ))}
       </div>
    </div>
  )
}

export function LuxuryCommerceScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1000px]">
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-950/40 via-black to-black" />

      {/* 3. Spotlight beams */}
      <motion.div className="absolute top-[-20%] left-[10%] w-[150vw] h-[50vh] bg-gradient-to-b from-amber-200/10 via-amber-200/5 to-transparent mix-blend-screen origin-top transform-gpu blur-[50px] rotate-[-30deg]" animate={{ opacity: [0.3, 0.6, 0.3], rotate: [-30, -20, -30] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} />
      <motion.div className="absolute top-[-10%] right-[10%] w-[100vw] h-[60vh] bg-gradient-to-b from-amber-100/10 via-amber-200/5 to-transparent mix-blend-screen origin-top transform-gpu blur-[60px] rotate-[20deg]" animate={{ opacity: [0.2, 0.5, 0.2], rotate: [20, 30, 20] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} />

      {/* 2. Product pedestal silhouettes */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 flex items-end gap-12 sm:gap-24 opacity-80">
         <motion.div className="w-32 h-64 border-t border-r border-amber-500/20 bg-gradient-to-tl from-amber-900/10 to-transparent skew-x-[-10deg]" animate={{ y: [-10, 0, -10] }} transition={{ repeat: Infinity, duration: 8 }} />
         <motion.div className="w-48 h-96 border-t border-l border-amber-400/30 bg-gradient-to-tr from-amber-900/10 to-transparent" animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 10 }} />
         <motion.div className="w-24 h-48 border-t border-r border-amber-600/20 bg-gradient-to-bl from-amber-900/10 to-transparent skew-x-[15deg]" animate={{ y: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 7 }} />
      </div>

      {/* 4. Luxury label ribbons */}
      {['MAURYA', 'PREMIUM', 'EXPORT', 'LUXURY'].map((label, i) => (
         <motion.div key={label} className="absolute whitespace-nowrap font-serif italic text-7xl md:text-9xl text-amber-500/10 mix-blend-screen"
           initial={{ left: '100%', top: `${20 + i*20}%` }} animate={{ left: '-100%' }} transition={{ repeat: Infinity, duration: 40 + i*10, ease: "linear" }}>
            {label}
         </motion.div>
      ))}

      {/* 1. Golden silk wave (abstract SVG path) */}
      <svg className="absolute top-[20%] left-0 w-full h-[60vh] opacity-30 mix-blend-screen drop-shadow-[0_0_20px_rgba(251,191,36,0.2)]">
         <motion.path d="M 0 300 Q 400 100 800 300 T 1600 300 T 2400 300" fill="transparent" stroke="url(#goldGradient)" strokeWidth="8"
           animate={{ d: ["M 0 300 Q 400 100 800 300 T 1600 300 T 2400 300", "M 0 300 Q 400 500 800 300 T 1600 300 T 2400 300", "M 0 300 Q 400 100 800 300 T 1600 300 T 2400 300"] }}
           transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }} />
         <defs>
           <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="0">
             <stop offset="0%" stopColor="rgba(217, 119, 6, 0)" />
             <stop offset="50%" stopColor="rgba(252, 211, 77, 0.8)" />
             <stop offset="100%" stopColor="rgba(217, 119, 6, 0)" />
           </linearGradient>
         </defs>
      </svg>
    </div>
  )
}

export default function AILuxuryBackgrounds({ type }: { type: string }) {
  if (type === 'AICoreBackground') return <AICoreScene />;
  if (type === 'AIIdentityBackground') return <AIIdentityScene />;
  if (type === 'LuxuryCommerceBackground') return <LuxuryCommerceScene />;
  return null;
}
