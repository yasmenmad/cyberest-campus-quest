import React, { useState } from 'react';
import { CASE_FILES } from '../../data/caseFiles';
import { useGameStore } from '../../store/useGameStore';
import { ComicSceneArt } from '../ui/Visuals';
import { audio } from '../../engine/audio';
import { BookOpen, ExternalLink, HelpCircle, Lightbulb, Lock, MapPin, ShieldAlert } from 'lucide-react';

export const CaseFilesScreen: React.FC = () => {
  const { lang, unlockedCases } = useGameStore();
  const [selectedId, setSelectedId] = useState(CASE_FILES[0].id);
  const [decisionPick, setDecisionPick] = useState<number | null>(null);

  const active = CASE_FILES.find((c) => c.id === selectedId) ?? CASE_FILES[0];
  const isUnlocked = unlockedCases.includes(active.id);

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-24">
      <div className="text-center space-y-1">
        <h2 className="text-3xl font-display font-bold inline-flex items-center justify-center gap-2.5">
          <BookOpen color="#6D4AFF" size={28} />
          {lang === 'fr' ? 'Dossiers d’attaques réelles vérifiés' : 'Verified Real-World Case Files'}
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr'
            ? 'Faits vérifiés, ton neutre, aucune donnée divulguée ni outil offensif.'
            : 'Verified public facts, neutral tone, zero leaked data or offensive tools.'}
        </p>
      </div>

      {/* File Selector Pills */}
      <div className="flex flex-wrap gap-2 justify-center">
        {CASE_FILES.map((c) => {
          const open = unlockedCases.includes(c.id);
          return (
            <button
              key={c.id}
              onClick={() => {
                audio.click();
                setSelectedId(c.id);
                setDecisionPick(null);
              }}
              className="px-4 py-2 rounded-full text-xs font-extrabold transition flex items-center gap-1.5"
              style={{
                background: selectedId === c.id ? c.color : 'var(--bg-card)',
                color: selectedId === c.id ? '#fff' : 'var(--text-main)',
                border: `2px solid ${selectedId === c.id ? c.color : 'var(--border-card)'}`,
                opacity: open ? 1 : 0.72,
              }}
            >
              {!open && <Lock size={12} />}
              {c.title[lang]}
            </button>
          );
        })}
      </div>

      <div className="gloss-card p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <span className="pill-badge text-xs mb-2" style={{ background: `${active.color}22`, color: active.color }}>
              {active.attackType[lang]} · {active.year}
            </span>
            <h3 className="text-2xl font-display font-bold">{active.title[lang]}</h3>
            <p className="text-xs font-bold inline-flex items-center gap-1 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              <MapPin size={12} /> {active.location[lang]}
            </p>
          </div>
          {!isUnlocked && (
            <span className="pill-badge" style={{ background: 'rgba(100,116,139,0.18)' }}>
              <Lock size={13} /> {lang === 'fr' ? `Gagne l’île ${active.islandNumber} pour débloquer` : `Clear Island ${active.islandNumber} to unlock`}
            </span>
          )}
        </div>

        <p className="leading-relaxed text-sm sm:text-base">{active.summary[lang]}</p>

        {active.disclosureNote && (
          <div className="p-4 rounded-2xl text-xs font-semibold flex gap-3" style={{ background: 'rgba(255,176,32,0.16)', border: '1.5px solid #FFB020' }}>
            <ShieldAlert size={20} color="#D97706" className="shrink-0 mt-0.5" />
            <span>{active.disclosureNote[lang]}</span>
          </div>
        )}

        {/* Illustrated Custom Vector Comic Strip Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {active.comicPanels.map((panel, pIdx) => (
            <div
              key={panel.title.fr}
              className="p-3.5 rounded-2xl text-center space-y-2.5"
              style={{ background: 'var(--bg-soft)', border: '2px solid var(--border-card)' }}
            >
              <ComicSceneArt caseId={active.id} panelIndex={pIdx} color={active.color} />
              <div className="font-display font-bold text-sm">{panel.title[lang]}</div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{panel.caption[lang]}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-2">
          <h4 className="font-display font-bold text-sm">
            {lang === 'fr' ? 'Chronologie' : 'Timeline'}
          </h4>
          <div className="space-y-2">
            {active.timeline.map((t) => (
              <div key={t.time.fr} className="flex items-start gap-3 text-xs">
                <span className="font-mono font-bold px-2.5 py-1 rounded-lg shrink-0" style={{ background: `${active.color}22` }}>
                  {t.time[lang]}
                </span>
                <span className="pt-1">{t.event[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive What would you do? */}
        <div className="p-5 rounded-2xl space-y-3" style={{ background: 'var(--bg-soft)', border: '1.5px solid var(--border-card)' }}>
          <h4 className="font-display font-bold text-base inline-flex items-center gap-2">
            <HelpCircle size={18} color={active.color} />
            {lang === 'fr' ? 'Que ferais-tu ?' : 'What would you do?'}
          </h4>
          <p className="text-sm">{active.decision.question[lang]}</p>
          <div className="space-y-2">
            {active.decision.options.map((opt, idx) => (
              <button
                key={opt.fr}
                onClick={() => {
                  setDecisionPick(idx);
                  if (idx === active.decision.bestIndex) audio.correct();
                  else audio.wrong();
                }}
                className="w-full p-3 rounded-xl text-left text-xs font-bold transition"
                style={{
                  background:
                    decisionPick !== null
                      ? idx === active.decision.bestIndex
                        ? 'rgba(22,199,132,0.2)'
                        : idx === decisionPick
                        ? 'rgba(255,77,106,0.2)'
                        : 'var(--bg-card-solid)'
                      : 'var(--bg-card-solid)',
                  border: `2px solid ${
                    decisionPick !== null && idx === active.decision.bestIndex
                      ? '#16C784'
                      : decisionPick === idx
                      ? '#FF4D6A'
                      : 'var(--border-card)'
                  }`,
                  color: 'var(--text-main)',
                }}
              >
                {opt[lang]}
              </button>
            ))}
          </div>
          {decisionPick !== null && (
            <p className="text-xs font-bold pt-1">{active.decision.feedback[lang]}</p>
          )}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
          <div className="text-xs font-bold inline-flex items-center gap-1.5">
            <Lightbulb size={15} color="#FFB020" />
            <span style={{ color: 'var(--brand)' }}>{lang === 'fr' ? 'Leçon :' : 'Lesson:'}</span>
            <span>{active.lesson[lang]}</span>
          </div>
          <a
            href={active.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-badge text-xs no-underline hover:opacity-80"
          >
            <ExternalLink size={12} /> {active.sourceLabel}
          </a>
        </div>
      </div>
    </div>
  );
};
