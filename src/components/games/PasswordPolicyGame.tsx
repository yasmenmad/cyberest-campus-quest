import React, { useMemo, useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { AlertTriangle, CheckCircle2, KeyRound, ShieldCheck, Trophy } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const COMMON_DICT = [
  '123456',
  '123456789',
  'password',
  'azerty',
  'qwerty',
  'soleil123',
  'admin123',
  'maroc2026',
  'estkenitra',
  '111111',
  'iloveyou',
];

function evaluatePassword(pw: string) {
  const lower = pw.toLowerCase();
  const inDict = COMMON_DICT.some((w) => lower === w || lower.includes(w));
  let charset = 0;
  if (/[a-z]/.test(pw)) charset += 26;
  if (/[A-Z]/.test(pw)) charset += 26;
  if (/[0-9]/.test(pw)) charset += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) charset += 32;
  const entropy = pw.length && charset ? Math.round(pw.length * Math.log2(charset)) : 0;

  let score = 0;
  if (pw.length >= 12) score += 2;
  else if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^a-zA-Z0-9]/.test(pw)) score += 1;
  if (inDict) score = Math.min(score, 1);

  return { inDict, charset, entropy, score };
}

export const PasswordPolicyGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [pw, setPw] = useState('soleil123');
  const [dictRan, setDictRan] = useState(false);
  const [policy, setPolicy] = useState({
    minLen: 8,
    mfa: false,
    rateLimit: false,
    hash: 'md5',
  });
  const [submitted, setSubmitted] = useState(false);

  const info = useMemo(() => evaluatePassword(pw), [pw]);

  const checkPolicy = () => {
    setSubmitted(true);
    let pts = 0;
    if (policy.minLen >= 12) pts++;
    if (policy.mfa) pts++;
    if (policy.rateLimit) pts++;
    if (policy.hash === 'argon2id') pts++;
    if (pts >= 3) audio.correct();
    else audio.wrong();
    if (pts === 4) onComplete(4);
  };

  const strongPct = Math.min(100, Math.round((info.score / 5) * 100));
  const barColor = info.inDict || info.score <= 2 ? '#FF4D6A' : info.score <= 3 ? '#FFB020' : '#16C784';

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Part 1: Local Dictionary Attack Simulator */}
      <div className="gloss-card p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-xl font-display font-bold flex items-center gap-2">
            <KeyRound color="#22C1F5" />
            {lang === 'fr' ? '1. Simulateur local d’attaque par dictionnaire' : '1. Local Dictionary Attack Simulator'}
          </h3>
          <span className="pill-badge text-xs">
            {lang === 'fr' ? '100 % local · aucune requête réseau' : '100% local · zero network calls'}
          </span>
        </div>

        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr'
            ? 'Inspiré de DICTIONARY-ATTACK.pptx : teste « soleil123 », « azerty » ou crée une phrase secrète fictive de 14+ caractères.'
            : 'Inspired by DICTIONARY-ATTACK.pptx: try “soleil123”, “azerty”, or invent a fictional 14+ character passphrase.'}
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={pw}
            onChange={(e) => {
              setPw(e.target.value);
              setDictRan(false);
            }}
            placeholder={lang === 'fr' ? 'Mot de passe fictif de test…' : 'Fictional test password…'}
            className="flex-1 px-4 py-3 rounded-2xl font-mono text-sm"
            style={{
              background: 'var(--bg-soft)',
              border: '2px solid var(--border-card)',
              color: 'var(--text-main)',
            }}
          />
          <button
            className="game-btn"
            onClick={() => {
              setDictRan(true);
              if (info.inDict) audio.wrong();
              else audio.correct();
            }}
          >
            {lang === 'fr' ? 'Tester le dictionnaire' : 'Run Dictionary Check'}
          </button>
        </div>

        <div className="space-y-2">
          <div className="hp-track">
            <div className="hp-fill" style={{ width: `${strongPct}%`, background: barColor }} />
          </div>
          <div className="flex justify-between text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            <span>{lang === 'fr' ? `Entropie estimée : ~${info.entropy} bits` : `Estimated entropy: ~${info.entropy} bits`}</span>
            <span>{lang === 'fr' ? `Longueur : ${pw.length}` : `Length: ${pw.length}`}</span>
          </div>
        </div>

        {dictRan && (
          <div
            className="p-3.5 rounded-2xl text-sm font-bold"
            style={{
              background: info.inDict ? 'rgba(255,77,106,0.14)' : 'rgba(22,199,132,0.14)',
              border: `2px solid ${info.inDict ? '#FF4D6A' : '#16C784'}`,
            }}
          >
            {info.inDict ? (
              <span className="inline-flex items-center gap-2"><AlertTriangle size={16} color="#FF4D6A" />{lang === 'fr' ? '[MATCH] Trouvé instantanément dans la liste fictive de mots courants !' : '[MATCH] Found instantly inside the fictional common-password wordlist!'}</span>
            ) : (
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} color="#16C784" />{lang === 'fr' ? '[NO MATCH] Absent du dictionnaire local. Ajoute longueur + variété + MFA !' : '[NO MATCH] Not in the local wordlist. Combine length + variety + MFA!'}</span>
            )}
          </div>
        )}
      </div>

      {/* Part 2: Build the Student Office Password Policy */}
      <div className="gloss-card p-6 space-y-4">
        <h3 className="text-xl font-display font-bold flex items-center gap-2">
          <ShieldCheck color="#16C784" />
          {lang === 'fr' ? '2. Construis la politique de sécurité du campus' : '2. Build the Campus Password Policy'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)' }}>
            <label className="text-xs font-extrabold block mb-2">
              {lang === 'fr' ? 'Longueur minimale' : 'Minimum length'}: {policy.minLen}
            </label>
            <input
              type="range"
              min={6}
              max={16}
              value={policy.minLen}
              onChange={(e) => setPolicy({ ...policy, minLen: Number(e.target.value) })}
              className="w-full"
            />
          </div>

          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)' }}>
            <label className="text-xs font-extrabold block mb-2">
              {lang === 'fr' ? 'Algorithme de hachage serveur' : 'Server hashing algorithm'}
            </label>
            <select
              value={policy.hash}
              onChange={(e) => setPolicy({ ...policy, hash: e.target.value })}
              className="w-full px-3 py-2 rounded-xl font-mono text-sm"
              style={{ background: 'var(--bg-card-solid)', color: 'var(--text-main)', border: '1.5px solid var(--border-card)' }}
            >
              <option value="plain">Plaintext (danger)</option>
              <option value="md5">MD5 (obsolete)</option>
              <option value="argon2id">Argon2id + unique salt (recommandé)</option>
            </select>
          </div>

          <label className="p-4 rounded-2xl flex items-center gap-3 cursor-pointer" style={{ background: 'var(--bg-soft)' }}>
            <input
              type="checkbox"
              checked={policy.mfa}
              onChange={(e) => setPolicy({ ...policy, mfa: e.target.checked })}
            />
            <span className="text-sm font-bold">
              {lang === 'fr' ? 'Exiger MFA / 2FA ou Passkeys' : 'Require MFA / 2FA or Passkeys'}
            </span>
          </label>

          <label className="p-4 rounded-2xl flex items-center gap-3 cursor-pointer" style={{ background: 'var(--bg-soft)' }}>
            <input
              type="checkbox"
              checked={policy.rateLimit}
              onChange={(e) => setPolicy({ ...policy, rateLimit: e.target.checked })}
            />
            <span className="text-sm font-bold">
              {lang === 'fr' ? 'Limiter les tentatives + délais progressifs' : 'Rate limiting + progressive backoff'}
            </span>
          </label>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button className="game-btn success" onClick={checkPolicy}>
            <CheckCircle2 size={18} />
            {lang === 'fr' ? 'Valider ma politique' : 'Validate Policy'}
          </button>
          <button className="game-btn secondary" onClick={onBack}>
            {lang === 'fr' ? 'Retour à l’île' : 'Back to Island'}
          </button>
        </div>

        {submitted && (
          <div
            className="p-4 rounded-2xl text-sm font-bold"
            style={{
              background:
                policy.minLen >= 12 && policy.mfa && policy.rateLimit && policy.hash === 'argon2id'
                  ? 'rgba(22,199,132,0.16)'
                  : 'rgba(255,176,32,0.18)',
              border: '2px solid currentColor',
            }}
          >
            {policy.minLen >= 12 && policy.mfa && policy.rateLimit && policy.hash === 'argon2id' ? (
              <span className="inline-flex items-center gap-2"><Trophy size={18} color="#16C784" />{lang === 'fr' ? 'Politique parfaite ! Longueur ≥ 12, MFA active, limitation des tentatives et Argon2id + sel unique.' : 'Perfect policy! Length ≥ 12, MFA enabled, rate limiting, and Argon2id + unique salt.'}</span>
            ) : (
              <span>{lang === 'fr' ? 'Indice : vise longueur ≥ 12, active MFA, active la limitation des tentatives et choisis Argon2id (pas MD5 !).' : 'Hint: aim for length ≥ 12, enable MFA, turn on rate limiting, and pick Argon2id (not MD5!).'}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
