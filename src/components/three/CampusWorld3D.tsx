import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { ISLANDS } from '../../data/curriculum';
import { IslandData, Lang } from '../../data/types';
import { COSMETICS } from '../../data/cosmetics';
import { CharacterAvatar } from '../ui/CharacterAvatar';
import { StarRow } from '../ui/Visuals';
import { AlertOctagon, ChevronLeft, ChevronRight, Compass, Lock, Play, Star, Sun } from 'lucide-react';

interface WorldProps {
  lang: Lang;
  currentIsland: number;
  stars: Record<number, number>;
  bkt?: Record<number, { pL: number }>;
  nightMode: boolean;
  lowGraphics: boolean;
  equipped: { outfit: string; shield: string; cape: string };
  isUnlocked: (id: number) => boolean;
  onSelectIsland: (id: number) => void;
}

// Smooth camera focus rig
function CameraRig({
  target,
  controlsRef,
  focusMode,
}: {
  target: [number, number, number];
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  focusMode: boolean;
}) {
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!controlsRef.current) return;
    if (focusMode) {
      desiredTarget.set(target[0], target[1] + 1.0, target[2]);
      desiredPos.set(target[0] + 0.5, target[1] + 4.8, target[2] + 9.2);
    } else {
      desiredTarget.set(0, 1.3, 0.8);
      desiredPos.set(0, 10.2, 18.6);
    }
    camera.position.lerp(desiredPos, 0.045);
    controlsRef.current.target.lerp(desiredTarget, 0.06);
    controlsRef.current.update();
  });

  return null;
}

// Sun (Day) or Crimson Moon (Night / Under Attack)
function SkyCelestial({ nightMode }: { nightMode: boolean }) {
  return (
    <group position={nightMode ? [-15, 11, -18] : [16, 13, -18]}>
      <mesh>
        <sphereGeometry args={[2.3, 24, 24]} />
        <meshStandardMaterial
          color={nightMode ? '#FCA5A5' : '#FEF08A'}
          emissive={nightMode ? '#F43F5E' : '#FACC15'}
          emissiveIntensity={nightMode ? 1.6 : 1.3}
        />
      </mesh>
      <mesh scale={1.38}>
        <sphereGeometry args={[2.3, 20, 20]} />
        <meshStandardMaterial
          color={nightMode ? '#FB7185' : '#FDE047'}
          emissive={nightMode ? '#E11D48' : '#F59E0B'}
          emissiveIntensity={0.6}
          transparent
          opacity={0.22}
        />
      </mesh>
    </group>
  );
}

// Grand Stylized Central Cyber-Planet Core underneath the archipelago
function CentralCyberGlobe({ nightMode }: { nightMode: boolean }) {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const globe = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1.current) ring1.current.rotation.z = t * 0.14;
    if (ring2.current) ring2.current.rotation.x = t * 0.1;
    if (globe.current) globe.current.rotation.y = t * 0.08;
  });

  return (
    <group position={[0, -5.6, 0.4]}>
      <group ref={globe}>
        {/* Stylized low-poly core planet */}
        <mesh receiveShadow>
          <icosahedronGeometry args={[5.2, 1]} />
          <meshStandardMaterial
            color={nightMode ? '#311457' : '#38BDF8'}
            emissive={nightMode ? '#4C1D95' : '#0284C7'}
            emissiveIntensity={nightMode ? 0.35 : 0.16}
            flatShading
            roughness={0.55}
          />
        </mesh>
        {/* Stylized continents / emerald patches */}
        {[
          [0, 4.9, 1.2, 1.5],
          [3.6, 3.0, 2.2, 1.2],
          [-3.8, 2.6, 2.1, 1.3],
          [1.8, 3.5, -3.2, 1.15],
        ].map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]} scale={s}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={nightMode ? '#4A1D72' : '#4ADE80'} flatShading roughness={0.75} />
          </mesh>
        ))}
      </group>

      {/* Glowing Orbital Rings */}
      <mesh ref={ring1} rotation={[Math.PI / 2.25, 0.15, 0]}>
        <torusGeometry args={[8.8, 0.09, 10, 64]} />
        <meshStandardMaterial
          color={nightMode ? '#FF4D6A' : '#A78BFA'}
          emissive={nightMode ? '#FF2D55' : '#8B5CF6'}
          emissiveIntensity={nightMode ? 1.5 : 0.85}
        />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2.6, -0.3, 0.2]}>
        <torusGeometry args={[11.2, 0.06, 8, 64]} />
        <meshStandardMaterial
          color={nightMode ? '#FACC15' : '#38BDF8'}
          emissive={nightMode ? '#F59E0B' : '#0EA5E9'}
          emissiveIntensity={nightMode ? 1.1 : 0.7}
        />
      </mesh>
    </group>
  );
}

// Distant floating decorative islets for parallax depth
function DistantIslets({ nightMode }: { nightMode: boolean }) {
  const spots: [number, number, number, number, string][] = [
    [-15, 1.5, -9, 0.8, '#22C1F5'],
    [15.5, 2.8, -8, 0.9, '#A855F7'],
    [-13.5, -1.8, 8.5, 0.65, '#FFB020'],
    [14, -1.5, 9, 0.72, '#16C784'],
    [0, 6.2, -11, 0.75, '#EC4899'],
  ];
  return (
    <group>
      {spots.map(([x, y, z, s, c], i) => (
        <Float key={i} speed={0.9 + i * 0.15} floatIntensity={0.6} rotationIntensity={0.12}>
          <group position={[x, y, z]} scale={s}>
            <mesh position={[0, -0.6, 0]}>
              <coneGeometry args={[1.1, 1.4, 5]} />
              <meshStandardMaterial color={nightMode ? '#2B1D4A' : '#8B6244'} flatShading />
            </mesh>
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[1.15, 1.0, 0.3, 5]} />
              <meshStandardMaterial color={nightMode ? '#4C1D95' : '#4ADE80'} flatShading />
            </mesh>
            <mesh position={[0, 0.65, 0]}>
              <octahedronGeometry args={[0.36, 0]} />
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.85} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function TreeProp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.11, 0.5, 6]} />
        <meshStandardMaterial color="#7C4D2B" flatShading />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow>
        <coneGeometry args={[0.36, 0.68, 6]} />
        <meshStandardMaterial color="#15803D" flatShading roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.0, 0]} castShadow>
        <coneGeometry args={[0.25, 0.5, 6]} />
        <meshStandardMaterial color="#4ADE80" flatShading roughness={0.55} />
      </mesh>
    </group>
  );
}

function IslandProp({ id, color, nightMode }: { id: number; color: string; nightMode: boolean }) {
  const spinRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (spinRef.current) spinRef.current.rotation.y = t * (id === 7 ? 1.2 : 0.78);
    if (pulseRef.current) {
      const mat = pulseRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = (nightMode ? 1.8 : 0.9) + Math.sin(t * 4.2 + id) * 0.45;
    }
  });

  switch (id) {
    case 0: // Grand EST Entrance Archway
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[-0.82, 0.7, 0]} castShadow><boxGeometry args={[0.3, 1.4, 0.32]} /><meshStandardMaterial color="#FFFFFF" roughness={0.3} /></mesh>
          <mesh position={[0.82, 0.7, 0]} castShadow><boxGeometry args={[0.3, 1.4, 0.32]} /><meshStandardMaterial color="#FFFFFF" roughness={0.3} /></mesh>
          <mesh position={[0, 1.48, 0]} castShadow><boxGeometry args={[2.3, 0.38, 0.44]} /><meshStandardMaterial color={color} roughness={0.2} /></mesh>
          <mesh position={[0, 0.06, 0.3]} receiveShadow><boxGeometry args={[1.2, 0.12, 1.5]} /><meshStandardMaterial color="#E2E8F0" /></mesh>
          <mesh ref={pulseRef} position={[0, 1.82, 0]}><octahedronGeometry args={[0.25, 0]} /><meshStandardMaterial color="#FEF08A" emissive="#F59E0B" emissiveIntensity={1} /></mesh>
          <TreeProp position={[1.32, 0.02, 0.55]} />
          <TreeProp position={[-1.32, 0.02, -0.45]} />
        </group>
      );
    case 1: // Student Office glass building
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[0, 0.62, 0]} castShadow><boxGeometry args={[1.55, 1.24, 1.15]} /><meshStandardMaterial color="#FFFFFF" roughness={0.28} /></mesh>
          <mesh position={[0, 0.72, 0.59]}><boxGeometry args={[1.15, 0.52, 0.04]} /><meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={nightMode ? 1.1 : 0.3} /></mesh>
          <mesh position={[0, 1.35, 0]} castShadow><boxGeometry args={[1.82, 0.25, 1.34]} /><meshStandardMaterial color={color} roughness={0.2} /></mesh>
          <group ref={spinRef} position={[0, 1.9, 0]}>
            <mesh castShadow><octahedronGeometry args={[0.32, 0]} /><meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.85} /></mesh>
          </group>
          <TreeProp position={[-1.3, 0.02, 0.68]} />
        </group>
      );
    case 2: // Network Room twin switch towers
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[-0.55, 0.75, 0]} castShadow><boxGeometry args={[0.65, 1.5, 0.62]} /><meshStandardMaterial color="#1E1B4B" /></mesh>
          <mesh position={[0.5, 0.98, 0]} castShadow><boxGeometry args={[0.65, 1.96, 0.62]} /><meshStandardMaterial color={color} /></mesh>
          <mesh ref={pulseRef} position={[-0.55, 1.25, 0.33]}><boxGeometry args={[0.42, 0.11, 0.04]} /><meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.2} /></mesh>
          <mesh position={[0.5, 1.3, 0.33]}><boxGeometry args={[0.42, 0.11, 0.04]} /><meshStandardMaterial color="#F0ABFC" emissive="#D946EF" emissiveIntensity={1.1} /></mesh>
          <group ref={spinRef} position={[0, 2.08, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.55, 0.07, 10, 24]} /><meshStandardMaterial color="#E879F9" emissive="#A855F7" emissiveIntensity={1.0} /></mesh>
          </group>
        </group>
      );
    case 3: // Server Room glowing Apache cluster
      return (
        <group position={[0, 0.48, 0]}>
          {[-0.78, 0, 0.78].map((x, idx) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.74 + idx * 0.18, 0]} castShadow><boxGeometry args={[0.54, 1.48 + idx * 0.36, 0.54]} /><meshStandardMaterial color="#0F172A" /></mesh>
              <mesh ref={idx === 1 ? pulseRef : undefined} position={[0, 1.18 + idx * 0.18, 0.29]}><boxGeometry args={[0.34, 0.1, 0.04]} /><meshStandardMaterial color={idx === 1 ? '#FACC15' : color} emissive={idx === 1 ? '#F59E0B' : color} emissiveIntensity={1.25} /></mesh>
              <mesh position={[0, 0.82 + idx * 0.18, 0.29]}><boxGeometry args={[0.34, 0.1, 0.04]} /><meshStandardMaterial color="#22D3EE" emissive="#06B6D4" emissiveIntensity={0.9} /></mesh>
            </group>
          ))}
        </group>
      );
    case 4: // Network Lab VLAN firewall fortress
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[0, 0.6, 0]} castShadow><boxGeometry args={[1.88, 1.2, 0.3]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} /></mesh>
          <mesh position={[-0.72, 1.26, 0.24]} castShadow><cylinderGeometry args={[0.25, 0.25, 0.65, 6]} /><meshStandardMaterial color="#0EA5E9" /></mesh>
          <mesh position={[0.72, 1.26, -0.24]} castShadow><cylinderGeometry args={[0.25, 0.25, 0.65, 6]} /><meshStandardMaterial color="#F59E0B" /></mesh>
          <mesh ref={pulseRef} position={[0, 1.4, 0]}><boxGeometry args={[1.0, 0.15, 0.38]} /><meshStandardMaterial color="#A7F3D0" emissive="#10B981" emissiveIntensity={1.1} /></mesh>
        </group>
      );
    case 5: // Dev Lab floating crystal + orbiting ring
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[0, 0.5, 0]} castShadow><cylinderGeometry args={[0.72, 0.88, 0.55, 6]} /><meshStandardMaterial color="#312E81" /></mesh>
          <group ref={spinRef} position={[0, 1.44, 0]}>
            <mesh castShadow><dodecahedronGeometry args={[0.56, 0]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} roughness={0.15} /></mesh>
            <mesh rotation={[Math.PI / 3, 0, 0]}><torusGeometry args={[0.85, 0.06, 10, 28]} /><meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={0.9} /></mesh>
          </group>
        </group>
      );
    case 6: // Crisis Room command beacon
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[0, 0.62, 0]} castShadow><cylinderGeometry args={[0.5, 0.86, 1.24, 6]} /><meshStandardMaterial color="#1E1B4B" /></mesh>
          <mesh ref={pulseRef} position={[0, 1.56, 0]}><sphereGeometry args={[0.42, 18, 18]} /><meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={1.2} /></mesh>
          <group ref={spinRef} position={[0, 1.56, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.75, 0.07, 10, 28]} /><meshStandardMaterial color="#FF4D6A" emissive="#FF2D55" emissiveIntensity={1.1} /></mesh>
          </group>
        </group>
      );
    case 7: // Rooftop Final Boss Arena Citadel
    default:
      return (
        <group position={[0, 0.48, 0]}>
          <mesh position={[0, 1.05, 0]} castShadow><cylinderGeometry args={[0.18, 0.72, 2.1, 6]} /><meshStandardMaterial color="#1E1B4B" /></mesh>
          <group ref={spinRef} position={[0, 2.25, 0]}>
            <mesh><torusGeometry args={[0.92, 0.13, 12, 32]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.15} /></mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.66, 0.07, 10, 28]} /><meshStandardMaterial color="#22D3EE" emissive="#06B6D4" emissiveIntensity={1.0} /></mesh>
            <mesh><octahedronGeometry args={[0.38, 0]} /><meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={1.3} /></mesh>
          </group>
        </group>
      );
  }
}

function FloatingIsland({
  island,
  lang,
  starsCount,
  unlocked,
  isCurrent,
  nightMode,
  onSelect,
  onHover,
}: {
  island: IslandData;
  lang: Lang;
  starsCount: number;
  unlocked: boolean;
  isCurrent: boolean;
  nightMode: boolean;
  onSelect: () => void;
  onHover: (id: number | null) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = island.position[1] + Math.sin(t * 1.15 + island.id * 0.9) * 0.2;
    const s = hovered && unlocked ? 1.1 : isCurrent ? 1.05 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.14);
  });

  const topColor = unlocked
    ? island.id === 7
      ? '#C026D3'
      : island.id === 3
      ? '#10B981'
      : '#4ADE80'
    : '#94A3B8';
  const rockColor = nightMode ? '#3B2C5F' : '#85583A';

  return (
    <group
      ref={groupRef}
      position={[island.position[0], island.position[1], island.position[2]]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(island.id);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Tier 1: Rocky spire */}
      <mesh position={[0, -0.95, 0]} castShadow receiveShadow>
        <coneGeometry args={[2.02, 2.5, 6]} />
        <meshStandardMaterial color={rockColor} flatShading roughness={0.85} />
      </mesh>
      {/* Glowing crystal vein belt */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[2.02, 1.85, 0.2, 6]} />
        <meshStandardMaterial
          color={unlocked ? island.color : '#64748B'}
          emissive={unlocked ? island.color : '#334155'}
          emissiveIntensity={nightMode ? 1.1 : 0.4}
          flatShading
        />
      </mesh>
      {/* Tier 2: Stone terrace rim */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[2.18, 2.02, 0.28, 6]} />
        <meshStandardMaterial color={nightMode ? '#475569' : '#E2E8F0'} flatShading roughness={0.5} />
      </mesh>
      {/* Tier 3: Top lush deck */}
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.14, 2.1, 0.26, 6]} />
        <meshStandardMaterial color={topColor} flatShading roughness={0.6} />
      </mesh>
      {/* Mini floating energy waterfall ribbon */}
      <mesh position={[1.45, -0.9, 1.15]}>
        <boxGeometry args={[0.24, 2.2, 0.08]} />
        <meshStandardMaterial
          color={unlocked ? island.color : '#64748B'}
          emissive={unlocked ? island.color : '#475569'}
          emissiveIntensity={0.7}
          transparent
          opacity={0.55}
        />
      </mesh>
      {/* Satellite crystal shards */}
      <mesh position={[-1.45, -1.5, 0.8]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color={rockColor} flatShading />
      </mesh>
      <mesh position={[1.38, -1.35, -0.7]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color={island.color} emissive={island.color} emissiveIntensity={0.7} flatShading />
      </mesh>

      {/* Halo ring */}
      {(isCurrent || hovered || island.id === 7) && (
        <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.12, 2.52, 28]} />
          <meshStandardMaterial
            color={island.color}
            emissive={island.color}
            emissiveIntensity={nightMode ? 1.5 : 0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <IslandProp id={island.id} color={island.color} nightMode={nightMode} />

      <Html position={[0, 3.15, 0]} center distanceFactor={16.5} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            whiteSpace: 'nowrap',
            transform: hovered ? 'translateY(-6px) scale(1.08)' : 'translateY(-2px)',
            transition: 'transform 0.18s ease',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 12px',
              borderRadius: 999,
              background: unlocked ? 'rgba(255,255,255,0.97)' : 'rgba(30,41,59,0.92)',
              color: unlocked ? '#1E1B4B' : '#E2E8F0',
              border: `2.5px solid ${unlocked ? island.color : '#64748B'}`,
              boxShadow: hovered ? `0 14px 28px ${island.color}77` : '0 8px 18px rgba(30,27,75,0.28)',
              fontWeight: 800,
              fontSize: 12,
              fontFamily: 'Fredoka, Nunito, sans-serif',
            }}
          >
            <span
              style={{
                width: 21,
                height: 21,
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: island.color,
                color: '#fff',
                fontSize: 11,
                fontWeight: 900,
              }}
            >
              {unlocked ? island.number : <Lock size={11} />}
            </span>
            <span>{island.name[lang]}</span>
          </div>
          {starsCount > 0 && (
            <div style={{ display: 'flex', gap: 2 }}>
              {[1, 2, 3].map((n) => (
                <Star
                  key={n}
                  size={12}
                  fill={n <= starsCount ? '#FACC15' : '#CBD5E1'}
                  color={n <= starsCount ? '#B45309' : '#94A3B8'}
                />
              ))}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

function WindingBoardPath({ nightMode }: { nightMode: boolean }) {
  const { dots, curve } = useMemo(() => {
    const pts = ISLANDS.map((i) => new THREE.Vector3(i.position[0], i.position[1] + 0.16, i.position[2]));
    const c = new THREE.CatmullRomCurve3(pts);
    return { dots: c.getPoints(48), curve: c };
  }, []);

  const orbsRef = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    orbsRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const u = (t * 0.085 + i * 0.125) % 1;
      const pos = curve.getPointAt(u);
      mesh.position.set(pos.x, pos.y + 0.48, pos.z);
    });
  });

  const palette = ['#6D4AFF', '#22C1F5', '#FF4F9A', '#FFB020', '#16C784', '#A855F7'];

  return (
    <group>
      {/* Continuous glowing guide rail beneath tiles */}
      <mesh>
        <tubeGeometry args={[curve, 64, 0.14, 8, false]} />
        <meshStandardMaterial
          color={nightMode ? '#FF4D6A' : '#FFFFFF'}
          emissive={nightMode ? '#FF2D55' : '#A78BFA'}
          emissiveIntensity={nightMode ? 1.2 : 0.45}
          transparent
          opacity={0.78}
        />
      </mesh>
      {dots.map((p, idx) => (
        <mesh key={idx} position={[p.x, p.y, p.z]} receiveShadow>
          <cylinderGeometry args={[0.34, 0.39, 0.16, 12]} />
          <meshStandardMaterial
            color={nightMode ? '#FF4D6A' : palette[idx % palette.length]}
            emissive={nightMode ? '#FF2D55' : palette[idx % palette.length]}
            emissiveIntensity={nightMode ? 0.78 : 0.28}
          />
        </mesh>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={`orb-${i}`} ref={(el) => { orbsRef.current[i] = el; }}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={nightMode ? '#FF4D6A' : '#22D3EE'}
            emissiveIntensity={1.85}
          />
        </mesh>
      ))}
    </group>
  );
}

// Hero Pawn + Hovering Mini Robot Bit Companion
function HeroPawn({
  targetPos,
  outfitColor,
  capeColor,
  shieldColor,
}: {
  targetPos: [number, number, number];
  outfitColor: string;
  capeColor: string;
  shieldColor: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const bitRef = useRef<THREE.Group>(null);
  const current = useRef(new THREE.Vector3(targetPos[0], targetPos[1] + 1.05, targetPos[2] + 1.15));

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      const goal = new THREE.Vector3(targetPos[0], targetPos[1] + 1.05, targetPos[2] + 1.15);
      const dist = current.current.distanceTo(goal);
      current.current.lerp(goal, 0.085);
      const hop = dist > 0.2 ? Math.abs(Math.sin(t * 12)) * 0.75 : Math.sin(t * 3) * 0.09;
      ref.current.position.set(current.current.x, current.current.y + hop, current.current.z);
      ref.current.rotation.y = Math.sin(t * 1.4) * 0.28;
    }
    if (bitRef.current) {
      bitRef.current.position.set(
        Math.cos(t * 2.2) * 0.75,
        1.15 + Math.sin(t * 3.8) * 0.16,
        Math.sin(t * 2.2) * 0.55
      );
      bitRef.current.rotation.y = -t * 1.2;
    }
  });

  return (
    <group ref={ref}>
      {/* Feet aura ring */}
      <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.38, 0.52, 24]} />
        <meshStandardMaterial color={shieldColor} emissive={shieldColor} emissiveIntensity={1.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.32, -0.22]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[0.52, 0.72, 0.08]} />
        <meshStandardMaterial color={capeColor} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <capsuleGeometry args={[0.25, 0.42, 6, 12]} />
        <meshStandardMaterial color={outfitColor} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.88, 0]} castShadow>
        <sphereGeometry args={[0.27, 14, 14]} />
        <meshStandardMaterial color="#F7C7A3" />
      </mesh>
      <mesh position={[0, 1.01, -0.02]}>
        <sphereGeometry args={[0.28, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#2D1B4E" />
      </mesh>
      <mesh position={[0, 0.92, 0.22]}>
        <boxGeometry args={[0.36, 0.1, 0.08]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0.36, 0.36, 0.18]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.1, 0.54, 0.42]} />
        <meshStandardMaterial color={shieldColor} emissive={shieldColor} emissiveIntensity={0.85} transparent opacity={0.88} />
      </mesh>

      {/* Orbiting Mini Robot Companion BIT */}
      <group ref={bitRef}>
        <mesh>
          <sphereGeometry args={[0.2, 14, 14]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.16]}>
          <boxGeometry args={[0.24, 0.12, 0.06]} />
          <meshStandardMaterial color="#0F172A" />
        </mesh>
        <mesh position={[0, 0, 0.2]}>
          <boxGeometry args={[0.16, 0.05, 0.02]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={1.5} />
        </mesh>
      </group>
    </group>
  );
}

function SkyClouds({ nightMode }: { nightMode: boolean }) {
  const clouds: [number, number, number, number][] = [
    [-13.5, 5.2, -7.5, 1.3],
    [12.5, 5.8, -8.2, 1.6],
    [-7.5, -2.8, 9.8, 1.2],
    [10.2, -2.2, 8.8, 1.4],
    [0, 7.6, -12, 2.0],
  ];
  return (
    <group>
      {clouds.map(([x, y, z, s], i) => (
        <Float key={i} speed={0.75 + i * 0.1} floatIntensity={0.45} rotationIntensity={0.04}>
          <group position={[x, y, z]} scale={s}>
            <mesh><dodecahedronGeometry args={[1.0, 0]} /><meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.5 : 0.9} flatShading /></mesh>
            <mesh position={[0.9, -0.15, 0.1]}><dodecahedronGeometry args={[0.72, 0]} /><meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.5 : 0.9} flatShading /></mesh>
            <mesh position={[-0.85, -0.1, -0.1]}><dodecahedronGeometry args={[0.7, 0]} /><meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.5 : 0.9} flatShading /></mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function Map2DFallback({
  lang,
  currentIsland,
  stars,
  isUnlocked,
  onSelectIsland,
  nightMode,
}: Omit<WorldProps, 'lowGraphics' | 'equipped' | 'bkt'>) {
  const pathPts = [
    [90, 320],
    [210, 260],
    [340, 190],
    [480, 165],
    [620, 210],
    [710, 300],
    [540, 355],
    [400, 95],
  ];
  const d = 'M ' + pathPts.map((p) => p.join(' ')).join(' L ');
  return (
    <div
      className="gloss-card relative overflow-hidden"
      style={{
        padding: 18,
        background: nightMode
          ? 'linear-gradient(145deg, #1E133F, #0F172A)'
          : 'linear-gradient(145deg, #DBEAFE, #EDE9FE 55%, #FCE7F3)',
      }}
    >
      <svg viewBox="0 0 800 420" className="w-full h-auto">
        <path d={d} fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={nightMode ? '#FF4D6A' : '#6D4AFF'} strokeWidth="5" strokeDasharray="12 12" strokeLinecap="round">
          <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.8s" repeatCount="indefinite" />
        </path>
        {ISLANDS.map((isl, idx) => {
          const [x, y] = pathPts[idx];
          const open = isUnlocked(isl.id);
          const active = currentIsland === isl.id;
          return (
            <g key={isl.id} transform={`translate(${x}, ${y})`} onClick={() => onSelectIsland(isl.id)} style={{ cursor: 'pointer' }}>
              <ellipse cy="18" rx="50" ry="22" fill="#7C5338" opacity="0.65" />
              <ellipse cy="6" rx="50" ry="22" fill={open ? '#4ADE80' : '#94A3B8'} stroke="#fff" strokeWidth="2.5" />
              <circle r={active ? 27 : 22} fill={isl.color} stroke="#fff" strokeWidth="4" />
              <text y="6" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">{isl.number}</text>
              <text y="46" textAnchor="middle" fill={nightMode ? '#fff' : '#1E1B4B'} fontSize="12" fontWeight="800">{isl.name[lang]}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export const CampusWorld3D: React.FC<WorldProps> = (props) => {
  const { lang, currentIsland, stars, bkt, nightMode, lowGraphics, equipped, isUnlocked, onSelectIsland } = props;
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedViewId, setSelectedViewId] = useState<number>(currentIsland);
  const [focusMode, setFocusMode] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const outfitColor = COSMETICS.find((c) => c.id === equipped.outfit)?.swatch ?? '#3578E5';
  const shieldColor = COSMETICS.find((c) => c.id === equipped.shield)?.swatch ?? '#22D3EE';
  const capeColor = COSMETICS.find((c) => c.id === equipped.cape)?.swatch ?? '#FF5D7A';

  const previewIsland = ISLANDS[hoveredId ?? selectedViewId] ?? ISLANDS[0];
  const previewUnlocked = isUnlocked(previewIsland.id);
  const previewMastery = Math.round((bkt?.[previewIsland.id]?.pL ?? 0.25) * 100);

  const stepIsland = (dir: -1 | 1) => {
    const next = (selectedViewId + dir + ISLANDS.length) % ISLANDS.length;
    setSelectedViewId(next);
    setFocusMode(true);
  };

  if (lowGraphics) {
    return (
      <Map2DFallback
        lang={lang}
        currentIsland={currentIsland}
        stars={stars}
        nightMode={nightMode}
        isUnlocked={isUnlocked}
        onSelectIsland={onSelectIsland}
      />
    );
  }

  return (
    <div
      className="gloss-card relative overflow-hidden"
      style={{
        height: 'min(70vh, 640px)',
        minHeight: 450,
        background: nightMode
          ? 'radial-gradient(circle at 50% 25%, #3B1255 0%, #160A2E 60%, #090616 100%)'
          : 'linear-gradient(180deg, #3BA4FF 0%, #96D7FF 45%, #E8E0FF 100%)',
      }}
    >
      {/* Top Left START -> FINISH pill */}
      <div
        className="absolute top-3 left-3 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full"
        style={{
          background: 'rgba(255,255,255,0.92)',
          color: '#1E1B4B',
          fontSize: 12,
          fontWeight: 800,
          boxShadow: '0 8px 18px rgba(30,27,75,0.18)',
        }}
      >
        <span className="inline-flex items-center gap-1.5" style={{ color: '#059669' }}>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          {lang === 'fr' ? 'DÉPART' : 'START'}
        </span>
        <span style={{ opacity: 0.35 }}>→</span>
        <span className="inline-flex items-center gap-1" style={{ color: '#DB2777' }}>
          {lang === 'fr' ? 'ARRIVÉE' : 'FINISH'}
          <Star size={13} fill="#EC4899" color="#BE185D" />
        </span>
      </div>

      {/* Top Right Mode & Camera Reset */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
        <button
          onClick={() => setFocusMode(false)}
          className="px-3 py-1.5 rounded-full inline-flex items-center gap-1 text-xs font-extrabold transition"
          style={{
            background: 'rgba(255,255,255,0.9)',
            color: '#1E1B4B',
            boxShadow: '0 6px 14px rgba(30,27,75,0.18)',
          }}
        >
          <Compass size={13} color="#6D4AFF" />
          {lang === 'fr' ? 'Vue globale' : 'Overview'}
        </button>
        <div
          className="px-3 py-1.5 rounded-full inline-flex items-center gap-1.5"
          style={{
            background: nightMode ? 'rgba(244,63,94,0.95)' : 'rgba(109,74,255,0.92)',
            color: '#fff',
            fontSize: 12,
            fontWeight: 800,
          }}
        >
          {nightMode ? <AlertOctagon size={14} /> : <Sun size={14} />}
          {nightMode ? (lang === 'fr' ? 'ALERTE' : 'ALERT') : (lang === 'fr' ? 'JOUR' : 'DAY')}
        </div>
      </div>

      {/* Bottom Interactive Island Selector Dock */}
      <div
        className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl flex-wrap"
        style={{
          background: nightMode ? 'rgba(22,13,46,0.92)' : 'rgba(255,255,255,0.94)',
          border: `2px solid ${previewIsland.color}99`,
          boxShadow: '0 16px 34px -10px rgba(30,27,75,0.38)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'var(--bg-soft)', color: 'var(--text-main)' }}
            onClick={() => stepIsland(-1)}
            aria-label="Previous island"
          >
            <ChevronLeft size={18} />
          </button>
          <CharacterAvatar id={previewIsland.villainId} mood="idle" size={50} />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-black text-white"
                style={{ background: previewIsland.color }}
              >
                {previewIsland.number}
              </span>
              <span className="font-display font-bold text-sm">{previewIsland.name[lang]}</span>
              <StarRow count={stars[previewIsland.id] ?? 0} size={13} />
            </div>
            <div className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              {previewIsland.topics[lang]} · BKT {previewMastery}%
            </div>
          </div>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'var(--bg-soft)', color: 'var(--text-main)' }}
            onClick={() => stepIsland(1)}
            aria-label="Next island"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <button
          className="game-btn py-2 px-5 text-xs"
          style={{
            background: previewUnlocked
              ? `linear-gradient(135deg, ${previewIsland.color}, #6D4AFF)`
              : '#64748B',
          }}
          onClick={() => onSelectIsland(previewIsland.id)}
        >
          {previewUnlocked ? <Play size={14} fill="#fff" /> : <Lock size={14} />}
          {previewUnlocked
            ? lang === 'fr' ? 'Entrer dans l’île' : 'Enter Island'
            : lang === 'fr' ? 'Verrouillée' : 'Locked'}
        </button>
      </div>

      <Canvas shadows dpr={[1, 1.8]} camera={{ position: [0, 10.2, 18.6], fov: 42 }}>
        <fog attach="fog" args={[nightMode ? '#140A2E' : '#B7E2FF', 26, 56]} />
        <ambientLight intensity={nightMode ? 0.5 : 0.85} />
        <directionalLight
          position={[12, 20, 14]}
          intensity={nightMode ? 0.9 : 1.5}
          color={nightMode ? '#FF6B9A' : '#FFF8E7'}
          castShadow
        />
        <hemisphereLight args={[nightMode ? '#A855F7' : '#DBEAFE', nightMode ? '#1E1B4B' : '#4ADE80', 0.55]} />
        <pointLight position={[0, 8, 0]} intensity={nightMode ? 2.2 : 0.6} color={nightMode ? '#FF2D55' : '#A855F7'} />

        <SkyCelestial nightMode={nightMode} />
        <CentralCyberGlobe nightMode={nightMode} />
        <DistantIslets nightMode={nightMode} />
        <SkyClouds nightMode={nightMode} />

        <Sparkles
          count={nightMode ? 110 : 65}
          scale={[30, 14, 22]}
          size={nightMode ? 3.5 : 2.3}
          speed={0.48}
          color={nightMode ? '#FF6B9A' : '#FFFFFF'}
        />

        <WindingBoardPath nightMode={nightMode} />

        {ISLANDS.map((isl) => (
          <FloatingIsland
            key={isl.id}
            island={isl}
            lang={lang}
            starsCount={stars[isl.id] ?? 0}
            unlocked={isUnlocked(isl.id)}
            isCurrent={selectedViewId === isl.id}
            nightMode={nightMode}
            onSelect={() => {
              setSelectedViewId(isl.id);
              onSelectIsland(isl.id);
            }}
            onHover={setHoveredId}
          />
        ))}

        <HeroPawn
          targetPos={ISLANDS[selectedViewId]?.position ?? ISLANDS[0].position}
          outfitColor={outfitColor}
          capeColor={capeColor}
          shieldColor={shieldColor}
        />

        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          minDistance={7.5}
          maxDistance={28}
          maxPolarAngle={Math.PI / 2.08}
          minPolarAngle={0.28}
          autoRotate={!nightMode && !focusMode && hoveredId === null}
          autoRotateSpeed={0.26}
        />
        <CameraRig target={ISLANDS[selectedViewId]?.position ?? ISLANDS[0].position} controlsRef={controlsRef} focusMode={focusMode} />
      </Canvas>
    </div>
  );
};
