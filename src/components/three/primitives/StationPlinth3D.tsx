import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StationPlinth3DProps {
  accentColor: string;
  radius?: number;
  position?: [number, number, number];
}

export function StationPlinth3D({
  accentColor,
  radius = 5.4,
  position = [0, -2.92, 0],
}: StationPlinth3DProps) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group position={position}>
      {/* Main dark obsidian octagonal pedestal */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[radius, radius * 1.07, 0.36, 8]} />
        <meshStandardMaterial color="#070c17" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Beveled metallic trim step */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[radius * 0.86, radius * 0.9, 0.06, 8]} />
        <meshStandardMaterial color="#162136" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Glowing outer orbital inlay */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[radius * 0.81, radius * 0.835, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.65}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Rotating dashed inner calibration ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[radius * 0.56, radius * 0.585, 8]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.1}
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
