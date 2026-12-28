import React, { useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS, ISLANDS } from '../../data/curriculum';
import { useGameStore } from '../../store/useGameStore';
import { audio } from '../../engine/audio';
import { Check, CheckCircle2, ClipboardCheck, Clock, FileText, Lightbulb, Printer, RotateCcw, Trophy, XCircle } from 'lucide-react';

const EXAM_SIZE = 40;
const EXAM_SECONDS = 40 * 60; // 40 minutes

export const ExamScreen: React.FC = () => {
  const { lang, wrongQuestionIds, recordAnswer, heroName } = useGameStore();
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_SECONDS);
  const [activeQ, setActiveQ] = useState(0);

  const examQs = useMemo(() => {
    const pool = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
    return pool.slice(0, Math.min(EXAM_SIZE, pool.length));
  }, [seed]);

  useEffect(() => {
    if (!started || finished) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished]);

  const answeredCount = Object.keys(answers).length;
  const score = examQs.filter((q) => answers[q.id] === q.correctIndex).length;
  const weakQuestions = ALL_QUESTIONS.filter((q) => wrongQuestionIds.includes(q.id));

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  };

  const byIsland = useMemo(() => {
    return ISLANDS.map((isl) => {
      const qs = examQs.filter((q) => q.islandId === isl.id);
      const ok = qs.filter((q) => answers[q.id] === q.correctIndex).length;
      return { isl, total: qs.length, ok };
    }).filter((x) => x.total > 0);
  }, [examQs, answers]);

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-24">
      <div className="flex items-center justify-between flex-wrap gap-3 no-print">
        <div>
          <h2 className="text-3xl font-display font-bold flex items-center gap-2">
            <ClipboardCheck color="#6D4AFF" />
            {lang === 'fr' ? `Examen Blanc (${EXAM_SIZE} Questions)` : `Mock Exam (${EXAM_SIZE} Questions)`}
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr'
              ? `Tirage aléatoire de ${examQs.length} questions sur ${ALL_QUESTIONS.length} issues du cours & présentations + fiche imprimable.`
              : `Random draw of ${examQs.length} out of ${ALL_QUESTIONS.length} course-grounded questions + printable sheet.`}
          </p>
        </div>
        <button className="game-btn secondary" onClick={() => window.print()}>
          <Printer size={17} /> {lang === 'fr' ? 'Imprimer points faibles' : 'Print Weak Points'}
        </button>
      </div>

      {/* Printable Weak Points Sheet */}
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
              ? 'Aucune erreur enregistrée ! Lance l’examen blanc de 40 questions pour générer ta fiche personnalisée.'
              : 'No missed items yet! Start the 40-question mock exam to generate your personalized weak-points sheet.'}
          </p>
        ) : (
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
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

      {/* Start Card */}
      {!started && (
        <div className="gloss-card p-8 text-center space-y-4 no-print">
          <Trophy size={46} color="#FFB020" className="mx-auto" />
          <h3 className="text-2xl font-display font-bold">
            {lang === 'fr' ? 'Prêt pour l’épreuve complète (40 questions) ?' : 'Ready for the Full 40-Question Mock Exam?'}
          </h3>
          <p className="text-sm max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr'
              ? '40 minutes chronométrées couvrant CIA, phishing, dictionnaire, ARP/DNS/IP spoofing, DoS/DDoS, VLAN, FortiGate, SQLi, XSS, CSRF/XST, LFI/RFI, ISO 27001:2022, lois 05-20 / 09-08 / 07-03 et OWASP.'
              : '40 timed minutes covering CIA, phishing, dictionary attacks, ARP/DNS/IP spoofing, DoS/DDoS, VLAN, FortiGate, SQLi, XSS, CSRF/XST, LFI/RFI, ISO 27001:2022, Moroccan Laws, and OWASP.'}
          </p>
          <button
            className="game-btn px-8 py-3.5 text-base"
            onClick={() => {
              audio.click();
              setAnswers({});
              setSecondsLeft(EXAM_SECONDS);
              setActiveQ(0);
              setFinished(false);
              setStarted(true);
            }}
          >
            {lang === 'fr' ? 'Démarrer l’examen (40 questions)' : 'Start Exam (40 questions)'}
          </button>
        </div>
      )}

      {/* Active Exam UI */}
      {started && (
        <div className="space-y-4 no-print">
          {/* Sticky Progress + Timer + Navigator */}
          <div className="gloss-card p-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="pill-badge text-xs">
                {lang === 'fr' ? `Répondu : ${answeredCount} / ${examQs.length}` : `Answered: ${answeredCount} / ${examQs.length}`}
              </span>
              <span
                className="pill-badge text-xs font-mono"
                style={{
                  background: secondsLeft < 300 ? 'rgba(255,77,106,0.2)' : 'rgba(109,74,255,0.12)',
                  color: secondsLeft < 300 ? '#FF4D6A' : 'var(--brand)',
                }}
              >
                <Clock size={13} /> {formatTime(secondsLeft)}
              </span>
            </div>

            <div className="hp-track">
              <div
                className="hp-fill"
                style={{
                  width: `${(answeredCount / examQs.length) * 100}%`,
                  background: 'linear-gradient(90deg, #6D4AFF, #22C1F5, #16C784)',
                }}
              />
            </div>

            {/* 40-question jump grid */}
            <div className="flex flex-wrap gap-1.5">
              {examQs.map((q, idx) => {
                const isDone = answers[q.id] !== undefined;
                const isRight = finished && answers[q.id] === q.correctIndex;
                const bg = finished
                  ? isRight ? '#16C784' : '#FF4D6A'
                  : activeQ === idx
                  ? '#6D4AFF'
                  : isDone
                  ? '#22C1F5'
                  : 'var(--bg-soft)';
                const fg = finished || activeQ === idx || isDone ? '#fff' : 'var(--text-main)';
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setActiveQ(idx);
                      document.getElementById(`exam-q-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="w-7 h-7 rounded-lg text-[11px] font-black transition"
                    style={{ background: bg, color: fg }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Summary + Per-Island Breakdown */}
          {finished && (
            <div className="gloss-card p-6 space-y-4" style={{ borderColor: score >= 28 ? '#16C784' : '#FFB020' }}>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h3 className="text-3xl font-display font-bold">
                    {score} / {examQs.length} ({Math.round((score / examQs.length) * 100)}%)
                  </h3>
                  <p className="text-sm font-bold" style={{ color: score >= 28 ? '#0A7D52' : '#D97706' }}>
                    {score >= 32
                      ? lang === 'fr' ? 'Mention Très Bien — prêt pour le partiel !' : 'Distinction — Exam Ready!'
                      : score >= 24
                      ? lang === 'fr' ? 'Bien — revois les thèmes faibles ci-dessous.' : 'Good — review the weaker topics below.'
                      : lang === 'fr' ? 'À renforcer — utilise les Flashcards FSRS.' : 'Keep practicing with FSRS Flashcards.'}
                  </p>
                </div>
                <button
                  className="game-btn secondary"
                  onClick={() => {
                    setSeed((s) => s + 1);
                    setAnswers({});
                    setSecondsLeft(EXAM_SECONDS);
                    setFinished(false);
                    setActiveQ(0);
                  }}
                >
                  <RotateCcw size={16} /> {lang === 'fr' ? 'Nouvel examen' : 'New Exam'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {byIsland.map(({ isl, total, ok }) => {
                  const pct = Math.round((ok / total) * 100);
                  return (
                    <div key={isl.id} className="p-3 rounded-2xl text-xs" style={{ background: 'var(--bg-soft)' }}>
                      <div className="font-bold truncate">{isl.name[lang]}</div>
                      <div className="font-mono font-black text-sm mt-0.5" style={{ color: pct >= 70 ? '#0A7D52' : '#D97706' }}>
                        {ok}/{total} ({pct}%)
                      </div>
                      <div className="hp-track mt-1" style={{ height: 6 }}>
                        <div className="hp-fill" style={{ width: `${pct}%`, background: isl.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* All 40 Question Cards */}
          {examQs.map((q, idx) => (
            <div key={q.id} id={`exam-q-${idx}`} className="gloss-card p-5 space-y-3" onClick={() => setActiveQ(idx)}>
              <div className="flex justify-between items-center text-xs font-bold flex-wrap gap-2" style={{ color: 'var(--text-muted)' }}>
                <span className="pill-badge text-[11px]">
                  Q{idx + 1} · {ISLANDS[q.islandId]?.name[lang]} · {q.concept[lang]}
                </span>
                <span className="font-mono text-[10px]">{q.sourceRef}</span>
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
                        setActiveQ(idx);
                      }}
                      className="p-3 rounded-xl text-left text-xs font-bold transition flex items-start gap-2"
                      style={{
                        background: finished
                          ? right ? 'rgba(22,199,132,0.18)' : picked ? 'rgba(255,77,106,0.18)' : 'var(--bg-soft)'
                          : picked ? 'rgba(109,74,255,0.2)' : 'var(--bg-soft)',
                        border: `2px solid ${finished && right ? '#16C784' : finished && picked && !right ? '#FF4D6A' : picked ? '#6D4AFF' : 'var(--border-card)'}`,
                        color: 'var(--text-main)',
                      }}
                    >
                      <span className="shrink-0 font-black">{String.fromCharCode(65 + oi)}.</span>
                      <span>{opt[lang]}</span>
                    </button>
                  );
                })}
              </div>
              {finished && (
                <p className="text-xs font-semibold pt-1 inline-flex items-start gap-1.5" style={{ color: 'var(--text-muted)' }}>
                  {answers[q.id] === q.correctIndex ? <CheckCircle2 size={14} color="#16C784" className="shrink-0 mt-0.5" /> : <XCircle size={14} color="#FF4D6A" className="shrink-0 mt-0.5" />}
                  <Lightbulb size={13} color="#FFB020" className="shrink-0 mt-0.5" />
                  <span>{q.explanation[lang]}</span>
                </p>
              )}
            </div>
          ))}

          {!finished && (
            <button
              className="game-btn success w-full py-4 text-lg"
              disabled={answeredCount === 0}
              onClick={submitExam}
            >
              {lang === 'fr'
                ? `Corriger mon examen (${answeredCount}/${examQs.length})`
                : `Submit Exam (${answeredCount}/${examQs.length})`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
