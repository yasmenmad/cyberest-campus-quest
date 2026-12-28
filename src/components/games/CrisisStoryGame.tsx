import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { AlertTriangle, CheckCircle2, Clock, Star } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const STEPS = [
  {
    time: { fr: 'Vendredi 16h00 · SCÉNARIO FICTIF', en: 'Friday 4:00 PM · FICTIONAL SCENARIO' },
    title: { fr: 'Un stagiaire ouvre une pièce jointe piégée !', en: 'An intern opens a malicious attachment!' },
    choices: [
      { label: { fr: 'Ne rien dire pour ne pas avoir d’ennuis', en: 'Stay silent to avoid getting in trouble' }, ok: false, note: { fr: 'Mauvais choix : l’attaquant gagne tout le week-end (MTTD explosé !).', en: 'Bad call: the attacker gets the entire weekend (MTTD spikes!).' } },
      { label: { fr: 'Signaler immédiatement sans honte (ISO A.6.8)', en: 'Report immediately without blame (ISO A.6.8)' }, ok: true, note: { fr: 'Parfait ! Le signalement précoce évite l’escalade en crise majeure.', en: 'Great! Early reporting stops escalation into a major crisis.' } },
    ],
  },
  {
    time: { fr: 'Samedi 03h00 · ALERTE SOC', en: 'Saturday 3:00 AM · SOC ALERT' },
    title: { fr: '50 échecs de connexion puis une réussite sur un compte admin sans MFA !', en: '50 failed logins then 1 success on a non-MFA admin account!' },
    choices: [
      { label: { fr: 'Corréler les logs (NTP A.8.17), bloquer le compte et ouvrir un ticket', en: 'Correlate logs (NTP A.8.17), lock the account, and open a ticket' }, ok: true, note: { fr: 'Exact ! L’astreinte SOC confine la menace avant lundi matin.', en: 'Spot on! On-call SOC contains the threat before Monday morning.' } },
      { label: { fr: 'Attendre lundi 8h pour regarder', en: 'Wait until Monday 8 AM to check' }, ok: false, note: { fr: 'Trop tard : le chiffrement commence dimanche soir !', en: 'Too late: ransomware encrypts Sunday night!' } },
    ],
  },
  {
    time: { fr: 'Lundi 08h00 · PRIORITÉ P1', en: 'Monday 8:00 AM · PRIORITY P1' },
    title: { fr: 'Les fichiers de notes sont chiffrés ! Quelle séquence de réponse ?', en: 'Grade files are encrypted! What response sequence?' },
    choices: [
      { label: { fr: 'Éteindre la prise tout de suite et payer la rançon', en: 'Pull the power plug immediately and pay the ransom' }, ok: false, note: { fr: 'Tu perds les preuves en RAM et rien ne garantit la clé de déchiffrement.', en: 'You wipe RAM evidence and paying never guarantees decryption.' } },
      { label: { fr: 'Isoler du réseau SANS éteindre, empreinte SHA-256 (A.5.28), restaurer backups hors ligne', en: 'Isolate from network WITHOUT powering off, SHA-256 hash (A.5.28), restore offline backups' }, ok: true, note: { fr: 'Excellent ! Intégrité des preuves + continuité (RPO/RTO).', en: 'Excellent! Evidence integrity + continuity (RPO/RTO).' } },
    ],
  },
];

export const CrisisStoryGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; note: string } | null>(null);

  if (step >= STEPS.length) {
    return (
      <div className="gloss-card p-8 text-center max-w-xl mx-auto">
        <CheckCircle2 size={54} className="mx-auto mb-3" color="#FACC15" />
        <h2 className="text-2xl font-display font-bold mb-2">
          {lang === 'fr' ? `Résilience ISO : ${score}/${STEPS.length}` : `ISO Resilience: ${score}/${STEPS.length}`}
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr'
            ? 'Rappel légal : loi 05-20 = déclaration dès connaissance · loi 09-08 ≠ 72 h · RGPD = 72 h (si applicable).'
            : 'Legal recall: Law 05-20 = upon awareness · Law 09-08 ≠ 72h · GDPR = 72h (if applicable).'}
        </p>
        <button className="game-btn" onClick={onBack}>
          {lang === 'fr' ? 'Retour à la Salle de crise' : 'Back to Crisis Room'}
        </button>
      </div>
    );
  }

  const s = STEPS[step];
  const choose = (ok: boolean, note: string) => {
    if (feedback) return;
    setFeedback({ ok, note });
    if (ok) {
      audio.correct();
      setScore((x) => x + 1);
    } else {
      audio.wrong();
    }
  };

  const next = () => {
    setFeedback(null);
    if (step + 1 >= STEPS.length) {
      setStep(step + 1);
      onComplete(score);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <span className="pill-badge" style={{ background: '#FFFAD6', color: '#854D0E' }}>
          <Clock size={14} /> {s.time[lang]}
        </span>
        <span className="pill-badge"><Star size={13} fill="#FACC15" color="#B45309" /> {score}/{STEPS.length}</span>
      </div>

      <div className="gloss-card p-6 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle size={28} color="#F59E0B" className="shrink-0 mt-1" />
          <h3 className="text-xl font-display font-bold">{s.title[lang]}</h3>
        </div>

        <div className="space-y-2.5">
          {s.choices.map((ch) => (
            <button
              key={ch.label.fr}
              onClick={() => choose(ch.ok, ch.note[lang])}
              className="w-full p-4 rounded-2xl text-left font-bold text-sm transition"
              style={{ background: 'var(--bg-soft)', border: '2px solid var(--border-card)', color: 'var(--text-main)' }}
            >
              {ch.label[lang]}
            </button>
          ))}
        </div>

        {feedback && (
          <div
            className="p-4 rounded-2xl space-y-3"
            style={{
              background: feedback.ok ? 'rgba(22,199,132,0.14)' : 'rgba(255,77,106,0.14)',
              border: `2px solid ${feedback.ok ? '#16C784' : '#FF4D6A'}`,
            }}
          >
            <p className="text-sm font-bold">{feedback.note}</p>
            <button className="game-btn" onClick={next}>
              {lang === 'fr' ? 'Continuer la chronologie →' : 'Continue Timeline →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
