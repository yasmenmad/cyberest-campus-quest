import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { CheckCircle2, Code2, Star } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

const CHALLENGES = [
  {
    id: 'sqli',
    title: { fr: 'Faille 1 : Authentification PHP / SQL', en: 'Flaw 1: PHP / SQL Login Query' },
    vuln: `$sql = "SELECT * FROM users WHERE login='$login' AND pass='$pass'";`,
    options: [
      { code: `$stmt = $pdo->prepare("SELECT * FROM users WHERE login = ?"); $stmt->execute([$login]);`, safe: true },
      { code: `$sql = "SELECT * FROM users WHERE login='" . addslashes($login) . "'";`, safe: false },
      { code: `// Hide the login form on mobile`, safe: false },
    ],
    explain: {
      fr: 'La requête préparée PDO sépare strictement le code SQL des données utilisateur : même `admin\'--` reste une simple chaîne de caractères !',
      en: 'PDO prepared statements strictly separate SQL code from data: even `admin\'--` stays harmless plain text!',
    },
  },
  {
    id: 'xss-php',
    title: { fr: 'Faille 2 : Commentaire affiché en HTML', en: 'Flaw 2: Comment Rendered in HTML' },
    vuln: `echo "<p>" . $_GET['comment'] . "</p>";`,
    options: [
      { code: `echo "<p>" . str_replace("<script>", "", $_GET['comment']) . "</p>";`, safe: false },
      { code: `echo "<p>" . htmlspecialchars($_GET['comment'], ENT_QUOTES, 'UTF-8') . "</p>";`, safe: true },
      { code: `echo "<p>" . base64_decode($_GET['comment']) . "</p>";`, safe: false },
    ],
    explain: {
      fr: 'L’encodage de sortie convertit `<`, `>`, `"`, `\'` en entités HTML inoffensives. `str_replace("<script>")` se contourne très facilement !',
      en: 'Output encoding turns `<`, `>`, `"`, `\'` into safe HTML entities. `str_replace("<script>")` is trivially bypassed!',
    },
  },
  {
    id: 'xss-dom',
    title: { fr: 'Faille 3 : XSS basé sur le DOM (JavaScript)', en: 'Flaw 3: DOM-based XSS (JavaScript)' },
    vuln: `document.getElementById("msg").innerHTML = location.hash;`,
    options: [
      { code: `document.getElementById("msg").textContent = decodeURIComponent(location.hash.slice(1));`, safe: true },
      { code: `eval(location.hash);`, safe: false },
      { code: `document.write(location.hash);`, safe: false },
    ],
    explain: {
      fr: '`textContent` affiche la donnée comme du texte brut sans jamais l’interpréter comme du HTML ou du JavaScript !',
      en: '`textContent` renders input as pure text and never parses it as executable HTML or JavaScript!',
    },
  },
  {
    id: 'cookie',
    title: { fr: 'Faille 4 : Cookie de session exposé', en: 'Flaw 4: Exposed Session Cookie' },
    vuln: `Set-Cookie: session=abc123; Path=/`,
    options: [
      { code: `Set-Cookie: session=abc123; Path=/; HttpOnly; Secure; SameSite=Strict`, safe: true },
      { code: `Set-Cookie: session=abc123; Path=/; Max-Age=99999999`, safe: false },
      { code: `Set-Cookie: session=abc123; Domain=*`, safe: false },
    ],
    explain: {
      fr: 'HttpOnly bloque l’accès via `document.cookie`, Secure impose HTTPS et SameSite=Strict protège contre le CSRF.',
      en: 'HttpOnly hides cookies from `document.cookie`, Secure enforces HTTPS, and SameSite=Strict mitigates CSRF.',
    },
  },
];

export const CodeFixerGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  if (idx >= CHALLENGES.length) {
    return (
      <div className="gloss-card p-8 text-center max-w-xl mx-auto">
        <CheckCircle2 size={54} className="mx-auto mb-3" color="#FF8A3D" />
        <h2 className="text-2xl font-display font-bold mb-2">
          {lang === 'fr' ? `Code sécurisé : ${score}/${CHALLENGES.length}` : `Code Hardened: ${score}/${CHALLENGES.length}`}
        </h2>
        <button className="game-btn mt-4" onClick={onBack}>
          {lang === 'fr' ? 'Retour au Labo dev' : 'Back to Dev Lab'}
        </button>
      </div>
    );
  }

  const c = CHALLENGES[idx];
  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (c.options[i].safe) {
      audio.correct();
      setScore((s) => s + 1);
    } else {
      audio.wrong();
    }
  };

  const next = () => {
    setPicked(null);
    if (idx + 1 >= CHALLENGES.length) {
      setIdx(idx + 1);
      onComplete(score);
    } else {
      setIdx(idx + 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <span className="pill-badge">
          <Code2 size={14} color="#FF8A3D" />
          {c.title[lang]} · {idx + 1}/{CHALLENGES.length}
        </span>
        <span className="pill-badge" style={{ background: '#FFEADB', color: '#9A3412' }}><Star size={13} fill="#EA580C" color="#EA580C" /> {score}</span>
      </div>

      <div className="gloss-card p-6 space-y-4">
        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: '#FF4D6A' }}>
          {lang === 'fr' ? 'Code vulnérable :' : 'Vulnerable code:'}
        </div>
        <pre className="p-4 rounded-2xl text-xs font-mono overflow-x-auto" style={{ background: '#1E1B4B', color: '#FDA4AF' }}>
          {c.vuln}
        </pre>

        <div className="text-xs font-extrabold uppercase tracking-wider" style={{ color: '#16C784' }}>
          {lang === 'fr' ? 'Choisis le bon correctif :' : 'Pick the secure patch:'}
        </div>

        <div className="space-y-2.5">
          {c.options.map((opt, i) => {
            const show = picked !== null;
            return (
              <button
                key={opt.code}
                onClick={() => pick(i)}
                className="w-full p-3.5 rounded-2xl text-left font-mono text-xs overflow-x-auto transition"
                style={{
                  background: show
                    ? opt.safe
                      ? 'rgba(22,199,132,0.16)'
                      : picked === i
                      ? 'rgba(255,77,106,0.16)'
                      : 'var(--bg-soft)'
                    : 'var(--bg-soft)',
                  border: `2px solid ${show && opt.safe ? '#16C784' : picked === i ? '#FF4D6A' : 'var(--border-card)'}`,
                  color: 'var(--text-main)',
                }}
              >
                {opt.code}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)', border: '2px solid #FF8A3D' }}>
            <p className="text-sm font-bold mb-3">{c.explain[lang]}</p>
            <button className="game-btn" onClick={next}>
              {lang === 'fr' ? 'Correctif suivant →' : 'Next Patch →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
