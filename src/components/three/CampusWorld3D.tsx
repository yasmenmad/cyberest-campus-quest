import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { ISLANDS } from '../../data/curriculum';
import { IslandData, Lang } from '../../data/types';
import { COSMETICS } from '../../data/cosmetics';
import { Lock, Star } from 'lucide-react';

interface WorldProps {
  lang: Lang;
  currentIsland: number;
  stars: Record<number, number>;
  nightMode: boolean;
  lowGraphics: boolean;
  equipped: { outfit: string; shield: string; cape: string };
  isUnlocked: (id: number) => boolean;
  onSelectIsland: (id: number) => void;
}

function IslandProp({ id, color }: { id: number; color: string }) {
  switch (id) {
    case 0: // EST Entrance Gate
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[-0.75, 0.65, 0]} castShadow>
            <boxGeometry args={[0.26, 1.3, 0.26]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
          </mesh>
          <mesh position={[0.75, 0.65, 0]} castShadow>
            <boxGeometry args={[0.26, 1.3, 0.26]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
          </mesh>
          <mesh position={[0, 1.35, 0]} castShadow>
            <boxGeometry args={[2.0, 0.34, 0.38]} />
            <meshStandardMaterial color={color} roughness={0.25} />
          </mesh>
          <mesh position={[1.15, 0.45, 0.55]}>
            <cylinderGeometry args={[0.08, 0.12, 0.7, 6]} />
            <meshStandardMaterial color="#8B5A2B" />
          </mesh>
          <mesh position={[1.15, 1.0, 0.55]}>
            <coneGeometry args={[0.45, 0.9, 6]} />
            <meshStandardMaterial color="#22C55E" roughness={0.6} />
          </mesh>
        </group>
      );
    case 1: // Student Office mail desk
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[1.35, 1.1, 1.0]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.2, 0]} castShadow>
            <boxGeometry args={[1.55, 0.22, 1.18]} />
            <meshStandardMaterial color={color} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.72, 0]} rotation={[0, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.45} />
          </mesh>
        </group>
      );
    case 2: // Network room switch tower
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[-0.45, 0.65, 0]} castShadow>
            <boxGeometry args={[0.55, 1.3, 0.55]} />
            <meshStandardMaterial color="#312E81" />
          </mesh>
          <mesh position={[0.45, 0.85, 0]} castShadow>
            <boxGeometry args={[0.55, 1.7, 0.55]} />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh position={[0, 1.45, 0.35]}>
            <sphereGeometry args={[0.2, 12, 12]} />
            <meshStandardMaterial color="#E879F9" emissive="#C084FC" emissiveIntensity={0.6} />
          </mesh>
        </group>
      );
    case 3: // Server room Apache towers
      return (
        <group position={[0, 0.45, 0]}>
          {[-0.65, 0, 0.65].map((x, idx) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.65 + idx * 0.14, 0]} castShadow>
                <boxGeometry args={[0.46, 1.3 + idx * 0.28, 0.46]} />
                <meshStandardMaterial color="#1E293B" />
              </mesh>
              <mesh position={[0, 1.15 + idx * 0.14, 0.24]}>
                <boxGeometry args={[0.28, 0.1, 0.04]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      );
    case 4: // Network Lab VLAN firewall wall
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[1.6, 1.0, 0.3]} />
            <meshStandardMaterial color={color} />
          </mesh>
          <mesh position={[-0.6, 1.15, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.55, 6]} />
            <meshStandardMaterial color="#0EA5E9" />
          </mesh>
          <mesh position={[0.6, 1.15, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.55, 6]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
        </group>
      );
    case 5: // Dev Lab code crystal
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.6, 0.72, 0.5, 6]} />
            <meshStandardMaterial color="#312E81" />
          </mesh>
          <mesh position={[0, 1.25, 0]}>
            <dodecahedronGeometry args={[0.52, 0]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.2} />
          </mesh>
        </group>
      );
    case 6: // Crisis room beacon
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.45, 0.75, 1.1, 6]} />
            <meshStandardMaterial color="#1E1B4B" />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <sphereGeometry args={[0.38, 12, 12]} />
            <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.8} />
          </mesh>
        </group>
      );
    case 7: // Rooftop Final Boss Antenna
    default:
      return (
        <group position={[0, 0.45, 0]}>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.12, 0.55, 1.8, 6]} />
            <meshStandardMaterial color="#312E81" />
          </mesh>
          <mesh position={[0, 1.95, 0]}>
            <torusGeometry args={[0.68, 0.12, 10, 24]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[0, 1.95, 0]}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.9} />
          </mesh>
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
}: {
  island: IslandData;
  lang: Lang;
  starsCount: number;
  unlocked: boolean;
  isCurrent: boolean;
  nightMode: boolean;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = island.position[1] + Math.sin(t * 1.1 + island.id * 0.9) * 0.16;
    const s = hovered && unlocked ? 1.07 : isCurrent ? 1.04 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
  });

  const topColor = unlocked ? (island.id === 7 ? '#C026D3' : '#58D67D') : '#94A3B8';
  const rockColor = nightMode ? '#3B2C5F' : '#8B6244';

  return (
    <group
      ref={groupRef}
      position={[island.position[0], island.position[1], island.position[2]]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Floating rocky underside */}
      <mesh position={[0, -0.75, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.9, 2.0, 6]} />
        <meshStandardMaterial color={rockColor} flatShading roughness={0.85} />
      </mesh>
      {/* Grass / Platform top hex */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.05, 1.9, 0.5, 6]} />
        <meshStandardMaterial color={topColor} flatShading roughness={0.65} />
      </mesh>
      {/* Glow ring for active / selected island */}
      {(isCurrent || hovered || island.id === 7) && (
        <mesh position={[0, 0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.92, 2.24, 24]} />
          <meshStandardMaterial
            color={island.color}
            emissive={island.color}
            emissiveIntensity={nightMode ? 1.2 : 0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
      {/* Themed Landmark */}
      <IslandProp id={island.id} color={island.color} />

      {/* Crisp Numbered Badge + Label Overlay */}
      <Html position={[0, 2.75, 0]} center distanceFactor={16} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            whiteSpace: 'nowrap',
            transform: 'translateY(-4px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 999,
              background: unlocked ? 'rgba(255,255,255,0.96)' : 'rgba(51,65,85,0.9)',
              color: unlocked ? '#1E1B4B' : '#E2E8F0',
              border: `2.5px solid ${unlocked ? island.color : '#64748B'}`,
              boxShadow: '0 8px 18px rgba(30,27,75,0.25)',
              fontWeight: 800,
              fontSize: 12,
              fontFamily: 'Fredoka, Nunito, sans-serif',
            }}
          >
            <span
              style={{
                width: 20,
                height: 20,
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
                  color={n <= starsCount ? '#CA8A04' : '#94A3B8'}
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
  const dots = useMemo(() => {
    const pts = ISLANDS.map((i) => new THREE.Vector3(i.position[0], i.position[1] + 0.15, i.position[2]));
    const curve = new THREE.CatmullRomCurve3(pts);
    return curve.getPoints(42);
  }, []);

  const palette = ['#6D4AFF', '#22C1F5', '#FF4F9A', '#FFB020', '#16C784', '#A855F7'];

  return (
    <group>
      {dots.map((p, idx) => (
        <mesh key={idx} position={[p.x, p.y, p.z]} receiveShadow>
          <cylinderGeometry args={[0.32, 0.36, 0.16, 12]} />
          <meshStandardMaterial
            color={nightMode ? '#FF4D6A' : palette[idx % palette.length]}
            emissive={nightMode ? '#FF2D55' : palette[idx % palette.length]}
            emissiveIntensity={nightMode ? 0.65 : 0.2}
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
  const current = useRef(new THREE.Vector3(targetPos[0], targetPos[1] + 1.05, targetPos[2] + 1.1));

  useFrame((state) => {
    if (!ref.current) return;
    const goal = new THREE.Vector3(targetPos[0], targetPos[1] + 1.05, targetPos[2] + 1.15);
    const dist = current.current.distanceTo(goal);
    current.current.lerp(goal, 0.08);
    const hop = dist > 0.2 ? Math.abs(Math.sin(state.clock.getElapsedTime() * 12)) * 0.65 : Math.sin(state.clock.getElapsedTime() * 3) * 0.08;
    ref.current.position.set(current.current.x, current.current.y + hop, current.current.z);
    ref.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 1.4) * 0.28;
  });

  return (
    <group ref={ref}>
      {/* Cape */}
      <mesh position={[0, 0.32, -0.22]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.52, 0.72, 0.08]} />
        <meshStandardMaterial color={capeColor} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <capsuleGeometry args={[0.25, 0.42, 6, 12]} />
        <meshStandardMaterial color={outfitColor} roughness={0.35} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <sphereGeometry args={[0.27, 14, 14]} />
        <meshStandardMaterial color="#F7C7A3" />
      </mesh>
      {/* Hair / Visor */}
      <mesh position={[0, 1.01, -0.02]}>
        <sphereGeometry args={[0.28, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#2D1B4E" />
      </mesh>
      <mesh position={[0, 0.92, 0.22]}>
        <boxGeometry args={[0.36, 0.1, 0.08]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.8} />
      </mesh>
      {/* Glowing Shield */}
      <mesh position={[0.36, 0.36, 0.18]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.1, 0.52, 0.42]} />
        <meshStandardMaterial color={shieldColor} emissive={shieldColor} emissiveIntensity={0.6} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

function SkyClouds({ nightMode }: { nightMode: boolean }) {
  const clouds: [number, number, number, number][] = [
    [-12, 4.5, -6, 1.2],
    [11, 5.2, -7, 1.5],
    [-6, -2.5, 9, 1.1],
    [9, -1.8, 8, 1.3],
    [0, 6.5, -10, 1.8],
  ];
  return (
    <group>
      {clouds.map(([x, y, z, s], i) => (
        <Float key={i} speed={0.8 + i * 0.1} floatIntensity={0.4} rotationIntensity={0.05}>
          <group position={[x, y, z]} scale={s}>
            <mesh position={[0, 0, 0]}>
              <dodecahedronGeometry args={[1.0, 0]} />
              <meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.45 : 0.85} flatShading />
            </mesh>
            <mesh position={[0.9, -0.15, 0.1]}>
              <dodecahedronGeometry args={[0.7, 0]} />
              <meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.45 : 0.85} flatShading />
            </mesh>
            <mesh position={[-0.85, -0.1, -0.1]}>
              <dodecahedronGeometry args={[0.68, 0]} />
              <meshStandardMaterial color={nightMode ? '#2B1F4A' : '#FFFFFF'} transparent opacity={nightMode ? 0.45 : 0.85} flatShading />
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
}: Omit<WorldProps, 'lowGraphics' | 'equipped'>) {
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
      className="gloss-card"
      style={{
        padding: 18,
        background: nightMode
          ? 'linear-gradient(145deg, #1E133F, #0F172A)'
          : 'linear-gradient(145deg, #DBEAFE, #EDE9FE 55%, #FCE7F3)',
      }}
    >
      <svg viewBox="0 0 800 420" className="w-full h-auto">
        <path d={d} fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={nightMode ? '#FF4D6A' : '#6D4AFF'} strokeWidth="5" strokeDasharray="12 12" strokeLinecap="round" />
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
              <ellipse cy="16" rx="48" ry="22" fill="#8B6244" opacity="0.7" />
              <ellipse cy="6" rx="48" ry="22" fill={open ? '#58D67D' : '#94A3B8'} />
              <circle r={active ? 26 : 22} fill={isl.color} stroke="#fff" strokeWidth="4" />
              <text y="6" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="900">
                {isl.number}
              </text>
              <text y="44" textAnchor="middle" fill={nightMode ? '#fff' : '#1E1B4B'} fontSize="12" fontWeight="800">
                {isl.name[lang]}
              </text>
              {(stars[isl.id] ?? 0) > 0 && (
                <text y="59" textAnchor="middle" fill="#F59E0B" fontSize="13">
                  {'★'.repeat(stars[isl.id])}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export const CampusWorld3D: React.FC<WorldProps> = (props) => {
  const { lang, currentIsland, stars, nightMode, lowGraphics, equipped, isUnlocked, onSelectIsland } = props;
  const outfitColor = COSMETICS.find((c) => c.id === equipped.outfit)?.swatch ?? '#3578E5';
  const shieldColor = COSMETICS.find((c) => c.id === equipped.shield)?.swatch ?? '#22D3EE';
  const capeColor = COSMETICS.find((c) => c.id === equipped.cape)?.swatch ?? '#FF5D7A';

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
        height: 'min(64vh, 560px)',
        minHeight: 390,
        background: nightMode
          ? 'radial-gradient(circle at 50% 25%, #3B1255 0%, #160A2E 60%, #090616 100%)'
          : 'linear-gradient(180deg, #70C5FF 0%, #BFE7FF 45%, #EFE6FF 100%)',
      }}
    >
      {/* START -> FINISH pill banner */}
      <div
        className="absolute top-3 left-3 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full"
        style={{
          background: 'rgba(255,255,255,0.9)',
          color: '#1E1B4B',
          fontSize: 12,
          fontWeight: 800,
          boxShadow: '0 6px 16px rgba(30,27,75,0.18)',
        }}
      >
        <span style={{ color: '#16C784' }}>{lang === 'fr' ? '● DÉPART' : '● START'}</span>
        <span style={{ opacity: 0.4 }}>→</span>
        <span style={{ color: '#EC4899' }}>{lang === 'fr' ? 'ARRIVÉE ★' : 'FINISH ★'}</span>
      </div>

      {/* Mode Badge */}
      <div
        className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-full"
        style={{
          background: nightMode ? 'rgba(255,45,85,0.92)' : 'rgba(109,74,255,0.92)',
          color: '#fff',
          fontSize: 12,
          fontWeight: 800,
          boxShadow: '0 6px 16px rgba(30,27,75,0.2)',
        }}
      >
        {nightMode
          ? lang === 'fr'
            ? '🚨 ALERTE ROUGE · ATTAQUE EN COURS'
            : '🚨 RED ALERT · UNDER ATTACK'
          : lang === 'fr'
          ? '☀️ Drag pour pivoter · Clique une île'
          : '☀️ Drag to orbit · Click an island'}
      </div>

      <Canvas shadows dpr={[1, 1.8]} camera={{ position: [0, 9.5, 16.5], fov: 44 }}>
        <ambientLight intensity={nightMode ? 0.45 : 0.78} />
        <directionalLight
          position={[10, 18, 12]}
          intensity={nightMode ? 0.85 : 1.35}
          color={nightMode ? '#FF6B9A' : '#FFF7E8'}
          castShadow
        />
        <pointLight
          position={[0, 7, 0]}
          intensity={nightMode ? 1.8 : 0.5}
          color={nightMode ? '#FF2D55' : '#A855F7'}
        />

        <Sparkles
          count={nightMode ? 80 : 40}
          scale={[26, 12, 18]}
          size={nightMode ? 3.2 : 2.1}
          speed={0.4}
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
          autoRotate={!nightMode}
          autoRotateSpeed={0.28}
        />
      </Canvas>
    </div>
  );
};
