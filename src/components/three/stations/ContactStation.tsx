import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE } from '../../../data/profile';
import { useSpatialStore } from '../../../store/spatialStore';
import { Button3D } from '../primitives/Button3D';
import { GlassMonolith } from '../primitives/GlassMonolith';
import { MonumentHeading3D } from '../primitives/MonumentHeading3D';
import { SpatialText } from '../primitives/SpatialText';
import { StationPlinth3D } from '../primitives/StationPlinth3D';
import { TagCapsule3D } from '../primitives/TagCapsule3D';
import { STATIONS } from '../world/stations';

function QuantumStargate({ lastPulseAt }: { lastPulseAt: number }) {
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const waveRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.25;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.45;
    }
    if (waveRingRef.current) {
      const elapsedSec = lastPulseAt > 0 ? (performance.now() - lastPulseAt) / 1000 : 10;
      if (elapsedSec < 1.8) {
        const progress = elapsedSec / 1.8;
        const scale = 1 + progress * 2.2;
        waveRingRef.current.scale.setScalar(scale);
        waveRingRef.current.visible = true;
        const mat = waveRingRef.current.material as THREE.MeshStandardMaterial;
        mat.opacity = (1 - progress) * 0.9;
      } else {
        waveRingRef.current.visible = false;
      }
    }
  });

  return (
    <group position={[0, -0.35, -2.05]}>
      {/* Segmented Stargate Outer Ring */}
      <group ref={outerRingRef}>
        <mesh>
          <torusGeometry args={[2.55, 0.075, 16, 64]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.9}
            roughness={0.2}
            emissive="#34d399"
            emissiveIntensity={0.4}
          />
        </mesh>
        {Array.from({ length: 12 }).map((_, idx) => {
          const angle = (idx / 12) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 2.55, Math.sin(angle) * 2.55, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.24, 0.14, 0.22]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#34d399' : '#38bdf8'}
                emissive={idx % 2 === 0 ? '#34d399' : '#38bdf8'}
                emissiveIntensity={1.45}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* Inner rotating cyan harmonic ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[2.05, 0.03, 12, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </mesh>

      {/* Expanding 3D shockwave ring on Signal Pulse */}
      <mesh ref={waveRingRef} visible={false}>
        <torusGeometry args={[1.4, 0.045, 12, 48]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#34d399"
          emissiveIntensity={2.6}
          transparent
          opacity={0.85}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function TotemEmblem({
  shape,
  color,
}: {
  shape: 'octahedron' | 'prism' | 'spire';
  color: string;
}) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 1.15;
      meshRef.current.position.y = 1.12 + Math.sin(state.clock.elapsedTime * 2) * 0.045;
    }
  });

  return (
    <group ref={meshRef} position={[0, 1.12, 0.12]}>
      {shape === 'octahedron' && (
        <mesh>
          <octahedronGeometry args={[0.3, 0]} />
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.82}
            roughness={0.14}
            clearcoat={1}
            emissive={color}
            emissiveIntensity={0.85}
          />
        </mesh>
      )}
      {shape === 'prism' && (
        <mesh rotation={[0.2, 0.5, 0]}>
          <boxGeometry args={[0.42, 0.28, 0.14]} />
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.82}
            roughness={0.14}
            clearcoat={1}
            emissive={color}
            emissiveIntensity={0.85}
          />
        </mesh>
      )}
      {shape === 'spire' && (
        <mesh>
          <coneGeometry args={[0.24, 0.48, 6]} />
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.82}
            roughness={0.14}
            clearcoat={1}
            emissive={color}
            emissiveIntensity={0.85}
          />
        </mesh>
      )}
    </group>
  );
}

export function ContactStation() {
  const stationPos = STATIONS[4].position;
  const copiedEmail = useSpatialStore((s) => s.copiedEmail);
  const pulseCount = useSpatialStore((s) => s.pulseCount);
  const lastPulseAt = useSpatialStore((s) => s.lastPulseAt);
  const copyEmailToClipboard = useSpatialStore((s) => s.copyEmailToClipboard);
  const triggerSignalPulse = useSpatialStore((s) => s.triggerSignalPulse);
  const goToStation = useSpatialStore((s) => s.goToStation);

  return (
    <group position={stationPos}>
      <StationPlinth3D accentColor="#34d399" radius={5.6} position={[0, -2.92, 0]} />

      <MonumentHeading3D
        eyebrow="STATION 05 // NEXUS"
        title="CONTACT PORTAL"
        position={[0, 2.34, 0]}
        accentColor="#34d399"
      />

      <QuantumStargate lastPulseAt={lastPulseAt} />

      {/* LEFT TOTEM: GitHub Identity & Portfolio Repo */}
      <group position={[-3.25, -0.58, 0.25]} rotation={[0, 0.1, 0]}>
        <TotemEmblem shape="octahedron" color="#38bdf8" />
        <GlassMonolith width={2.85} height={2.55} depth={0.22} accentColor="#38bdf8" interactive>
          <TagCapsule3D
            label="CHANNEL 01 // GITHUB"
            position={[0, 0.92, 0.02]}
            width={2.15}
            height={0.23}
            accentColor="#38bdf8"
            fontSize={0.086}
          />
          <SpatialText variant="bold" fontSize={0.175} color="#f8fafc" position={[0, 0.52, 0.02]}>
            {PROFILE.contact.githubHandle}
          </SpatialText>
          <SpatialText
            variant="regular"
            fontSize={0.098}
            color="#cbd5e1"
            position={[0, 0.18, 0.02]}
            maxWidth={2.45}
            lineHeight={1.38}
          >
            Open-source AI systems, WebGL engines, and full-stack tooling repositories.
          </SpatialText>
          <Button3D
            label="OPEN GITHUB PROFILE"
            position={[0, -0.38, 0.04]}
            width={2.35}
            height={0.38}
            accentColor="#38bdf8"
            fontSize={0.1}
            iconType="chevron"
            onClick={() => window.open(PROFILE.contact.githubUrl, '_blank', 'noopener,noreferrer')}
          />
          <Button3D
            label="VIEW SITE SOURCE"
            position={[0, -0.88, 0.04]}
            width={2.35}
            height={0.38}
            accentColor="#a855f7"
            fontSize={0.1}
            iconType="diamond"
            onClick={() =>
              window.open(PROFILE.contact.portfolioRepoUrl, '_blank', 'noopener,noreferrer')
            }
          />
        </GlassMonolith>
      </group>

      {/* CENTER TOTEM: Direct Email Transmitter */}
      <group position={[0, -0.58, 0.42]}>
        <TotemEmblem shape="prism" color="#34d399" />
        <GlassMonolith
          width={3.15}
          height={2.55}
          depth={0.24}
          accentColor="#34d399"
          active={copiedEmail}
          interactive
        >
          <TagCapsule3D
            label="CHANNEL 02 // DIRECT LINK"
            position={[0, 0.92, 0.02]}
            width={2.45}
            height={0.23}
            accentColor="#34d399"
            fontSize={0.086}
          />
          <SpatialText variant="monoBold" fontSize={0.195} color="#f8fafc" position={[0, 0.5, 0.02]}>
            {PROFILE.contact.email}
          </SpatialText>
          <TagCapsule3D
            label={
              copiedEmail ? 'COPIED TO CLIPBOARD' : PROFILE.contact.availability
            }
            position={[0, 0.15, 0.04]}
            width={2.82}
            height={0.23}
            accentColor={copiedEmail ? '#34d399' : '#22d3ee'}
            fontSize={0.07}
          />
          <Button3D
            label={copiedEmail ? 'EMAIL COPIED' : 'COPY EMAIL ADDRESS'}
            position={[0, -0.38, 0.04]}
            width={2.55}
            height={0.4}
            accentColor="#34d399"
            active={copiedEmail}
            fontSize={0.105}
            iconType="diamond"
            onClick={() => {
              void copyEmailToClipboard();
            }}
          />
          <Button3D
            label="LAUNCH MAIL CLIENT"
            position={[0, -0.88, 0.04]}
            width={2.55}
            height={0.38}
            accentColor="#22d3ee"
            fontSize={0.1}
            iconType="chevron"
            onClick={() => {
              window.location.href = `mailto:${PROFILE.contact.email}`;
            }}
          />
        </GlassMonolith>
      </group>

      {/* RIGHT TOTEM: Quantum Signal Pulse & Return Warp */}
      <group position={[3.25, -0.58, 0.25]} rotation={[0, -0.1, 0]}>
        <TotemEmblem shape="spire" color="#a855f7" />
        <GlassMonolith width={2.85} height={2.55} depth={0.22} accentColor="#a855f7" interactive>
          <TagCapsule3D
            label="CHANNEL 03 // TELEMETRY"
            position={[0, 0.92, 0.02]}
            width={2.3}
            height={0.23}
            accentColor="#a855f7"
            fontSize={0.084}
          />
          <SpatialText variant="bold" fontSize={0.175} color="#f8fafc" position={[0, 0.52, 0.02]}>
            {`PULSES EMITTED: ${pulseCount}`}
          </SpatialText>
          <SpatialText
            variant="regular"
            fontSize={0.098}
            color="#cbd5e1"
            position={[0, 0.18, 0.02]}
            maxWidth={2.45}
            lineHeight={1.38}
          >
            Test the quantum stargate emitter or warp back to Origin Station 01.
          </SpatialText>
          <Button3D
            label="EMIT SIGNAL PULSE"
            position={[0, -0.38, 0.04]}
            width={2.35}
            height={0.38}
            accentColor="#a855f7"
            fontSize={0.1}
            iconType="diamond"
            onClick={triggerSignalPulse}
          />
          <Button3D
            label="WARP TO ORIGIN"
            position={[0, -0.88, 0.04]}
            width={2.35}
            height={0.38}
            accentColor="#38bdf8"
            fontSize={0.1}
            iconType="chevron"
            onClick={() => goToStation(0)}
          />
        </GlassMonolith>
      </group>
    </group>
  );
}
