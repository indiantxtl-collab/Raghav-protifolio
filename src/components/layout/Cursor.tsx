import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [hoverText, setHoverText] = useState("");

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverData = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (hoverData || target.closest("a, button")) {
        setIsHovering(true);
        setHoverText(hoverData || "");
      } else {
        setIsHovering(false);
        setHoverText("");
      }
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <motion.div
        className="absolute w-2 h-2 bg-white rounded-full mix-blend-difference"
        animate={{ x: position.x - 4, y: position.y - 4, scale: isHovering ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 1000, damping: 40, mass: 0.1 }}
      />
      <motion.div
        className={cn(
          "absolute flex items-center justify-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm transition-colors",
          isHovering ? "border-white/80 bg-white/20" : ""
        )}
        animate={{ x: position.x - (isHovering ? 40 : 16), y: position.y - (isHovering ? 40 : 16), width: isHovering ? 80 : 32, height: isHovering ? 80 : 32 }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
      >
        {isHovering && hoverText && (
          <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="text-[10px] font-medium tracking-widest text-white uppercase">
            {hoverText}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
