import { useMemo, useRef } from 'react';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import * as THREE from 'three';
import { CONDUIT_CURVE } from './stations';

export function SpatialEnvironment() {
  const pulseBeaconRef = useRef<THREE.Mesh>(null);

  const { leftRailGeo, rightRailGeo, portalTransforms } = useMemo(() => {
    const sampleCount = 96;
    const leftPoints: THREE.Vector3[] = [];
    const rightPoints: THREE.Vector3[] = [];
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i <= sampleCount; i++) {
      const t = i / sampleCount;
      const center = CONDUIT_CURVE.getPoint(t);
      const tangent = CONDUIT_CURVE.getTangent(t).normalize();
      const side = new THREE.Vector3().crossVectors(tangent, up).normalize();
      leftPoints.push(center.clone().addScaledVector(side, -1.65));
      rightPoints.push(center.clone().addScaledVector(side, 1.65));
    }

    const leftCurve = new THREE.CatmullRomCurve3(leftPoints);
    const rightCurve = new THREE.CatmullRomCurve3(rightPoints);

    const leftGeo = new THREE.TubeGeometry(leftCurve, 120, 0.035, 8, false);
    const rightGeo = new THREE.TubeGeometry(rightCurve, 120, 0.035, 8, false);

    // 14 hexagonal floating spatial gate arches spaced between stations
    const portals: { pos: [number, number, number]; rot: [number, number, number]; color: string }[] = [];
    const portalCount = 14;
    for (let i = 1; i < portalCount; i++) {
      const t = i / portalCount;
      // Skip placing portals directly inside a station center
      const nearStation = [0, 0.25, 0.5, 0.75, 1].some((s) => Math.abs(t - s) < 0.045);
      if (nearStation) continue;

      const pt = CONDUIT_CURVE.getPoint(t);
      const tangent = CONDUIT_CURVE.getTangent(t).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, -1),
        tangent
      );
      const euler = new THREE.Euler().setFromQuaternion(quat);
      portals.push({
        pos: [pt.x, pt.y + 3.15, pt.z],
        rot: [euler.x, euler.y, euler.z],
        color: i % 2 === 0 ? '#38bdf8' : '#a855f7',
      });
    }

    return { leftRailGeo: leftGeo, rightRailGeo: rightGeo, portalTransforms: portals };
  }, []);

  useFrame((state) => {
    if (pulseBeaconRef.current) {
      const t = (state.clock.elapsedTime * 0.14) % 1;
      const pt = CONDUIT_CURVE.getPoint(t);
      pulseBeaconRef.current.position.set(pt.x, pt.y + 0.14, pt.z);
    }
  });

  return (
    <>
      <color attach="background" args={['#03060d']} />
      <fog attach="fog" args={['#03060d', 15, 33]} />

      {/* 100% Procedural offline Lightformer studio rig (zero external HDRI requests) */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#f8fafc"
          scale={[16, 4, 1]}
          position={[0, 8, 4]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#38bdf8"
          scale={[14, 5, 1]}
          position={[-10, 2, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#a855f7"
          scale={[14, 5, 1]}
          position={[10, 2, 0]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.4}
          color="#1e3a8a"
          scale={[18, 18, 1]}
          position={[0, -8, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </Environment>

      {/* Primary scene lighting */}
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight position={[10, 14, 12]} intensity={1.65} color="#e2e8f0" />
      <directionalLight position={[-12, -4, -10]} intensity={0.95} color="#38bdf8" />
      <pointLight position={[0, 4, 6]} intensity={1.8} distance={30} color="#38bdf8" />

      {/* Deep-space starfield & energy particulates spanning all 5 stations */}
      <Sparkles
        count={420}
        scale={[56, 20, 125]}
        position={[0, 0, -48]}
        size={2.2}
        speed={0.35}
        opacity={0.62}
        color="#7dd3fc"
      />
      <Sparkles
        count={240}
        scale={[48, 16, 120]}
        position={[0, 1, -48]}
        size={2.8}
        speed={0.25}
        opacity={0.45}
        color="#c084fc"
      />

      {/* 3D Spatial Transit Conduit Rails */}
      <mesh geometry={leftRailGeo}>
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.35}
          toneMapped={false}
        />
      </mesh>
      <mesh geometry={rightRailGeo}>
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.35}
          toneMapped={false}
        />
      </mesh>

      {/* Travelling energy data packet along the spatial rail */}
      <mesh ref={pulseBeaconRef}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={2.8}
          toneMapped={false}
        />
      </mesh>

      {/* Floating hexagonal 3D transit arches */}
      {portalTransforms.map((portal, idx) => (
        <group key={idx} position={portal.pos} rotation={portal.rot}>
          <mesh>
            <torusGeometry args={[6.1, 0.045, 6, 6]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.85}
              roughness={0.25}
              emissive={portal.color}
              emissiveIntensity={0.48}
            />
          </mesh>
        </group>
      ))}

      {/* Post-processing bloom tuned strictly for emissive neon rims */}
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.9} mipmapBlur intensity={0.55} />
      </EffectComposer>
    </>
  );
}
