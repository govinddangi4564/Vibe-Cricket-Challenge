import React from 'react';
import { Stars, Environment, ContactShadows, Sky } from '@react-three/drei';
import * as THREE from 'three';

const Stadium3D = () => {
  return (
    <>
      <color attach="background" args={['#020617']} />

      {/* Night Sky with Atmosphere */}
      <Sky distance={450000} sunPosition={[0, -1, 0]} inclination={0} azimuth={0.25} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Pitch - More detailed with markings */}
      <group position={[0, -2, 0]}>
        {/* Main Pitch Surface */}
        <mesh rotation-x={-Math.PI / 2} position={[0, 0, -22]} receiveShadow>
          <planeGeometry args={[10, 80]} />
          <meshStandardMaterial
            color="#c2a47a"
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>

        {/* Crease Lines (Batsman End) */}
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 5.5]} receiveShadow>
          <planeGeometry args={[10, 0.15]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} />
        </mesh>

        {/* Crease Lines (Bowler End) */}
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, -50]} receiveShadow>
          <planeGeometry args={[10, 0.15]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} />
        </mesh>

        {/* Return Creases */}
        <mesh rotation-x={-Math.PI / 2} position={[-4, 0.01, 5.5]} receiveShadow>
          <planeGeometry args={[0.1, 4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position={[4, 0.01, 5.5]} receiveShadow>
          <planeGeometry args={[0.1, 4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Outfield - Rich Green with Mowing Patterns */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -2.1, 0]} receiveShadow>
        <circleGeometry args={[400, 64]} />
        <meshStandardMaterial
          color="#064e3b"
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Decorative Mowing Rings */}
      {[50, 100, 150, 200, 250, 300].map((radius, i) => (
        <mesh key={i} rotation-x={-Math.PI / 2} position={[0, -2.08, 0]}>
          <ringGeometry args={[radius, radius + 2, 64]} />
          <meshStandardMaterial color="#065f46" transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Stadium Boundary Wall */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -2, 0]}>
        <ringGeometry args={[350, 355, 64]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>

      {/* Floodlight Towers - High Fidelity */}
      {[
        [60, 0, -80], [-60, 0, -80],
        [80, 0, 20], [-80, 0, 20]
      ].map((pos, i) => (
        <group key={i} position={pos}>
          {/* Main Tower Structure */}
          <mesh position={[0, 20, 0]}>
            <boxGeometry args={[2, 45, 2]} />
            <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
          </mesh>
          {/* Lights Panel */}
          <group position={[0, 42, 0]} rotation={[Math.PI / 6, i < 2 ? 0 : Math.PI, 0]}>
            <mesh>
              <boxGeometry args={[12, 6, 1]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
            <pointLight intensity={4} color="#ffffff" distance={200} decay={1.5} castShadow />
            <mesh position={[0, 0, 0.55]}>
              <planeGeometry args={[11, 5]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        </group>
      ))}

      <ambientLight intensity={0.4} />
      <directionalLight
        position={[20, 50, 10]}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
    </>
  );
};

export default Stadium3D;
