import { RoundedBox } from '@react-three/drei';
import { SpatialText } from './SpatialText';

interface TagCapsule3DProps {
  label: string;
  position?: [number, number, number];
  width?: number;
  height?: number;
  accentColor?: string;
  fontSize?: number;
}

export function TagCapsule3D({
  label,
  position = [0, 0, 0],
  width = 1.15,
  height = 0.25,
  accentColor = '#38bdf8',
  fontSize = 0.095,
}: TagCapsule3DProps) {
  return (
    <group position={position}>
      <RoundedBox args={[width, height, 0.06]} radius={0.03} smoothness={3}>
        <meshStandardMaterial
          color="#0c1528"
          metalness={0.68}
          roughness={0.26}
          emissive={accentColor}
          emissiveIntensity={0.14}
        />
      </RoundedBox>
      <mesh position={[-width / 2 + 0.09, 0, 0.036]}>
        <boxGeometry args={[0.045, height * 0.56, 0.015]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      <SpatialText
        variant="monoBold"
        fontSize={fontSize}
        color="#e2e8f0"
        position={[0.03, 0, 0.038]}
        maxWidth={width - 0.16}
      >
        {label}
      </SpatialText>
    </group>
  );
}
