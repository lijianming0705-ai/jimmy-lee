import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE, type PolyhedronType, type SkillDomain } from '../../../data/profile';
import { useSpatialStore } from '../../../store/spatialStore';
import { GlassMonolith } from '../primitives/GlassMonolith';
import { MonumentHeading3D } from '../primitives/MonumentHeading3D';
import { SpatialText } from '../primitives/SpatialText';
import { StationPlinth3D } from '../primitives/StationPlinth3D';
import { TagCapsule3D } from '../primitives/TagCapsule3D';
import { STATIONS } from '../world/stations';

function PolyhedronCrown({
  type,
  accentColor,
  active,
}: {
  type: PolyhedronType;
  accentColor: string;
  active: boolean;
}) {
  const solidRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const speed = active ? 2.1 : 0.9;
    if (solidRef.current) {
      solidRef.current.rotation.y += delta * speed;
      solidRef.current.rotation.x += delta * 0.45 * speed;
      solidRef.current.position.y = Math.sin(state.clock.elapsedTime * 2 + speed) * 0.045;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.8 * speed;
      ringRef.current.rotation.x = Math.PI / 2.6;
    }
  });

  const emissiveIntensity = active ? 0.85 : 0.35;

  return (
    <group position={[0, 1.15, 0.1]}>
      <mesh ref={solidRef}>
        {type === 'icosahedron' && <icosahedronGeometry args={[0.31, 0]} />}
        {type === 'torusKnot' && <torusKnotGeometry args={[0.21, 0.072, 64, 12]} />}
        {type === 'octahedron' && <octahedronGeometry args={[0.32, 0]} />}
        {type === 'dodecahedron' && <dodecahedronGeometry args={[0.3, 0]} />}
        <meshPhysicalMaterial
          color="#1e293b"
          metalness={0.78}
          roughness={0.14}
          clearcoat={1}
          iridescence={0.65}
          emissive={accentColor}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[0.45, 0.015, 10, 36]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={active ? 2.1 : 1.0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function SkillEnergyGauge({
  name,
  level,
  accentColor,
  y,
  active,
}: {
  name: string;
  level: number;
  accentColor: string;
  y: number;
  active: boolean;
}) {
  const barWidth = 1.72;
  const fillWidth = Math.max(0.2, barWidth * level);
  const fillX = -barWidth / 2 + fillWidth / 2;
  const pct = `${Math.round(level * 100)}%`;

  return (
    <group position={[0, y, 0.02]}>
      <SpatialText
        variant="regular"
        fontSize={0.095}
        color="#e2e8f0"
        anchorX="left"
        position={[-0.86, 0.12, 0]}
        maxWidth={1.38}
      >
        {name}
      </SpatialText>
      <SpatialText
        variant="monoBold"
        fontSize={0.088}
        color={accentColor}
        anchorX="right"
        position={[0.86, 0.12, 0]}
      >
        {pct}
      </SpatialText>

      {/* Outer translucent cylinder housing */}
      <mesh position={[0, -0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.042, 0.042, barWidth, 12]} />
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.35}
          roughness={0.15}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Volumetric glowing inner energy cylinder */}
      <mesh position={[fillX, -0.04, 0.01]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, fillWidth, 12]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={active ? 2.0 : 1.3}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function DomainTower({
  domain,
  x,
  active,
  onSelect,
}: {
  domain: SkillDomain;
  x: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <group position={[x, 0, 0]}>
      <PolyhedronCrown type={domain.polyhedron} accentColor={domain.accentColor} active={active} />

      <GlassMonolith
        width={2.18}
        height={2.85}
        depth={0.22}
        position={[0, -0.82, 0]}
        accentColor={domain.accentColor}
        active={active}
        interactive
        onClick={onSelect}
      >
        <TagCapsule3D
          label={domain.code}
          position={[0, 1.12, 0.02]}
          width={1.1}
          height={0.22}
          accentColor={domain.accentColor}
          fontSize={0.085}
        />
        <SpatialText
          variant="bold"
          fontSize={0.145}
          color="#f8fafc"
          position={[0, 0.78, 0.02]}
          maxWidth={1.95}
        >
          {domain.title}
        </SpatialText>

        {domain.skills.map((skill, idx) => (
          <SkillEnergyGauge
            key={skill.name}
            name={skill.name}
            level={skill.level}
            accentColor={domain.accentColor}
            y={0.34 - idx * 0.45}
            active={active}
          />
        ))}
      </GlassMonolith>
    </group>
  );
}

export function SkillsStation() {
  const stationPos = STATIONS[2].position;
  const activeIndex = useSpatialStore((s) => s.activeSkillDomainIndex);
  const setActiveSkillDomain = useSpatialStore((s) => s.setActiveSkillDomain);
  const towerXs = [-3.6, -1.2, 1.2, 3.6];

  return (
    <group position={stationPos}>
      <StationPlinth3D accentColor="#a855f7" radius={5.6} position={[0, -2.92, 0]} />

      <MonumentHeading3D
        eyebrow="STATION 03 // MATRIX"
        title="CAPABILITIES"
        position={[0, 2.34, 0]}
        accentColor="#a855f7"
      />

      {/* Glowing 3D energy conduit bridges connecting the 4 polyhedral crowns */}
      <mesh position={[0, 1.15, 0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 7.2, 10]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>

      {PROFILE.skillDomains.map((domain, idx) => (
        <DomainTower
          key={domain.id}
          domain={domain}
          x={towerXs[idx] ?? 0}
          active={activeIndex === idx}
          onSelect={() => setActiveSkillDomain(idx)}
        />
      ))}
    </group>
  );
}
