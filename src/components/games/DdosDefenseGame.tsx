import React, { useEffect, useRef, useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { AlertTriangle, CheckCircle2, Flame, Play, Server, Shield, Timer, Trophy, Zap } from 'lucide-react';
import { CharacterAvatar } from '../ui/CharacterAvatar';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

interface Packet {
  id: number;
  x: number;
  y: number;
  bad: boolean;
  speed: number;
  label: string;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  color: string;
}

export const DdosDefenseGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState<'win' | 'lose' | null>(null);
  const [serverHp, setServerHp] = useState(50);
  const [blocked, setBlocked] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [packets, setPackets] = useState<Packet[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [flash, setFlash] = useState<'hit' | 'good' | null>(null);
  const [filters, setFilters] = useState({ synCookies: false, connlimit: false, reqtimeout: false });

  const seq = useRef(0);
  const filtersRef = useRef(filters);
  filtersRef.current = filters;
  const blockedRef = useRef(0);
  blockedRef.current = blocked;

  const start = () => {
    audio.click();
    setServerHp(50);
    setBlocked(0);
    setCombo(0);
    setTimeLeft(25);
    setPackets([]);
    setBursts([]);
    setFinished(null);
    setRunning(true);
  };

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
          x: 9 + Math.random() * 82,
          y: 2,
          bad: isBad,
          speed: (isBad ? 3.2 : 2.4) * speedMult,
          label: labels[Math.floor(Math.random() * labels.length)],
        },
      ]);
    }, 590);

    const clock = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          setFinished('win');
          audio.victory();
          onComplete(blockedRef.current + 5);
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

  useEffect(() => {
    if (!running) return;
    const tick = window.setInterval(() => {
      const f = filtersRef.current;
      setPackets((prev) => {
        const next: Packet[] = [];
        let dmg = 0;
        for (const p of prev) {
          const ny = p.y + p.speed;
          if (ny >= 85) {
            if (p.bad) {
              dmg += f.synCookies ? 4 : 8;
              audio.hit();
              setCombo(0);
              setFlash('hit');
              window.setTimeout(() => setFlash(null), 180);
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
    const bid = Date.now() + Math.random();
    setBursts((prev) => [...prev.slice(-6), { id: bid, x: p.x, y: p.y, color: p.bad ? '#22D3EE' : '#FF4D6A' }]);
    window.setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== bid)), 420);

    if (p.bad) {
      audio.block();
      setBlocked((b) => b + 1);
      setCombo((c) => c + 1);
      setFlash('good');
      window.setTimeout(() => setFlash(null), 120);
    } else {
      audio.wrong();
      setCombo(0);
      setServerHp((h) => Math.max(0, h - 5));
      setFlash('hit');
      window.setTimeout(() => setFlash(null), 180);
    }
  };

  const activeFiltersCount = Number(filters.synCookies) + Number(filters.connlimit) + Number(filters.reqtimeout);

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Live Telemetry Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="pill-badge" style={{ background: '#FFE3E8', color: '#9F1239' }}>
          <Server size={14} /> {lang === 'fr' ? `Workers Apache : ${serverHp}/50` : `Apache Workers: ${serverHp}/50`}
        </span>
        <span className="pill-badge">
          <Timer size={14} color="#6D4AFF" /> {timeLeft}s
        </span>
        <span className="pill-badge" style={{ background: '#D8FAEC', color: '#065F46' }}>
          <Shield size={14} /> {lang === 'fr' ? `Bloqués : ${blocked}` : `Blocked: ${blocked}`}
        </span>
        {combo >= 2 && (
          <span className="pill-badge" style={{ background: 'linear-gradient(135deg,#FF5D7A,#FFB020)', color: '#fff' }}>
            <Flame size={14} /> x{combo}
          </span>
        )}
      </div>

      {/* Interactive Defense Switches */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          { key: 'synCookies' as const, label: 'SYN Cookies (L4)', desc: { fr: '-50% dégâts SYN', en: '-50% SYN damage' } },
          { key: 'connlimit' as const, label: 'connlimit (10/IP)', desc: { fr: 'Freine les bots', en: 'Cuts bot spawns' } },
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
              className="p-3.5 rounded-2xl text-left transition flex items-center justify-between"
              style={{
                background: on ? 'rgba(22,199,132,0.18)' : 'var(--bg-card)',
                border: `2px solid ${on ? '#16C784' : 'var(--border-card)'}`,
                boxShadow: on ? '0 8px 18px -8px rgba(22,199,132,0.45)' : undefined,
              }}
            >
              <div>
                <div className="font-mono text-xs font-bold">{f.label}</div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{f.desc[lang]}</div>
              </div>
              <span className="pill-badge text-[10px]" style={{ background: on ? '#16C784' : '#94A3B8', color: '#fff', border: 'none' }}>
                {on ? 'ON' : 'OFF'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Arcade Field with Lanes, Bursts, and 50 Apache Worker Slots */}
      <div
        className="gloss-card relative overflow-hidden"
        style={{
          height: 390,
          background: 'linear-gradient(180deg, #0F172A 0%, #1E1B4B 52%, #312E81 100%)',
          borderColor: flash === 'hit' ? '#FF4D6A' : flash === 'good' ? '#22D3EE' : '#6D4AFF66',
          boxShadow: flash === 'hit' ? '0 0 0 4px rgba(255,77,106,0.4)' : undefined,
          transition: 'border-color 140ms ease',
        }}
      >
        {/* Subtle Traffic Lanes SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25" viewBox="0 0 400 300" preserveAspectRatio="none">
          {[65, 135, 200, 265, 335].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="260" stroke="#38BDF8" strokeWidth="1" strokeDasharray="6 8" />
          ))}
          {activeFiltersCount > 0 && (
            <rect x="0" y="218" width="400" height="8" fill="#16C784" opacity={0.25 + activeFiltersCount * 0.22} />
          )}
        </svg>

        {!running && !finished && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center z-20 bg-[#0F172A]/75 backdrop-blur-sm">
            <CharacterAvatar id="villain-horde" mood="idle" size={112} className="mb-3" />
            <h3 className="text-2xl font-display font-bold mb-1">
              {lang === 'fr' ? 'Protège les 50 workers Apache !' : 'Protect the 50 Apache Workers!'}
            </h3>
            <p className="text-sm opacity-85 mb-4 max-w-md">
              {lang === 'fr'
                ? 'Active les filtres ci-dessus et intercepte les paquets ROUGES avant la barrière sans toucher les VERTS.'
                : 'Enable the filters above and intercept RED packets before the barrier without blocking GREEN student traffic.'}
            </p>
            <button className="game-btn danger" onClick={start}>
              <Play size={16} fill="#fff" />
              {lang === 'fr' ? 'Lancer la vague DDoS (25s)' : 'Start DDoS Wave (25s)'}
            </button>
          </div>
        )}

        {finished && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center z-20 bg-[#0F172A]/90 backdrop-blur">
            {finished === 'win' ? (
              <Trophy size={54} color="#FACC15" className="mb-3" />
            ) : (
              <AlertTriangle size={54} color="#FF4D6A" className="mb-3" />
            )}
            <h3 className="text-3xl font-display font-bold mb-2">
              {finished === 'win'
                ? lang === 'fr'
                  ? 'Serveur maintenu UP !'
                  : 'Server Kept UP!'
                : lang === 'fr'
                ? 'Timeout ! Workers saturés…'
                : 'Timeout! Workers Saturated…'}
            </h3>
            <p className="mb-4 opacity-90 text-sm">
              {lang === 'fr'
                ? `Paquets bloqués : ${blocked} · Workers sains : ${serverHp}/50`
                : `Blocked packets: ${blocked} · Healthy workers: ${serverHp}/50`}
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

        {/* Hit Burst Rings */}
        {bursts.map((b) => (
          <span
            key={b.id}
            className="pointer-events-none rounded-full"
            style={{
              position: 'absolute',
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: 56,
              height: 56,
              transform: 'translate(-50%, -50%)',
              border: `3px solid ${b.color}`,
              boxShadow: `0 0 18px ${b.color}`,
              opacity: 0.85,
            }}
          />
        ))}

        {/* Falling packets */}
        {packets.map((p) => (
          <button
            key={p.id}
            onClick={() => hitPacket(p)}
            className="inline-flex items-center gap-1"
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: 'translate(-50%, -50%)',
              padding: '7px 12px',
              borderRadius: 12,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 900,
              color: '#fff',
              background: p.bad
                ? 'linear-gradient(135deg, #FF4D6A, #BE123C)'
                : 'linear-gradient(135deg, #16C784, #047857)',
              border: '2px solid rgba(255,255,255,0.9)',
              boxShadow: p.bad ? '0 0 16px rgba(255,77,106,0.85)' : '0 0 12px rgba(22,199,132,0.65)',
              transition: 'top 75ms linear',
            }}
          >
            {p.bad ? <Zap size={12} /> : <CheckCircle2 size={12} />}
            {p.label}
          </button>
        ))}

        {/* Real 50 Apache Worker Slot Matrix */}
        <div
          className="absolute bottom-0 inset-x-0 px-3 py-2.5 flex items-center gap-3"
          style={{ background: 'rgba(15,23,42,0.94)', borderTop: '2px solid rgba(56,189,248,0.35)' }}
        >
          <span className="font-mono text-[10px] font-black text-cyan-300 shrink-0">
            APACHE · {serverHp > 0 ? 'UP' : 'DOWN'}
          </span>
          <div className="flex-1 grid gap-1" style={{ gridTemplateColumns: 'repeat(25, minmax(0, 1fr))' }}>
            {Array.from({ length: 50 }).map((_, i) => (
              <span
                key={i}
                style={{
                  height: 7,
                  borderRadius: 2,
                  background: i < serverHp ? (serverHp > 25 ? '#16C784' : serverHp > 12 ? '#FACC15' : '#FF4D6A') : 'rgba(255,255,255,0.1)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
