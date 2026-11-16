import { useEffect, useRef, useState, type ReactNode } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

interface GlassMonolithProps {
  width: number;
  height: number;
  depth?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  accentColor?: string;
  active?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  children?: ReactNode;
}

export function GlassMonolith({
  width,
  height,
  depth = 0.24,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  accentColor = '#38bdf8',
  active = false,
  interactive = false,
  onClick,
  children,
}: GlassMonolithProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!interactive) return;
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, interactive]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const targetZ = position[2] + (active ? 0.34 : hovered && interactive ? 0.16 : 0);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 7, delta);

    const targetTiltX =
      rotation[0] + (hovered && interactive ? -state.pointer.y * 0.045 : 0);
    const targetTiltY =
      rotation[1] + (hovered && interactive ? state.pointer.x * 0.06 : 0);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetTiltX, 6, delta);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetTiltY, 6, delta);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = () => {
    if (!interactive) return;
    setHovered(false);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!interactive || !onClick) return;
    e.stopPropagation();
    onClick();
  };

  const cornerX = width / 2 - 0.04;
  const cornerY = height / 2 - 0.04;
  const emissiveBoost = active ? 2.4 : hovered && interactive ? 1.8 : 1.05;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Outer beveled smoked physical glass slab */}
      <RoundedBox args={[width, height, depth]} radius={0.08} smoothness={4}>
        <meshPhysicalMaterial
          color="#0d172a"
          metalness={0.32}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.07}
          transparent
          opacity={0.76}
          iridescence={active || hovered ? 0.45 : 0.2}
        />
      </RoundedBox>

      {/* Solid matte dark titanium core plate for crisp foreground contrast */}
      <RoundedBox
        args={[Math.max(0.2, width - 0.14), Math.max(0.2, height - 0.14), depth * 0.72]}
        radius={0.05}
        smoothness={3}
      >
        <meshStandardMaterial color="#050914" metalness={0.76} roughness={0.44} />
      </RoundedBox>

      {/* Top glowing emissive accent trim bar */}
      <mesh position={[0, height / 2 - 0.055, depth / 2 + 0.008]}>
        <boxGeometry args={[Math.max(0.2, width - 0.34), 0.032, 0.025]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={emissiveBoost}
          toneMapped={false}
        />
      </mesh>

      {/* Bottom slim metallic balance rail */}
      <mesh position={[0, -height / 2 + 0.05, depth / 2 + 0.006]}>
        <boxGeometry args={[Math.max(0.2, width - 0.45), 0.02, 0.02]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* 4 structural 3D corner brackets */}
      {(
        [
          [-cornerX, cornerY],
          [cornerX, cornerY],
          [-cornerX, -cornerY],
          [cornerX, -cornerY],
        ] as [number, number][]
      ).map(([cx, cy], idx) => (
        <mesh key={idx} position={[cx, cy, 0]}>
          <boxGeometry args={[0.085, 0.085, depth + 0.03]} />
          <meshStandardMaterial
            color={active || hovered ? accentColor : '#475569'}
            emissive={active || hovered ? accentColor : '#000000'}
            emissiveIntensity={active ? 1.2 : 0.5}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Foreground content layer mounted safely ahead of outer glass surface */}
      <group position={[0, 0, depth / 2 + 0.035]}>{children}</group>
    </group>
  );
}
