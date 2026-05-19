import { motion } from "motion/react";

export function HomeScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
      {/* 4. Digital floor perspective */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] opacity-20" style={{ backgroundImage: 'linear-gradient(transparent 95%, rgba(100, 150, 255, 0.4) 100%), linear-gradient(90deg, transparent 95%, rgba(100, 150, 255, 0.4) 100%)', backgroundSize: '60px 60px', transform: 'perspective(1000px) rotateX(75deg) translateY(100px) scale(3)' }}>
        <motion.div className="w-full h-full bg-gradient-to-t from-black via-transparent to-transparent" animate={{ y: [0, 60] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
      </div>

      {/* 1. Large rotating holographic RK ring system */}
      <div className="absolute top-[30%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] max-w-[1000px] max-h-[1000px] rounded-full flex items-center justify-center opacity-30 mix-blend-screen">
         <motion.div className="absolute inset-0 rounded-full border border-dashed border-indigo-400" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 80, ease: "linear" }} />
         <motion.div className="absolute inset-[10%] rounded-full border-[2px] border-dotted border-blue-300" animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 60, ease: "linear" }} />
         <motion.div className="absolute inset-[30%] rounded-full border border-violet-400 border-opacity-50" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 120, ease: "linear" }}>
           <div className="w-4 h-4 bg-white rounded-full absolute -top-2 left-1/2 blur-[2px]" />
         </motion.div>
         {/* RK logo in center */}
         <div className="absolute inset-0 flex items-center justify-center font-serif italic text-[15rem] text-indigo-100 opacity-20 drop-shadow-[0_0_50px_rgba(100,100,255,1)]">
           RK
         </div>
      </div>

      {/* 2. Floating glass dashboard panels */}
      <motion.div className="absolute top-[20%] left-[10%] w-64 h-80 bg-white/5 backdrop-blur-[10px] rounded-xl border border-indigo-500/20 shadow-[0_0_30px_rgba(100,150,255,0.1)] p-6" animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}>
         <div className="h-4 w-1/2 bg-white/20 rounded mb-4" />
         <div className="space-y-2">
           <div className="h-2 w-full bg-white/10 rounded" />
           <div className="h-2 w-5/6 bg-white/10 rounded" />
           <div className="h-2 w-4/6 bg-white/10 rounded" />
         </div>
         <div className="mt-8 h-32 w-full border border-white/10 rounded pt-8 flex items-end">
           {[...Array(8)].map((_, i) => <motion.div key={i} className="flex-1 bg-indigo-500/30 mx-0.5" animate={{ height: ['20%', '80%', '20%'] }} transition={{ repeat: Infinity, duration: 2 + (i % 3), delay: i * 0.2 }} />)}
         </div>
      </motion.div>

      <motion.div className="absolute bottom-[30%] right-[15%] w-80 h-48 bg-white/5 backdrop-blur-[10px] rounded-xl border border-violet-500/20 p-6 mix-blend-screen" animate={{ y: [15, -15, 15] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 1 }}>
         <div className="flex justify-between items-center mb-6">
           <span className="text-xs text-white/50 tracking-widest uppercase">System Status</span>
           <span className="text-xs text-indigo-300">ONLINE</span>
         </div>
         <div className="w-full h-8 flex gap-2">
           {[...Array(5)].map((_, i) => <div key={i} className="flex-1 rounded bg-white/10 opacity-50 relative overflow-hidden"><motion.div className="absolute inset-0 bg-indigo-400" animate={{ x: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }} /></div>)}
         </div>
         
         <div className="mt-6 flex items-center gap-4">
           <div className="w-12 h-12 rounded-full border border-white/20 border-t-indigo-400 animate-spin" />
           <div className="text-[10px] text-white/40 font-mono space-y-1">
             <p>RK_INIT_SEQ: OK</p>
             <p>CORE_TEMP: OPTIMAL</p>
           </div>
         </div>
      </motion.div>

      {/* 3. Animated scan beam */}
      <motion.div className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent border-b border-cyan-400/30 mix-blend-screen" animate={{ top: ['-20%', '120%'] }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }} />
      
      {/* 5. Minimal dust particles */}
      {[...Array(20)].map((_, i) => (
         <motion.div key={i} className="absolute w-1 h-1 bg-white/20 rounded-full"
           style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
           animate={{ y: [0, -100], opacity: [0, 1, 0] }}
           transition={{ repeat: Infinity, duration: 5 + Math.random() * 5, delay: Math.random() * 5 }}
         />
      ))}
    </div>
  )
}

export function ArchiveScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1000px]">
      {/* 4. Spotlight */}
      <motion.div className="absolute top-0 right-0 w-[60vw] h-[60vw] rounded-full bg-amber-500/10 blur-[100px] mix-blend-screen" animate={{ x: [-100, 100, -100], y: [-50, 50, -50] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} />
      
      {/* 1. Giant floating timeline wall */}
      <div className="absolute top-0 bottom-0 left-[20%] w-[2px] bg-gradient-to-b from-transparent via-amber-500/30 to-transparent">
        {[10, 30, 50, 70, 90].map(top => (
          <motion.div key={top} className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-black border-2 border-amber-500 rounded-full" style={{ top: `${top}%` }} animate={{ boxShadow: ['0 0 0 rgba(245, 158, 11, 0)', '0 0 30px rgba(245, 158, 11, 0.8)', '0 0 0 rgba(245, 158, 11, 0)'] }} transition={{ repeat: Infinity, duration: 3, delay: top/20 }} />
        ))}
      </div>

      {/* 2. Moving memory cards */}
      {['IDEA', 'TRY', 'BUILD', 'LEARN', 'SYSTEM', 'FUTURE', 'RAGHAV', 'RK'].map((word, i) => (
        <motion.div key={word} className="absolute w-64 h-80 bg-white/5 backdrop-blur-md rounded-xl border border-amber-500/20 flex items-center justify-center p-8 text-amber-500/10 font-serif italic text-6xl shadow-2xl"
          initial={{ top: `${(i*12)%80}%`, left: `${20 + (i*25)%60}%`, rotateX: 20, rotateY: 30, zIndex: i }}
          animate={{ y: [-20, 20, -20], rotateX: [20, 25, 20], rotateY: [30, 35, 30] }}
          transition={{ repeat: Infinity, duration: 10 + i, ease: "easeInOut" }}
        >
          {word}
        </motion.div>
      ))}

      {/* 3. Animated paper/glass stack */}
      <div className="absolute right-[-10%] top-[40%] w-[40vw] h-[40vw]">
        {[0, 1, 2, 3].map(i => (
          <motion.div key={i} className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl border border-amber-500/20 shadow-2xl"
            style={{ transformOrigin: 'bottom right' }}
            animate={{ rotateZ: [-10 * i, -12 * i, -10 * i], x: [-i*30, -i*40, -i*30] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: i }}
          />
        ))}
      </div>
    </div>
  )
}

export function WebNetworkScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
       {/* 4. Data streams */}
       {[20, 40, 60, 80].map((top, i) => (
         <motion.div key={i} className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" style={{ top: `${top}%` }}>
            <motion.div className="h-full w-48 bg-cyan-400 shadow-[0_0_20px_cyan]" animate={{ x: ['-200vw', '100vw'] }} transition={{ repeat: Infinity, duration: 4 + i*1.5, ease: "linear", delay: i }} />
         </motion.div>
       ))}
       
       {/* 2. Connection cables */}
       <svg className="absolute inset-0 w-full h-full opacity-40">
         <motion.path d="M 200 300 Q 500 100 800 400 T 1400 300" fill="transparent" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="4" />
         <motion.path d="M 300 600 Q 600 800 900 500 T 1500 600" fill="transparent" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="4" />
         <motion.path d="M -100 200 Q 400 400 600 700 T 1200 800" fill="transparent" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" strokeDasharray="10 10" animate={{ strokeDashoffset: [0, 100] }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} />
       </svg>

       {/* 1. Giant browser windows */}
       {[{url:"locas.online", x: "5%", y:"10%", color:"cyan-500"}, {url:"xova.pro", x: "50%", y:"5%", color:"purple-500"}, {url:"ovaai.bio", x: "30%", y:"55%", color:"blue-500"}].map((b, i) => (
         <motion.div key={b.url} className={`absolute w-[700px] h-[500px] bg-black/40 backdrop-blur-md rounded-2xl border border-${b.color}/20 opacity-30 shadow-[0_0_50px_rgba(0,0,0,0.5)]`} style={{ left: b.x, top: b.y }}
           animate={{ y: [-20, 20, -20], rotate: [-2, 2, -2] }} transition={{ repeat: Infinity, duration: 15 + i*2, ease: "easeInOut" }}
         >
            <div className="h-16 border-b border-white/10 flex items-center px-8 gap-6">
              <div className="flex gap-3"><div className="w-4 h-4 rounded-full bg-white/20"/><div className="w-4 h-4 rounded-full bg-white/20"/><div className="w-4 h-4 rounded-full bg-white/20"/></div>
              <div className="flex-1 bg-white/5 rounded-full h-8 flex items-center px-6 font-mono text-sm text-white/30">{b.url}</div>
            </div>
            <div className="p-10 space-y-6">
               <div className="w-full h-48 bg-white/5 rounded-xl flex items-center justify-center">
                  <motion.div className={`w-24 h-24 rounded-full border border-${b.color}/50`} animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 4 }} />
               </div>
               <div className="w-1/2 h-6 bg-white/5 rounded" />
               <div className="w-2/3 h-6 bg-white/5 rounded" />
               <div className="w-full h-6 bg-white/5 rounded" />
            </div>
         </motion.div>
       ))}
    </div>
  )
}

export function ProjectGalaxyScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1200px]">
      {/* 4. Nebula glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/40 via-black to-black" />
      
      {/* 3. Diagonal cinematic light streaks */}
      <motion.div className="absolute top-0 right-[20%] w-[4px] h-[300px] bg-gradient-to-b from-transparent via-white to-transparent opacity-30 rotate-45" animate={{ y: ['-100vh', '150vh'], x: ['-50vw', '50vw'] }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} />
      <motion.div className="absolute top-[20%] left-[10%] w-[2px] h-[400px] bg-gradient-to-b from-transparent via-violet-300 to-transparent opacity-20 rotate-45" animate={{ y: ['-100vh', '150vh'], x: ['-50vw', '50vw'] }} transition={{ repeat: Infinity, duration: 7, ease: "linear", delay: 2 }} />

      {/* 1 & 2. Galaxy Core & Orbiting Planets */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160vw] h-[160vw] max-w-[2000px] max-h-[2000px]" style={{ transform: 'rotateX(70deg)' }}>
        <motion.div className="w-full h-full relative" animate={{ rotateZ: 360 }} transition={{ repeat: Infinity, duration: 200, ease: "linear" }}>
           
           {/* Center Core */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-violet-500/20 blur-[100px]" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif italic text-8xl text-violet-100/50 mix-blend-screen drop-shadow-[0_0_30px_rgba(139,92,246,0.8)]" style={{ transform: 'rotateX(-70deg)' }}>
             RK
           </div>

           {/* Orbit Rings & Planets */}
           {['LOCAS', 'Xova', 'OvaAI', 'MAURYA', 'सूत्र तंत्र', 'BRAHMA', 'Digital Property', 'Education', 'Fast-Form', 'Local Search'].map((name, i) => (
             <div key={name} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/20" style={{ width: `${(i+2)*8}%`, height: `${(i+2)*8}%` }}>
               <motion.div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 -translate-y-1/2 flex items-center justify-center" style={{ transformOrigin: `0 ${((i+2)*4)}%` }} animate={{ rotateZ: -360 }} transition={{ repeat: Infinity, duration: 30 + i*15, ease: "linear" }}>
                  <div className="w-6 h-6 bg-violet-300/60 rounded-full shadow-[0_0_20px_rgba(196,181,253,1)]" />
                  {/* Keep text upright by counter-rotating the rotation of the inner planet rotation + parent galaxy rotation, but CSS is tricky, so let's just make it a glowing orb and don't worry about text uprightness too much. We can apply a fixed rotation. */}
                  <span className="absolute left-10 text-[14px] font-mono whitespace-nowrap text-white/50" style={{ transform: 'rotateX(-70deg)' }}>{name}</span>
               </motion.div>
             </div>
           ))}
        </motion.div>
      </div>
    </div>
  )
}

export default function CoreBackgrounds({ type }: { type: string }) {
  if (type === 'ParticleNetworkBackground') return <HomeScene />;
  if (type === 'ArchiveBackground') return <ArchiveScene />;
  if (type === 'WebNetworkBackground') return <WebNetworkScene />;
  if (type === 'ProjectGalaxyBackground') return <ProjectGalaxyScene />;
  return null;
}
