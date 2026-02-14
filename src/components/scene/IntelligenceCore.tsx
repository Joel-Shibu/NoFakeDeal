'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface IntelligenceCoreProps {
  isLoading: boolean;
  verdict?: 'safe' | 'caution' | 'avoid' | null;
}

export default function IntelligenceCore({ isLoading, verdict }: IntelligenceCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Dynamic Color Logic
  const getGlowColor = () => {
    if (isLoading) return '#ffffff'; // White Pulse
    if (verdict === 'safe') return '#00ff9d'; // Neon Green
    if (verdict === 'caution') return '#ffaa00'; // Neon Amber
    if (verdict === 'avoid') return '#ff003c'; // Neon Red
    return '#888888'; // Idle Grey
  };

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Base Rotation
    const speed = isLoading ? 4 : 0.5;
    meshRef.current.rotation.x += delta * (speed * 0.2);
    meshRef.current.rotation.y += delta * (speed * 0.3);

    // Color Transition (Lerp)
    const targetColor = new THREE.Color(getGlowColor());
    // @ts-ignore - material.color exists on MeshPhysicalMaterial but TS complains on the generic
    if (meshRef.current.material.color) { 
        // @ts-ignore
        meshRef.current.material.color.lerp(targetColor, delta * 2);
    }
  });

  return (
    <group>
      {/* The Core Object (Abstract Icosahedron) */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={meshRef} scale={1.8}>
          <icosahedronGeometry args={[1, 0]} /> {/* Low poly look for tech feel */}
          <MeshTransmissionMaterial 
            backside
            samples={4}
            thickness={0.5}
            roughness={0.1}
            chromaticAberration={0.4}
            anisotropy={0.3}
            distortion={0.4}
            distortionScale={0.5}
            temporalDistortion={0.2}
            iridescence={1}
            iridescenceIOR={1}
            iridescenceThicknessRange={[0, 1400]}
            color={getGlowColor()}
          />
        </mesh>
      </Float>

      {/* Lighting Environment */}
      <Environment preset="city" />
      
      {/* Subtle Shadow */}
      <ContactShadows 
        position={[0, -2.5, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={4.5} 
        color={getGlowColor()} 
      />
    </group>
  );
}
