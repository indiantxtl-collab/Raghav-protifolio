import { lazy, Suspense } from 'react';
import { cn } from "@/lib/utils";

const CoreBackgrounds = lazy(() => import('./scenes/CoreBackgrounds'));
const AppBackgrounds = lazy(() => import('./scenes/AppBackgrounds'));
const AILuxuryBackgrounds = lazy(() => import('./scenes/AILuxuryBackgrounds'));
const VisionBackgrounds = lazy(() => import('./scenes/VisionBackgrounds'));
const JourneyContactBackgrounds = lazy(() => import('./scenes/JourneyContactBackgrounds'));

type BgProps = { type: string; className?: string; };

export default function AnimatedBackground({ type, className }: BgProps) {
  let Component;
  
  if (['ParticleNetworkBackground', 'ArchiveBackground', 'WebNetworkBackground', 'ProjectGalaxyBackground'].includes(type)) {
     Component = CoreBackgrounds;
  } else if (['LocalMarketBackground', 'ChatAutomationBackground', 'SearchRadarBackground', 'LearningOrbitBackground'].includes(type)) {
     Component = AppBackgrounds;
  } else if (['AICoreBackground', 'AIIdentityBackground', 'LuxuryCommerceBackground'].includes(type)) {
     Component = AILuxuryBackgrounds;
  } else if (['SanskritMandalaBackground', 'CreatorCosmosBackground', 'DigitalLandBackground'].includes(type)) {
     Component = VisionBackgrounds;
  } else if (['TimelineStreamBackground', 'ContactSignalBackground'].includes(type)) {
     Component = JourneyContactBackgrounds;
  }

  return (
    <div className={cn("fixed inset-0 z-[0] pointer-events-none bg-black overflow-hidden bg-cover bg-center", className)}>
      <Suspense fallback={<div className="absolute inset-0 bg-black" />}>
         {Component && <Component type={type} />}
      </Suspense>
      {/* Global Noise Overlay */}
      <div className="absolute inset-0 z-50 opacity-[0.03] mix-blend-screen pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
    </div>
  );
}
