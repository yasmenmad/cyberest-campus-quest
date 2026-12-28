import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Brain,
  ClipboardCheck,
  Coins,
  Cpu,
  Flame,
  Gamepad2,
  Layers,
  Lock,
  Map as MapIcon,
  Moon,
  Shield,
  Sparkles,
  Star,
  Sun,
  Swords,
  User,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { ISLANDS } from './data/curriculum';
import { useGameStore } from './store/useGameStore';
import { audio } from './engine/audio';
import { CampusWorld3D } from './components/three/CampusWorld3D';
import { CharacterAvatar } from './components/ui/CharacterAvatar';
import { FlagEN, FlagFR, StarRow } from './components/ui/Visuals';
import { TutorialOverlay } from './components/screens/TutorialOverlay';
import { BattleArena } from './components/screens/BattleArena';
import { CaseFilesScreen } from './components/screens/CaseFilesScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { ExamScreen } from './components/screens/ExamScreen';
import { HeroShopScreen } from './components/screens/HeroShopScreen';
import { FlashcardsScreen } from './components/screens/FlashcardsScreen';
import { CiaSorterGame } from './components/games/CiaSorterGame';
import { PhishingInspectorGame } from './components/games/PhishingInspectorGame';
import { PasswordPolicyGame } from './components/games/PasswordPolicyGame';
import { SpoofingLabGame } from './components/games/SpoofingLabGame';
import { DdosDefenseGame } from './components/games/DdosDefenseGame';
import { NetworkLabGame } from './components/games/NetworkLabGame';
import { CodeFixerGame } from './components/games/CodeFixerGame';
import { CrisisStoryGame } from './components/games/CrisisStoryGame';
import { MemoryMatchGame } from './components/games/MemoryMatchGame';

export function App() {
  const {
    lang,
    setLang,
    screen,
    setScreen,
    activeIslandId,
    activeMiniGame,
    openIsland,
    startMiniGame,
    nightMode,
    setNightMode,
    muted,
    toggleMute,
    lowGraphics,
    setLowGraphics,
    reducedMotion,
    setReducedMotion,
    tutorialDone,
    heroGender,
    xp,
    coins,
    streak,
    stars,
    bkt,
    currentIsland,
    equipped,
    isIslandUnlocked,
    markMiniGameCleared,
    addStudySeconds,
    showToast,
    toast,
    getDueQuestionIds,
  } = useGameStore();

  const [choiceReply, setChoiceReply] = useState<{ text: string; mood: 'happy' | 'hurt' | 'talk' } | null>(null);

  const island = ISLANDS[activeIslandId] ?? ISLANDS[0];
  const totalStars = Object.values(stars).reduce((a, b) => a + b, 0);
  const dueCount = getDueQuestionIds().length;

  useEffect(() => {
    audio.setMuted(muted);
  }, [muted]);

  // Active study time tracker (measured real seconds!)
  useEffect(() => {
    const t = window.setInterval(() => {
      if (document.visibilityState === 'visible') addStudySeconds(5);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  // Register offline service worker (network-first v3) and purge any stale v2 caches
  useEffect(() => {
    if ('caches' in window) {
      caches.keys().then((keys) =>
        keys.forEach((k) => {
          if (k !== 'cyberest-v3-cache') caches.delete(k).catch(() => {});
        })
      ).catch(() => {});
    }
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker
        .register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    }
  }, []);

  const handleSelectIsland = (id: number) => {
    if (!isIslandUnlocked(id)) {
      audio.wrong();
      showToast(
        lang === 'fr'
          ? `Termine d’abord l’île ${id} pour débloquer celle-ci !`
          : `Clear Island ${id} first to unlock this one!`,
        'bad'
      );
      return;
    }
    audio.click();
    setChoiceReply(null);
    openIsland(id);
  };

  const renderMiniGame = () => {
    const onDone = (score: number) => {
      markMiniGameCleared(island.id, activeMiniGame || 'game', 35, 60);
      showToast(
        lang === 'fr'
          ? `Mini-jeu validé (${score} pts) · +35 pièces & +60 XP !`
          : `Mini-game cleared (${score} pts) · +35 coins & +60 XP!`,
        'good'
      );
    };
    const back = () => setScreen('island');

    switch (activeMiniGame) {
      case 'cia':
        return <CiaSorterGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'phishing':
        return <PhishingInspectorGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'password':
        return <PasswordPolicyGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'spoofing':
        return <SpoofingLabGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'ddos':
        return <DdosDefenseGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'network':
        return <NetworkLabGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'codefix':
        return <CodeFixerGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'crisis':
        return <CrisisStoryGame lang={lang} onComplete={onDone} onBack={back} />;
      case 'boss-mix':
      default:
        return <BattleArena island={island} onFinish={back} />;
    }
  };

  return (
    <div className={`app-shell ${nightMode ? 'night-mode' : ''} ${reducedMotion ? 'reduced-motion' : ''}`}>
      {nightMode && <div className="alert-vignette" />}
      {!tutorialDone && <TutorialOverlay />}

      {/* Top Glossy HUD Bar */}
      <header className="hud-bar no-print">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setScreen('map')}>
          <img
            src="./assets/est-kenitra-logo.png"
            alt="EST Kénitra"
            className="h-9 object-contain rounded-lg bg-white px-1.5 py-0.5"
          />
          <div>
            <div className="font-display font-bold text-base leading-tight">
              CyberEST
            </div>
            <div className="text-[10px] font-bold" style={{ color: 'var(--text-muted)' }}>
              {lang === 'fr' ? 'La Quête du Campus' : 'Campus Quest'}
            </div>
          </div>
        </div>

        {/* Live Stats */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="pill-badge text-xs" style={{ background: 'rgba(109,74,255,0.12)', color: 'var(--brand)' }}>
            <Zap size={13} /> {xp} XP
          </span>
          <span className="pill-badge text-xs" style={{ background: 'rgba(255,176,32,0.16)' }}>
            <Coins size={13} color="#D97706" /> {coins}
          </span>
          <span className="pill-badge text-xs">
            <Star size={13} fill="#FACC15" color="#CA8A04" /> {totalStars}/24
          </span>
          {streak > 0 && (
            <span className="pill-badge text-xs" style={{ background: 'rgba(255,77,106,0.15)', color: '#FF4D6A' }}>
              <Flame size={13} /> x{streak}
            </span>
          )}
        </div>

        {/* Controls: FR/EN Toggle, Day/Night Alert, Sound, Graphics */}
        <div className="flex items-center gap-1.5">
          <div className="flex rounded-full p-0.5" style={{ background: 'var(--bg-soft)', border: '1px solid var(--border-card)' }}>
            {(['fr', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => {
                  audio.click();
                  setLang(l);
                }}
                className="px-2.5 py-1 rounded-full text-[11px] font-black transition inline-flex items-center gap-1"
                style={{
                  background: lang === l ? '#6D4AFF' : 'transparent',
                  color: lang === l ? '#fff' : 'var(--text-muted)',
                }}
                title={l === 'fr' ? 'Passer en français' : 'Switch to English'}
              >
                {l === 'fr' ? <FlagFR size={13} /> : <FlagEN size={13} />}
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            className="pill-badge p-2"
            onClick={() => {
              const next = !nightMode;
              setNightMode(next);
              if (next) audio.alert();
              else audio.click();
            }}
            title={lang === 'fr' ? 'Mode Nuit / Alerte Rouge' : 'Night / Red Alert Mode'}
          >
            {nightMode ? <Sun size={15} color="#FACC15" /> : <Moon size={15} color="#6D4AFF" />}
          </button>

          <button
            className="pill-badge p-2"
            onClick={toggleMute}
            title={lang === 'fr' ? 'Son' : 'Audio'}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} color="#16C784" />}
          </button>

          <button
            className="pill-badge p-2 text-[10px] font-black"
            onClick={() => setLowGraphics(!lowGraphics)}
            title={lang === 'fr' ? 'Basculer 3D / 2D léger' : 'Toggle 3D / Low-Graphics 2D'}
          >
            <Cpu size={14} /> {lowGraphics ? '2D' : '3D'}
          </button>

          <button
            className="pill-badge p-2 text-[10px] font-black hidden sm:inline-flex"
            onClick={() => setReducedMotion(!reducedMotion)}
            title={lang === 'fr' ? 'Réduire les animations' : 'Reduced Motion'}
          >
            {reducedMotion ? 'RM' : 'FX'}
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pt-4 pb-28 relative z-10">
        {screen === 'map' && (
          <div className="space-y-5">
            {/* Hero Welcome Banner */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h1
                  className="text-2xl sm:text-4xl font-display font-bold leading-tight"
                  style={{
                    background: nightMode
                      ? 'linear-gradient(90deg, #FF6B9A, #FACC15)'
                      : 'linear-gradient(90deg, #5B37E8, #A855F7, #FF4F9A)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {lang === 'fr' ? 'Carte du Campus Flottant' : 'Floating Campus World Map'}
                </h1>
                <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'fr'
                    ? 'EST Kénitra · 8 îles thématiques · Basé sur le cours de Pr. Younes CHIHAB & vos exposés'
                    : 'EST Kénitra · 8 themed islands · Grounded in Pr. Younes CHIHAB’s slides & team decks'}
                </p>
              </div>
              <button
                className="game-btn amber text-sm"
                onClick={() => handleSelectIsland(1)}
              >
                <Sparkles size={16} />
                {lang === 'fr' ? 'Jouer Île 2 · Scolarité' : 'Play Island 2 · Student Office'}
              </button>
            </div>

            {/* Interactive 3D Floating Campus */}
            <CampusWorld3D
              lang={lang}
              currentIsland={currentIsland}
              stars={stars}
              bkt={bkt}
              nightMode={nightMode}
              lowGraphics={lowGraphics}
              equipped={equipped}
              isUnlocked={isIslandUnlocked}
              onSelectIsland={handleSelectIsland}
            />

            {/* Quick Island Cards Carousel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ISLANDS.map((isl) => {
                const open = isIslandUnlocked(isl.id);
                const s = stars[isl.id] ?? 0;
                return (
                  <button
                    key={isl.id}
                    onClick={() => handleSelectIsland(isl.id)}
                    className="gloss-card p-4 text-left transition hover:-translate-y-1 flex flex-col gap-2"
                    style={{
                      opacity: open ? 1 : 0.65,
                      borderColor: currentIsland === isl.id ? isl.color : undefined,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="w-7 h-7 rounded-full inline-flex items-center justify-center text-white text-xs font-black"
                        style={{ background: open ? isl.color : '#64748B' }}
                      >
                        {isl.number}
                      </span>
                      <span className="text-xs font-bold inline-flex items-center gap-1" style={{ color: '#F59E0B' }}>
                        {s > 0 ? <StarRow count={s} size={13} /> : open ? (lang === 'fr' ? 'Jouable' : 'Play') : <Lock size={14} color="#64748B" />}
                      </span>
                    </div>
                    <div className="font-display font-bold text-sm">{isl.name[lang]}</div>
                    <div className="text-[11px] line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                      {isl.topics[lang]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {screen === 'island' && (
          <div className="max-w-4xl mx-auto space-y-5">
            <button className="game-btn secondary py-2 px-4 text-sm" onClick={() => setScreen('map')}>
              <ArrowLeft size={16} /> {lang === 'fr' ? 'Retour à la carte 3D' : 'Back to 3D Map'}
            </button>

            <div className="gloss-card p-6 sm:p-7 space-y-5" style={{ borderColor: `${island.color}88` }}>
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <span className="pill-badge text-xs mb-2" style={{ background: island.accent, color: '#1E1B4B' }}>
                    {lang === 'fr' ? `Île ${island.number}` : `Island ${island.number}`} · {island.place[lang]}
                  </span>
                  <h2 className="text-3xl font-display font-bold">{island.name[lang]}</h2>
                  <p className="text-xs font-mono mt-1 inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                    <BookOpen size={13} /> {island.sourceSummary}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <CharacterAvatar id={heroGender === 'girl' ? 'hero-girl' : 'hero-boy'} mood="idle" size={86} />
                  <CharacterAvatar id={island.villainId} mood="talk" size={96} />
                </div>
              </div>

              {/* Mentor Analogy */}
              <div className="p-4 rounded-2xl flex items-center gap-4" style={{ background: 'var(--bg-soft)' }}>
                <CharacterAvatar id="mentor" mood="talk" size={76} className="shrink-0" />
                <div className="text-sm">
                  <div className="font-display font-bold" style={{ color: 'var(--brand)' }}>
                    Pr. Pare-Feu · {lang === 'fr' ? 'Analogie' : 'Analogy'}
                  </div>
                  <p className="mt-0.5 leading-relaxed">{island.mentorAnalogy[lang]}</p>
                </div>
              </div>

              {/* Short Interactive Dialogue Choice */}
              <div className="p-4 rounded-2xl space-y-2.5" style={{ background: `${island.color}14`, border: `1.5px solid ${island.color}55` }}>
                <div className="font-bold text-sm">
                  <b>{island.villainName} :</b> « {island.villainTaunt[lang]} »
                </div>
                <div className="flex flex-wrap gap-2">
                  {island.dialogueChoices.map((ch) => (
                    <button
                      key={ch.label.fr}
                      className="game-btn secondary py-2 px-3.5 text-xs"
                      onClick={() => {
                        audio.click();
                        setChoiceReply({ text: ch.reply[lang], mood: ch.mood as 'happy' | 'hurt' | 'talk' });
                      }}
                    >
                      {ch.label[lang]}
                    </button>
                  ))}
                </div>
                {choiceReply && (
                  <p className="text-xs font-bold pt-1" style={{ color: choiceReply.mood === 'happy' ? '#0A7D52' : '#B81F3A' }}>
                    → {choiceReply.text}
                  </p>
                )}
              </div>

              {/* Interactive Mini-Games + Boss Battle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {island.miniGames.map((mg) => (
                  <button
                    key={mg.type}
                    onClick={() => {
                      audio.click();
                      startMiniGame(island.id, mg.type);
                    }}
                    className="p-5 rounded-2xl text-left transition hover:-translate-y-1 flex flex-col gap-2"
                    style={{
                      background: 'var(--bg-soft)',
                      border: `2px solid ${island.color}66`,
                    }}
                  >
                    <div className="flex items-center gap-2 font-display font-bold text-base">
                      <Gamepad2 size={18} color={island.color} />
                      {mg.title[lang]}
                    </div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{mg.desc[lang]}</p>
                    <span className="text-xs font-black" style={{ color: island.color }}>
                      {lang === 'fr' ? 'Jouer →' : 'Play →'}
                    </span>
                  </button>
                ))}

                <button
                  onClick={() => {
                    audio.click();
                    setScreen('battle');
                  }}
                  className="p-5 rounded-2xl text-left transition hover:-translate-y-1 flex flex-col gap-2 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${island.color}, #6D4AFF)`,
                    boxShadow: `0 12px 24px -10px ${island.color}AA`,
                  }}
                >
                  <div className="flex items-center gap-2 font-display font-bold text-base">
                    <Swords size={18} />
                    {lang === 'fr' ? `Combat de Boss : ${island.villainName}` : `Boss Battle: ${island.villainName}`}
                  </div>
                  <p className="text-xs opacity-90">
                    {lang === 'fr'
                      ? `${island.questions.length} questions · Coffre : +${island.chestReward.coins} pièces & dossier réel`
                      : `${island.questions.length} questions · Chest: +${island.chestReward.coins} coins & real case file`}
                  </p>
                  <span className="text-xs font-black inline-flex items-center gap-1">
                    <Swords size={13} /> {lang === 'fr' ? 'Combattre →' : 'Fight Boss →'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {screen === 'battle' && (
          <BattleArena island={island} onFinish={() => setScreen('island')} />
        )}

        {screen === 'minigame' && (
          <div className="space-y-4">
            <button className="game-btn secondary py-2 px-4 text-sm" onClick={() => setScreen('island')}>
              <ArrowLeft size={16} /> {lang === 'fr' ? 'Retour à l’île' : 'Back to Island'}
            </button>
            {renderMiniGame()}
          </div>
        )}

        {screen === 'flashcards' && <FlashcardsScreen />}
        {screen === 'memory' && <MemoryMatchGame lang={lang} />}
        {screen === 'cases' && <CaseFilesScreen />}
        {screen === 'dashboard' && <DashboardScreen />}
        {screen === 'exam' && <ExamScreen />}
        {screen === 'hero' && <HeroShopScreen />}
      </main>

      {/* Bottom Floating Game Modes Dock */}
      <nav className="bottom-dock no-print" aria-label="Game Modes">
        {[
          { id: 'map' as const, icon: MapIcon, label: { fr: 'Carte 3D', en: '3D Map' } },
          { id: 'flashcards' as const, icon: Layers, label: { fr: `FSRS${dueCount ? ` (${dueCount})` : ''}`, en: `FSRS${dueCount ? ` (${dueCount})` : ''}` } },
          { id: 'memory' as const, icon: Brain, label: { fr: 'Mémoire', en: 'Memory' } },
          { id: 'cases' as const, icon: BookOpen, label: { fr: 'Dossiers', en: 'Cases' } },
          { id: 'exam' as const, icon: ClipboardCheck, label: { fr: 'Examen', en: 'Exam' } },
          { id: 'dashboard' as const, icon: Activity, label: { fr: 'Radar', en: 'Radar' } },
          { id: 'hero' as const, icon: User, label: { fr: 'Héros', en: 'Hero' } },
        ].map((item) => {
          const Icon = item.icon;
          const active = screen === item.id || (item.id === 'map' && (screen === 'island' || screen === 'battle' || screen === 'minigame'));
          return (
            <button
              key={item.id}
              className={`dock-btn ${active ? 'active' : ''}`}
              onClick={() => {
                audio.click();
                setScreen(item.id);
              }}
            >
              <Icon size={16} />
              <span>{item.label[lang]}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating Toast */}
      {toast && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[90] px-5 py-2.5 rounded-full font-display font-bold text-sm text-white shadow-xl"
          style={{
            background:
              toast.tone === 'good'
                ? 'linear-gradient(135deg, #16C784, #0A7D52)'
                : toast.tone === 'bad'
                ? 'linear-gradient(135deg, #FF4D6A, #B81F3A)'
                : 'linear-gradient(135deg, #6D4AFF, #A855F7)',
          }}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}

export default App;
