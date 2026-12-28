import React, { useMemo, useState } from 'react';
import { ALL_QUESTIONS, ISLANDS } from '../../data/curriculum';
import { useGameStore } from '../../store/useGameStore';
import { audio } from '../../engine/audio';
import { Check, ClipboardCheck, FileText, Lightbulb, Printer, RotateCcw } from 'lucide-react';

export const ExamScreen: React.FC = () => {
  const { lang, wrongQuestionIds, recordAnswer, bkt, heroName } = useGameStore();
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const examQs = useMemo(() => {
    return [...ALL_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 12);
  }, [seed]);

  const submitExam = () => {
    examQs.forEach((q) => {
      const a = answers[q.id];
      const ok = a === q.correctIndex;
      recordAnswer({
        questionId: q.id,
        islandId: q.islandId,
        questionElo: q.difficulty,
        isCorrect: ok,
        confidence: 2,
      });
    });
    setFinished(true);
    audio.victory();
  };

  const score = examQs.filter((q) => answers[q.id] === q.correctIndex).length;
  const weakQuestions = ALL_QUESTIONS.filter((q) => wrongQuestionIds.includes(q.id));

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-24">
      <div className="flex items-center justify-between flex-wrap gap-3 no-print">
        <div>
          <h2 className="text-3xl font-display font-bold flex items-center gap-2">
            <ClipboardCheck color="#6D4AFF" />
            {lang === 'fr' ? 'Mode Examen & Fiche de révision' : 'Exam Mode & Weak-Points Sheet'}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr'
              ? '12 questions mélangées sur les 8 îles + fiche imprimable des erreurs.'
              : '12 mixed questions across all 8 islands + printable weak-points sheet.'}
          </p>
        </div>
        <button className="game-btn secondary" onClick={() => window.print()}>
          <Printer size={17} /> {lang === 'fr' ? 'Imprimer mes points faibles' : 'Print Weak-Points Sheet'}
        </button>
      </div>

      {/* Printable Weak Points Sheet (visible on print + preview card) */}
      <div className="gloss-card p-6 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-display font-bold text-lg inline-flex items-center gap-2">
            <FileText size={18} color="#6D4AFF" />
            {lang === 'fr' ? `Fiche Points Faibles — ${heroName}` : `Weak-Points Sheet — ${heroName}`}
          </h3>
          <span className="pill-badge text-xs">
            {weakQuestions.length} {lang === 'fr' ? 'notion(s) à revoir' : 'item(s) to review'}
          </span>
        </div>
        {weakQuestions.length === 0 ? (
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr'
              ? 'Aucune erreur enregistrée ! Passe l’examen blanc ci-dessous pour générer ta fiche personnalisée.'
              : 'No missed items recorded yet! Take the mock exam below to populate your personal sheet.'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {weakQuestions.map((q) => (
              <div key={q.id} className="p-3 rounded-2xl text-xs" style={{ background: 'var(--bg-soft)', border: '1px solid var(--border-card)' }}>
                <div className="font-bold mb-1">
                  [{ISLANDS[q.islandId]?.name[lang]}] {q.prompt[lang]}
                </div>
                <div style={{ color: '#0A7D52' }} className="font-bold inline-flex items-center gap-1">
                  <Check size={13} /> {q.options[q.correctIndex][lang]}
                </div>
                <div style={{ color: 'var(--text-muted)' }} className="mt-0.5">
                  {q.explanation[lang]} ({q.sourceRef})
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Mock Exam */}
      {!started && (
        <div className="gloss-card p-7 text-center space-y-4 no-print">
          <h3 className="text-2xl font-display font-bold">
            {lang === 'fr' ? 'Prêt pour l’examen blanc EST Kénitra ?' : 'Ready for the EST Kénitra Mock Exam?'}
          </h3>
          <button
            className="game-btn"
            onClick={() => {
              audio.click();
              setAnswers({});
              setFinished(false);
              setStarted(true);
            }}
          >
            {lang === 'fr' ? 'Démarrer (12 questions)' : 'Start Exam (12 questions)'}
          </button>
        </div>
      )}

      {started && (
        <div className="space-y-4 no-print">
          {finished && (
            <div className="gloss-card p-6 text-center space-y-3" style={{ borderColor: score >= 8 ? '#16C784' : '#FFB020' }}>
              <h3 className="text-3xl font-display font-bold">
                {score} / {examQs.length} ({Math.round((score / examQs.length) * 100)}%)
              </h3>
              <button
                className="game-btn secondary"
                onClick={() => {
                  setSeed((s) => s + 1);
                  setAnswers({});
                  setFinished(false);
                }}
              >
                <RotateCcw size={16} /> {lang === 'fr' ? 'Nouveau tirage' : 'New Exam'}
              </button>
            </div>
          )}

          {examQs.map((q, idx) => (
            <div key={q.id} className="gloss-card p-5 space-y-3">
              <div className="flex justify-between items-center text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                <span>Q{idx + 1} · {q.concept[lang]}</span>
                <span>{q.sourceRef}</span>
              </div>
              <h4 className="font-display font-bold text-base">{q.prompt[lang]}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, oi) => {
                  const picked = answers[q.id] === oi;
                  const right = oi === q.correctIndex;
                  return (
                    <button
                      key={opt.fr}
                      disabled={finished}
                      onClick={() => {
                        audio.click();
                        setAnswers((prev) => ({ ...prev, [q.id]: oi }));
                      }}
                      className="p-3 rounded-xl text-left text-xs font-bold transition"
                      style={{
                        background: finished
                          ? right
                            ? 'rgba(22,199,132,0.18)'
                            : picked
                            ? 'rgba(255,77,106,0.18)'
                            : 'var(--bg-soft)'
                          : picked
                          ? 'rgba(109,74,255,0.2)'
                          : 'var(--bg-soft)',
                        border: `2px solid ${finished && right ? '#16C784' : picked ? '#6D4AFF' : 'var(--border-card)'}`,
                        color: 'var(--text-main)',
                      }}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>
              {finished && (
                <p className="text-xs font-semibold pt-1 inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                  <Lightbulb size={13} color="#FFB020" /> {q.explanation[lang]}
                </p>
              )}
            </div>
          ))}

          {!finished && (
            <button
              className="game-btn success w-full py-4 text-lg"
              disabled={Object.keys(answers).length < examQs.length}
              onClick={submitExam}
            >
              {lang === 'fr'
                ? `Corriger mon examen (${Object.keys(answers).length}/${examQs.length})`
                : `Submit Exam (${Object.keys(answers).length}/${examQs.length})`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
