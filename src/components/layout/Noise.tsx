import { memo } from "react";
const Noise = memo(() => {
  return (
    <div className="pointer-events-none fixed inset-0 z-[999] opacity-[0.08] mix-blend-screen">
      <svg className="h-full w-full opacity-[0.8]"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="matrix" values="1 0 0 0 0, 0 1 0 0 0, 0 0 1 0 0, 0 0 0 0.5 0" /></filter><rect width="100%" height="100%" filter="url(#noise)" /></svg>
    </div>
  );
});
Noise.displayName = "Noise";
export default Noise;
