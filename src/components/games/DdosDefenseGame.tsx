import React, { useEffect, useRef, useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { Shield, Zap } from 'lucide-react';
import { CharacterAvatar } from '../ui/CharacterAvatar';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

interface Packet {
  id: number;
  x: number; // % 5..88
  y: number; // % 0..100
  bad: boolean;
  speed: number;
  label: string;
}

export const DdosDefenseGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState<'win' | 'lose' | null>(null);
  const [serverHp, setServerHp] = useState(50); // 50 Apache prefork workers from DoS_DDoS_UIT.pptx!
  const [blocked, setBlocked] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [packets, setPackets] = useState<Packet[]>([]);
  const [filters, setFilters] = useState({ synCookies: false, connlimit: false, reqtimeout: false });
  const seq = useRef(0);
  const filtersRef = useRef(filters);
  filtersRef.current = filters;

  const start = () => {
    audio.click();
    setServerHp(50);
    setBlocked(0);
    setTimeLeft(25);
    setPackets([]);
    setFinished(null);
    setRunning(true);
  };

  // Spawn packets
  useEffect(() => {
    if (!running) return;
    const spawn = window.setInterval(() => {
      const f = filtersRef.current;
      const badChance = f.connlimit ? 0.45 : 0.72;
      const isBad = Math.random() < badChance;
      const speedMult = f.reqtimeout ? 0.68 : 1.0;
      const labels = isBad ? ['SYN', 'SLOW', 'BOT', 'FLOOD'] : ['ETU', 'GET', 'OK'];
      seq.current++;
      setPackets((prev) => [
        ...prev.slice(-18),
        {
          id: seq.current,
          x: 8 + Math.random() * 76,
          y: 0,
          bad: isBad,
          speed: (isBad ? 3.2 : 2.5) * speedMult,
          label: labels[Math.floor(Math.random() * labels.length)],
        },
      ]);
    }, 620);

    const clock = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          setFinished('win');
          audio.victory();
          onComplete(blocked + 5);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(spawn);
      clearInterval(clock);
    };
  }, [running]);

  // Physics tick
  useEffect(() => {
    if (!running) return;
    const tick = window.setInterval(() => {
      const f = filtersRef.current;
      setPackets((prev) => {
        const next: Packet[] = [];
        let dmg = 0;
        for (const p of prev) {
          const ny = p.y + p.speed;
          if (ny >= 92) {
            if (p.bad) {
              dmg += f.synCookies ? 4 : 8;
              audio.hit();
            }
          } else {
            next.push({ ...p, y: ny });
          }
        }
        if (dmg > 0) {
          setServerHp((hp) => {
            const nh = Math.max(0, hp - dmg);
            if (nh <= 0) {
              setRunning(false);
              setFinished('lose');
              audio.wrong();
            }
            return nh;
          });
        }
        return next;
      });
    }, 75);
    return () => clearInterval(tick);
  }, [running]);

  const hitPacket = (p: Packet) => {
    setPackets((prev) => prev.filter((x) => x.id !== p.id));
    if (p.bad) {
      audio.block();
      setBlocked((b) => b + 1);
    } else {
      audio.wrong();
      setServerHp((h) => Math.max(0, h - 5));
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="pill-badge" style={{ background: '#FFE3E8', color: '#9F1239' }}>
          <Zap size={14} /> {lang === 'fr' ? `Apache Workers : ${serverHp}/50` : `Apache Workers: ${serverHp}/50`}
        </span>
        <span className="pill-badge">⏱ {timeLeft}s</span>
        <span className="pill-badge" style={{ background: '#D8FAEC', color: '#065F46' }}>
          🛡 {lang === 'fr' ? `Bloqués : ${blocked}` : `Blocked: ${blocked}`}
        </span>
      </div>

      {/* Interactive Defense Toggles (Directly from DoS_DDoS_UIT.pptx!) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          { key: 'synCookies' as const, label: 'SYN Cookies (L4)', desc: { fr: '-50% dégâts SYN', en: '-50% SYN damage' } },
          { key: 'connlimit' as const, label: 'connlimit (10/IP)', desc: { fr: 'Réduit les bots', en: 'Cuts bot spawns' } },
          { key: 'reqtimeout' as const, label: 'reqtimeout (10s)', desc: { fr: 'Ralentit Slowloris', en: 'Slows Slowloris' } },
        ].map((f) => {
          const on = filters[f.key];
          return (
            <button
              key={f.key}
              onClick={() => {
                audio.click();
                setFilters((prev) => ({ ...prev, [f.key]: !prev[f.key] }));
              }}
              className="p-3 rounded-2xl text-left transition flex items-center justify-between"
              style={{
                background: on ? 'rgba(22,199,132,0.18)' : 'var(--bg-card)',
                border: `2px solid ${on ? '#16C784' : 'var(--border-card)'}`,
              }}
            >
              <div>
                <div className="font-mono text-xs font-bold">{f.label}</div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{f.desc[lang]}</div>
              </div>
              <span className="pill-badge text-[10px]" style={{ background: on ? '#16C784' : '#CBD5E1', color: '#fff' }}>
                {on ? 'ON' : 'OFF'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Arcade Field */}
      <div
        className="gloss-card relative overflow-hidden"
        style={{
          height: 360,
          background: 'linear-gradient(180deg, #1E1B4B 0%, #312E81 60%, #4C1D95 100%)',
          borderColor: '#FF4D6A88',
        }}
      >
        {!running && !finished && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center z-20">
            <CharacterAvatar id="villain-horde" mood="idle" size={110} className="mb-3" />
            <h3 className="text-2xl font-display font-bold mb-1">
              {lang === 'fr' ? 'Protège le serveur Apache (50 workers) !' : 'Protect the Apache Server (50 workers)!'}
            </h3>
            <p className="text-sm opacity-85 mb-4 max-w-md">
              {lang === 'fr'
                ? 'Active les filtres ci-dessus et clique vite sur les paquets ROUGES (ATTAQUE) sans bloquer les VERTS (ÉTUDIANTS) !'
                : 'Turn on the filters above and tap RED (ATTACK) packets fast without blocking GREEN (STUDENT) traffic!'}
            </p>
            <button className="game-btn danger" onClick={start}>
              {lang === 'fr' ? '🚀 Lancer la vague DDoS (25s)' : '🚀 Start DDoS Wave (25s)'}
            </button>
          </div>
        )}

        {finished && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center z-20 bg-[#1E1B4B]/85 backdrop-blur">
            <h3 className="text-3xl font-display font-bold mb-2">
              {finished === 'win'
                ? lang === 'fr'
                  ? '🏆 Serveur maintenu UP !'
                  : '🏆 Server Kept UP!'
                : lang === 'fr'
                ? '💥 Timeout ! Workers saturés…'
                : '💥 Timeout! Workers Saturated…'}
            </h3>
            <p className="mb-4 opacity-90">
              {lang === 'fr'
                ? `Paquets malveillants bloqués : ${blocked} · Workers restants : ${serverHp}/50`
                : `Malicious packets blocked: ${blocked} · Workers remaining: ${serverHp}/50`}
            </p>
            <div className="flex gap-3">
              <button className="game-btn" onClick={start}>
                {lang === 'fr' ? 'Rejouer' : 'Play Again'}
              </button>
              <button className="game-btn secondary" onClick={onBack}>
                {lang === 'fr' ? 'Retour' : 'Back'}
              </button>
            </div>
          </div>
        )}

        {/* Falling packets */}
        {packets.map((p) => (
          <button
            key={p.id}
            onClick={() => hitPacket(p)}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: 'translate(-50%, -50%)',
              padding: '8px 12px',
              borderRadius: 12,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 900,
              color: '#fff',
              background: p.bad
                ? 'linear-gradient(135deg, #FF4D6A, #BE123C)'
                : 'linear-gradient(135deg, #16C784, #047857)',
              border: '2px solid rgba(255,255,255,0.85)',
              boxShadow: p.bad ? '0 0 14px rgba(255,77,106,0.75)' : '0 0 12px rgba(22,199,132,0.6)',
              transition: 'top 75ms linear',
            }}
          >
            {p.bad ? `⚠ ${p.label}` : `✓ ${p.label}`}
          </button>
        ))}

        {/* Server Bar at bottom */}
        <div
          className="absolute bottom-0 inset-x-0 p-3 flex items-center gap-3"
          style={{ background: 'rgba(15,23,42,0.86)', borderTop: '2px solid rgba(255,255,255,0.18)' }}
        >
          <Shield size={20} color="#22D3EE" />
          <div className="flex-1 hp-track">
            <div
              className="hp-fill"
              style={{
                width: `${(serverHp / 50) * 100}%`,
                background: serverHp > 25 ? '#16C784' : serverHp > 12 ? '#FFB020' : '#FF4D6A',
              }}
            />
          </div>
          <span className="font-mono text-xs text-white font-bold">
            {serverHp > 0 ? 'UP' : 'DOWN'}
          </span>
        </div>
      </div>
    </div>
  );
};
