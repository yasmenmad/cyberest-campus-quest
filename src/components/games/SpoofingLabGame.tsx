import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { CheckCircle2, Search, Star } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const ROUNDS = [
  {
    type: 'ARP Table',
    title: { fr: 'Table ARP du PC de la salle réseau', en: 'Network Room PC ARP Table' },
    rows: [
      { label: '192.168.56.1 (Passerelle)', val: '08:00:27:c3:fb:76', spoof: true },
      { label: '192.168.56.10 (PC-01)', val: 'AA:11:BB:22:CC:33', spoof: false },
      { label: '192.168.56.20 (PC-02)', val: '08:00:27:c3:fb:76', spoof: true },
    ],
    prompt: {
      fr: 'Clique sur l’entrée suspecte montrant un empoisonnement ARP (IP dupliquée sur la même MAC) !',
      en: 'Click the suspicious entry proving ARP poisoning (duplicate MAC claiming the gateway IP)!',
    },
    explain: {
      fr: '192.168.56.1 (passerelle) et 192.168.56.20 partagent la même MAC `08:00:27:c3:fb:76` : Le Masque intercepte le trafic ! Défense : DAI sur le switch.',
      en: 'Both 192.168.56.1 (gateway) and 192.168.56.20 resolve to MAC `08:00:27:c3:fb:76`: Le Masque is intercepting! Defense: DAI on the switch.',
    },
  },
  {
    type: 'DNS Reply',
    title: { fr: 'Réponses DNS pour estk-portail.ma', en: 'DNS Replies for estk-portail.ma' },
    rows: [
      { label: 'DNS Officiel (interne)', val: '10.10.1.50 (DNSSEC validé)', spoof: false },
      { label: 'Cache local empoisonné', val: '192.168.56.101 (non signé !)', spoof: true },
      { label: 'Passerelle NTP', val: '10.10.1.10', spoof: false },
    ],
    prompt: {
      fr: 'Clique sur la réponse DNS falsifiée (DNS Spoofing) qui redirige vers un faux serveur !',
      en: 'Click the poisoned DNS reply redirecting users to a rogue server!',
    },
    explain: {
      fr: 'Une fausse réponse DNS associe un domaine légitime à l’IP de l’attaquant (`192.168.56.101` dans la démo de labo). Défense : DNSSEC & vérifier TLS.',
      en: 'A forged DNS reply maps a legitimate domain to an attacker IP (`192.168.56.101` in the lab demo). Defense: DNSSEC & TLS verification.',
    },
  },
  {
    type: 'IP Packet',
    title: { fr: 'En-têtes de paquets entrants (WAN)', en: 'Incoming Packet Headers (WAN)' },
    rows: [
      { label: 'Paquet #1 · SRC → DST', val: '198.51.100.24 → 203.0.113.10', spoof: false },
      { label: 'Paquet #2 · SRC → DST', val: '10.0.0.99 (privée depuis WAN !) → 203.0.113.10', spoof: true },
      { label: 'Paquet #3 · SRC → DST', val: '192.0.2.15 → 203.0.113.10', spoof: false },
    ],
    prompt: {
      fr: 'Clique sur le paquet présentant une usurpation d’IP source impossible depuis Internet !',
      en: 'Click the packet showing an impossible spoofed private source IP arriving from the Internet!',
    },
    explain: {
      fr: 'Une adresse privée (10.0.0.99) ne devrait jamais arriver depuis le WAN : BCP 38 la filtre automatiquement sur le routeur.',
      en: 'A private address (10.0.0.99) should never arrive from the public WAN: BCP 38 drops it automatically.',
    },
  },
];

export const SpoofingLabGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  if (idx >= ROUNDS.length) {
    return (
      <div className="gloss-card p-8 text-center max-w-xl mx-auto">
        <CheckCircle2 size={54} className="mx-auto mb-3" color="#A855F7" />
        <h2 className="text-2xl font-display font-bold mb-2">
          {lang === 'fr' ? `Le Masque démasqué : ${score}/${ROUNDS.length}` : `Le Masque Unmasked: ${score}/${ROUNDS.length}`}
        </h2>
        <button className="game-btn mt-4" onClick={onBack}>
          {lang === 'fr' ? 'Retour à la Salle réseau' : 'Back to Network Room'}
        </button>
      </div>
    );
  }

  const r = ROUNDS[idx];
  const pick = (rowIdx: number) => {
    if (picked !== null) return;
    setPicked(rowIdx);
    if (r.rows[rowIdx].spoof) {
      audio.correct();
      setScore((s) => s + 1);
    } else {
      audio.wrong();
    }
  };

  const next = () => {
    setPicked(null);
    if (idx + 1 >= ROUNDS.length) {
      setIdx(idx + 1);
      onComplete(score);
    } else {
      setIdx(idx + 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <span className="pill-badge">
          <Search size={14} color="#A855F7" />
          {r.type} · {idx + 1}/{ROUNDS.length}
        </span>
        <span className="pill-badge" style={{ background: '#F0E4FF', color: '#6B21A8' }}><Star size={13} fill="#9333EA" color="#9333EA" /> {score}</span>
      </div>

      <div className="gloss-card p-6 space-y-4">
        <h3 className="text-xl font-display font-bold">{r.title[lang]}</h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{r.prompt[lang]}</p>

        <div className="space-y-2.5">
          {r.rows.map((row, ri) => {
            const show = picked !== null;
            const bg = show
              ? row.spoof
                ? 'rgba(255,77,106,0.16)'
                : 'rgba(22,199,132,0.1)'
              : 'var(--bg-soft)';
            return (
              <button
                key={row.label}
                onClick={() => pick(ri)}
                className="w-full p-4 rounded-2xl text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition"
                style={{
                  background: bg,
                  border: `2px solid ${show && row.spoof ? '#FF4D6A' : picked === ri ? '#A855F7' : 'var(--border-card)'}`,
                }}
              >
                <span className="font-bold text-sm">{row.label}</span>
                <span className="font-mono text-xs px-2.5 py-1 rounded-lg" style={{ background: '#0F172A', color: '#A7F3D0' }}>
                  {row.val}
                </span>
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)', border: '2px solid #A855F7' }}>
            <p className="text-sm font-bold mb-3">{r.explain[lang]}</p>
            <button className="game-btn" onClick={next}>
              {lang === 'fr' ? 'Suivant →' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
