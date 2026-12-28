import React, { useMemo, useState } from 'react';
import { MEMORY_PAIRS_BILINGUAL } from '../../data/curriculum';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { Lightbulb, RotateCcw, Shield, Trophy } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

interface CardItem {
  uid: string;
  pairId: string;
  label: { fr: string; en: string };
  explain: { fr: string; en: string };
}

const COLORS = [
  'linear-gradient(145deg, #8B5CF6, #5B37E8)',
  'linear-gradient(145deg, #38C6FF, #1F7AE0)',
  'linear-gradient(145deg, #FF6FAE, #E23B7A)',
  'linear-gradient(145deg, #FFB63D, #F57C1F)',
];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export const MemoryMatchGame: React.FC<{ lang: Lang }> = ({ lang }) => {
  const unlockBadge = useGameStore((s) => s.unlockBadge);
  const showToast = useGameStore((s) => s.showToast);

  const [seed, setSeed] = useState(0);
  const cards = useMemo<CardItem[]>(() => {
    const raw = MEMORY_PAIRS_BILINGUAL.flatMap((p) => [
      { uid: `${p.id}-a`, pairId: p.id, label: p.term, explain: p.explain },
      { uid: `${p.id}-b`, pairId: p.id, label: p.def, explain: p.explain },
    ]);
    return shuffle(raw);
  }, [seed]);

  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [msg, setMsg] = useState('');

  const restart = () => {
    audio.click();
    setSeed((s) => s + 1);
    setOpen([]);
    setMatched([]);
    setWrong([]);
    setMoves(0);
    setTurn(0);
    setScores([0, 0]);
    setMsg('');
  };

  const flip = (idx: number) => {
    if (open.length >= 2 || open.includes(idx) || matched.includes(cards[idx].pairId)) return;
    audio.click();
    const nextOpen = [...open, idx];
    setOpen(nextOpen);
    if (nextOpen.length < 2) return;

    setMoves((m) => m + 1);
    const [a, b] = nextOpen;
    if (cards[a].pairId === cards[b].pairId) {
      window.setTimeout(() => {
        audio.correct(2);
        const nextMatched = [...matched, cards[a].pairId];
        setMatched(nextMatched);
        setScores((sc) => (turn === 0 ? [sc[0] + 1, sc[1]] : [sc[0], sc[1] + 1]));
        setMsg(cards[a].explain[lang]);
        setOpen([]);
        if (nextMatched.length === MEMORY_PAIRS_BILINGUAL.length) {
          audio.victory();
          unlockBadge('badge-memory');
          showToast(lang === 'fr' ? 'Badge « Mémoire Cyber » débloqué !' : '“Cyber Memory” badge unlocked!', 'good');
        }
      }, 450);
    } else {
      setWrong([a, b]);
      audio.wrong();
      window.setTimeout(() => {
        setWrong([]);
        setOpen([]);
        setTurn((t) => (t === 0 ? 1 : 0));
      }, 1000);
    }
  };

  const won = matched.length === MEMORY_PAIRS_BILINGUAL.length;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-display font-bold" style={{ background: 'linear-gradient(90deg, #6D4AFF, #FF4F9A, #FFB020)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {lang === 'fr' ? 'Mémoire Cyber : Trouve les 6 paires' : 'Cyber Memory: Match All 6 Pairs'}
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr' ? 'Version évoluée bilingue de votre jeu memoire_cyber.html (ISO 27001:2022)' : 'Upgraded bilingual edition of your memoire_cyber.html game (ISO 27001:2022)'}
        </p>
      </div>

      {/* Team Score Bar */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <div
          className="px-5 py-2 rounded-2xl font-display font-bold transition"
          style={{
            background: turn === 0 ? 'linear-gradient(135deg, #6D4AFF, #A855F7)' : 'var(--bg-card)',
            color: turn === 0 ? '#fff' : 'var(--text-main)',
            transform: turn === 0 ? 'scale(1.06)' : 'scale(1)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {lang === 'fr' ? `Équipe A : ${scores[0]}` : `Team A: ${scores[0]}`}
        </div>
        <div
          className="px-5 py-2 rounded-2xl font-display font-bold transition"
          style={{
            background: turn === 1 ? 'linear-gradient(135deg, #FF5D73, #FF9F1C)' : 'var(--bg-card)',
            color: turn === 1 ? '#fff' : 'var(--text-main)',
            transform: turn === 1 ? 'scale(1.06)' : 'scale(1)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {lang === 'fr' ? `Équipe B : ${scores[1]}` : `Team B: ${scores[1]}`}
        </div>
        <span className="pill-badge">{lang === 'fr' ? `Coups : ${moves}` : `Moves: ${moves}`}</span>
        <button className="game-btn secondary py-2 px-4 text-sm" onClick={restart}>
          <RotateCcw size={15} /> {lang === 'fr' ? 'Nouvelle partie' : 'Restart'}
        </button>
      </div>

      {/* 4x3 Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5" style={{ perspective: 1200 }}>
        {cards.map((c, idx) => {
          const isUp = open.includes(idx) || matched.includes(c.pairId);
          const isWon = matched.includes(c.pairId);
          const isBad = wrong.includes(idx);
          return (
            <button
              key={c.uid}
              onClick={() => flip(idx)}
              className={`mem-card ${isUp ? 'up' : ''} ${isWon ? 'won' : ''} ${isBad ? 'bad' : ''}`}
            >
              <span className="mem-face mem-front" style={{ background: COLORS[idx % COLORS.length] }}>
                <Shield size={28} className="mb-1 opacity-95" />
                <span className="text-sm">{lang === 'fr' ? `Carte ${idx + 1}` : `Card ${idx + 1}`}</span>
              </span>
              <span className="mem-face mem-back">{c.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {msg && !won && (
        <div className="gloss-card p-4 text-center font-bold text-sm flex items-center justify-center gap-2" style={{ color: 'var(--brand)' }}>
          <Lightbulb size={16} color="#FFB020" />
          {msg}
        </div>
      )}

      {won && (
        <div className="gloss-card p-6 text-center space-y-3" style={{ borderColor: '#16C784' }}>
          <Trophy size={46} color="#FFB020" className="mx-auto" />
          <h3 className="text-2xl font-display font-bold">
            {scores[0] === scores[1]
              ? lang === 'fr'
                ? 'Égalité parfaite !'
                : 'Perfect Tie!'
              : scores[0] > scores[1]
              ? lang === 'fr'
                ? 'Victoire de l’Équipe A !'
                : 'Team A Wins!'
              : lang === 'fr'
              ? 'Victoire de l’Équipe B !'
              : 'Team B Wins!'}
          </h3>
          <button className="game-btn" onClick={restart}>
            {lang === 'fr' ? 'Rejouer' : 'Play Again'}
          </button>
        </div>
      )}
    </div>
  );
};
