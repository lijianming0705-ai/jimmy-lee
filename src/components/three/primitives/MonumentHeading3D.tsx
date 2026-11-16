import { Center, RoundedBox, Text3D } from '@react-three/drei';
import { helvetikerBoldUrl } from '../../../assets/fonts/fonts';
import { TagCapsule3D } from './TagCapsule3D';

interface MonumentHeading3DProps {
  eyebrow: string;
  title: string;
  position?: [number, number, number];
  accentColor?: string;
  size?: number;
  height?: number;
  barWidth?: number;
}

export function MonumentHeading3D({
  eyebrow,
  title,
  position = [0, 2.3, 0],
  accentColor = '#38bdf8',
  size = 0.48,
  height = 0.15,
  barWidth = 7.4,
}: MonumentHeading3DProps) {
  return (
    <group position={position}>
      <TagCapsule3D
        label={eyebrow}
        position={[0, 0.72, 0.08]}
        width={Math.max(2.9, eyebrow.length * 0.125 + 0.5)}
        height={0.28}
        accentColor={accentColor}
        fontSize={0.105}
      />

      <Center position={[0, 0.1, 0]}>
        <Text3D
          font={helvetikerBoldUrl}
          size={size}
          height={height}
          curveSegments={10}
          bevelEnabled
          bevelThickness={0.022}
          bevelSize={0.014}
          bevelSegments={4}
          letterSpacing={0.04}
        >
          {title}
          <meshPhysicalMaterial
            color="#f1f5f9"
            metalness={0.86}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.62}
            iridescenceIOR={1.35}
            emissive={accentColor}
            emissiveIntensity={0.12}
          />
        </Text3D>
      </Center>

      {/* Architectural brushed titanium beam & glowing energy core */}
      <group position={[0, -0.42, 0]}>
        <RoundedBox args={[barWidth, 0.09, 0.2]} radius={0.025} smoothness={3}>
          <meshStandardMaterial color="#162033" metalness={0.85} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0, 0, 0.09]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, barWidth - 0.4, 12]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={1.9}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-barWidth / 2 - 0.16, 0, 0.04]} rotation={[0.4, 0.6, 0]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={1.6}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[barWidth / 2 + 0.16, 0, 0.04]} rotation={[0.4, -0.6, 0]}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={1.6}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}
