import React, { useMemo, useState } from 'react';
import { IslandData, Question } from '../../data/types';
import { useGameStore } from '../../store/useGameStore';
import { CharacterAvatar } from '../ui/CharacterAvatar';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import { HeartRow, StarRow } from '../ui/Visuals';
import { audio } from '../../engine/audio';
import { ConfidenceLevel } from '../../engine/learning';
import { ALL_QUESTIONS } from '../../data/curriculum';
import { ArrowLeft, BookOpen, CheckCircle2, Coins, Dices, Flame, HelpCircle, Lightbulb, ShieldCheck, Trophy, XCircle } from 'lucide-react';

interface Props {
  island: IslandData;
  customQuestions?: Question[];
  onFinish: () => void;
}

export const BattleArena: React.FC<Props> = ({ island, customQuestions, onFinish }) => {
  const { lang, heroGender, recordAnswer, completeIsland, showToast } = useGameStore();

  const questions = useMemo(() => {
    if (customQuestions && customQuestions.length) return customQuestions;
    if (island.id === 7) {
      const extra = ALL_QUESTIONS.filter((q) => q.islandId < 7 && q.difficulty >= 1000).slice(0, 4);
      return [...island.questions, ...extra];
    }
    return [...island.questions];
  }, [island, customQuestions]);

  const [qIdx, setQIdx] = useState(0);
  const [heroHp, setHeroHp] = useState(3);
  const [bossHp, setBossHp] = useState(questions.length);
  const [combo, setCombo] = useState(0);
  const [confidence, setConfidence] = useState<ConfidenceLevel>(2);
  const [picked, setPicked] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [heroMood, setHeroMood] = useState<'idle' | 'happy' | 'hurt' | 'victory'>('idle');
  const [foeMood, setFoeMood] = useState<'idle' | 'talk' | 'hurt' | 'happy'>('idle');
  const [beam, setBeam] = useState<'hero' | 'foe' | null>(null);
  const [shake, setShake] = useState(false);
  const [pop, setPop] = useState<{ id: number; text: string; color: string; side: 'hero' | 'foe' } | null>(null);
  const [done, setDone] = useState<'win' | 'lose' | null>(null);

  const q = questions[qIdx];

  const handleAnswer = (optIdx: number) => {
    if (picked !== null || !q) return;
    setPicked(optIdx);
    const isCorrect = optIdx === q.correctIndex;
    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);

    recordAnswer({
      questionId: q.id,
      islandId: q.islandId,
      questionElo: q.difficulty,
      isCorrect,
      confidence,
    });

    const popId = Date.now();
    if (isCorrect) {
      audio.correct(nextCombo);
      setHeroMood('happy');
      setFoeMood('hurt');
      setBeam('hero');
      setBossHp((h) => Math.max(0, h - 1));
      setPop({ id: popId, text: `-${100 + nextCombo * 25}`, color: '#16C784', side: 'foe' });
    } else {
      audio.wrong();
      setHeroMood('hurt');
      setFoeMood('happy');
      setBeam('foe');
      setHeroHp((h) => Math.max(0, h - 1));
      setPop({ id: popId, text: lang === 'fr' ? '-1 VIE' : '-1 HP', color: '#FF4D6A', side: 'hero' });
    }

    setShake(true);
    window.setTimeout(() => setShake(false), 380);
    window.setTimeout(() => setBeam(null), 500);
    window.setTimeout(() => setPop(null), 950);
  };

  const nextTurn = () => {
    setPicked(null);
    setShowHint(false);
    setHeroMood('idle');
    setFoeMood('idle');

    if (heroHp <= 0) {
      setDone('lose');
      audio.wrong();
      return;
    }
    if (qIdx + 1 >= questions.length || bossHp <= 0) {
      setDone('win');
      setHeroMood('victory');
      audio.victory();
      if (!customQuestions) {
        const stars = Math.max(1, Math.min(3, heroHp));
        completeIsland(island.id, stars, island.caseFileId, island.chestReward.coins, island.chestReward.badgeId);
        showToast(
          lang === 'fr'
            ? `Coffre ouvert : +${island.chestReward.coins} pièces & dossier réel débloqué !`
            : `Chest opened: +${island.chestReward.coins} coins & case file unlocked!`,
          'good'
        );
      }
      return;
    }
    setQIdx((i) => i + 1);
  };

  if (done) {
    const win = done === 'win';
    const stars = Math.max(1, Math.min(3, heroHp));
    return (
      <div className="max-w-xl mx-auto text-center space-y-4">
        <ConfettiBurst active={win} />
        <div className="gloss-card p-8 space-y-4">
          <CharacterAvatar
            id={win ? (heroGender === 'girl' ? 'hero-girl' : 'hero-boy') : island.villainId}
            mood={win ? 'victory' : 'happy'}
            size={140}
            className="mx-auto"
          />
          <h2 className="text-3xl font-display font-bold">
            {win ? (lang === 'fr' ? 'Victoire éclatante !' : 'Epic Victory!') : (lang === 'fr' ? 'Défaite… réessaie !' : 'Defeated… Try Again!')}
          </h2>
          {win && (
            <>
              <div className="flex justify-center">
                <StarRow count={stars} size={32} />
              </div>
              <p className="text-sm font-bold italic" style={{ color: 'var(--text-muted)' }}>
                « {island.villainDefeat[lang]} »
              </p>
              <div className="flex justify-center gap-2 flex-wrap">
                <span className="pill-badge" style={{ background: '#FFF3D1', color: '#92400E' }}>
                  <Coins size={14} /> +{island.chestReward.coins}
                </span>
                <span className="pill-badge" style={{ background: '#D8FAEC', color: '#065F46' }}>
                  <Trophy size={14} /> {lang === 'fr' ? 'Dossier réel débloqué' : 'Case File Unlocked'}
                </span>
              </div>
            </>
          )}
          <button className="game-btn w-full" onClick={onFinish}>
            {lang === 'fr' ? 'Retour à l’île' : 'Back to Island'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-4xl mx-auto space-y-4 ${shake ? 'shake-it' : ''}`}>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <button className="game-btn secondary py-2 px-4 text-sm" onClick={onFinish}>
          <ArrowLeft size={16} /> {lang === 'fr' ? 'Quitter' : 'Exit'}
        </button>
        <div className="flex items-center gap-2">
          <span className="pill-badge" style={{ background: island.accent, color: '#1E1B4B' }}>
            {island.name[lang]} · {qIdx + 1}/{questions.length}
          </span>
          {combo >= 2 && (
            <span className="pill-badge" style={{ background: 'linear-gradient(135deg,#FF5D7A,#FFB020)', color: '#fff', border: 'none' }}>
              <Flame size={14} /> COMBO x{combo}
            </span>
          )}
        </div>
      </div>

      {/* VS Arena Stage with Live Energy Beam */}
      <div
        className="gloss-card p-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(109,74,255,0.14), rgba(255,79,154,0.09))',
        }}
      >
        {beam && (
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-3 rounded-full z-20"
            style={{
              left: '22%',
              right: '22%',
              background: beam === 'hero'
                ? 'linear-gradient(90deg, #22D3EE, #16C784)'
                : 'linear-gradient(90deg, #FF4D6A, #F59E0B)',
              boxShadow: beam === 'hero' ? '0 0 24px #16C784' : '0 0 24px #FF4D6A',
            }}
          />
        )}

        <div className="flex flex-col items-center gap-2 relative">
          {pop && pop.side === 'hero' && (
            <span key={pop.id} className="dmg-pop" style={{ color: pop.color }}>{pop.text}</span>
          )}
          <CharacterAvatar id={heroGender === 'girl' ? 'hero-girl' : 'hero-boy'} mood={heroMood} size={110} />
          <div className="w-full max-w-[165px] space-y-1">
            <div className="flex justify-between items-center text-xs font-extrabold">
              <span>{lang === 'fr' ? 'Toi' : 'You'}</span>
              <HeartRow count={heroHp} size={15} />
            </div>
            <div className="hp-track">
              <div className="hp-fill" style={{ width: `${(heroHp / 3) * 100}%`, background: 'linear-gradient(90deg,#16C784,#22C1F5)' }} />
            </div>
          </div>
        </div>

        <div
          className="px-3.5 py-2 rounded-2xl font-display font-black text-white text-xl relative z-10"
          style={{
            background: 'linear-gradient(135deg, #6D4AFF, #FF4F9A)',
            boxShadow: '0 8px 20px -4px rgba(109,74,255,0.55)',
          }}
        >
          VS
        </div>

        <div className="flex flex-col items-center gap-2 relative">
          {pop && pop.side === 'foe' && (
            <span key={pop.id} className="dmg-pop" style={{ color: pop.color }}>{pop.text}</span>
          )}
          <CharacterAvatar id={island.villainId} mood={foeMood} size={110} />
          <div className="w-full max-w-[165px] space-y-1">
            <div className="flex justify-between text-xs font-extrabold">
              <span className="truncate">{island.villainName}</span>
              <span>{bossHp}/{questions.length}</span>
            </div>
            <div className="hp-track">
              <div className="hp-fill" style={{ width: `${(bossHp / questions.length) * 100}%`, background: `linear-gradient(90deg, ${island.color}, #FF4D6A)` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="gloss-card p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="pill-badge text-xs">
            {q.concept[lang]} · Elo {q.difficulty}
          </span>
          <button
            onClick={() => { audio.click(); setShowHint((h) => !h); }}
            className="pill-badge text-xs hover:opacity-80"
          >
            <Lightbulb size={13} color="#FFB020" />
            {lang === 'fr' ? 'Indice de Bit' : 'Bit Hint'}
          </button>
        </div>

        {showHint && (
          <div className="p-3 rounded-2xl text-xs font-bold flex items-center gap-3" style={{ background: '#FFF8DC', color: '#78350F' }}>
            <CharacterAvatar id="bit" mood="talk" size={44} className="shrink-0" />
            <span>{q.wrongHint[lang]}</span>
          </div>
        )}

        <h3 className="text-xl font-display font-bold leading-snug">{q.prompt[lang]}</h3>

        {picked === null && (
          <div className="flex items-center gap-2 flex-wrap text-xs">
            <span className="font-bold" style={{ color: 'var(--text-muted)' }}>
              {lang === 'fr' ? 'Confiance :' : 'Confidence:'}
            </span>
            {([
              [1, Dices, lang === 'fr' ? 'Hasard' : 'Guessed'],
              [2, HelpCircle, lang === 'fr' ? 'Moyen' : 'Unsure'],
              [3, ShieldCheck, lang === 'fr' ? 'Sûr(e)' : 'Confident'],
            ] as const).map(([lvl, Icon, label]) => (
              <button
                key={lvl}
                onClick={() => { audio.click(); setConfidence(lvl); }}
                className="px-3 py-1 rounded-full font-bold transition inline-flex items-center gap-1.5"
                style={{
                  background: confidence === lvl ? '#6D4AFF' : 'var(--bg-soft)',
                  color: confidence === lvl ? '#fff' : 'var(--text-main)',
                }}
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt, idx) => {
            const revealed = picked !== null;
            const isRight = idx === q.correctIndex;
            const isPicked = idx === picked;
            let bg = 'var(--bg-soft)';
            let border = 'var(--border-card)';
            if (revealed) {
              if (isRight) {
                bg = 'rgba(22,199,132,0.18)';
                border = '#16C784';
              } else if (isPicked) {
                bg = 'rgba(255,77,106,0.18)';
                border = '#FF4D6A';
              }
            }
            return (
              <button
                key={opt.fr}
                disabled={revealed}
                onClick={() => handleAnswer(idx)}
                className="p-4 rounded-2xl text-left font-bold text-sm transition flex items-start gap-2.5"
                style={{ background: bg, border: `2.5px solid ${border}`, color: 'var(--text-main)' }}
              >
                <span
                  className="w-6 h-6 rounded-lg shrink-0 inline-flex items-center justify-center text-xs font-black text-white"
                  style={{ background: revealed && isRight ? '#16C784' : revealed && isPicked ? '#FF4D6A' : '#6D4AFF' }}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt[lang]}</span>
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div
            className="p-4 rounded-2xl space-y-2"
            style={{
              background: picked === q.correctIndex ? 'rgba(22,199,132,0.13)' : 'rgba(255,77,106,0.13)',
              border: `2px solid ${picked === q.correctIndex ? '#16C784' : '#FF4D6A'}`,
            }}
          >
            <div className="font-display font-bold text-base flex items-center gap-2">
              {picked === q.correctIndex ? <CheckCircle2 size={18} color="#16C784" /> : <XCircle size={18} color="#FF4D6A" />}
              {picked === q.correctIndex
                ? lang === 'fr' ? 'Super coup !' : 'Direct Hit!'
                : lang === 'fr' ? 'Touché… voici pourquoi :' : 'Missed… here’s why:'}
            </div>
            <p className="text-sm">{q.explanation[lang]}</p>
            <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
              <span className="text-[11px] font-mono opacity-80 inline-flex items-center gap-1">
                <BookOpen size={12} /> {q.sourceRef}
              </span>
              <button className="game-btn" onClick={nextTurn}>
                {lang === 'fr' ? 'Tour suivant →' : 'Next Turn →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
