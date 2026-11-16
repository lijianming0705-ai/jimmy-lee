import { useEffect, useRef, useState } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { SpatialText } from './SpatialText';

interface Button3DProps {
  label: string;
  onClick: () => void;
  position?: [number, number, number];
  width?: number;
  height?: number;
  depth?: number;
  accentColor?: string;
  active?: boolean;
  fontSize?: number;
  iconType?: 'diamond' | 'chevron' | 'none';
}

export function Button3D({
  label,
  onClick,
  position = [0, 0, 0],
  width = 2.4,
  height = 0.46,
  depth = 0.14,
  accentColor = '#38bdf8',
  active = false,
  fontSize = 0.135,
  iconType = 'diamond',
}: Button3DProps) {
  const capRef = useRef<THREE.Group>(null);
  const gemRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((_, delta) => {
    if (capRef.current) {
      const targetZ = pressed ? -0.025 : hovered || active ? 0.048 : 0.015;
      capRef.current.position.z = THREE.MathUtils.damp(capRef.current.position.z, targetZ, 12, delta);
    }
    if (gemRef.current && iconType === 'diamond') {
      gemRef.current.rotation.y += delta * (hovered || active ? 2.6 : 1.1);
      gemRef.current.rotation.x += delta * 0.6;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = () => {
    setHovered(false);
    setPressed(false);
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setPressed(true);
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setPressed(false);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick();
  };

  const glowIntensity = active ? 2.1 : hovered ? 1.55 : 0.65;
  const textXOffset = iconType === 'none' ? 0 : 0.12;

  return (
    <group
      position={position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
    >
      {/* Outer brushed metallic bezel */}
      <RoundedBox args={[width, height, depth]} radius={0.045} smoothness={3}>
        <meshStandardMaterial
          color={hovered || active ? '#1e293b' : '#0f172a'}
          metalness={0.86}
          roughness={0.24}
        />
      </RoundedBox>

      {/* Raised interactive keycap */}
      <group ref={capRef} position={[0, 0, 0.015]}>
        <RoundedBox
          args={[Math.max(0.2, width - 0.08), Math.max(0.16, height - 0.08), depth * 0.78]}
          radius={0.035}
          smoothness={3}
        >
          <meshPhysicalMaterial
            color={active ? '#0e2942' : hovered ? '#13223a' : '#091122'}
            metalness={0.45}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive={accentColor}
            emissiveIntensity={active ? 0.32 : hovered ? 0.18 : 0.05}
          />
        </RoundedBox>

        {/* Bottom glowing rim strip */}
        <mesh position={[0, -height / 2 + 0.055, depth * 0.42]}>
          <boxGeometry args={[Math.max(0.15, width - 0.24), 0.02, 0.016]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={glowIntensity}
            toneMapped={false}
          />
        </mesh>

        {/* 3D icon geometry */}
        {iconType === 'diamond' && (
          <mesh ref={gemRef} position={[-width / 2 + 0.23, 0, depth * 0.48]}>
            <octahedronGeometry args={[Math.min(0.085, height * 0.22), 0]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={glowIntensity}
              metalness={0.5}
              roughness={0.2}
              toneMapped={false}
            />
          </mesh>
        )}
        {iconType === 'chevron' && (
          <mesh
            ref={gemRef}
            position={[-width / 2 + 0.23, 0, depth * 0.48]}
            rotation={[0, 0, -Math.PI / 2]}
          >
            <coneGeometry args={[Math.min(0.068, height * 0.18), 0.13, 3]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={glowIntensity}
              toneMapped={false}
            />
          </mesh>
        )}

        <SpatialText
          variant="monoBold"
          fontSize={fontSize}
          color={hovered || active ? '#f8fafc' : '#cbd5e1'}
          position={[textXOffset, 0.005, depth * 0.46]}
          maxWidth={width - 0.38}
        >
          {label}
        </SpatialText>
      </group>
    </group>
  );
}
