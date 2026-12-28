import React from 'react';
import { CharacterId, CharacterMood } from '../../data/types';

interface Props {
  id: CharacterId;
  mood?: CharacterMood;
  size?: number;
  className?: string;
  shieldColor?: string;
}

const IMAGE_MAP: Partial<Record<CharacterId, string>> = {
  'hero-girl': './assets/hero-girl.jpg',
  'hero-boy': './assets/hero-boy.jpg',
  mentor: './assets/mentor.jpg',
  bit: './assets/bit.jpg',
  'villain-phishko': './assets/villain-phishko.jpg',
  'villain-horde': './assets/villain-horde.jpg',
  'villain-ranconix': './assets/villain-ranconix.jpg',
};

function StylizedVillainSVG({ id }: { id: CharacterId }) {
  switch (id) {
    case 'villain-curieux':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="curBody" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFE28A" />
              <stop offset="55%" stopColor="#FFB020" />
              <stop offset="100%" stopColor="#C96A00" />
            </radialGradient>
            <radialGradient id="curGlass" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#E0F7FF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </radialGradient>
          </defs>
          {/* Ears */}
          <path d="M52 72 L40 24 L84 52 Z" fill="#1E2952" />
          <path d="M54 64 L48 36 L74 52 Z" fill="#FFB020" />
          <path d="M148 72 L160 24 L116 52 Z" fill="#1E2952" />
          <path d="M146 64 L152 36 L126 52 Z" fill="#FFB020" />
          {/* Body */}
          <rect x="52" y="128" width="96" height="62" rx="30" fill="#1E2952" />
          <path d="M76 130 L100 162 L124 130 Z" fill="#38BDF8" />
          {/* Head */}
          <ellipse cx="100" cy="96" rx="58" ry="52" fill="url(#curBody)" />
          {/* Mask stripe */}
          <path d="M46 92 Q100 72 154 92 Q146 116 100 112 Q54 116 46 92 Z" fill="#1E2952" opacity="0.92" />
          {/* Eyes */}
          <circle cx="78" cy="96" r="10" fill="#fff" />
          <circle cx="80" cy="97" r="5" fill="#1E2952" />
          <circle cx="76" cy="93" r="2" fill="#fff" />
          {/* Magnifying monocle */}
          <circle cx="122" cy="96" r="20" fill="url(#curGlass)" stroke="#FBBF24" strokeWidth="6" />
          <circle cx="122" cy="96" r="9" fill="#0F172A" />
          <circle cx="116" cy="89" r="4" fill="#fff" opacity="0.85" />
          <line x1="138" y1="111" x2="156" y2="132" stroke="#B45309" strokeWidth="8" strokeLinecap="round" />
          {/* Smirk */}
          <path d="M84 126 Q102 138 118 124" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Detective hat */}
          <ellipse cx="100" cy="52" rx="50" ry="12" fill="#334155" />
          <path d="M62 52 Q66 18 100 18 Q134 18 138 52 Z" fill="#475569" />
          <rect x="64" y="42" width="72" height="8" rx="4" fill="#38BDF8" />
        </svg>
      );
    case 'villain-masque':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <linearGradient id="masqCape" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
            <radialGradient id="masqFace" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F3E8FF" />
              <stop offset="100%" stopColor="#D8B4FE" />
            </radialGradient>
          </defs>
          {/* Floating fake ID cards */}
          <g transform="rotate(-14 38 78)">
            <rect x="16" y="54" width="44" height="30" rx="6" fill="#22D3EE" opacity="0.9" stroke="#fff" strokeWidth="2.5" />
            <rect x="23" y="63" width="12" height="12" rx="3" fill="#fff" opacity="0.85" />
            <line x1="40" y1="66" x2="54" y2="66" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <line x1="40" y1="73" x2="51" y2="73" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g transform="rotate(14 162 82)">
            <rect x="140" y="56" width="44" height="30" rx="6" fill="#F472B6" opacity="0.9" stroke="#fff" strokeWidth="2.5" />
            <rect x="147" y="65" width="12" height="12" rx="3" fill="#fff" opacity="0.85" />
            <line x1="164" y1="68" x2="178" y2="68" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <line x1="164" y1="75" x2="175" y2="75" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Cape / body */}
          <path d="M50 185 Q42 110 100 100 Q158 110 150 185 L124 170 L100 188 L76 170 Z" fill="url(#masqCape)" />
          <path d="M100 112 L116 142 L100 154 L84 142 Z" fill="#F472B6" />
          {/* Head hood */}
          <path d="M46 94 Q46 28 100 26 Q154 28 154 94 Q154 128 100 132 Q46 128 46 94 Z" fill="#2E1065" />
          {/* White theatrical half-mask */}
          <path d="M52 80 Q76 58 100 72 Q124 58 148 80 Q144 114 100 112 Q56 114 52 80 Z" fill="url(#masqFace)" />
          {/* Glowing violet eyes */}
          <path d="M64 84 Q78 72 90 88 Q76 96 64 84 Z" fill="#7C3AED" />
          <path d="M136 84 Q122 72 110 88 Q124 96 136 84 Z" fill="#EC4899" />
          <circle cx="77" cy="84" r="3" fill="#fff" />
          <circle cx="123" cy="84" r="3" fill="#fff" />
          {/* Sly grin */}
          <path d="M84 118 Q100 128 116 118" stroke="#E879F9" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Crown feather */}
          <path d="M100 32 Q120 4 144 14 Q124 30 108 38 Z" fill="#EC4899" />
        </svg>
      );
    case 'villain-intrus':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="intHead" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#047857" />
            </radialGradient>
          </defs>
          {/* Floating laser grid behind */}
          <line x1="20" y1="62" x2="180" y2="62" stroke="#10B981" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.55" />
          <line x1="20" y1="142" x2="180" y2="142" stroke="#10B981" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.55" />
          {/* Scarf tails */}
          <path d="M136 128 Q174 118 182 146 Q156 146 134 142 Z" fill="#10B981" />
          {/* Body */}
          <rect x="52" y="124" width="96" height="64" rx="28" fill="#1E293B" />
          {/* Head */}
          <circle cx="100" cy="88" r="50" fill="#1E293B" />
          {/* Headband */}
          <rect x="50" y="64" width="100" height="14" rx="7" fill="url(#intHead)" />
          <rect x="86" y="61" width="28" height="20" rx="5" fill="#E2E8F0" />
          {/* Ninja visor slit */}
          <rect x="60" y="82" width="80" height="24" rx="12" fill="#0F172A" />
          <path d="M70 94 Q82 84 94 94 Q82 100 70 94 Z" fill="#FACC15" />
          <path d="M106 94 Q118 84 130 94 Q118 100 106 94 Z" fill="#FACC15" />
          {/* Cable plug in hand */}
          <rect x="136" y="138" width="26" height="18" rx="4" fill="#F59E0B" stroke="#fff" strokeWidth="2" />
          <line x1="162" y1="143" x2="172" y2="143" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
          <line x1="162" y1="151" x2="172" y2="151" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
          {/* Scarf wrap */}
          <rect x="58" y="114" width="84" height="22" rx="11" fill="#10B981" />
        </svg>
      );
    case 'villain-injecto':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="injBody" cx="38%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="55%" stopColor="#FF8A3D" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          {/* Floating DB cylinder */}
          <g transform="translate(132 108)">
            <ellipse cx="22" cy="10" rx="22" ry="8" fill="#FDE68A" />
            <rect x="0" y="10" width="44" height="36" fill="#F59E0B" />
            <ellipse cx="22" cy="46" rx="22" ry="8" fill="#D97706" />
            <ellipse cx="22" cy="26" rx="22" ry="6" fill="none" stroke="#FEF3C7" strokeWidth="2.5" />
          </g>
          {/* Imp horns */}
          <path d="M56 64 Q44 30 70 46 Z" fill="#9A3412" />
          <path d="M138 64 Q150 30 124 46 Z" fill="#9A3412" />
          {/* Torso */}
          <rect x="52" y="126" width="86" height="60" rx="28" fill="#431407" />
          {/* Head */}
          <ellipse cx="95" cy="92" rx="52" ry="48" fill="url(#injBody)" />
          {/* Magnifying goggles */}
          <circle cx="74" cy="88" r="20" fill="#1E293B" stroke="#FBBF24" strokeWidth="5" />
          <circle cx="116" cy="88" r="20" fill="#1E293B" stroke="#FBBF24" strokeWidth="5" />
          <circle cx="74" cy="88" r="11" fill="#38BDF8" />
          <circle cx="116" cy="88" r="11" fill="#38BDF8" />
          <circle cx="70" cy="84" r="4" fill="#fff" />
          <circle cx="112" cy="84" r="4" fill="#fff" />
          {/* Cheeky grin */}
          <path d="M72 118 Q95 136 120 114" stroke="#7C2D12" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Glowing SQL stylus */}
          <g transform="rotate(-32 36 124)">
            <rect x="18" y="88" width="18" height="64" rx="7" fill="#FDE047" stroke="#fff" strokeWidth="2" />
            <polygon points="18,152 36,152 27,178" fill="#F43F5E" />
          </g>
        </svg>
      );
    case 'villain-script':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="scrBody" cx="42%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="55%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#4338CA" />
            </radialGradient>
          </defs>
          {/* Floating bracket wisps */}
          <text x="18" y="86" fill="#6366F1" fontSize="34" fontWeight="900" fontFamily="monospace">&lt;</text>
          <text x="156" y="86" fill="#10B981" fontSize="34" fontWeight="900" fontFamily="monospace">&gt;</text>
          {/* Ghost silhouette */}
          <path d="M44 166 Q44 40 100 34 Q156 40 156 166 Q140 150 128 168 Q112 152 100 170 Q88 152 72 168 Q60 150 44 166 Z" fill="url(#scrBody)" />
          {/* Retro sunglasses */}
          <rect x="62" y="80" width="32" height="20" rx="6" fill="#0F172A" />
          <rect x="106" y="80" width="32" height="20" rx="6" fill="#0F172A" />
          <line x1="94" y1="88" x2="106" y2="88" stroke="#0F172A" strokeWidth="5" />
          <line x1="68" y1="85" x2="82" y2="95" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
          <line x1="112" y1="85" x2="126" y2="95" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
          {/* Smirk */}
          <path d="M84 122 Q102 134 118 118" stroke="#064E3B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'villain-chaos':
    default:
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <radialGradient id="chBody" cx="38%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#DC2626" />
            </radialGradient>
          </defs>
          {/* Floating warning triangles */}
          <polygon points="34,42 18,70 50,70" fill="#FACC15" stroke="#991B1B" strokeWidth="3" />
          <text x="34" y="65" textAnchor="middle" fontSize="18" fontWeight="900" fill="#991B1B">!</text>
          <polygon points="168,54 152,82 184,82" fill="#FF4D6A" stroke="#fff" strokeWidth="3" />
          <text x="168" y="77" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff">!</text>
          {/* Swirling body */}
          <path d="M100 184 Q56 172 60 132 Q42 86 78 54 Q100 26 124 54 Q162 88 140 134 Q146 172 100 184 Z" fill="url(#chBody)" />
          {/* Wild eyes */}
          <circle cx="80" cy="96" r="14" fill="#fff" />
          <circle cx="122" cy="96" r="18" fill="#fff" />
          <circle cx="82" cy="98" r="6" fill="#1E1B4B" />
          <circle cx="120" cy="94" r="7" fill="#1E1B4B" />
          <path d="M64 76 L92 84 M138 72 L108 82" stroke="#7F1D1D" strokeWidth="6" strokeLinecap="round" />
          {/* Open laugh */}
          <path d="M74 128 Q100 156 126 128 Z" fill="#7F1D1D" />
          <path d="M84 134 Q100 144 116 134" stroke="#FEF08A" strokeWidth="4" fill="none" />
        </svg>
      );
  }
}

export const CharacterAvatar: React.FC<Props> = ({
  id,
  mood = 'idle',
  size = 112,
  className = '',
  shieldColor,
}) => {
  const src = IMAGE_MAP[id];
  const moodClass = `anim-${mood}`;

  return (
    <div
      className={`char-frame ${moodClass} ${className}`}
      style={{
        width: size,
        height: size,
        borderColor: shieldColor ? `${shieldColor}CC` : undefined,
        boxShadow: shieldColor
          ? `0 12px 28px -10px ${shieldColor}88, inset 0 2px 8px rgba(255,255,255,0.8)`
          : undefined,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={id}
          className="char-img"
          draggable={false}
          loading="eager"
        />
      ) : (
        <div className="w-[90%] h-[90%] flex items-center justify-center">
          <StylizedVillainSVG id={id} />
        </div>
      )}
    </div>
  );
};
