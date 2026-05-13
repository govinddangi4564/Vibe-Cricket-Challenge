import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Stumps3D = ({ isHit, position = [0, -2, 5.5] }) => {
  const stumpRefs = [useRef(), useRef(), useRef()];
  const bailsRef = useRef();

  // Create a realistic stump shape using LatheGeometry
  const points = [];
  for (let i = 0; i < 10; i++) {
    points.push(new THREE.Vector2(Math.sin(i * 0.2) * 0.02 + 0.04, i * 0.15));
  }
  const stumpGeo = new THREE.LatheGeometry(points, 32);

  useFrame((state, delta) => {
    if (isHit) {
      stumpRefs.forEach((ref, i) => {
        if (ref.current) {
          ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, 0.8 + Math.random(), 0.1);
          ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, (i - 1) * 0.5, 0.1);
          ref.current.position.z += delta * 5;
        }
      });
      if (bailsRef.current) {
        bailsRef.current.position.y += delta * 4;
        bailsRef.current.position.z += delta * 6;
        bailsRef.current.rotation.x += delta * 10;
      }
    } else {
      // Reset logic
      stumpRefs.forEach((ref, i) => {
        if (ref.current) {
          ref.current.rotation.set(0, 0, 0);
          ref.current.position.set([ -0.28, 0, 0.28 ][i], 0, 0);
        }
      });
      if (bailsRef.current) {
        bailsRef.current.position.set(0, 1.48, 0);
        bailsRef.current.rotation.set(0, 0, 0);
      }
    }
  });

  return (
    <group position={position}>
      {[ -0.28, 0, 0.28 ].map((x, i) => (
        <mesh 
          key={i} 
          ref={stumpRefs[i]}
          position={[x, 0, 0]} 
          geometry={stumpGeo}
          castShadow
        >
          <meshPhysicalMaterial 
            color="#fcd34d" 
            metalness={0.2} 
            roughness={0.1}
            emissive={isHit ? "#ff0000" : "#000000"}
            emissiveIntensity={isHit ? 2 : 0}
          />
        </mesh>
      ))}
      
      {/* LED Bails (Zing Bails) */}
      <group ref={bailsRef} position={[0, 1.48, 0]}>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.025, 0.25, 4, 8]} />
          <meshPhysicalMaterial 
            color="#fcd34d" 
            emissive={isHit ? "#ff0000" : "#000000"}
            emissiveIntensity={isHit ? 5 : 0}
          />
        </mesh>
        <mesh position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.025, 0.25, 4, 8]} />
          <meshPhysicalMaterial 
            color="#fcd34d" 
            emissive={isHit ? "#ff0000" : "#000000"}
            emissiveIntensity={isHit ? 5 : 0}
          />
        </mesh>
      </group>

      {/* Ground Socket Detail */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1, 0.2]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
    </group>
  );
};

export default Stumps3D;
