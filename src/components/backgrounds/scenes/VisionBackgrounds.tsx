import { motion } from "motion/react";

export function SanskritMandalaScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1200px]">
       {/* 1. Giant rotating mandala */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] max-w-[1500px] max-h-[1500px] opacity-30 mix-blend-screen" style={{ transform: 'rotateX(60deg)' }}>
          <motion.div className="absolute inset-0 rounded-full border-2 border-orange-500/20" animate={{ rotateZ: 360 }} transition={{ repeat: Infinity, duration: 160, ease: "linear" }}>
             <div className="w-full h-full bg-[repeating-conic-gradient(from_0deg,transparent_0deg,transparent_10deg,rgba(249,115,22,0.1)_10deg,rgba(249,115,22,0.1)_20deg)] rounded-full mask-image-radial" />
          </motion.div>
          <motion.div className="absolute inset-[15%] rounded-full border-4 border-double border-orange-400/40" animate={{ rotateZ: -360 }} transition={{ repeat: Infinity, duration: 120, ease: "linear" }}>
             <div className="w-full h-full bg-[repeating-conic-gradient(from_0deg,transparent_0deg,transparent_30deg,rgba(249,115,22,0.2)_30deg,rgba(249,115,22,0.2)_60deg)] rounded-full mask-image-radial" />
          </motion.div>
          <motion.div className="absolute inset-[30%] rounded-full border border-orange-300/30" animate={{ rotateZ: 360 }} transition={{ repeat: Infinity, duration: 80, ease: "linear" }} />
       </div>

       {/* 2. Sanskrit code terminal */}
       <motion.div className="absolute top-[20%] left-[10%] w-[450px] bg-black/60 backdrop-blur-xl border border-orange-500/30 rounded-xl p-8 shadow-[0_0_50px_rgba(249,115,22,0.15)]" animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}>
          <div className="flex gap-2 mb-6 border-b border-orange-500/20 pb-4">
            <div className="w-3 h-3 rounded-full bg-orange-500/50" />
            <div className="w-3 h-3 rounded-full bg-orange-400/50" />
            <div className="text-orange-200/50 text-[10px] font-mono ml-4 uppercase tracking-widest">Sanskrit OS Kernel</div>
          </div>
          <div className="font-mono text-orange-300 space-y-4 text-xs md:text-sm tracking-wider">
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 5, repeatDelay: 1 }}>{`> आरम्भ() // INIT`}</motion.div>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 5, delay: 0.5, repeatDelay: 1 }}>{`> लेख("नमस्ते विश्व") // PRINT`}</motion.div>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 5, delay: 1, repeatDelay: 1 }}>{`> यदि (ज्ञान === सत्य) {`}</motion.div>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 5, delay: 1.5, repeatDelay: 1 }} className="pl-6">{`कर्म चलतु /* EXECUTE */`}</motion.div>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 5, delay: 2, repeatDelay: 1 }}>{`}`}</motion.div>
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 5, delay: 2.5, repeatDelay: 1 }}>{`> समाप्ति // EXIT`}</motion.div>
             <motion.div className="w-3 h-4 bg-orange-400" animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} />
          </div>
       </motion.div>

       {/* 3. Floating Devanagari glyphs */}
       {['सूत्र', 'तंत्र', 'ज्ञान', 'संकेत', 'वाक्य', 'ब्रह्म'].map((glyph, i) => (
          <motion.div key={glyph} className="absolute font-serif text-6xl md:text-8xl text-orange-500/10 opacity-60 mix-blend-screen"
            initial={{ left: `${Math.random() * 80 + 10}%`, top: '100%', rotate: Math.random() * 360 }}
            animate={{ top: '-20%', rotate: Math.random() * 360 + 360 }}
            transition={{ repeat: Infinity, duration: 20 + i*5, ease: "linear", delay: i*2 }}>
            {glyph}
          </motion.div>
       ))}

       {/* 4. Compiler flow lines */}
       <svg className="absolute inset-0 w-full h-full opacity-60">
          <motion.path d="M 20vw 80vh Q 50vw 50vh 80vw 20vh" fill="transparent" stroke="rgba(249,115,22,0.4)" strokeWidth="2" strokeDasharray="10 10" animate={{ strokeDashoffset: [0, -100] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
          <motion.path d="M 80vw 80vh Q 50vw 50vh 20vw 20vh" fill="transparent" stroke="rgba(249,115,22,0.4)" strokeWidth="2" strokeDasharray="10 10" animate={{ strokeDashoffset: [0, -100] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
       </svg>
    </div>
  )
}

export function CreatorCosmosScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1000px]">
       {/* 1. Huge central creation core */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <motion.div className="absolute w-[800px] h-[800px] rounded-full bg-indigo-600/10 blur-[120px]" animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }} />
          <motion.div className="w-[300px] h-[300px] rounded-full border-[10px] border-double border-white/20 shadow-[0_0_150px_rgba(255,255,255,0.3)] bg-gradient-to-br from-indigo-900/50 to-violet-900/50 flex items-center justify-center" animate={{ rotateX: 360, rotateZ: 360 }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }}>
             <div className="w-1/2 h-1/2 bg-white/10 rounded-full blur-xl" />
          </motion.div>
       </div>

       {/* 2. System layer rings */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] max-w-[1500px] max-h-[1500px]" style={{ transform: 'rotateX(60deg)' }}>
          {['भाषा', 'आदेश', 'संकलक', 'तंत्र', 'सृजन'].map((layer, i) => (
             <motion.div key={layer} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-400/20" style={{ width: `${(i+2)*20}%`, height: `${(i+2)*20}%` }} animate={{ rotateZ: i%2===0 ? 360 : -360 }} transition={{ repeat: Infinity, duration: 60 + i*20, ease: "linear" }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black px-4 py-1 border border-indigo-500/30 text-indigo-200 font-sans tracking-widest" style={{ transform: 'rotateX(-60deg)' }}>{layer}</div>
             </motion.div>
          ))}
       </div>

       {/* 3. Cosmic diagram overlay */}
       <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20 mix-blend-screen" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 120, ease: "linear" }}>
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white stroke-[0.2]">
             <circle cx="50" cy="50" r="40" />
             <polygon points="50,10 90,75 10,75" />
             <polygon points="50,90 90,25 10,25" />
          </svg>
       </motion.div>
    </div>
  )
}

export function DigitalLandScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none perspective-[1200px]">
       {/* 1. 3D perspective land grid */}
       <div className="absolute bottom-[-20%] left-0 right-0 h-[100vh] bg-[linear-gradient(rgba(34,197,94,0.3)_2px,transparent_2px),linear-gradient(90deg,rgba(34,197,94,0.3)_2px,transparent_2px)] bg-[size:80px_80px] origin-bottom mask-image-b-t" style={{ transform: 'rotateX(75deg)' }}>
          <motion.div className="w-full h-full bg-gradient-to-t from-black via-transparent to-transparent" animate={{ y: [0, 80] }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} />
       </div>

       {/* Raised animated plots */}
       <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[400px]" style={{ transform: 'rotateX(75deg)' }}>
         {[ {x: "10%", y: "20%"}, {x: "60%", y: "40%"}, {x: "30%", y: "70%"} ].map((plot, i) => (
           <motion.div key={i} className="absolute w-20 h-20 bg-green-500/20 border-2 border-green-400 shadow-[0_0_30px_rgba(34,197,94,0.5)]" style={{ left: plot.x, top: plot.y }} animate={{ translateZ: [0, 50, 0], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 4, delay: i }} />
         ))}
       </div>

       {/* 2. Ownership cards */}
       <div className="absolute top-[20%] w-full flex justify-center gap-12 sm:gap-24">
          {['OWN', 'BUILD', 'HOST', 'RENT', 'TRANSFER'].map((card, i) => (
            <motion.div key={card} className="w-32 bg-green-950/40 backdrop-blur-md border border-green-500/40 p-4 rounded-lg text-center hidden md:block shadow-[0_0_20px_rgba(34,197,94,0.2)]" animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 6, delay: i*0.5 }}>
               <span className="text-green-300 font-mono tracking-widest text-xs uppercase">{card}</span>
            </motion.div>
          ))}
       </div>

       {/* 3 & 4. Digital gate access */}
       <motion.div className="absolute top-1/2 left-[10%] w-[200px] h-[300px] border-4 border-green-500/30 flex items-center justify-center" animate={{ borderColor: ['rgba(34,197,94,0.1)', 'rgba(34,197,94,0.6)', 'rgba(34,197,94,0.1)'] }} transition={{ repeat: Infinity, duration: 5 }}>
          <motion.div className="w-full h-1 bg-green-400/50" animate={{ y: ['-150px', '150px'] }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} />
          <div className="absolute bg-black px-2 text-green-300 font-mono text-xs uppercase">SECURE_GATE</div>
       </motion.div>
    </div>
  )
}

export default function VisionBackgrounds({ type }: { type: string }) {
  if (type === 'SanskritMandalaBackground') return <SanskritMandalaScene />;
  if (type === 'CreatorCosmosBackground') return <CreatorCosmosScene />;
  if (type === 'DigitalLandBackground') return <DigitalLandScene />;
  return null;
}
