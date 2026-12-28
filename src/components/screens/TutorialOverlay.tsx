import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { CharacterAvatar } from '../ui/CharacterAvatar';
import { audio } from '../../engine/audio';
import { AlertTriangle, CheckCircle2, Moon, Rocket, ShieldCheck, Sparkles } from 'lucide-react';
import { FlagEN, FlagFR } from '../ui/Visuals';

export const TutorialOverlay: React.FC = () => {
  const { lang, setLang, heroGender, setHeroGender, heroName, setHeroName, completeTutorial } = useGameStore();
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);

  const finish = () => {
    audio.victory();
    completeTutorial();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(20, 11, 45, 0.72)', backdropFilter: 'blur(14px)' }}
    >
      <div className="gloss-card max-w-xl w-full p-7 relative overflow-hidden space-y-5">
        {/* Top bar: Language Toggle right on Welcome! */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img src="./assets/est-kenitra-logo.png" alt="EST Kénitra" className="h-8 object-contain" />
            <span className="pill-badge text-xs">
              <Sparkles size={12} color="#6D4AFF" />
              {step + 1} / 3
            </span>
          </div>
          <div className="flex gap-1.5">
            {(['fr', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => {
                  audio.click();
                  setLang(l);
                }}
                className="px-3 py-1.5 rounded-full text-xs font-black transition inline-flex items-center gap-1.5"
                style={{
                  background: lang === l ? '#6D4AFF' : 'var(--bg-soft)',
                  color: lang === l ? '#fff' : 'var(--text-main)',
                }}
              >
                {l === 'fr' ? <><FlagFR size={15} /> FR</> : <><FlagEN size={15} /> EN</>}
              </button>
            ))}
          </div>
        </div>

        {step === 0 && (
          <div className="text-center space-y-4">
            <h1
              className="text-3xl font-display font-bold"
              style={{
                background: 'linear-gradient(135deg, #6D4AFF, #FF4F9A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {lang === 'fr' ? 'CyberEST : La Quête du Campus' : 'CyberEST: Campus Quest'}
            </h1>
            <p className="text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
              {lang === 'fr'
                ? 'Choisis ton gardien pour sauver le campus flottant de l’EST Kénitra !'
                : 'Choose your guardian to protect the floating EST Kénitra campus!'}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {(['girl', 'boy'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    audio.click();
                    setHeroGender(g);
                  }}
                  className="p-4 rounded-3xl flex flex-col items-center gap-2 transition"
                  style={{
                    background: heroGender === g ? 'rgba(109,74,255,0.14)' : 'var(--bg-soft)',
                    border: `3px solid ${heroGender === g ? '#6D4AFF' : 'transparent'}`,
                  }}
                >
                  <CharacterAvatar id={g === 'girl' ? 'hero-girl' : 'hero-boy'} mood={heroGender === g ? 'happy' : 'idle'} size={108} />
                  <span className="font-display font-bold text-sm">
                    {g === 'girl' ? (lang === 'fr' ? 'Gardienne' : 'Girl Guardian') : (lang === 'fr' ? 'Gardien' : 'Boy Guardian')}
                  </span>
                </button>
              ))}
            </div>
            <input
              type="text"
              value={heroName}
              onChange={(e) => setHeroName(e.target.value)}
              maxLength={20}
              placeholder={lang === 'fr' ? 'Ton pseudo…' : 'Your hero name…'}
              className="w-full px-4 py-2.5 rounded-2xl text-center font-bold text-sm"
              style={{ background: 'var(--bg-soft)', border: '2px solid var(--border-card)', color: 'var(--text-main)' }}
            />
            <button className="game-btn w-full" onClick={() => { audio.click(); setStep(1); }}>
              {lang === 'fr' ? 'C’est parti ! →' : 'Let’s Go! →'}
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <CharacterAvatar id="mentor" mood="talk" size={96} className="shrink-0" />
              <div className="p-4 rounded-2xl text-sm font-semibold" style={{ background: 'var(--bg-soft)' }}>
                <b>Pr. Pare-Feu :</b>{' '}
                {lang === 'fr'
                  ? 'Bienvenue ! Explore les 8 îles 3D, bats chaque boss, débloque des dossiers d’attaques réelles et grimpe dans le radar de maîtrise.'
                  : 'Welcome! Explore 8 floating 3D islands, defeat each boss, unlock verified real-world case files, and grow your mastery radar.'}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl text-sm font-semibold flex-1" style={{ background: 'var(--bg-soft)' }}>
                <b>Bit :</b>{' '}
                {lang === 'fr'
                  ? 'Fais un essai éclair ! Tu reçois un e-mail : « URGENT ! Donne ton mot de passe ici ! ». Que fais-tu ?'
                  : 'Quick try! An email yells: “URGENT! Send your password here!” What do you do?'}
              </div>
              <CharacterAvatar id="bit" mood="idle" size={82} className="shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                className="game-btn secondary text-sm"
                onClick={() => { audio.wrong(); setAnswered(false); }}
              >
                {lang === 'fr' ? 'Cliquer vite par peur' : 'Click quickly in panic'}
              </button>
              <button
                className="game-btn success text-sm"
                onClick={() => { audio.correct(); setAnswered(true); }}
              >
                <ShieldCheck size={16} />
                {lang === 'fr' ? 'Vérifier sur le site officiel' : 'Verify on official site'}
              </button>
            </div>

            {answered !== null && (
              <div
                className="p-3.5 rounded-2xl text-sm font-bold text-center"
                style={{
                  background: answered ? 'rgba(22,199,132,0.16)' : 'rgba(255,77,106,0.16)',
                  border: `2px solid ${answered ? '#16C784' : '#FF4D6A'}`,
                }}
              >
                {answered ? (
                  <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={16} color="#16C784" />{lang === 'fr' ? 'Touché ! Tu as gagné +40 pièces et +50 XP !' : 'Direct hit! You earned +40 coins and +50 XP!'}</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5"><AlertTriangle size={16} color="#FF4D6A" />{lang === 'fr' ? 'Oups, l’urgence est le piège n°1 ! Réessaie le bouton vert.' : 'Oops, urgency is trap #1! Try the green button.'}</span>
                )}
              </div>
            )}

            {answered && (
              <button className="game-btn w-full" onClick={() => { audio.click(); setStep(2); }}>
                {lang === 'fr' ? 'Ouvrir le campus 3D !' : 'Enter the 3D Campus!'}
              </button>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="text-center space-y-4">
            <CharacterAvatar id={heroGender === 'girl' ? 'hero-girl' : 'hero-boy'} mood="victory" size={126} className="mx-auto" />
            <h2 className="text-2xl font-display font-bold">
              {lang === 'fr' ? `Prêt(e), ${heroName} ?` : `Ready, ${heroName}?`}
            </h2>
            <p className="text-sm inline-flex items-center justify-center gap-1.5 flex-wrap" style={{ color: 'var(--text-muted)' }}>
              <Moon size={14} color="#6D4AFF" />
              {lang === 'fr'
                ? 'Îles 1 & 2 débloquées dès le départ. Active le mode Nuit pour tester l’Alerte Rouge !'
                : 'Islands 1 & 2 are unlocked right away. Toggle Night mode for Red Alert!'}
            </p>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {lang === 'fr'
                ? 'Note : toutes les attaques sur le campus de l’EST Kénitra dans l’histoire sont FICTIVES et pédagogiques.'
                : 'Note: all campus attacks in the EST Kénitra story are FICTIONAL and purely educational.'}
            </p>
            <button className="game-btn amber w-full" onClick={finish}>
              <Rocket size={16} />
              {lang === 'fr' ? 'Lancer ma quête (+40 pièces)' : 'Start My Quest (+40 coins)'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
