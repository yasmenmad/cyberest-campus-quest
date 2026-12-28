import React from 'react';
import {
  Anchor,
  AlertTriangle,
  Bot,
  Brain,
  Camera,
  Code2,
  Crown,
  Database,
  FileWarning,
  Flame,
  Fuel,
  Ghost,
  Globe,
  Heart,
  KeyRound,
  Lock,
  Megaphone,
  Network,
  OctagonX,
  PhoneCall,
  Power,
  Puzzle,
  Radar,
  Scale,
  SearchCheck,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Star,
  Syringe,
  Theater,
  TrendingDown,
  Waves,
  Zap,
} from 'lucide-react';

export const FlagFR: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={Math.round(size * 0.72)} viewBox="0 0 28 20" style={{ borderRadius: 3, display: 'inline-block', verticalAlign: 'middle', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
    <rect x="0" y="0" width="9.5" height="20" fill="#1D4ED8" />
    <rect x="9.5" y="0" width="9" height="20" fill="#FFFFFF" />
    <rect x="18.5" y="0" width="9.5" height="20" fill="#E11D48" />
  </svg>
);

export const FlagEN: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={Math.round(size * 0.72)} viewBox="0 0 28 20" style={{ borderRadius: 3, display: 'inline-block', verticalAlign: 'middle', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
    <rect width="28" height="20" fill="#1E3A8A" />
    <path d="M0 0 L28 20 M28 0 L0 20" stroke="#FFFFFF" strokeWidth="4" />
    <path d="M0 0 L28 20 M28 0 L0 20" stroke="#E11D48" strokeWidth="2" />
    <path d="M14 0 V20 M0 10 H28" stroke="#FFFFFF" strokeWidth="6" />
    <path d="M14 0 V20 M0 10 H28" stroke="#E11D48" strokeWidth="3.5" />
  </svg>
);

export const StarRow: React.FC<{ count: number; max?: number; size?: number }> = ({
  count,
  max = 3,
  size = 15,
}) => (
  <span className="inline-flex items-center gap-0.5 align-middle">
    {Array.from({ length: max }).map((_, i) => (
      <Star
        key={i}
        size={size}
        fill={i < count ? '#FACC15' : 'rgba(148,163,184,0.25)'}
        color={i < count ? '#B45309' : '#94A3B8'}
        strokeWidth={2}
      />
    ))}
  </span>
);

export const HeartRow: React.FC<{ count: number; max?: number; size?: number }> = ({
  count,
  max = 3,
  size = 16,
}) => (
  <span className="inline-flex items-center gap-1 align-middle">
    {Array.from({ length: max }).map((_, i) => (
      <Heart
        key={i}
        size={size}
        fill={i < count ? '#FF4D6A' : 'rgba(100,116,139,0.2)'}
        color={i < count ? '#BE123C' : '#64748B'}
        strokeWidth={2}
      />
    ))}
  </span>
);

export const BadgeEmblem: React.FC<{
  id: string;
  color: string;
  unlocked: boolean;
  size?: number;
}> = ({ id, color, unlocked, size = 48 }) => {
  const Icon = (() => {
    switch (id) {
      case 'badge-cia': return Shield;
      case 'badge-phish': return Anchor;
      case 'badge-spoof': return Theater;
      case 'badge-ddos': return Waves;
      case 'badge-net': return Network;
      case 'badge-dev': return Code2;
      case 'badge-crisis': return Siren;
      case 'badge-champion': return Crown;
      case 'badge-streak': return Flame;
      case 'badge-memory': return Brain;
      default: return ShieldCheck;
    }
  })();

  return (
    <div
      className="relative shrink-0 inline-flex items-center justify-center"
      style={{
        width: size,
        height: size,
        filter: unlocked ? `drop-shadow(0 6px 10px ${color}66)` : 'grayscale(1) opacity(0.45)',
      }}
    >
      <svg viewBox="0 0 60 64" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={unlocked ? color : '#94A3B8'} />
            <stop offset="100%" stopColor={unlocked ? '#1E1B4B' : '#475569'} />
          </linearGradient>
        </defs>
        <path
          d="M30 3 L55 17 L55 47 L30 61 L5 47 L5 17 Z"
          fill={`url(#bg-${id})`}
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M30 9 L49 20 L49 44 L30 55 L11 44 L11 20 Z"
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
        />
        <ellipse cx="22" cy="18" rx="9" ry="4" transform="rotate(-24 22 18)" fill="rgba(255,255,255,0.28)" />
      </svg>
      <Icon size={Math.round(size * 0.44)} color="#FFFFFF" strokeWidth={2.4} style={{ position: 'relative', zIndex: 1 }} />
    </div>
  );
};

export const ComicSceneArt: React.FC<{
  caseId: string;
  panelIndex: number;
  color: string;
}> = ({ caseId, panelIndex, color }) => {
  const key = `${caseId}-${panelIndex}`;
  const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>> = {
    'cnss-2025-0': Megaphone,
    'cnss-2025-1': SearchCheck,
    'cnss-2025-2': Scale,
    'twitter-2020-0': PhoneCall,
    'twitter-2020-1': Anchor,
    'twitter-2020-2': Siren,
    'mew-2018-0': Globe,
    'mew-2018-1': AlertTriangle,
    'mew-2018-2': Theater,
    'mirai-2016-0': Camera,
    'mirai-2016-1': Bot,
    'mirai-2016-2': Waves,
    'colonial-2021-0': KeyRound,
    'colonial-2021-1': OctagonX,
    'colonial-2021-2': Fuel,
    'talktalk-2015-0': Database,
    'talktalk-2015-1': Syringe,
    'talktalk-2015-2': TrendingDown,
    'samy-2005-0': Ghost,
    'samy-2005-1': Zap,
    'samy-2005-2': Power,
    'wannacry-2017-0': Puzzle,
    'wannacry-2017-1': Lock,
    'wannacry-2017-2': Radar,
  };

  const Icon = iconMap[key] ?? ShieldAlert;

  return (
    <div
      className="relative w-full h-24 rounded-2xl overflow-hidden flex items-center justify-center"
      style={{
        background: `radial-gradient(circle at 28% 22%, ${color}45 0%, ${color}18 52%, #1E1B4B 130%)`,
        border: `1.5px solid ${color}44`,
      }}
    >
      {/* Subtle geometric tech grid */}
      <svg className="absolute inset-0 w-full h-full opacity-25" viewBox="0 0 220 96" preserveAspectRatio="none">
        <defs>
          <pattern id={`g-${key}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke={color} strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="220" height="96" fill={`url(#g-${key})`} />
        <circle cx="182" cy="18" r="24" fill={color} opacity="0.22" />
        <circle cx="32" cy="84" r="18" fill="#FFFFFF" opacity="0.22" />
      </svg>

      {/* Center glossy badge */}
      <div
        className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center transition-transform hover:scale-110"
        style={{
          background: `linear-gradient(145deg, ${color}, #1E1B4B)`,
          boxShadow: `0 10px 22px -6px ${color}99, inset 0 2px 4px rgba(255,255,255,0.45)`,
          border: '2.5px solid rgba(255,255,255,0.9)',
        }}
      >
        <Icon size={28} color="#FFFFFF" strokeWidth={2.2} />
      </div>

      {/* Step badge top-left */}
      <span
        className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-black text-white"
        style={{ background: color, boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}
      >
        0{panelIndex + 1}
      </span>

      {/* Mini status spark */}
      <FileWarning size={14} color={color} className="absolute bottom-2 right-2 opacity-60" />
    </div>
  );
};
