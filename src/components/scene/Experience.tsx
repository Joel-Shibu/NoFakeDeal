'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import IntelligenceCore from './IntelligenceCore';

interface ExperienceProps {
  isLoading: boolean;
  verdict?: 'safe' | 'caution' | 'avoid' | null;
}

export default function Experience({ isLoading, verdict }: ExperienceProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]} // Handle high DPI screens
      >
        <Suspense fallback={null}>
            {/* Ambient Base Light */}
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
            
            {/* The Hero Object */}
            <IntelligenceCore isLoading={isLoading} verdict={verdict} />
        </Suspense>
      </Canvas>
      
      {/* Optional: Vignette Overlay for focus */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent to-black/80 pointer-events-none" />
    </div>
  );
}
