import { useEffect, useRef, useState } from 'react';
import { Center, Text3D } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { helvetikerBoldUrl } from '../../../assets/fonts/fonts';
import { PROFILE } from '../../../data/profile';
import { useSpatialStore } from '../../../store/spatialStore';
import { Button3D } from '../primitives/Button3D';
import { GlassMonolith } from '../primitives/GlassMonolith';
import { SpatialText } from '../primitives/SpatialText';
import { StationPlinth3D } from '../primitives/StationPlinth3D';
import { TagCapsule3D } from '../primitives/TagCapsule3D';
import { STATIONS } from '../world/stations';

const CORE_PALETTE = ['#38bdf8', '#a855f7', '#22d3ee', '#34d399'];

function GyroscopicNeuralCore() {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const spinBoostRef = useRef(0);
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  const activeColor = CORE_PALETTE[paletteIndex];

  useFrame((state, delta) => {
    spinBoostRef.current = THREE.MathUtils.damp(spinBoostRef.current, 0, 2.2, delta);
    const speed = 1 + spinBoostRef.current;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.35 * speed;
      outerRingRef.current.rotation.y += delta * 0.55 * speed;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= delta * 0.72 * speed;
      midRingRef.current.rotation.z += delta * 0.42 * speed;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x -= delta * 0.9 * speed;
      innerRingRef.current.rotation.z -= delta * 0.65 * speed;
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * 0.85 * speed;
      crystalRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.25;
      const pulseScale = 1 + Math.sin(state.clock.elapsedTime * 2.4) * 0.04 + (hovered ? 0.06 : 0);
      crystalRef.current.scale.setScalar(pulseScale);
    }
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += delta * 0.6 * speed;
      orbitGroupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  const handleCoreClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    spinBoostRef.current = 5.2;
    setPaletteIndex((prev) => (prev + 1) % CORE_PALETTE.length);
  };

  return (
    <group
      position={[0, -0.35, -0.55]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={handleCoreClick}
    >
      {/* Outer titanium gimbal ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.45, 0.042, 16, 64]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.92}
          roughness={0.18}
          emissive={activeColor}
          emissiveIntensity={hovered ? 0.65 : 0.35}
        />
      </mesh>

      {/* Mid glowing energy ring */}
      <mesh ref={midRingRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.15, 0.028, 16, 64]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={hovered ? 2.2 : 1.45}
          toneMapped={false}
        />
      </mesh>

      {/* Inner brushed ring */}
      <mesh ref={innerRingRef} rotation={[0, Math.PI / 3, Math.PI / 4]}>
        <torusGeometry args={[0.85, 0.024, 16, 48]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>

      {/* Faceted refractive glass outer core + emissive inner kernel */}
      <mesh ref={crystalRef}>
        <icosahedronGeometry args={[0.48, 0]} />
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.2}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.05}
          iridescence={0.85}
          iridescenceIOR={1.45}
          transparent
          opacity={0.78}
        />
        <mesh>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color={activeColor}
            emissive={activeColor}
            emissiveIntensity={2.6}
            toneMapped={false}
          />
        </mesh>
      </mesh>

      {/* 6 Orbiting telemetry nodes */}
      <group ref={orbitGroupRef}>
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.32, Math.sin(angle * 2) * 0.28, Math.sin(angle) * 1.32]}
            >
              <octahedronGeometry args={[0.072, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? activeColor : '#e2e8f0'}
                emissive={i % 2 === 0 ? activeColor : '#a855f7'}
                emissiveIntensity={1.8}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

export function OriginStation() {
  const goToStation = useSpatialStore((s) => s.goToStation);
  const scrollHintRef = useRef<THREE.Group>(null);
  const stationPos = STATIONS[0].position;

  useFrame((state) => {
    if (scrollHintRef.current) {
      scrollHintRef.current.position.y = -2.35 + Math.sin(state.clock.elapsedTime * 2.1) * 0.055;
    }
  });

  return (
    <group position={stationPos}>
      <StationPlinth3D accentColor="#38bdf8" radius={5.6} position={[0, -2.92, 0]} />

      {/* Top online status capsule */}
      <TagCapsule3D
        label={PROFILE.identity.status}
        position={[0, 2.78, 0.15]}
        width={4.6}
        height={0.28}
        accentColor="#38bdf8"
        fontSize={0.105}
      />

      {/* Extruded beveled 3D Hero Monument Title */}
      <group position={[0, 1.72, 0.1]}>
        <Center>
          <Text3D
            font={helvetikerBoldUrl}
            size={0.84}
            height={0.24}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.028}
            bevelSize={0.018}
            bevelSegments={5}
            letterSpacing={0.05}
          >
            {PROFILE.identity.name}
            <meshPhysicalMaterial
              color="#f8fafc"
              metalness={0.88}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.06}
              iridescence={0.72}
              iridescenceIOR={1.4}
              emissive="#38bdf8"
              emissiveIntensity={0.14}
            />
          </Text3D>
        </Center>

        {/* Horizontal glowing horizon beam */}
        <mesh position={[0, -0.56, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.016, 0.016, 8.6, 12]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Centerpiece Interactive 3D Gyroscopic Core */}
      <GyroscopicNeuralCore />

      {/* Left Identity Monolith */}
      <GlassMonolith
        width={3.15}
        height={2.55}
        depth={0.24}
        position={[-3.32, -0.45, 0.25]}
        rotation={[0, 0.12, 0]}
        accentColor="#38bdf8"
        interactive
      >
        <TagCapsule3D
          label="IDENTITY // ARCHITECT"
          position={[0, 0.9, 0.02]}
          width={2.15}
          height={0.24}
          accentColor="#38bdf8"
          fontSize={0.088}
        />
        <SpatialText variant="bold" fontSize={0.23} color="#f8fafc" position={[0, 0.48, 0.02]}>
          {PROFILE.identity.fullName}
        </SpatialText>
        <SpatialText variant="monoBold" fontSize={0.115} color="#38bdf8" position={[0, 0.16, 0.02]}>
          {PROFILE.identity.role}
        </SpatialText>
        <SpatialText
          variant="regular"
          fontSize={0.108}
          color="#cbd5e1"
          position={[0, -0.36, 0.02]}
          maxWidth={2.7}
          lineHeight={1.42}
        >
          {PROFILE.identity.tagline}
        </SpatialText>
        <TagCapsule3D
          label={PROFILE.identity.location}
          position={[0, -0.92, 0.02]}
          width={2.1}
          height={0.24}
          accentColor="#22d3ee"
          fontSize={0.088}
        />
      </GlassMonolith>

      {/* Right Spatial Navigation Command Stack */}
      <GlassMonolith
        width={3.15}
        height={2.55}
        depth={0.24}
        position={[3.32, -0.45, 0.25]}
        rotation={[0, -0.12, 0]}
        accentColor="#a855f7"
        interactive
      >
        <TagCapsule3D
          label="WARP CONTROLS"
          position={[0, 0.9, 0.02]}
          width={2.05}
          height={0.24}
          accentColor="#a855f7"
          fontSize={0.088}
        />
        <Button3D
          label="EXPLORE PROJECTS"
          position={[0, 0.34, 0.04]}
          width={2.55}
          height={0.44}
          accentColor="#22d3ee"
          fontSize={0.115}
          iconType="chevron"
          onClick={() => goToStation(3)}
        />
        <Button3D
          label="CAPABILITY MATRIX"
          position={[0, -0.22, 0.04]}
          width={2.55}
          height={0.44}
          accentColor="#a855f7"
          fontSize={0.115}
          iconType="diamond"
          onClick={() => goToStation(2)}
        />
        <Button3D
          label="CONTACT PORTAL"
          position={[0, -0.78, 0.04]}
          width={2.55}
          height={0.44}
          accentColor="#34d399"
          fontSize={0.115}
          iconType="chevron"
          onClick={() => goToStation(4)}
        />
      </GlassMonolith>

      {/* Bottom 3D flight guidance beacon */}
      <group ref={scrollHintRef} position={[0, -2.35, 0.35]}>
        <TagCapsule3D
          label="SCROLL OR CLICK DOCK TO FLY // CLICK CORE TO PULSE"
          width={4.65}
          height={0.25}
          accentColor="#38bdf8"
          fontSize={0.088}
        />
      </group>
    </group>
  );
}
