import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SpatialLoader3D() {
  const icoRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 1.4;
      icoRef.current.rotation.x += delta * 0.7;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 1.2;
      ringRef.current.rotation.x = Math.PI / 3;
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      <color attach="background" args={['#03060d']} />
      <ambientLight intensity={0.8} />
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.6}
          wireframe
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.35, 0.03, 12, 48]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.8}
        />
      </mesh>
    </group>
  );
}
