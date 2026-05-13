import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Bat3D = ({ positionX, isSwinging, isEmbedded = false }) => {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Position tracking - Match player with slight lag for weight feel
      // Only do this if NOT embedded (legacy support)
      if (!isEmbedded) {
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, positionX, 0.15);
      }
      
      if (isSwinging) {
        // Aggressive swing rotation
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -Math.PI * 0.8, 0.4);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -Math.PI * 0.3, 0.3);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, Math.PI * 0.2, 0.2);
      } else {
        // Natural stance/ready position - tilted based on movement
        const tiltX = (positionX / 5) * 0.2;
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, tiltX, 0.15);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.2, 0.1);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, -0.2, 0.1);
      }
    }
  });

  // Position relative to parent (either world or Player)
  const basePosition = isEmbedded ? [0, 1.05, -0.7] : [0, -0.9, 5.35];

  return (
    <group ref={groupRef} position={basePosition}> {/* Centered in player's hands if embedded */}
      {/* Pivot point is now groupRef itself */}
      
      {/* Handle - Centered so it's held in hands */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.6, 16]} />
        <meshStandardMaterial color="#111111" roughness={0.9} />
      </mesh>
      
      {/* Blade - Realistic English Willow Look */}
      <mesh position={[0, -0.7, 0]} castShadow>
        <boxGeometry args={[0.35, 1.3, 0.1]} />
        <meshStandardMaterial 
          color="#e3c5a1" 
          roughness={0.5} 
          metalness={0}
        />
      </mesh>
      
      {/* Bat Sticker/Brand */}
      <mesh position={[0, -0.5, 0.055]}>
        <planeGeometry args={[0.22, 0.4]} />
        <meshStandardMaterial color="#1e3a8a" />
      </mesh>

      {/* Shadow for Bat */}
      <pointLight position={[0, -1, 0]} intensity={0.1} color="black" />
    </group>
  );
};

export default Bat3D;
