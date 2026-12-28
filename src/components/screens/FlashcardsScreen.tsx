import React, { useMemo, useState } from 'react';
import { ALL_QUESTIONS } from '../../data/curriculum';
import { useGameStore } from '../../store/useGameStore';
import { audio } from '../../engine/audio';
import { Layers, RotateCw } from 'lucide-react';

export const FlashcardsScreen: React.FC = () => {
  const { lang, getDueQuestionIds, recordAnswer } = useGameStore();
  const dueIds = getDueQuestionIds();

  const deck = useMemo(() => {
    const due = ALL_QUESTIONS.filter((q) => dueIds.includes(q.id));
    const rest = ALL_QUESTIONS.filter((q) => !dueIds.includes(q.id));
    return [...due, ...rest];
  }, [dueIds.length]);

  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[idx % deck.length];

  const rate = (ok: boolean, conf: 1 | 2 | 3) => {
    recordAnswer({
      questionId: card.id,
      islandId: card.islandId,
      questionElo: card.difficulty,
      isCorrect: ok,
      confidence: conf,
    });
    if (ok) audio.correct();
    else audio.wrong();
    setFlipped(false);
    window.setTimeout(() => setIdx((i) => i + 1), 160);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5 pb-24">
      <div className="text-center space-y-1">
        <h2 className="text-3xl font-display font-bold flex items-center justify-center gap-2">
          <Layers color="#6D4AFF" />
          {lang === 'fr' ? 'Flashcards FSRS' : 'FSRS Flashcards'}
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr'
            ? `${dueIds.length} carte(s) à revoir en priorité · Clique pour retourner`
            : `${dueIds.length} card(s) due now · Click to flip`}
        </p>
      </div>

      <div className="flip-stage cursor-pointer" onClick={() => { audio.click(); setFlipped((f) => !f); }}>
        <div className={`flip-inner ${flipped ? 'flipped' : ''}`}>
          <div className="flip-face gloss-card">
            <span className="pill-badge text-xs mb-4">{card.concept[lang]}</span>
            <h3 className="text-xl font-display font-bold leading-snug">{card.prompt[lang]}</h3>
            <span className="mt-6 text-xs font-bold flex items-center gap-1" style={{ color: 'var(--brand)' }}>
              <RotateCw size={13} />
              {lang === 'fr' ? 'Toucher pour voir la réponse' : 'Tap to reveal answer'}
            </span>
          </div>

          <div
            className="flip-face flip-back gloss-card"
            style={{ background: 'linear-gradient(145deg, #6D4AFF, #A855F7)', color: '#fff' }}
          >
            <span className="text-xs font-extrabold uppercase tracking-wider opacity-85 mb-2">
              {lang === 'fr' ? 'Réponse' : 'Answer'}
            </span>
            <div className="text-xl font-display font-bold mb-3">
              {card.options[card.correctIndex][lang]}
            </div>
            <p className="text-xs opacity-90 max-w-md">{card.explanation[lang]}</p>
            <span className="mt-4 text-[10px] font-mono opacity-80">{card.sourceRef}</span>
          </div>
        </div>
      </div>

      {flipped && (
        <div className="grid grid-cols-3 gap-2.5">
          <button className="game-btn danger text-xs py-3" onClick={() => rate(false, 1)}>
            {lang === 'fr' ? 'À revoir' : 'Again'}
          </button>
          <button className="game-btn amber text-xs py-3" onClick={() => rate(true, 2)}>
            {lang === 'fr' ? 'Correct' : 'Good'}
          </button>
          <button className="game-btn success text-xs py-3" onClick={() => rate(true, 3)}>
            {lang === 'fr' ? 'Facile' : 'Easy'}
          </button>
        </div>
      )}
    </div>
  );
};
