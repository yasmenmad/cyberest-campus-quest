import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { ISLANDS } from '../../data/curriculum';
import { IslandData, Lang } from '../../data/types';
import { COSMETICS } from '../../data/cosmetics';
import { CharacterAvatar } from '../ui/CharacterAvatar';
import { StarRow } from '../ui/Visuals';
import { AlertOctagon, Lock, Play, Rotate3d, Star, Sun } from 'lucide-react';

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

function TreeProp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 0.5, 6]} />
        <meshStandardMaterial color="#8B5A2B" flatShading />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <coneGeometry args={[0.34, 0.65, 6]} />
        <meshStandardMaterial color="#16A34A" flatShading roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.96, 0]} castShadow>
        <coneGeometry args={[0.24, 0.48, 6]} />
        <meshStandardMaterial color="#4ADE80" flatShading roughness={0.6} />
      </mesh>
    </group>
  );
}

function IslandProp({ id, color, nightMode }: { id: number; color: string; nightMode: boolean }) {
  const spinRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (spinRef.current) {
      spinRef.current.rotation.y = t * (id === 7 ? 1.15 : 0.75);
    }
    if (pulseRef.current) {
      const mat = pulseRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = (nightMode ? 1.5 : 0.75) + Math.sin(t * 4 + id) * 0.45;
    }
  });

  switch (id) {
    case 0: // EST Entrance Gate
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[-0.78, 0.65, 0]} castShadow>
            <boxGeometry args={[0.28, 1.3, 0.28]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
          </mesh>
          <mesh position={[0.78, 0.65, 0]} castShadow>
            <boxGeometry args={[0.28, 1.3, 0.28]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
          </mesh>
          <mesh position={[0, 1.38, 0]} castShadow>
            <boxGeometry args={[2.15, 0.36, 0.4]} />
            <meshStandardMaterial color={color} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.08, 0.32]} receiveShadow>
            <boxGeometry args={[1.1, 0.12, 1.4]} />
            <meshStandardMaterial color="#E2E8F0" />
          </mesh>
          <mesh ref={pulseRef} position={[0, 1.68, 0]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={0.8} />
          </mesh>
          <TreeProp position={[1.25, 0.02, 0.55]} />
          <TreeProp position={[-1.25, 0.02, -0.45]} />
        </group>
      );
    case 1: // Student Office mail desk
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.56, 0]} castShadow>
            <boxGeometry args={[1.45, 1.12, 1.08]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          {/* Blue window facade */}
          <mesh position={[0, 0.65, 0.55]}>
            <boxGeometry args={[1.05, 0.48, 0.04]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={nightMode ? 0.9 : 0.25} />
          </mesh>
          <mesh position={[0, 1.24, 0]} castShadow>
            <boxGeometry args={[1.7, 0.24, 1.28]} />
            <meshStandardMaterial color={color} roughness={0.22} />
          </mesh>
          <group ref={spinRef} position={[0, 1.78, 0]}>
            <mesh castShadow>
              <octahedronGeometry args={[0.3, 0]} />
              <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.6} />
            </mesh>
          </group>
          <TreeProp position={[-1.2, 0.02, 0.65]} />
        </group>
      );
    case 2: // Network room switch tower
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[-0.5, 0.68, 0]} castShadow>
            <boxGeometry args={[0.62, 1.36, 0.58]} />
            <meshStandardMaterial color="#1E1B4B" />
          </mesh>
          <mesh position={[0.46, 0.9, 0]} castShadow>
            <boxGeometry args={[0.62, 1.8, 0.58]} />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh ref={pulseRef} position={[-0.5, 1.15, 0.31]}>
            <boxGeometry args={[0.4, 0.1, 0.04]} />
            <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1} />
          </mesh>
          <mesh position={[0.46, 1.2, 0.31]}>
            <boxGeometry args={[0.4, 0.1, 0.04]} />
            <meshStandardMaterial color="#F0ABFC" emissive="#D946EF" emissiveIntensity={0.9} />
          </mesh>
          <group ref={spinRef} position={[0, 1.95, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.48, 0.06, 8, 20]} />
              <meshStandardMaterial color="#E879F9" emissive="#A855F7" emissiveIntensity={0.8} />
            </mesh>
          </group>
        </group>
      );
    case 3: // Server room Apache towers
      return (
        <group position={[0, 0.45, 0]}>
          {[-0.72, 0, 0.72].map((x, idx) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.68 + idx * 0.16, 0]} castShadow>
                <boxGeometry args={[0.5, 1.36 + idx * 0.32, 0.5]} />
                <meshStandardMaterial color="#0F172A" />
              </mesh>
              <mesh ref={idx === 1 ? pulseRef : undefined} position={[0, 1.1 + idx * 0.16, 0.26]}>
                <boxGeometry args={[0.3, 0.09, 0.04]} />
                <meshStandardMaterial color={idx === 1 ? '#FACC15' : color} emissive={idx === 1 ? '#F59E0B' : color} emissiveIntensity={1.1} />
              </mesh>
              <mesh position={[0, 0.78 + idx * 0.16, 0.26]}>
                <boxGeometry args={[0.3, 0.09, 0.04]} />
                <meshStandardMaterial color="#22D3EE" emissive="#06B6D4" emissiveIntensity={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      );
    case 4: // Network Lab VLAN firewall wall
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.56, 0]} castShadow>
            <boxGeometry args={[1.75, 1.1, 0.28]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.18} />
          </mesh>
          <mesh position={[-0.65, 1.18, 0.25]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.6, 6]} />
            <meshStandardMaterial color="#0EA5E9" />
          </mesh>
          <mesh position={[0.65, 1.18, -0.25]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.6, 6]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
          <mesh ref={pulseRef} position={[0, 1.32, 0]}>
            <boxGeometry args={[0.9, 0.14, 0.34]} />
            <meshStandardMaterial color="#A7F3D0" emissive="#10B981" emissiveIntensity={0.9} />
          </mesh>
        </group>
      );
    case 5: // Dev Lab code crystal
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.48, 0]} castShadow>
            <cylinderGeometry args={[0.68, 0.82, 0.52, 6]} />
            <meshStandardMaterial color="#312E81" />
          </mesh>
          <group ref={spinRef} position={[0, 1.35, 0]}>
            <mesh castShadow>
              <dodecahedronGeometry args={[0.52, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.18} />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[0.78, 0.05, 8, 24]} />
              <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={0.7} />
            </mesh>
          </group>
        </group>
      );
    case 6: // Crisis room beacon
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.58, 0]} castShadow>
            <cylinderGeometry args={[0.48, 0.82, 1.16, 6]} />
            <meshStandardMaterial color="#1E1B4B" />
          </mesh>
          <mesh ref={pulseRef} position={[0, 1.48, 0]}>
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={1.0} />
          </mesh>
          <group ref={spinRef} position={[0, 1.48, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.68, 0.06, 8, 24]} />
              <meshStandardMaterial color="#FF4D6A" emissive="#FF2D55" emissiveIntensity={0.9} />
            </mesh>
          </group>
        </group>
      );
    case 7: // Rooftop Final Boss Antenna
    default:
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.95, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.62, 1.9, 6]} />
            <meshStandardMaterial color="#1E1B4B" />
          </mesh>
          <group ref={spinRef} position={[0, 2.05, 0]}>
            <mesh>
              <torusGeometry args={[0.78, 0.12, 12, 28]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.95} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.56, 0.06, 10, 24]} />
              <meshStandardMaterial color="#22D3EE" emissive="#06B6D4" emissiveIntensity={0.85} />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.34, 0]} />
              <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={1.1} />
            </mesh>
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
    groupRef.current.position.y = island.position[1] + Math.sin(t * 1.15 + island.id * 0.9) * 0.18;
    const s = hovered && unlocked ? 1.09 : isCurrent ? 1.05 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.14);
  });

  const topColor = unlocked
    ? island.id === 7
      ? '#C026D3'
      : island.id === 3
      ? '#34D399'
      : '#4ADE80'
    : '#94A3B8';
  const rockColor = nightMode ? '#3B2C5F' : '#8B6244';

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
      {/* Floating rocky underside */}
      <mesh position={[0, -0.78, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.95, 2.1, 6]} />
        <meshStandardMaterial color={rockColor} flatShading roughness={0.85} />
      </mesh>
      {/* Mini floating rock shards */}
      <mesh position={[-1.35, -1.35, 0.7]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color={rockColor} flatShading />
      </mesh>
      <mesh position={[1.25, -1.15, -0.65]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color={island.color} emissive={island.color} emissiveIntensity={0.25} flatShading />
      </mesh>

      {/* Grass / Platform top hex */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.1, 1.92, 0.52, 6]} />
        <meshStandardMaterial color={topColor} flatShading roughness={0.62} />
      </mesh>
      {/* Trim rim */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[2.0, 1.92, 0.14, 6]} />
        <meshStandardMaterial color={unlocked ? island.color : '#64748B'} roughness={0.3} />
      </mesh>

      {/* Glow ring for active / hovered / boss island */}
      {(isCurrent || hovered || island.id === 7) && (
        <mesh position={[0, 0.49, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.98, 2.34, 24]} />
          <meshStandardMaterial
            color={island.color}
            emissive={island.color}
            emissiveIntensity={nightMode ? 1.4 : 0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <IslandProp id={island.id} color={island.color} nightMode={nightMode} />

      {/* Crisp Numbered Badge + Star Overlay */}
      <Html position={[0, 2.9, 0]} center distanceFactor={16} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            whiteSpace: 'nowrap',
            transform: hovered ? 'translateY(-6px) scale(1.06)' : 'translateY(-2px)',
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
              background: unlocked ? 'rgba(255,255,255,0.97)' : 'rgba(51,65,85,0.92)',
              color: unlocked ? '#1E1B4B' : '#E2E8F0',
              border: `2.5px solid ${unlocked ? island.color : '#64748B'}`,
              boxShadow: hovered ? `0 12px 24px ${island.color}66` : '0 8px 18px rgba(30,27,75,0.25)',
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
    return { dots: c.getPoints(44), curve: c };
  }, []);

  const orbsRef = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    orbsRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const u = (t * 0.08 + i * 0.14) % 1;
      const pos = curve.getPointAt(u);
      mesh.position.set(pos.x, pos.y + 0.42, pos.z);
    });
  });

  const palette = ['#6D4AFF', '#22C1F5', '#FF4F9A', '#FFB020', '#16C784', '#A855F7'];

  return (
    <group>
      {dots.map((p, idx) => (
        <mesh key={idx} position={[p.x, p.y, p.z]} receiveShadow>
          <cylinderGeometry args={[0.32, 0.37, 0.16, 12]} />
          <meshStandardMaterial
            color={nightMode ? '#FF4D6A' : palette[idx % palette.length]}
            emissive={nightMode ? '#FF2D55' : palette[idx % palette.length]}
            emissiveIntensity={nightMode ? 0.72 : 0.25}
          />
        </mesh>
      ))}
      {/* Animated glowing data-packets moving from START -> FINISH */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={`orb-${i}`} ref={(el) => { orbsRef.current[i] = el; }}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial
            color={nightMode ? '#FF6B9A' : '#FFFFFF'}
            emissive={nightMode ? '#FF2D55' : '#22D3EE'}
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
}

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
  const current = useRef(new THREE.Vector3(targetPos[0], targetPos[1] + 1.05, targetPos[2] + 1.15));

  useFrame((state) => {
    if (!ref.current) return;
    const goal = new THREE.Vector3(targetPos[0], targetPos[1] + 1.05, targetPos[2] + 1.15);
    const dist = current.current.distanceTo(goal);
    current.current.lerp(goal, 0.08);
    const hop = dist > 0.2 ? Math.abs(Math.sin(state.clock.getElapsedTime() * 12)) * 0.7 : Math.sin(state.clock.getElapsedTime() * 3) * 0.08;
    ref.current.position.set(current.current.x, current.current.y + hop, current.current.z);
    ref.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 1.4) * 0.28;
  });

  return (
    <group ref={ref}>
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
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0.36, 0.36, 0.18]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.1, 0.52, 0.42]} />
        <meshStandardMaterial color={shieldColor} emissive={shieldColor} emissiveIntensity={0.75} transparent opacity={0.88} />
      </mesh>
    </group>
  );
}

function SkyClouds({ nightMode }: { nightMode: boolean }) {
  const clouds: [number, number, number, number][] = [
    [-12.5, 4.8, -6.5, 1.2],
    [11.5, 5.4, -7.2, 1.5],
    [-6.5, -2.5, 9.2, 1.1],
    [9.4, -1.8, 8.2, 1.3],
    [0, 6.8, -10.5, 1.8],
  ];
  return (
    <group>
      {clouds.map(([x, y, z, s], i) => (
        <Float key={i} speed={0.8 + i * 0.1} floatIntensity={0.45} rotationIntensity={0.05}>
          <group position={[x, y, z]} scale={s}>
            <mesh position={[0, 0, 0]}>
              <dodecahedronGeometry args={[1.0, 0]} />
              <meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.48 : 0.88} flatShading />
            </mesh>
            <mesh position={[0.9, -0.15, 0.1]}>
              <dodecahedronGeometry args={[0.7, 0]} />
              <meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.48 : 0.88} flatShading />
            </mesh>
            <mesh position={[-0.85, -0.1, -0.1]}>
              <dodecahedronGeometry args={[0.68, 0]} />
              <meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.48 : 0.88} flatShading />
            </mesh>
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
            <g
              key={isl.id}
              transform={`translate(${x}, ${y})`}
              onClick={() => onSelectIsland(isl.id)}
              style={{ cursor: 'pointer' }}
            >
              <ellipse cy="18" rx="50" ry="22" fill="#7C5338" opacity="0.65" />
              <ellipse cy="6" rx="50" ry="22" fill={open ? '#4ADE80' : '#94A3B8'} stroke="#fff" strokeWidth="2.5" />
              <circle r={active ? 27 : 22} fill={isl.color} stroke="#fff" strokeWidth="4" />
              <text y="6" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">
                {isl.number}
              </text>
              <text y="46" textAnchor="middle" fill={nightMode ? '#fff' : '#1E1B4B'} fontSize="12" fontWeight="800">
                {isl.name[lang]}
              </text>
              {(stars[isl.id] ?? 0) > 0 && (
                <g transform="translate(-18, 52)">
                  {[0, 1, 2].map((n) => (
                    <polygon
                      key={n}
                      transform={`translate(${n * 14}, 0) scale(0.55)`}
                      points="10,1 13,7 20,8 15,13 16,20 10,16 4,20 5,13 0,8 7,7"
                      fill={n < (stars[isl.id] ?? 0) ? '#FACC15' : '#CBD5E1'}
                      stroke="#B45309"
                      strokeWidth="1.5"
                    />
                  ))}
                </g>
              )}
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
  const outfitColor = COSMETICS.find((c) => c.id === equipped.outfit)?.swatch ?? '#3578E5';
  const shieldColor = COSMETICS.find((c) => c.id === equipped.shield)?.swatch ?? '#22D3EE';
  const capeColor = COSMETICS.find((c) => c.id === equipped.cape)?.swatch ?? '#FF5D7A';

  const previewIsland = ISLANDS[hoveredId ?? currentIsland] ?? ISLANDS[0];
  const previewUnlocked = isUnlocked(previewIsland.id);
  const previewMastery = Math.round(((bkt?.[previewIsland.id]?.pL ?? 0.25) * 100));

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
        height: 'min(66vh, 590px)',
        minHeight: 420,
        background: nightMode
          ? 'radial-gradient(circle at 50% 25%, #3B1255 0%, #160A2E 60%, #090616 100%)'
          : 'linear-gradient(180deg, #5BB8FF 0%, #AEE0FF 46%, #ECE4FF 100%)',
      }}
    >
      {/* START -> FINISH glossy badge */}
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

      {/* Mode Badge */}
      <div
        className="absolute top-3 right-3 z-10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5"
        style={{
          background: nightMode ? 'rgba(244,63,94,0.95)' : 'rgba(109,74,255,0.92)',
          color: '#fff',
          fontSize: 12,
          fontWeight: 800,
          boxShadow: '0 8px 18px rgba(30,27,75,0.22)',
        }}
      >
        {nightMode ? (
          <>
            <AlertOctagon size={14} />
            {lang === 'fr' ? 'ALERTE ROUGE · ATTAQUE' : 'RED ALERT · UNDER ATTACK'}
          </>
        ) : (
          <>
            <Sun size={14} />
            <Rotate3d size={14} />
            {lang === 'fr' ? 'Pivoter · Cliquer une île' : 'Orbit · Click an island'}
          </>
        )}
      </div>

      {/* Floating Island Preview Dock inside 3D Viewport */}
      <div
        className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl flex-wrap"
        style={{
          background: nightMode ? 'rgba(22,13,46,0.9)' : 'rgba(255,255,255,0.92)',
          border: `2px solid ${previewIsland.color}88`,
          boxShadow: '0 14px 30px -10px rgba(30,27,75,0.35)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <div className="flex items-center gap-3">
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
        </div>

        <button
          className="game-btn py-2 px-4 text-xs"
          style={{
            background: previewUnlocked
              ? `linear-gradient(135deg, ${previewIsland.color}, #6D4AFF)`
              : '#64748B',
          }}
          onClick={() => onSelectIsland(previewIsland.id)}
        >
          {previewUnlocked ? <Play size={14} fill="#fff" /> : <Lock size={14} />}
          {previewUnlocked
            ? lang === 'fr'
              ? 'Entrer'
              : 'Enter'
            : lang === 'fr'
            ? 'Verrouillée'
            : 'Locked'}
        </button>
      </div>

      <Canvas shadows dpr={[1, 1.8]} camera={{ position: [0, 9.5, 16.8], fov: 43 }}>
        <ambientLight intensity={nightMode ? 0.48 : 0.8} />
        <directionalLight
          position={[10, 18, 12]}
          intensity={nightMode ? 0.85 : 1.4}
          color={nightMode ? '#FF6B9A' : '#FFF7E8'}
          castShadow
        />
        <pointLight
          position={[0, 7, 0]}
          intensity={nightMode ? 2.0 : 0.55}
          color={nightMode ? '#FF2D55' : '#A855F7'}
        />

        <Sparkles
          count={nightMode ? 90 : 50}
          scale={[26, 12, 18]}
          size={nightMode ? 3.3 : 2.2}
          speed={0.45}
          color={nightMode ? '#FF6B9A' : '#FFFFFF'}
        />

        <SkyClouds nightMode={nightMode} />
        <WindingBoardPath nightMode={nightMode} />

        {ISLANDS.map((isl) => (
          <FloatingIsland
            key={isl.id}
            island={isl}
            lang={lang}
            starsCount={stars[isl.id] ?? 0}
            unlocked={isUnlocked(isl.id)}
            isCurrent={currentIsland === isl.id}
            nightMode={nightMode}
            onSelect={() => onSelectIsland(isl.id)}
            onHover={setHoveredId}
          />
        ))}

        <HeroPawn
          targetPos={ISLANDS[currentIsland]?.position ?? ISLANDS[0].position}
          outfitColor={outfitColor}
          capeColor={capeColor}
          shieldColor={shieldColor}
        />

        <OrbitControls
          enablePan={false}
          minDistance={9}
          maxDistance={26}
          maxPolarAngle={Math.PI / 2.15}
          minPolarAngle={0.3}
          autoRotate={!nightMode && hoveredId === null}
          autoRotateSpeed={0.28}
        />
      </Canvas>
    </div>
  );
};
