import { motion } from "motion/react";

export function LocalMarketScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
       {/* 1. Large animated city map grid */}
       <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(245,158,11,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.2)_1px,transparent_1px)] bg-[size:100px_100px]" style={{ transform: 'perspective(1000px) rotateX(60deg) scale(2) translateY(-20%)' }}>
          <motion.div className="w-full h-full border-[10px] border-amber-500/30 rounded-[100px]" animate={{ opacity: [0.2, 0.5, 0.2] }} transition={{ repeat: Infinity, duration: 5 }} />
       </div>

       {/* 4. Radar search pulse */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px]">
          <motion.div className="absolute inset-0 rounded-full border border-amber-500/50" animate={{ scale: [0, 1.5], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeOut" }} />
          <motion.div className="absolute inset-0 rounded-full border border-amber-500/30" animate={{ scale: [0, 1.5], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeOut", delay: 1 }} />
       </div>

       {/* 2. Big shop nodes & labels */}
       {[
         { l:"SHOP", x:"20%", y:"30%" }, { l:"SERVICE", x:"70%", y:"20%" }, 
         { l:"WORKER", x:"80%", y:"60%" }, { l:"CUSTOMER", x:"30%", y:"70%" },
         { l:"UPI", x:"50%", y:"40%" }, { l:"TRUST", x:"60%", y:"80%" },
         { l:"SHOP", x:"10%", y:"50%" }
       ].map((node, i) => (
         <div key={i} className="absolute" style={{ left: node.x, top: node.y }}>
            <motion.div className="w-8 h-8 bg-amber-500/20 rounded-full flex items-center justify-center border border-amber-500/50" animate={{ scale: [1, 1.3, 1], boxShadow: ['0 0 10px rgba(245,158,11,0)', '0 0 30px rgba(245,158,11,0.8)', '0 0 10px rgba(245,158,11,0)'] }} transition={{ repeat: Infinity, duration: 3, delay: i * 0.5 }}>
               <div className="w-2 h-2 bg-amber-400 rounded-full" />
            </motion.div>
            <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm border border-amber-500/30 px-3 py-1 rounded text-amber-200 text-[10px] font-mono tracking-widest uppercase">{node.l}</div>
         </div>
       ))}

       {/* 3. Moving worker/customer routes */}
       <svg className="absolute inset-0 w-full h-full opacity-50">
          <motion.path id="route1" d="M 20% 30% L 50% 40% L 80% 60%" fill="transparent" stroke="rgba(245,158,11,0.3)" strokeWidth="4" strokeDasharray="10 10" animate={{ strokeDashoffset: [0, -100] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
          <motion.path id="route2" d="M 30% 70% L 50% 40% L 70% 20%" fill="transparent" stroke="rgba(245,158,11,0.3)" strokeWidth="4" strokeDasharray="10 10" animate={{ strokeDashoffset: [0, -100] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
          {/* Traveling dots */}
          <motion.circle r="6" fill="#f59e0b" filter="drop-shadow(0 0 10px #f59e0b)">
            <animateMotion dur="4s" repeatCount="indefinite" path="M 20% 30% L 50% 40% L 80% 60%" />
          </motion.circle>
       </svg>

       {/* 5. Floating mini UI panels */}
       <motion.div className="absolute top-[15%] right-[10%] w-64 bg-black/40 backdrop-blur-md border border-amber-500/20 p-6 rounded-xl shadow-[0_0_40px_rgba(245,158,11,0.1)]" animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}>
         <div className="text-amber-400 text-xs font-mono uppercase mb-4">Live Discovery</div>
         <div className="space-y-3">
           <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
             <span className="text-white/60 text-[10px]">Worker Available</span><span className="text-amber-400 text-xs">2.4km</span>
           </div>
           <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
             <span className="text-white/60 text-[10px]">Trust Score</span><span className="text-amber-400 text-xs">98/100</span>
           </div>
         </div>
       </motion.div>
    </div>
  )
}

export function ChatAutomationScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
       {/* 1. Giant phone/chat mockup */}
       <div className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[800px] bg-green-950/20 backdrop-blur-sm border border-green-500/20 rounded-[3rem] p-6 opacity-40 shadow-[0_0_100px_rgba(34,197,94,0.1)] rotate-[-5deg]">
          <div className="w-32 h-6 bg-black rounded-full mx-auto mb-10 border border-white/10" />
          <div className="space-y-8">
             <motion.div className="bg-white/10 rounded-2xl rounded-tl-sm p-4 w-3/4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ repeat: Infinity, duration: 6, repeatDelay: 4 }}>
               <div className="h-4 w-3/4 bg-white/20 rounded mb-2" /><div className="h-4 w-1/2 bg-white/20 rounded" />
             </motion.div>
             <motion.div className="bg-green-600/30 rounded-2xl rounded-tr-sm p-4 w-2/3 ml-auto text-right" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ repeat: Infinity, duration: 6, delay: 2, repeatDelay: 2 }}>
                <div className="h-4 w-1/2 bg-green-400/50 rounded ml-auto" />
             </motion.div>
             <motion.div className="bg-green-600/30 rounded-2xl rounded-tr-sm p-4 w-3/4 ml-auto text-right" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ repeat: Infinity, duration: 6, delay: 3, repeatDelay: 1 }}>
                <div className="h-4 w-full bg-green-400/50 rounded mb-2" /><div className="h-4 w-2/3 bg-green-400/50 rounded ml-auto" />
             </motion.div>
          </div>
       </div>

       {/* 3. Automation arrows */}
       <div className="absolute top-1/2 left-1/2 -translate-y-1/2 w-64 h-32 flex items-center justify-center opacity-60">
         <motion.div className="w-full h-2 bg-gradient-to-r from-green-500/10 via-green-400 to-green-500/10" animate={{ backgroundPosition: ['200% 0', '-200% 0'] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} style={{ backgroundSize: '200% 100%' }} />
         <div className="absolute right-0 w-8 h-8 border-t-4 border-r-4 border-green-400 rotate-45" />
       </div>

       {/* 2 & 4. Form builder & Page preview */}
       <motion.div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-black/50 backdrop-blur-xl border border-green-500/30 rounded-2xl p-10 rotate-[5deg] shadow-[0_0_50px_rgba(34,197,94,0.2)]" animate={{ y: [-15, 15, -15] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}>
          <div className="w-full h-32 bg-green-900/30 rounded-xl mb-8 flex items-center justify-center border border-green-500/20">
             <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center"><div className="w-8 h-8 rounded-full bg-green-400" /></div>
          </div>
          <div className="space-y-6">
             {['Name', 'Business', 'Contact', 'Location'].map((f, i) => (
                <motion.div key={f} className="w-full h-12 bg-white/5 rounded-lg border border-white/10 flex items-center px-4 overflow-hidden relative" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ repeat: Infinity, duration: 6, delay: 4 + i*0.2 }}>
                   <span className="text-white/40 text-xs font-mono">{f}...</span>
                   <motion.div className="absolute inset-0 bg-green-400/20" animate={{ x: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 1.5, delay: i*0.2 }} />
                </motion.div>
             ))}
          </div>
       </motion.div>
    </div>
  )
}

export function SearchRadarScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1000px]">
       {/* 1. Giant radar sweep */}
       <div className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] max-w-[1200px] max-h-[1200px] rounded-full border border-blue-500/20 rotate-X-60">
         <motion.div className="absolute inset-0 rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }}>
            <div className="w-1/2 h-1/2 bg-[conic-gradient(from_180deg,transparent,rgba(59,130,246,0.3))] rounded-tl-full origin-bottom-right" />
         </motion.div>
         {/* Map grid lines */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] rounded-full overflow-hidden mask-image-radial" />
       </div>

       {/* 2. Search beam */}
       <motion.div className="absolute top-0 bottom-0 w-[20vw] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent mix-blend-screen skew-x-[-20deg]" animate={{ left: ['-50%', '120%'] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 1 }} />

       {/* 3. Product availability cards */}
       {[{l:"Milk Available", y:"20%"}, {l:"Shoes Nearby", y:"40%"}, {l:"Repair Service", y:"60%"}, {l:"Best Price", y:"80%"}].map((card, i) => (
          <motion.div key={i} className="absolute right-[10%] bg-blue-900/30 backdrop-blur-md border border-cyan-500/30 p-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.2)]" style={{ top: card.y }}
            animate={{ x: [100, 0, 0, -100], opacity: [0, 1, 1, 0] }} transition={{ repeat: Infinity, duration: 8, delay: i*2, times: [0, 0.2, 0.8, 1] }}>
             <div className="text-cyan-200 text-sm font-semibold tracking-wider">{card.l}</div>
             <div className="text-white/40 text-[10px] mt-2 font-mono">Found in 0.4s • Dist: 1.2km</div>
          </motion.div>
       ))}
    </div>
  )
}

export function LearningOrbitScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
       {/* 1. Large skill tree */}
       <svg className="absolute inset-0 w-full h-full opacity-50">
          <motion.path d="M 10vw 80vh L 30vw 50vh L 60vw 60vh L 80vw 20vh" fill="transparent" stroke="rgba(236,72,153,0.3)" strokeWidth="6" strokeDasharray="20 20" animate={{ strokeDashoffset: [0, -200] }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} />
          {[ {x: "10vw", y: "80vh", l: "Learn"}, {x: "30vw", y: "50vh", l: "Test"}, {x: "60vw", y: "60vh", l: "Certificate"}, {x: "80vw", y: "20vh", l: "XP"} ].map((pos, i) => (
             <g key={i}>
                <motion.circle cx={pos.x} cy={pos.y} r="20" fill="rgba(236,72,153,0.1)" stroke="rgba(236,72,153,0.8)" strokeWidth="3" animate={{ r: [20, 25, 20] }} transition={{ repeat: Infinity, duration: 2, delay: i*0.5 }} />
                <text x={pos.x} y={`calc(${pos.y} + 40px)`} fill="rgba(255,255,255,0.5)" fontSize="12" fontFamily="monospace" textAnchor="middle">{pos.l}</text>
             </g>
          ))}
       </svg>

       {/* 2. Floating certificate panels */}
       <motion.div className="absolute top-[20%] left-[20%] w-80 h-56 bg-white/5 backdrop-blur-xl border border-pink-500/20 rounded-xl p-8 tilt-in" animate={{ y: [-15, 15, -15], rotate: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}>
          <div className="w-full h-8 border-b border-white/20 mb-6 flex justify-between items-center text-[10px] text-white/40 uppercase tracking-widest"><span className="text-pink-400">Verified</span><span>Achievement</span></div>
          <div className="w-3/4 h-6 bg-white/10 rounded mb-4" />
          <div className="w-1/2 h-4 bg-white/10 rounded mb-8" />
          {/* Stamp animation */}
          <motion.div className="absolute bottom-6 right-6 w-24 h-24 border-4 border-pink-500 rounded-full flex items-center justify-center opacity-80 rotate-[-15deg]" animate={{ scale: [2, 1], opacity: [0, 0.8] }} transition={{ repeat: Infinity, duration: 5, repeatDelay: 3 }}>
             <span className="text-pink-500 font-bold tracking-widest uppercase text-sm">VERIFIED</span>
          </motion.div>
       </motion.div>

       {/* 3. Coin and XP system */}
       <div className="absolute bottom-[20%] right-[20%] w-64">
          <div className="flex justify-between text-xs font-mono text-white/50 mb-2"><span>XP GROWTH</span><span className="text-pink-400">LEVEL UP</span></div>
          <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
             <motion.div className="h-full bg-pink-500 shadow-[0_0_15px_pink]" animate={{ width: ['0%', '100%', '0%'] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }} />
          </div>
       </div>
    </div>
  )
}

export default function AppBackgrounds({ type }: { type: string }) {
  if (type === 'LocalMarketBackground') return <LocalMarketScene />;
  if (type === 'ChatAutomationBackground') return <ChatAutomationScene />;
  if (type === 'SearchRadarBackground') return <SearchRadarScene />;
  if (type === 'LearningOrbitBackground') return <LearningOrbitScene />;
  return null;
}
