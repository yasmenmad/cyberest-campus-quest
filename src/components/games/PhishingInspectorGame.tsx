import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { AlertTriangle, CheckCircle2, Link2, Mail, Paperclip, ShieldAlert, ShieldCheck, Star } from 'lucide-react';
import { CharacterAvatar } from '../ui/CharacterAvatar';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

interface MailCase {
  id: string;
  senderName: string;
  senderAddr: string;
  subject: { fr: string; en: string };
  body: { fr: string; en: string };
  linkLabel: { fr: string; en: string };
  linkUrl: string;
  attachment?: string;
  isPhish: boolean;
  redFlags: { fr: string[]; en: string[] };
  explain: { fr: string; en: string };
}

const MAILS: MailCase[] = [
  {
    id: 'm1',
    senderName: 'Support Scolarité ESTK',
    senderAddr: 'admin-alert@est-ken1tra-portal.xyz',
    subject: { fr: 'URGENT : Suspension de votre bourse dans 2 heures !', en: 'URGENT: Your scholarship expires in 2 hours!' },
    body: {
      fr: 'Cher étudiant, suite à une mise à jour obligatoire, votre compte et votre bourse seront définitivement bloqués dans 2 heures. Connectez-vous immédiatement avec votre mot de passe.',
      en: 'Dear student, due to a mandatory update, your account and scholarship will be permanently suspended in 2 hours. Log in immediately with your password.',
    },
    linkLabel: { fr: 'Confirmer mon compte maintenant', en: 'Confirm my account now' },
    linkUrl: 'http://est-ken1tra-login.xyz/verify',
    isPhish: true,
    redFlags: {
      fr: ['Domaine usurpé (est-ken1tra-portal.xyz)', 'Urgence artificielle (2 heures)', 'Lien HTTP suspect demandant un mot de passe'],
      en: ['Spoofed domain (est-ken1tra-portal.xyz)', 'Artificial urgency (2 hours)', 'Suspicious HTTP link asking for your password'],
    },
    explain: {
      fr: 'Phishing classique ! L’expéditeur imite l’EST mais utilise un faux domaine (.xyz) et te pousse à cliquer dans la panique.',
      en: 'Classic phishing! The sender impersonates EST with a fake .xyz domain and tries to make you panic-click.',
    },
  },
  {
    id: 'm2',
    senderName: 'Bibliothèque Universitaire UIT',
    senderAddr: 'biblio@uit.ac.ma',
    subject: { fr: 'Rappel : horaires d’ouverture période d’examens', en: 'Reminder: Exam period opening hours' },
    body: {
      fr: 'Bonjour, la bibliothèque sera ouverte du lundi au samedi de 8h30 à 20h00 pendant les examens. Aucune action n’est requise. Consultez les informations sur le portail officiel habituel.',
      en: 'Hello, the library will be open Monday to Saturday from 8:30 AM to 8:00 PM during finals. No action is needed. Check details via the usual official portal.',
    },
    linkLabel: { fr: 'Voir les horaires (portail officiel)', en: 'View hours (official portal)' },
    linkUrl: 'https://www.uit.ac.ma/biblio',
    isPhish: false,
    redFlags: {
      fr: ['Aucun signal suspect : domaine officiel, ton informatif, aucune demande de mot de passe'],
      en: ['No red flags: official domain, informational tone, zero credential request'],
    },
    explain: {
      fr: 'E-mail légitime : pas d’urgence forcée, domaine officiel uit.ac.ma, et aucune demande d’identifiants ou de pièce jointe suspecte.',
      en: 'Legitimate email: no rushed panic, official uit.ac.ma domain, and no request for passwords or suspicious files.',
    },
  },
  {
    id: 'm3',
    senderName: 'Offre Étudiante Gaming',
    senderAddr: 'promo-gifts@steampromos-free.net',
    subject: { fr: 'Jeu gratuit pour TOUS les étudiants — aujourd’hui seulement !', en: 'Free game for ALL students — today only!' },
    body: {
      fr: 'Félicitations ! Tu as gagné un jeu gratuit sur la plateforme (simulation fictive de l’exposé). Cliquez et connectez-vous avec votre Gmail + mot de passe pour activer votre cadeau !',
      en: 'Congrats! You won a free game on the platform (fictional presentation simulation). Click and sign in with your Gmail + password to claim it!',
    },
    linkLabel: { fr: 'Récupérer mon cadeau gratuit', en: 'Claim my free gift' },
    linkUrl: 'https://steampromos-free.net/login',
    isPhish: true,
    redFlags: {
      fr: ['Promesse trop belle pour être vraie', 'Faux domaine malgré le cadenas HTTPS', 'Demande de connexion pour un cadeau'],
      en: ['Too-good-to-be-true promise', 'Fake domain despite HTTPS padlock', 'Asks for login credentials for a gift'],
    },
    explain: {
      fr: 'Inspiré de l’exposé « Le phishing » (Riad & Issam) : un faux site peut afficher le logo ET le cadenas HTTPS ! Toujours vérifier dans l’application officielle.',
      en: 'Inspired by the team’s phishing presentation: fake sites can clone logos AND show HTTPS! Always verify inside the official app.',
    },
  },
  {
    id: 'm4',
    senderName: 'Service IT Campus (fictif)',
    senderAddr: 'it-desk@estk-update-security.info',
    subject: { fr: 'Mise à jour antivirus obligatoire (pièce jointe)', en: 'Mandatory antivirus update (attachment)' },
    body: {
      fr: 'Veuillez ouvrir immédiatement le fichier joint pour éviter la suppression de votre compte étudiant ce soir.',
      en: 'Please open the attached file immediately to avoid your student account being deleted tonight.',
    },
    linkLabel: { fr: 'Télécharger le correctif', en: 'Download patch' },
    linkUrl: 'https://estk-update-security.info/patch',
    attachment: 'Update_Antivirus_Urgent.exe.zip',
    isPhish: true,
    redFlags: {
      fr: ['Pièce jointe inattendue (.exe.zip)', 'Menace de suppression ce soir', 'Domaine externe non officiel'],
      en: ['Unexpected attachment (.exe.zip)', 'Threat of deletion tonight', 'Unofficial external domain'],
    },
    explain: {
      fr: 'Double alerte : un vrai service IT ne demande jamais d’exécuter un fichier .exe.zip reçu par e-mail avec menace de suppression.',
      en: 'Double red flag: real IT never tells you to run an emailed .exe.zip under threat of account deletion.',
    },
  },
];

export const PhishingInspectorGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [urlHovered, setUrlHovered] = useState(false);
  const [flagged, setFlagged] = useState<string[]>([]);
  const [verdict, setVerdict] = useState<'phish' | 'safe' | null>(null);

  if (idx >= MAILS.length) {
    return (
      <div className="gloss-card p-8 text-center max-w-xl mx-auto">
        <CharacterAvatar id={score >= 3 ? 'hero-girl' : 'mentor'} mood={score >= 3 ? 'victory' : 'happy'} size={120} className="mx-auto mb-4" />
        <h2 className="text-3xl font-display font-bold mb-2">
          {lang === 'fr' ? `Inspection terminée : ${score}/${MAILS.length}` : `Inspection complete: ${score}/${MAILS.length}`}
        </h2>
        <p className="mb-5" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr'
            ? 'Phishko déteste quand tu vérifies l’adresse réelle avant de cliquer !'
            : 'Phishko hates it when you inspect the real URL before clicking!'}
        </p>
        <button className="game-btn" onClick={onBack}>
          {lang === 'fr' ? 'Retour à la Scolarité' : 'Back to Student Office'}
        </button>
      </div>
    );
  }

  const m = MAILS[idx];
  const toggleFlag = (f: string) => {
    audio.click();
    setFlagged((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
  };

  const riskScore = Math.min(100, flagged.length * 34);
  const decide = (v: 'phish' | 'safe') => {
    if (verdict) return;
    setVerdict(v);
    if ((v === 'phish') === m.isPhish) {
      audio.correct();
      setScore((s) => s + 1);
    } else {
      audio.wrong();
    }
  };

  const next = () => {
    setVerdict(null);
    setUrlHovered(false);
    setFlagged([]);
    if (idx + 1 >= MAILS.length) {
      setIdx(idx + 1);
      onComplete(score);
    } else {
      setIdx(idx + 1);
    }
  };

  const isCorrect = verdict && (verdict === 'phish') === m.isPhish;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="pill-badge">
          <Mail size={14} color="#22C1F5" />
          {lang === 'fr' ? `Boîte fictive · ${idx + 1}/${MAILS.length}` : `Fictional Inbox · ${idx + 1}/${MAILS.length}`}
        </span>
        <span className="pill-badge" style={{ background: '#DCF7FF', color: '#0369A1' }}>
          <Star size={13} fill="#0284C7" color="#0284C7" /> {score}
        </span>
      </div>

      {/* Live Risk Meter Gauge */}
      <div className="gloss-card p-3.5 flex items-center gap-3">
        <span className="text-xs font-extrabold whitespace-nowrap">
          {lang === 'fr' ? 'Indice de risque' : 'Risk Meter'}: {riskScore}%
        </span>
        <div className="flex-1 hp-track">
          <div
            className="hp-fill"
            style={{
              width: `${riskScore}%`,
              background: riskScore >= 60 ? '#FF4D6A' : riskScore >= 30 ? '#FFB020' : '#22C1F5',
            }}
          />
        </div>
        <span className="pill-badge text-[10px]">
          {flagged.length} {lang === 'fr' ? 'indice(s)' : 'clue(s)'}
        </span>
      </div>

      <div className="gloss-card overflow-hidden">
        {/* Email Header */}
        <div className="p-5" style={{ borderBottom: '1.5px solid var(--border-card)', background: 'var(--bg-soft)' }}>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h3 className="text-lg font-display font-bold">{m.subject[lang]}</h3>
              <button
                onClick={() => toggleFlag('sender')}
                className="mt-1 inline-flex items-center gap-2 text-sm px-2.5 py-1 rounded-lg transition"
                style={{
                  background: flagged.includes('sender') ? 'rgba(255,77,106,0.18)' : 'transparent',
                  border: flagged.includes('sender') ? '1.5px dashed #FF4D6A' : '1.5px dashed transparent',
                  color: 'var(--text-main)',
                }}
              >
                <span className="font-bold">{m.senderName}</span>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>&lt;{m.senderAddr}&gt;</span>
              </button>
            </div>
            <span className="pill-badge text-xs">
              {lang === 'fr' ? 'Clique les éléments suspects' : 'Tap suspicious elements'}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <p className="leading-relaxed">{m.body[lang]}</p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              onMouseEnter={() => setUrlHovered(true)}
              onClick={() => {
                setUrlHovered(true);
                toggleFlag('link');
              }}
              className="game-btn secondary text-sm"
              style={{ borderColor: flagged.includes('link') ? '#FF4D6A' : '#22C1F5' }}
            >
              <Link2 size={16} color="#22C1F5" />
              {m.linkLabel[lang]}
            </button>
            {urlHovered && (
              <span className="font-mono text-xs px-3 py-1.5 rounded-xl" style={{ background: '#0F172A', color: '#38BDF8' }}>
                {lang === 'fr' ? 'URL réelle : ' : 'Actual URL: '}
                {m.linkUrl}
              </span>
            )}
          </div>

          {m.attachment && (
            <button
              onClick={() => toggleFlag('att')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold"
              style={{
                background: flagged.includes('att') ? 'rgba(255,77,106,0.2)' : 'var(--bg-soft)',
                border: `2px dashed ${flagged.includes('att') ? '#FF4D6A' : 'var(--border-card)'}`,
                color: 'var(--text-main)',
              }}
            >
              <Paperclip size={14} /> {m.attachment}
            </button>
          )}

          {!verdict ? (
            <div className="pt-4 flex flex-wrap gap-3">
              <button className="game-btn danger flex-1" onClick={() => decide('phish')}>
                <ShieldAlert size={18} />
                {lang === 'fr' ? 'C’est du Phishing !' : 'This is Phishing!'}
              </button>
              <button className="game-btn success flex-1" onClick={() => decide('safe')}>
                <ShieldCheck size={18} />
                {lang === 'fr' ? 'E-mail légitime' : 'Safe / Legitimate'}
              </button>
            </div>
          ) : (
            <div
              className="mt-3 p-4 rounded-2xl space-y-2"
              style={{
                background: isCorrect ? 'rgba(22,199,132,0.14)' : 'rgba(255,77,106,0.14)',
                border: `2px solid ${isCorrect ? '#16C784' : '#FF4D6A'}`,
              }}
            >
              <div className="flex items-center gap-2 font-display font-bold text-lg">
                {isCorrect ? <CheckCircle2 color="#16C784" /> : <AlertTriangle color="#FF4D6A" />}
                <span>
                  {isCorrect
                    ? lang === 'fr'
                      ? 'Bien joué ! Verdict exact.'
                      : 'Spot on! Accurate verdict.'
                    : lang === 'fr'
                    ? 'Piégé cette fois — regarde les indices !'
                    : 'Tricked this time — review the clues!'}
                </span>
              </div>
              <p className="text-sm">{m.explain[lang]}</p>
              <ul className="text-xs space-y-1 pl-4 list-disc opacity-90">
                {m.redFlags[lang].map((rf) => (
                  <li key={rf}>{rf}</li>
                ))}
              </ul>
              <div className="pt-2">
                <button className="game-btn" onClick={next}>
                  {idx + 1 >= MAILS.length
                    ? lang === 'fr'
                      ? 'Voir le résultat'
                      : 'See Result'
                    : lang === 'fr'
                    ? 'E-mail suivant →'
                    : 'Next Email →'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
