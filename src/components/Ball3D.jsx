import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Ball3D = ({ position, isGolden }) => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Fast rotation for visibility
      meshRef.current.rotation.x += delta * 30;
      meshRef.current.rotation.y += delta * 15;
    }
  });

  return (
    <group position={[position.x, position.y, position.z]}>
      {/* The Ball - Slightly larger for better visibility */}
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial 
          color={isGolden ? '#fbbf24' : '#ef4444'} 
          metalness={isGolden ? 0.9 : 0.2}
          roughness={0.1}
          emissive={isGolden ? '#fbbf24' : '#ef4444'}
          emissiveIntensity={isGolden ? 0.8 : 0.2}
        />
      </mesh>
      
      {/* The Seam - High contrast for visibility */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.221, 0.015, 8, 32]} />
        <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
      </mesh>

      {/* Light following the ball to make it pop */}
      <pointLight 
        intensity={1.5} 
        color={isGolden ? '#fbbf24' : '#ff0000'} 
        distance={5} 
        decay={2}
      />
      
      {/* Subtle trail or glow */}
      <mesh scale={[1.2, 1.2, 1.2]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color={isGolden ? '#fbbf24' : '#ef4444'} transparent opacity={0.15} />
      </mesh>
    </group>
  );
};

export default Ball3D;
