import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => { setComplete(true); setTimeout(onComplete, 800); }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6" animate={{ y: complete ? "-100%" : "0%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <div className="relative w-32 h-32 mb-12 flex items-center justify-center">
        <motion.svg viewBox="0 0 40 40" className="w-full h-full fill-none stroke-white stroke-[1.5]" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.2, ease: "easeInOut" }}>
          <path d="M12 28V12C12 12 24 12 24 15.5C24 19 12 20 12 20M16 20L28 28M28 12V28" />
        </motion.svg>
        <motion.div className="absolute w-40 h-40 border border-white/20 rounded-full" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, delay: 0.2 }} />
        <motion.div className="absolute w-2 h-2 bg-white rounded-full -top-1" animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} style={{ originX: 0.5, originY: 10 }} />
      </div>
      <motion.p className="font-serif italic text-2xl md:text-3xl tracking-tight text-white/80 mb-12 text-center" initial={{ opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.4, duration: 0.8 }}>
        Welcome to Raghav Kashyap's Digital Universe
      </motion.p>
      <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.5, ease: "easeInOut" }} />
      </div>
    </motion.div>
  );
}
