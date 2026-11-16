import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE } from '../../../data/profile';
import { GlassMonolith } from '../primitives/GlassMonolith';
import { MonumentHeading3D } from '../primitives/MonumentHeading3D';
import { SpatialText } from '../primitives/SpatialText';
import { StationPlinth3D } from '../primitives/StationPlinth3D';
import { TagCapsule3D } from '../primitives/TagCapsule3D';
import { STATIONS } from '../world/stations';

function HexMetricPillar({
  value,
  label,
  accentColor,
  heightScale,
  position,
}: {
  value: string;
  label: string;
  accentColor: string;
  heightScale: number;
  position: [number, number, number];
}) {
  const crystalRef = useRef<THREE.Mesh>(null);
  const pillarHeight = 0.55 + heightScale * 0.55;

  useFrame((_, delta) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 1.3;
    }
  });

  return (
    <group position={position}>
      {/* Hexagonal physical titanium pillar */}
      <mesh position={[0, pillarHeight / 2 - 0.55, 0]}>
        <cylinderGeometry args={[0.48, 0.54, pillarHeight, 6]} />
        <meshStandardMaterial color="#0b1324" metalness={0.82} roughness={0.24} />
      </mesh>

      {/* Glowing crown ring */}
      <mesh position={[0, pillarHeight - 0.53, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.04, 6]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.65}
          toneMapped={false}
        />
      </mesh>

      {/* Floating octahedral apex */}
      <mesh ref={crystalRef} position={[0, pillarHeight - 0.3, 0]}>
        <octahedronGeometry args={[0.11, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={2.0}
          toneMapped={false}
        />
      </mesh>

      {/* Front recessed dark nameplate + 3D readout */}
      <mesh position={[0, -0.22, 0.49]}>
        <boxGeometry args={[0.78, 0.44, 0.06]} />
        <meshStandardMaterial color="#050914" metalness={0.75} roughness={0.35} />
      </mesh>
      <SpatialText variant="bold" fontSize={0.175} color="#f8fafc" position={[0, -0.14, 0.535]}>
        {value}
      </SpatialText>
      <SpatialText variant="monoBold" fontSize={0.078} color={accentColor} position={[0, -0.32, 0.535]}>
        {label}
      </SpatialText>
    </group>
  );
}

export function AboutStation() {
  const stationPos = STATIONS[1].position;
  const [activeExpId, setActiveExpId] = useState<string>(PROFILE.experience[0].id);

  return (
    <group position={stationPos}>
      <StationPlinth3D accentColor="#60a5fa" radius={5.5} position={[0, -2.92, 0]} />

      <MonumentHeading3D
        eyebrow={PROFILE.about.eyebrow}
        title={PROFILE.about.heading}
        position={[0, 2.34, 0]}
        accentColor="#60a5fa"
      />

      {/* LEFT COLUMN: Engineering Narrative Monolith + 3D Hexagonal Metric Pillars */}
      <group position={[-2.48, 0, 0.15]}>
        <GlassMonolith
          width={4.45}
          height={2.05}
          depth={0.24}
          position={[0, 0.36, 0]}
          accentColor="#60a5fa"
          interactive
        >
          <TagCapsule3D
            label="SYSTEMS ARCHITECTURE"
            position={[-1.05, 0.72, 0.02]}
            width={2.05}
            height={0.23}
            accentColor="#60a5fa"
            fontSize={0.086}
          />
          <SpatialText
            variant="regular"
            fontSize={0.128}
            color="#e2e8f0"
            position={[0, 0.12, 0.02]}
            maxWidth={3.95}
            lineHeight={1.45}
          >
            {PROFILE.about.summaryLines.join(' ')}
          </SpatialText>
          <TagCapsule3D
            label={PROFILE.about.philosophy}
            position={[0, -0.68, 0.02]}
            width={4.0}
            height={0.24}
            accentColor="#a855f7"
            fontSize={0.082}
          />
        </GlassMonolith>

        {/* 3 Graduated 3D Hexagonal Metric Pillars */}
        <group position={[0, -1.78, 0.18]}>
          {PROFILE.about.pillars.map((pillar, idx) => (
            <HexMetricPillar
              key={pillar.label}
              value={pillar.value}
              label={pillar.label}
              accentColor={pillar.accentColor}
              heightScale={pillar.heightScale}
              position={[-1.48 + idx * 1.48, 0, 0]}
            />
          ))}
        </group>
      </group>

      {/* RIGHT COLUMN: 3D Chrono-Conduit Timeline */}
      <group position={[2.48, -0.52, 0.15]}>
        {/* Vertical glowing chrono energy pipe */}
        <mesh position={[-2.08, 0, -0.02]}>
          <cylinderGeometry args={[0.026, 0.026, 2.95, 12]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.65}
            toneMapped={false}
          />
        </mesh>

        {PROFILE.experience.map((exp, idx) => {
          const yPos = 1.06 - idx * 1.06;
          const isActive = activeExpId === exp.id;
          return (
            <group key={exp.id} position={[0, yPos, 0]}>
              {/* Spherical junction node on conduit */}
              <mesh position={[-2.08, 0, 0.02]}>
                <octahedronGeometry args={[isActive ? 0.13 : 0.095, 0]} />
                <meshStandardMaterial
                  color={exp.accentColor}
                  emissive={exp.accentColor}
                  emissiveIntensity={isActive ? 2.4 : 1.1}
                  toneMapped={false}
                />
              </mesh>
              {/* Horizontal connector rod */}
              <mesh position={[-1.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.015, 0.015, 0.36, 8]} />
                <meshStandardMaterial
                  color={exp.accentColor}
                  emissive={exp.accentColor}
                  emissiveIntensity={isActive ? 1.8 : 0.8}
                  toneMapped={false}
                />
              </mesh>

              <GlassMonolith
                width={3.85}
                height={0.94}
                depth={0.2}
                position={[0.15, 0, 0]}
                accentColor={exp.accentColor}
                active={isActive}
                interactive
                onClick={() => setActiveExpId(exp.id)}
              >
                <SpatialText
                  variant="monoBold"
                  fontSize={0.092}
                  color={exp.accentColor}
                  anchorX="left"
                  position={[-1.72, 0.27, 0.02]}
                >
                  {`${exp.period} // ${exp.organization}`}
                </SpatialText>
                <SpatialText
                  variant="bold"
                  fontSize={0.145}
                  color="#f8fafc"
                  anchorX="left"
                  position={[-1.72, 0.06, 0.02]}
                >
                  {exp.role}
                </SpatialText>
                <SpatialText
                  variant="regular"
                  fontSize={0.096}
                  color="#cbd5e1"
                  anchorX="left"
                  position={[-1.72, -0.2, 0.02]}
                  maxWidth={3.45}
                >
                  {isActive ? exp.highlights.join('  |  ') : exp.summary}
                </SpatialText>
              </GlassMonolith>
            </group>
          );
        })}
      </group>
    </group>
  );
}
