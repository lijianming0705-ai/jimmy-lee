import { useEffect, useRef, useState } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE } from '../../../data/profile';
import { STATION_COUNT, useSpatialStore } from '../../../store/spatialStore';
import { SpatialText } from '../primitives/SpatialText';
import { CAMERA_CURVE, LOOKAT_CURVE, STATIONS, type StationMeta } from './stations';

function DockIconMesh({
  shape,
  color,
  active,
}: {
  shape: StationMeta['iconShape'];
  color: string;
  active: boolean;
}) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (active ? 2.4 : 0.9);
      meshRef.current.rotation.x += delta * 0.45;
    }
  });

  const emissiveIntensity = active ? 2.2 : 0.75;

  return (
    <group ref={meshRef}>
      {shape === 'octahedron' && (
        <mesh>
          <octahedronGeometry args={[0.048, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.6}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      )}
      {shape === 'prism' && (
        <mesh>
          <cylinderGeometry args={[0.042, 0.042, 0.072, 6]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.6}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      )}
      {shape === 'torus' && (
        <mesh>
          <torusKnotGeometry args={[0.03, 0.011, 36, 8]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.6}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      )}
      {shape === 'cubeMatrix' && (
        <mesh>
          <boxGeometry args={[0.062, 0.062, 0.062]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.6}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      )}
      {shape === 'rings' && (
        <mesh>
          <torusGeometry args={[0.038, 0.012, 10, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.6}
            roughness={0.2}
            toneMapped={false}
          />
        </mesh>
      )}
    </group>
  );
}

function DockArrowPrism({
  direction,
  onClick,
  position,
}: {
  direction: -1 | 1;
  onClick: () => void;
  position: [number, number, number];
}) {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  return (
    <group
      position={position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <RoundedBox args={[0.19, 0.19, 0.07]} radius={0.025} smoothness={3}>
        <meshStandardMaterial
          color={hovered ? '#1e293b' : '#0b1220'}
          metalness={0.82}
          roughness={0.24}
          emissive="#38bdf8"
          emissiveIntensity={hovered ? 0.45 : 0.08}
        />
      </RoundedBox>
      <mesh
        position={[0, 0, 0.048]}
        rotation={[0, 0, direction === -1 ? Math.PI / 2 : -Math.PI / 2]}
      >
        <coneGeometry args={[0.044, 0.08, 4]} />
        <meshStandardMaterial
          color={hovered ? '#f8fafc' : '#38bdf8'}
          emissive="#38bdf8"
          emissiveIntensity={hovered ? 2.1 : 1.1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function DockStationKeycap({
  station,
  active,
  position,
  onSelect,
}: {
  station: StationMeta;
  active: boolean;
  position: [number, number, number];
  onSelect: () => void;
}) {
  const keyRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((_, delta) => {
    if (keyRef.current) {
      const targetZ = active ? 0.055 : hovered ? 0.032 : 0;
      keyRef.current.position.z = THREE.MathUtils.damp(keyRef.current.position.z, targetZ, 10, delta);
    }
  });

  return (
    <group
      ref={keyRef}
      position={position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <RoundedBox args={[0.47, 0.19, 0.068]} radius={0.024} smoothness={3}>
        <meshPhysicalMaterial
          color={active ? '#0f2744' : hovered ? '#131f35' : '#08101f'}
          metalness={0.5}
          roughness={0.2}
          clearcoat={1}
          emissive={station.accentColor}
          emissiveIntensity={active ? 0.42 : hovered ? 0.2 : 0.04}
        />
      </RoundedBox>

      {/* Active glowing top edge bar */}
      <mesh position={[0, 0.082, 0.038]}>
        <boxGeometry args={[0.36, 0.015, 0.014]} />
        <meshStandardMaterial
          color={station.accentColor}
          emissive={station.accentColor}
          emissiveIntensity={active ? 2.4 : hovered ? 1.3 : 0.4}
          toneMapped={false}
        />
      </mesh>

      {/* 3D spinning station polyhedron icon */}
      <group position={[-0.145, 0, 0.048]}>
        <DockIconMesh shape={station.iconShape} color={station.accentColor} active={active} />
      </group>

      <SpatialText
        variant="monoBold"
        fontSize={0.044}
        color={active ? '#f8fafc' : '#cbd5e1'}
        position={[0.045, 0.002, 0.044]}
      >
        {`${station.code} ${station.label}`}
      </SpatialText>
    </group>
  );
}

export function CameraAndHudRig() {
  const { viewport } = useThree();
  const hudGroupRef = useRef<THREE.Group>(null);
  const topLeftRef = useRef<THREE.Group>(null);
  const topRightRef = useRef<THREE.Group>(null);
  const bottomDockRef = useRef<THREE.Group>(null);
  const brandDiamondRef = useRef<THREE.Mesh>(null);
  const progressBarRef = useRef<THREE.Mesh>(null);
  const cruiseKnobRef = useRef<THREE.Mesh>(null);

  const currentProgressRef = useRef(0);
  const pointerSmoothRef = useRef({ x: 0, y: 0 });
  const tempCamPos = useRef(new THREE.Vector3());
  const tempLookPos = useRef(new THREE.Vector3());
  const tempForward = useRef(new THREE.Vector3());
  const tempRight = useRef(new THREE.Vector3());
  const tempUp = useRef(new THREE.Vector3(0, 1, 0));

  const activeStation = useSpatialStore((s) => s.activeStation);
  const autoCruise = useSpatialStore((s) => s.autoCruise);
  const goToStation = useSpatialStore((s) => s.goToStation);
  const stepStation = useSpatialStore((s) => s.stepStation);
  const toggleAutoCruise = useSpatialStore((s) => s.toggleAutoCruise);

  const [brandHover, setBrandHover] = useState(false);
  const [cruiseHover, setCruiseHover] = useState(false);

  useEffect(() => {
    document.body.style.cursor = brandHover || cruiseHover ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [brandHover, cruiseHover]);

  // Responsive HUD layout inside camera frustum at z = -3.2 (fov = 45 deg)
  const hudDist = 3.2;
  const halfH = hudDist * Math.tan(THREE.MathUtils.degToRad(45 / 2));
  const halfW = halfH * viewport.aspect;
  const hudScale = Math.min(1, Math.max(0.54, halfW / 1.85));
  const edgeX = Math.max(0.42, halfW - 0.56 * hudScale);
  const topY = halfH - 0.16 * hudScale;
  const bottomY = -halfH + 0.17 * hudScale;

  useFrame((state, delta) => {
    const store = useSpatialStore.getState();

    // Advance auto-cruise seamlessly
    if (store.autoCruise) {
      const next = (store.targetProgress + delta * 0.032) % 1;
      store.setTargetProgress(next);
    }

    // Damp spatial camera progress
    currentProgressRef.current = THREE.MathUtils.damp(
      currentProgressRef.current,
      store.targetProgress,
      4.4,
      delta
    );
    const u = Math.max(0, Math.min(1, currentProgressRef.current));

    // Update active station index cleanly when passing station midpoints
    const nearestStation = Math.round(u * (STATION_COUNT - 1));
    if (nearestStation !== store.activeStation) {
      store.setActiveStation(nearestStation);
    }

    // Evaluate spline position & lookAt target using uniform parameter u
    CAMERA_CURVE.getPoint(u, tempCamPos.current);
    LOOKAT_CURVE.getPoint(u, tempLookPos.current);

    // Responsive camera pullback on narrow/portrait aspect ratios so width-10 stations never clip
    const aspect = state.viewport.aspect;
    const extraZ = aspect < 1.45 ? (1.45 - aspect) * 10.5 : 0;

    tempForward.current.subVectors(tempLookPos.current, tempCamPos.current).normalize();
    tempRight.current.crossVectors(tempForward.current, tempUp.current).normalize();

    pointerSmoothRef.current.x = THREE.MathUtils.damp(
      pointerSmoothRef.current.x,
      state.pointer.x,
      5,
      delta
    );
    pointerSmoothRef.current.y = THREE.MathUtils.damp(
      pointerSmoothRef.current.y,
      state.pointer.y,
      5,
      delta
    );

    state.camera.position
      .copy(tempCamPos.current)
      .addScaledVector(tempForward.current, -extraZ)
      .addScaledVector(tempRight.current, pointerSmoothRef.current.x * 0.42)
      .addScaledVector(tempUp.current, pointerSmoothRef.current.y * 0.25);

    state.camera.lookAt(tempLookPos.current);
    state.camera.updateMatrixWorld();

    // Immediately lock 3D Spatial HUD to camera transform in the SAME frame (zero lag)
    if (hudGroupRef.current) {
      hudGroupRef.current.position.copy(state.camera.position);
      hudGroupRef.current.quaternion.copy(state.camera.quaternion);
    }

    if (brandDiamondRef.current) {
      brandDiamondRef.current.rotation.y += delta * 1.4;
      brandDiamondRef.current.rotation.x += delta * 0.5;
    }

    if (progressBarRef.current) {
      const clampedU = Math.max(0.02, u);
      progressBarRef.current.scale.x = clampedU;
      progressBarRef.current.position.x = -1.35 + (2.7 * clampedU) / 2;
    }

    if (cruiseKnobRef.current) {
      const targetKnobX = store.autoCruise ? 0.085 : -0.085;
      cruiseKnobRef.current.position.x = THREE.MathUtils.damp(
        cruiseKnobRef.current.position.x,
        targetKnobX,
        12,
        delta
      );
    }
  });

  const activeMeta = STATIONS[activeStation] ?? STATIONS[0];

  return (
    <group ref={hudGroupRef}>
      <group position={[0, 0, -hudDist]}>
        {/* TOP-LEFT 3D BRAND EMBLEM */}
        <group
          ref={topLeftRef}
          position={[-edgeX + 0.16 * hudScale, topY, 0]}
          scale={hudScale}
          onPointerOver={(e: ThreeEvent<PointerEvent>) => {
            e.stopPropagation();
            setBrandHover(true);
          }}
          onPointerOut={() => setBrandHover(false)}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            goToStation(0);
          }}
        >
          <RoundedBox args={[0.92, 0.17, 0.055]} radius={0.022} smoothness={3}>
            <meshPhysicalMaterial
              color={brandHover ? '#101e36' : '#08101f'}
              metalness={0.5}
              roughness={0.2}
              clearcoat={1}
              emissive="#38bdf8"
              emissiveIntensity={brandHover ? 0.35 : 0.08}
            />
          </RoundedBox>
          <mesh ref={brandDiamondRef} position={[-0.36, 0, 0.042]}>
            <octahedronGeometry args={[0.046, 0]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
          <SpatialText variant="monoBold" fontSize={0.045} color="#f1f5f9" position={[0.06, 0, 0.036]}>
            {PROFILE.identity.hudBrand}
          </SpatialText>
        </group>

        {/* TOP-RIGHT 3D TELEMETRY & AUTO-CRUISE SWITCH */}
        <group ref={topRightRef} position={[edgeX - 0.18 * hudScale, topY, 0]} scale={hudScale}>
          {/* Station readout slab */}
          <group position={[-0.34, 0, 0]}>
            <RoundedBox args={[0.42, 0.17, 0.055]} radius={0.022} smoothness={3}>
              <meshStandardMaterial color="#08101f" metalness={0.78} roughness={0.25} />
            </RoundedBox>
            <SpatialText
              variant="monoBold"
              fontSize={0.045}
              color={activeMeta.accentColor}
              position={[0, 0, 0.036]}
            >
              {`${activeMeta.code} / 05`}
            </SpatialText>
          </group>

          {/* Physical 3D Auto-Cruise toggle */}
          <group
            position={[0.18, 0, 0]}
            onPointerOver={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              setCruiseHover(true);
            }}
            onPointerOut={() => setCruiseHover(false)}
            onClick={(e: ThreeEvent<MouseEvent>) => {
              e.stopPropagation();
              toggleAutoCruise();
            }}
          >
            <RoundedBox args={[0.56, 0.17, 0.055]} radius={0.022} smoothness={3}>
              <meshPhysicalMaterial
                color={cruiseHover ? '#101e36' : '#08101f'}
                metalness={0.5}
                roughness={0.2}
                clearcoat={1}
                emissive={autoCruise ? '#34d399' : '#38bdf8'}
                emissiveIntensity={autoCruise ? 0.35 : 0.08}
              />
            </RoundedBox>
            <SpatialText
              variant="monoBold"
              fontSize={0.036}
              color={autoCruise ? '#34d399' : '#94a3b8'}
              position={[-0.1, 0, 0.036]}
            >
              CRUISE
            </SpatialText>
            {/* Slider track */}
            <group position={[0.14, 0, 0.034]}>
              <RoundedBox args={[0.21, 0.075, 0.02]} radius={0.015} smoothness={2}>
                <meshStandardMaterial color="#03060d" metalness={0.7} roughness={0.35} />
              </RoundedBox>
              <mesh ref={cruiseKnobRef} position={[-0.085, 0, 0.018]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.026, 0.026, 0.024, 16]} />
                <meshStandardMaterial
                  color={autoCruise ? '#34d399' : '#475569'}
                  emissive={autoCruise ? '#34d399' : '#38bdf8'}
                  emissiveIntensity={autoCruise ? 2.2 : 0.5}
                  toneMapped={false}
                />
              </mesh>
            </group>
          </group>
        </group>

        {/* BOTTOM-CENTER 3D NAVIGATION DOCK */}
        <group ref={bottomDockRef} position={[0, bottomY, 0]} scale={hudScale}>
          {/* Main brushed titanium & glass floating dock bar */}
          <RoundedBox args={[3.04, 0.28, 0.06]} radius={0.035} smoothness={3}>
            <meshPhysicalMaterial
              color="#070d1b"
              metalness={0.58}
              roughness={0.18}
              clearcoat={1}
              transparent
              opacity={0.88}
            />
          </RoundedBox>

          {/* Left Step Button */}
          <DockArrowPrism
            direction={-1}
            position={[-1.36, 0.01, 0.025]}
            onClick={() => stepStation(-1)}
          />

          {/* 5 3D Station Keycaps */}
          {STATIONS.map((station, idx) => (
            <DockStationKeycap
              key={station.code}
              station={station}
              active={activeStation === idx}
              position={[-0.98 + idx * 0.49, 0.01, 0.025]}
              onSelect={() => goToStation(idx)}
            />
          ))}

          {/* Right Step Button */}
          <DockArrowPrism
            direction={1}
            position={[1.36, 0.01, 0.025]}
            onClick={() => stepStation(1)}
          />

          {/* Continuous 3D glowing progress conduit along dock base */}
          <mesh position={[0, -0.115, 0.035]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.008, 0.008, 2.7, 8]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh ref={progressBarRef} position={[0, -0.115, 0.038]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.011, 0.011, 2.7, 10]} />
            <meshStandardMaterial
              color={activeMeta.accentColor}
              emissive={activeMeta.accentColor}
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
