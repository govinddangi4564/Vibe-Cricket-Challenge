import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Bat3D from './Bat3D';

const Player3D = ({ type = 'batsman', isSwinging = false, position = [0, -2, 5] }) => {
  const isBatsman = type === 'batsman';
  const accentColor = isBatsman ? '#3b82f6' : '#ef4444'; // Cyber Blue vs Cyber Red
  const metalColor = '#cbd5e1';
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Mechanical "Breathing" - sharper movement
      groupRef.current.position.y = -2 + Math.sin(state.clock.elapsedTime * 4) * 0.02;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, position[0], 0.2);

      if (isBatsman) {
        if (isSwinging) {
          groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, -Math.PI * 0.15, 0.3);
          groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.1, 0.2);
        } else {
          groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.1);
          groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.1);
        }
      }
    }
  });

  return (
    <group ref={groupRef} position={[position[0], -2, position[2]]}>
      
      {/* Robotic Torso - Segmented */}
      <group position={[0, 1.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.5, 0.35]} />
          <meshPhysicalMaterial color={metalColor} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Core Reactor */}
        <mesh position={[0, 0, -0.18]}>
          <circleGeometry args={[0.12, 32]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2} />
        </mesh>
      </group>
      
      {/* Mechanical Waist/Joint */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.4, 8]} />
        <meshPhysicalMaterial color="#334155" metalness={1} roughness={0.2} />
      </mesh>

      {/* Robotic Head */}
      <group position={[0, 2.05, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.35, 0.35, 0.35]} />
          <meshPhysicalMaterial color={metalColor} metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Glowing Visor */}
        <mesh position={[0, 0.05, -0.18]}>
          <boxGeometry args={[0.3, 0.08, 0.02]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={3} />
        </mesh>
        {/* Antenna */}
        <mesh position={[0.12, 0.2, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.2]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
      </group>

      {/* Cybernetic Arms */}
      <group position={[0, 1.6, 0]}>
        {/* Left Arm */}
        <group position={[-0.4, -0.3, -0.1]} rotation={[-1.1, 0, 0.4]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.07, 0.7, 4, 8]} />
            <meshPhysicalMaterial color={metalColor} metalness={0.8} />
          </mesh>
          {/* Glow Band */}
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.08, 0.01, 8, 16]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} />
          </mesh>
        </group>
        {/* Right Arm */}
        <group position={[0.4, -0.3, -0.1]} rotation={[-1.1, 0, -0.4]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.07, 0.7, 4, 8]} />
            <meshPhysicalMaterial color={metalColor} metalness={0.8} />
          </mesh>
          {/* Glow Band */}
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.08, 0.01, 8, 16]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} />
          </mesh>
        </group>
      </group>

      {/* Robotic Legs */}
      <group position={[-0.2, 0.4, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.1, 0.8, 4, 8]} />
          <meshPhysicalMaterial color={metalColor} metalness={0.9} />
        </mesh>
        {/* Joint */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshPhysicalMaterial color="#1e293b" metalness={1} />
        </mesh>
      </group>
      
      <group position={[0.2, 0.4, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.1, 0.8, 4, 8]} />
          <meshPhysicalMaterial color={metalColor} metalness={0.9} />
        </mesh>
        {/* Joint */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshPhysicalMaterial color="#1e293b" metalness={1} />
        </mesh>
      </group>

      {/* Cybernetic Hands/Gloves */}
      {isBatsman && (
        <>
          <group position={[-0.1, 1.1, -0.7]}>
            <mesh castShadow>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshPhysicalMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
            </mesh>
          </group>
          <group position={[0.1, 1.05, -0.7]}>
            <mesh castShadow>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshPhysicalMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
            </mesh>
          </group>
          
          <Bat3D positionX={0} isSwinging={isSwinging} isEmbedded={true} />
        </>
      )}
    </group>
  );
};

export default Player3D;
