import { useMemo, useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE, type ProjectItem, type SculptureType } from '../../../data/profile';
import { useSpatialStore } from '../../../store/spatialStore';
import { Button3D } from '../primitives/Button3D';
import { GlassMonolith } from '../primitives/GlassMonolith';
import { MonumentHeading3D } from '../primitives/MonumentHeading3D';
import { SpatialText } from '../primitives/SpatialText';
import { StationPlinth3D } from '../primitives/StationPlinth3D';
import { TagCapsule3D } from '../primitives/TagCapsule3D';
import { STATIONS } from '../world/stations';

function VoxelMatrixSculpture({ color }: { color: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const cubesRef = useRef<(THREE.Mesh | null)[]>([]);

  const coords = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          arr.push([x * 0.14, y * 0.14, z * 0.14]);
        }
      }
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.65;
      groupRef.current.rotation.x = 0.32;
    }
    const t = state.clock.elapsedTime;
    cubesRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const wave = 0.72 + Math.sin(t * 2.8 + idx * 0.45) * 0.28;
      mesh.scale.setScalar(wave);
    });
  });

  return (
    <group ref={groupRef}>
      {coords.map((pos, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            cubesRef.current[idx] = el;
          }}
          position={pos}
        >
          <boxGeometry args={[0.095, 0.095, 0.095]} />
          <meshStandardMaterial
            color={idx % 3 === 0 ? color : '#1e293b'}
            emissive={color}
            emissiveIntensity={idx % 3 === 0 ? 1.5 : 0.35}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function OrbitalAgentsSculpture({ color }: { color: string }) {
  const orbitRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 1.4;
      orbitRef.current.rotation.z += delta * 0.55;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.9;
    }
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.17, 0]} />
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.8}
          roughness={0.14}
          clearcoat={1}
          emissive={color}
          emissiveIntensity={1.2}
        />
      </mesh>
      <group ref={orbitRef}>
        {[0, 1, 2].map((i) => {
          const angle = (i / 3) * Math.PI * 2;
          return (
            <group key={i} rotation={[i * 0.6, angle, 0]}>
              <mesh>
                <torusGeometry args={[0.34, 0.01, 8, 32]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.95} />
              </mesh>
              <mesh position={[0.34, 0, 0]}>
                <tetrahedronGeometry args={[0.07, 0]} />
                <meshStandardMaterial
                  color="#f8fafc"
                  emissive={color}
                  emissiveIntensity={1.8}
                  toneMapped={false}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function CrystalWaveSculpture({ color }: { color: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.55;
    }
    const t = state.clock.elapsedTime;
    barsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const h = 0.65 + Math.sin(t * 3.1 + idx * 0.85) * 0.42;
      mesh.scale.y = h;
      mesh.position.y = (h - 1) * 0.14;
    });
  });

  return (
    <group ref={groupRef}>
      {[-0.24, -0.12, 0, 0.12, 0.24].map((x, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            barsRef.current[idx] = el;
          }}
          position={[x, 0, 0]}
        >
          <boxGeometry args={[0.075, 0.42, 0.075]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? color : '#38bdf8'}
            emissive={color}
            emissiveIntensity={idx % 2 === 0 ? 1.55 : 0.9}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function ShaderKnotSculpture({ color }: { color: string }) {
  const knotRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 1.1;
      knotRef.current.rotation.x += delta * 0.45;
    }
  });

  return (
    <mesh ref={knotRef}>
      <torusKnotGeometry args={[0.22, 0.072, 72, 14]} />
      <meshPhysicalMaterial
        color="#1e293b"
        metalness={0.55}
        roughness={0.12}
        clearcoat={1}
        clearcoatRoughness={0.05}
        iridescence={1}
        iridescenceIOR={1.45}
        emissive={color}
        emissiveIntensity={0.75}
      />
    </mesh>
  );
}

function ProjectSculpture({
  type,
  color,
  scale = 1,
}: {
  type: SculptureType;
  color: string;
  scale?: number;
}) {
  return (
    <group scale={scale}>
      {type === 'voxelMatrix' && <VoxelMatrixSculpture color={color} />}
      {type === 'orbitalAgents' && <OrbitalAgentsSculpture color={color} />}
      {type === 'crystalWave' && <CrystalWaveSculpture color={color} />}
      {type === 'shaderKnot' && <ShaderKnotSculpture color={color} />}
    </group>
  );
}

function ProjectPedestal({
  project,
  x,
  isSelected,
  onInspect,
}: {
  project: ProjectItem;
  x: number;
  isSelected: boolean;
  onInspect: () => void;
}) {
  return (
    <group position={[x, 0, 0]}>
      {/* Live 3D kinetic sculpture mounted above monolith */}
      <group position={[0, 0.94, 0.08]}>
        <ProjectSculpture type={project.sculptureType} color={project.accentColor} scale={0.98} />
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.56, 0.62, 0.05, 8]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.85}
            roughness={0.22}
            emissive={project.accentColor}
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>

      {/* Project Monolith Card */}
      <GlassMonolith
        width={2.26}
        height={2.64}
        depth={0.22}
        position={[0, -0.92, 0]}
        accentColor={project.accentColor}
        active={isSelected}
        interactive
        onClick={onInspect}
      >
        <TagCapsule3D
          label={`${project.index} // ${project.category}`}
          position={[0, 1.02, 0.02]}
          width={2.02}
          height={0.22}
          accentColor={project.accentColor}
          fontSize={0.075}
        />

        <SpatialText
          variant="bold"
          fontSize={0.16}
          color="#f8fafc"
          position={[0, 0.66, 0.02]}
          maxWidth={2.0}
        >
          {project.title}
        </SpatialText>

        <SpatialText
          variant="regular"
          fontSize={0.092}
          color="#cbd5e1"
          position={[0, 0.22, 0.02]}
          maxWidth={1.96}
          lineHeight={1.38}
        >
          {project.summary}
        </SpatialText>

        {/* Tech stack mini capsules */}
        <TagCapsule3D
          label={project.techStack.slice(0, 2).join('  |  ')}
          position={[0, -0.26, 0.02]}
          width={1.92}
          height={0.22}
          accentColor="#38bdf8"
          fontSize={0.076}
        />

        <Button3D
          label="INSPECT 3D"
          position={[0, -0.68, 0.04]}
          width={1.88}
          height={0.34}
          accentColor={project.accentColor}
          fontSize={0.095}
          iconType="diamond"
          onClick={onInspect}
        />

        <Button3D
          label="GITHUB REPO"
          position={[0, -1.08, 0.04]}
          width={1.88}
          height={0.32}
          accentColor="#a855f7"
          fontSize={0.09}
          iconType="chevron"
          onClick={() => window.open(project.repoUrl, '_blank', 'noopener,noreferrer')}
        />
      </GlassMonolith>
    </group>
  );
}

function ProjectInspectionStage({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const stageRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (stageRef.current) {
      stageRef.current.position.z = THREE.MathUtils.damp(stageRef.current.position.z, 2.55, 8, delta);
    }
  });

  return (
    <group ref={stageRef} position={[0, -0.26, 1.4]}>
      <GlassMonolith
        width={7.4}
        height={3.85}
        depth={0.28}
        accentColor={project.accentColor}
        active
      >
        {/* Left holographic sculpture stage */}
        <group position={[-2.18, 0.05, 0.3]}>
          <RoundedBox args={[2.35, 3.15, 0.06]} radius={0.05} smoothness={3}>
            <meshStandardMaterial color="#030712" metalness={0.75} roughness={0.35} />
          </RoundedBox>
          <group position={[0, 0.38, 0.45]}>
            <ProjectSculpture
              type={project.sculptureType}
              color={project.accentColor}
              scale={1.55}
            />
          </group>
          <TagCapsule3D
            label={`EXHIBIT ${project.index} // LIVE 3D`}
            position={[0, -0.82, 0.12]}
            width={1.95}
            height={0.24}
            accentColor={project.accentColor}
            fontSize={0.085}
          />
          <TagCapsule3D
            label={project.techStack.join(' / ')}
            position={[0, -1.2, 0.12]}
            width={2.15}
            height={0.24}
            accentColor="#38bdf8"
            fontSize={0.072}
          />
        </group>

        {/* Right architectural inspection readout */}
        <group position={[1.25, 0, 0.06]}>
          <TagCapsule3D
            label={`${project.index} // ${project.category}`}
            position={[-0.95, 1.46, 0.02]}
            width={2.4}
            height={0.24}
            accentColor={project.accentColor}
            fontSize={0.085}
          />
          <SpatialText
            variant="bold"
            fontSize={0.34}
            color="#f8fafc"
            anchorX="left"
            position={[-2.15, 1.05, 0.02]}
          >
            {project.title}
          </SpatialText>
          <SpatialText
            variant="regular"
            fontSize={0.12}
            color="#cbd5e1"
            anchorX="left"
            position={[-2.15, 0.66, 0.02]}
            maxWidth={4.15}
            lineHeight={1.4}
          >
            {project.summary}
          </SpatialText>

          {project.architectureNotes.map((note, idx) => (
            <group key={idx} position={[-2.08, 0.18 - idx * 0.34, 0.02]}>
              <mesh position={[0, 0, 0]}>
                <octahedronGeometry args={[0.045, 0]} />
                <meshStandardMaterial
                  color={project.accentColor}
                  emissive={project.accentColor}
                  emissiveIntensity={1.9}
                  toneMapped={false}
                />
              </mesh>
              <SpatialText
                variant="regular"
                fontSize={0.102}
                color="#e2e8f0"
                anchorX="left"
                position={[0.14, 0, 0]}
                maxWidth={3.95}
                lineHeight={1.32}
              >
                {note}
              </SpatialText>
            </group>
          ))}

          {/* Metrics row */}
          {project.metrics.map((metric, idx) => (
            <TagCapsule3D
              key={metric}
              label={metric}
              position={[-1.45 + idx * 1.42, -0.92, 0.02]}
              width={1.34}
              height={0.24}
              accentColor={project.accentColor}
              fontSize={0.068}
            />
          ))}

          {/* Action buttons */}
          <Button3D
            label="OPEN GITHUB REPO"
            position={[-1.12, -1.42, 0.05]}
            width={2.05}
            height={0.4}
            accentColor={project.accentColor}
            fontSize={0.1}
            iconType="chevron"
            onClick={() => window.open(project.repoUrl, '_blank', 'noopener,noreferrer')}
          />
          <Button3D
            label="CLOSE STAGE [ESC]"
            position={[1.12, -1.42, 0.05]}
            width={2.05}
            height={0.4}
            accentColor="#f43f5e"
            fontSize={0.1}
            iconType="diamond"
            onClick={onClose}
          />
        </group>
      </GlassMonolith>
    </group>
  );
}

export function ProjectsStation() {
  const stationPos = STATIONS[3].position;
  const selectedProjectId = useSpatialStore((s) => s.selectedProjectId);
  const selectProject = useSpatialStore((s) => s.selectProject);
  const pedestalXs = [-3.75, -1.25, 1.25, 3.75];

  const selectedProject = useMemo(
    () => PROFILE.projects.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  return (
    <group position={stationPos}>
      <StationPlinth3D accentColor="#22d3ee" radius={5.7} position={[0, -2.92, 0]} />

      <MonumentHeading3D
        eyebrow="STATION 04 // SHOWCASE"
        title="SELECTED WORKS"
        position={[0, 2.34, 0]}
        accentColor="#22d3ee"
      />

      {PROFILE.projects.map((project, idx) => (
        <ProjectPedestal
          key={project.id}
          project={project}
          x={pedestalXs[idx] ?? 0}
          isSelected={selectedProjectId === project.id}
          onInspect={() => selectProject(project.id)}
        />
      ))}

      {selectedProject && (
        <ProjectInspectionStage
          project={selectedProject}
          onClose={() => selectProject(null)}
        />
      )}
    </group>
  );
}
