'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Mesh } from 'three';
import { OrbitControls, Environment, Float } from '@react-three/drei';

const AbstractShape = () => {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.5, 2]} />
        <meshPhysicalMaterial 
          color="#4F46E5"
          metalness={0.9}
          roughness={0.1}
          transmission={0.6} // Glass-like property
          thickness={1.5}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
};

export const Hero3DScene = () => {
  return (
    <div className="h-[600px] w-full absolute top-0 right-0 z-0 pointer-events-none lg:pointer-events-auto opacity-50 lg:opacity-100">
      <Canvas camera={{ position: [0, 0, 7] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#4338CA" />
        <AbstractShape />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};
