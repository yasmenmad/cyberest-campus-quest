import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { CheckCircle2, EyeOff, FileCheck, Server, Star, XCircle } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const ITEMS: {
  id: string;
  pillar: 'C' | 'I' | 'A';
  text: { fr: string; en: string };
  why: { fr: string; en: string };
}[] = [
  {
    id: '1',
    pillar: 'C',
    text: { fr: 'Un relevé de notes est envoyé au mauvais destinataire.', en: 'A grade transcript is emailed to the wrong person.' },
    why: { fr: 'Une donnée privée est lue sans autorisation → Confidentialité.', en: 'Private data is read by an unauthorized person → Confidentiality.' },
  },
  {
    id: '2',
    pillar: 'I',
    text: { fr: 'Un fichier CSV de présences est altéré pendant le transfert.', en: 'An attendance CSV file is altered during transfer.' },
    why: { fr: 'La donnée n’est plus exacte ni intacte → Intégrité.', en: 'The data is no longer accurate or intact → Integrity.' },
  },
  {
    id: '3',
    pillar: 'A',
    text: { fr: 'Le portail d’inscription tombe en panne pendant 6 heures.', en: 'The registration portal goes offline for 6 hours.' },
    why: { fr: 'Les étudiants légitimes ne peuvent plus y accéder → Disponibilité.', en: 'Legitimate students cannot access the service → Availability.' },
  },
  {
    id: '4',
    pillar: 'C',
    text: { fr: 'Un mot de passe circule en clair via Telnet et est capturé.', en: 'A password travels in plaintext via Telnet and is sniffed.' },
    why: { fr: 'Un secret est exposé à un tiers → Confidentialité.', en: 'A secret is exposed to a third party → Confidentiality.' },
  },
  {
    id: '5',
    pillar: 'I',
    text: { fr: 'Un étudiant modifie un montant sur un bon de commande validé.', en: 'Someone tampers with an amount on an approved order form.' },
    why: { fr: 'Modification non autorisée → Intégrité.', en: 'Unauthorized modification → Integrity.' },
  },
  {
    id: '6',
    pillar: 'A',
    text: { fr: 'Un rançongiciel chiffre le serveur de cours la veille du partiel.', en: 'Ransomware locks the course server the night before finals.' },
    why: { fr: 'Le service devient inutilisable → Disponibilité (critique !).', en: 'The service becomes unusable → Availability (critical!).' },
  },
];

export const CiaSorterGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<'C' | 'I' | 'A' | null>(null);

  const item = ITEMS[idx];
  const done = idx >= ITEMS.length;

  const choose = (p: 'C' | 'I' | 'A') => {
    if (picked) return;
    setPicked(p);
    if (p === item.pillar) {
      audio.correct();
      setScore((s) => s + 1);
    } else {
      audio.wrong();
    }
  };

  const next = () => {
    setPicked(null);
    if (idx + 1 >= ITEMS.length) {
      setIdx(idx + 1);
      onComplete(score);
    } else {
      setIdx(idx + 1);
    }
  };

  if (done) {
    return (
      <div className="gloss-card p-7 text-center max-w-xl mx-auto">
        <CheckCircle2 size={54} className="mx-auto mb-3" color="#16C784" />
        <h2 className="text-2xl font-display font-bold mb-2">
          {lang === 'fr' ? `Score : ${score} / ${ITEMS.length}` : `Score: ${score} / ${ITEMS.length}`}
        </h2>
        <p style={{ color: 'var(--text-muted)' }} className="mb-5">
          {lang === 'fr'
            ? 'La triade CID (Confidentialité, Intégrité, Disponibilité) est le socle de tout le module !'
            : 'The CIA Triad (Confidentiality, Integrity, Availability) anchors the entire module!'}
        </p>
        <button className="game-btn" onClick={onBack}>
          {lang === 'fr' ? 'Retour à l’île' : 'Back to Island'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <span className="pill-badge">
          {lang === 'fr' ? `Triade CID · ${idx + 1}/${ITEMS.length}` : `CIA Triad · ${idx + 1}/${ITEMS.length}`}
        </span>
        <span className="pill-badge" style={{ background: '#FFF3D1', color: '#92400E' }}>
          <Star size={13} fill="#D97706" color="#D97706" /> {score}
        </span>
      </div>

      {/* Live Visual CIA Triangle Indicator */}
      <div className="flex justify-center">
        <svg viewBox="0 0 260 110" className="w-60 h-24">
          <polygon points="130,10 20,98 240,98" fill="rgba(109,74,255,0.08)" stroke="rgba(109,74,255,0.35)" strokeWidth="2.5" />
          <circle cx="130" cy="14" r="14" fill={picked && item.pillar === 'C' ? '#6D4AFF' : '#E2E8F0'} stroke="#fff" strokeWidth="2.5" />
          <text x="130" y="19" textAnchor="middle" fontSize="12" fontWeight="900" fill={picked && item.pillar === 'C' ? '#fff' : '#475569'}>C</text>
          <circle cx="24" cy="94" r="14" fill={picked && item.pillar === 'I' ? '#22C1F5' : '#E2E8F0'} stroke="#fff" strokeWidth="2.5" />
          <text x="24" y="99" textAnchor="middle" fontSize="12" fontWeight="900" fill={picked && item.pillar === 'I' ? '#fff' : '#475569'}>I</text>
          <circle cx="236" cy="94" r="14" fill={picked && item.pillar === 'A' ? '#FF8A3D' : '#E2E8F0'} stroke="#fff" strokeWidth="2.5" />
          <text x="236" y="99" textAnchor="middle" fontSize="12" fontWeight="900" fill={picked && item.pillar === 'A' ? '#fff' : '#475569'}>{lang === 'fr' ? 'D' : 'A'}</text>
        </svg>
      </div>

      <div className="gloss-card p-7 text-center">
        <p className="text-xs font-extrabold uppercase tracking-wider mb-2" style={{ color: '#FFB020' }}>
          {lang === 'fr' ? 'Scénario fictif EST Kénitra' : 'Fictional EST Kénitra Scenario'}
        </p>
        <h2 className="text-2xl font-display font-bold mb-6">{item.text[lang]}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            className="game-btn secondary flex-col py-5"
            style={{ borderColor: picked && item.pillar === 'C' ? '#16C784' : picked === 'C' ? '#FF4D6A' : '#6D4AFF44' }}
            onClick={() => choose('C')}
          >
            <EyeOff size={26} color="#6D4AFF" />
            <span>{lang === 'fr' ? 'Confidentialité (C)' : 'Confidentiality (C)'}</span>
          </button>
          <button
            className="game-btn secondary flex-col py-5"
            style={{ borderColor: picked && item.pillar === 'I' ? '#16C784' : picked === 'I' ? '#FF4D6A' : '#22C1F544' }}
            onClick={() => choose('I')}
          >
            <FileCheck size={26} color="#22C1F5" />
            <span>{lang === 'fr' ? 'Intégrité (I)' : 'Integrity (I)'}</span>
          </button>
          <button
            className="game-btn secondary flex-col py-5"
            style={{ borderColor: picked && item.pillar === 'A' ? '#16C784' : picked === 'A' ? '#FF4D6A' : '#FF8A3D44' }}
            onClick={() => choose('A')}
          >
            <Server size={26} color="#FF8A3D" />
            <span>{lang === 'fr' ? 'Disponibilité (A/D)' : 'Availability (A)'}</span>
          </button>
        </div>

        {picked && (
          <div
            className="mt-5 p-4 rounded-2xl text-left"
            style={{
              background: picked === item.pillar ? 'rgba(22,199,132,0.14)' : 'rgba(255,77,106,0.14)',
              border: `2px solid ${picked === item.pillar ? '#16C784' : '#FF4D6A'}`,
            }}
          >
            <p className="font-bold mb-2 flex items-center gap-1.5">
              {picked === item.pillar ? <CheckCircle2 size={18} color="#16C784" /> : <XCircle size={18} color="#FF4D6A" />}
              {picked === item.pillar
                ? lang === 'fr' ? 'Exact !' : 'Correct!'
                : lang === 'fr' ? 'Pas tout à fait' : 'Not quite'}
            </p>
            <p className="text-sm mb-3">{item.why[lang]}</p>
            <button className="game-btn" onClick={next}>
              {lang === 'fr' ? 'Suivant →' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
