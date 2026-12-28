import React from 'react';
import { BADGES, COSMETICS } from '../../data/cosmetics';
import { useGameStore } from '../../store/useGameStore';
import { CharacterAvatar } from '../ui/CharacterAvatar';
import { BadgeEmblem } from '../ui/Visuals';
import { audio } from '../../engine/audio';
import { Award, Coins, Gift, Sparkles, Star, Trophy, Zap } from 'lucide-react';

export const HeroShopScreen: React.FC = () => {
  const {
    lang,
    heroGender,
    setHeroGender,
    heroName,
    setHeroName,
    coins,
    xp,
    equipped,
    ownedCosmetics,
    buyOrEquip,
    badges,
    dailyQuest,
    claimDailyQuest,
    leaderboard,
    saveLeaderboardScore,
    showToast,
  } = useGameStore();

  const shieldSwatch = COSMETICS.find((c) => c.id === equipped.shield)?.swatch;

  const handleCosmetic = (cat: 'outfit' | 'shield' | 'cape', id: string, price: number) => {
    const ok = buyOrEquip(cat, id, price);
    if (ok) {
      audio.chest();
      showToast(lang === 'fr' ? 'Cosmétique équipé !' : 'Cosmetic equipped!', 'good');
    } else {
      audio.wrong();
      showToast(lang === 'fr' ? 'Pas assez de pièces !' : 'Not enough coins!', 'bad');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-24">
      {/* Hero Profile Header */}
      <div className="gloss-card p-6 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 items-center">
        <div className="flex flex-col items-center gap-3">
          <CharacterAvatar
            id={heroGender === 'girl' ? 'hero-girl' : 'hero-boy'}
            mood="happy"
            size={146}
            shieldColor={shieldSwatch}
          />
          <div className="flex gap-2">
            {(['girl', 'boy'] as const).map((g) => (
              <button
                key={g}
                onClick={() => { audio.click(); setHeroGender(g); }}
                className="px-3.5 py-1.5 rounded-full text-xs font-extrabold"
                style={{
                  background: heroGender === g ? '#6D4AFF' : 'var(--bg-soft)',
                  color: heroGender === g ? '#fff' : 'var(--text-main)',
                }}
              >
                {g === 'girl' ? (lang === 'fr' ? 'Gardienne' : 'Girl') : (lang === 'fr' ? 'Gardien' : 'Boy')}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            value={heroName}
            onChange={(e) => setHeroName(e.target.value)}
            maxLength={20}
            className="text-2xl font-display font-bold bg-transparent border-b-2 border-[#6D4AFF44] outline-none w-full max-w-sm"
            style={{ color: 'var(--text-main)' }}
          />
          <div className="flex flex-wrap gap-2">
            <span className="pill-badge" style={{ background: '#FFF3D1', color: '#92400E' }}>
              <Coins size={14} /> {coins} {lang === 'fr' ? 'pièces (cosmétiques uniquement)' : 'coins (cosmetics only)'}
            </span>
            <span className="pill-badge" style={{ background: '#F0E4FF', color: '#6D4AFF' }}>
              <Zap size={14} /> {xp} XP · Nv.{1 + Math.floor(xp / 100)}
            </span>
          </div>

          <div className="p-4 rounded-2xl flex items-center justify-between flex-wrap gap-3" style={{ background: 'var(--bg-soft)' }}>
            <div>
              <div className="font-display font-bold text-sm flex items-center gap-1.5">
                <Gift size={16} color="#FF4F9A" />
                {lang === 'fr' ? 'Quête du jour : réponds à 5 questions' : 'Daily Quest: Answer 5 Questions'}
              </div>
              <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                {Math.min(dailyQuest.answered, dailyQuest.target)} / {dailyQuest.target}
              </div>
            </div>
            <button
              className="game-btn amber py-2 px-4 text-xs"
              disabled={dailyQuest.claimed || dailyQuest.answered < dailyQuest.target}
              onClick={() => {
                audio.chest();
                claimDailyQuest();
                showToast(lang === 'fr' ? '+80 pièces & +120 XP !' : '+80 coins & +120 XP!', 'good');
              }}
            >
              {dailyQuest.claimed
                ? lang === 'fr' ? 'Réclamée' : 'Claimed'
                : lang === 'fr' ? 'Réclamer (+80)' : 'Claim (+80)'}
            </button>
          </div>
        </div>
      </div>

      {/* Cosmetics Shop */}
      <div className="gloss-card p-6 space-y-4">
        <h3 className="text-xl font-display font-bold inline-flex items-center gap-2">
          <Sparkles size={20} color="#6D4AFF" />
          {lang === 'fr' ? 'Boutique cosmétique (aucun avantage pay-to-win)' : 'Cosmetics Shop (zero pay-to-win)'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {COSMETICS.map((item) => {
            const owned = ownedCosmetics.includes(item.id);
            const active =
              equipped.outfit === item.id || equipped.shield === item.id || equipped.cape === item.id;
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl flex items-center justify-between gap-3"
                style={{
                  background: 'var(--bg-soft)',
                  border: `2px solid ${active ? item.swatch : 'var(--border-card)'}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-xl shrink-0"
                    style={{ background: item.swatch, border: '2px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.12)' }}
                  />
                  <div>
                    <div className="font-bold text-xs">{item.name[lang]}</div>
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{item.desc[lang]}</div>
                  </div>
                </div>
                <button
                  className={`game-btn py-1.5 px-3 text-xs ${active ? 'success' : owned ? 'secondary' : ''}`}
                  onClick={() => handleCosmetic(item.category as 'outfit' | 'shield' | 'cape', item.id, item.price)}
                >
                  {active ? (lang === 'fr' ? 'Équipé' : 'On') : owned ? (lang === 'fr' ? 'Mettre' : 'Equip') : (
                    <span className="inline-flex items-center gap-1"><Coins size={12} /> {item.price}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Metallic Vector Badges & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="gloss-card p-6 space-y-3">
          <h3 className="text-xl font-display font-bold flex items-center gap-2">
            <Award color="#FFB020" />
            {lang === 'fr' ? `Badges (${badges.length}/${BADGES.length})` : `Badges (${badges.length}/${BADGES.length})`}
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {BADGES.map((b) => {
              const got = badges.includes(b.id);
              return (
                <div
                  key={b.id}
                  className="p-3 rounded-2xl flex items-center gap-2.5"
                  style={{
                    background: got ? `${b.color}1C` : 'var(--bg-soft)',
                    border: `1.5px solid ${got ? b.color : 'transparent'}`,
                  }}
                >
                  <BadgeEmblem id={b.id} color={b.color} unlocked={got} size={44} />
                  <div>
                    <div className="font-bold text-xs">{b.name[lang]}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{b.desc[lang]}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="gloss-card p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display font-bold flex items-center gap-2">
              <Trophy color="#EC4899" />
              {lang === 'fr' ? 'Classement local' : 'Local Leaderboard'}
            </h3>
            <button
              className="game-btn secondary py-1.5 px-3 text-xs"
              onClick={() => {
                saveLeaderboardScore();
                audio.correct();
                showToast(lang === 'fr' ? 'Score enregistré !' : 'Score saved!', 'good');
              }}
            >
              {lang === 'fr' ? 'Enregistrer' : 'Save Score'}
            </button>
          </div>
          <div className="space-y-2">
            {leaderboard.map((e, i) => (
              <div
                key={e.name}
                className="p-3 rounded-2xl flex items-center justify-between text-xs font-bold"
                style={{ background: e.name === heroName ? 'rgba(109,74,255,0.16)' : 'var(--bg-soft)' }}
              >
                <span>
                  #{i + 1} · {e.name}
                </span>
                <span className="font-mono inline-flex items-center gap-2">
                  <span>{e.xp} XP</span>
                  <span className="inline-flex items-center gap-0.5"><Star size={11} fill="#FACC15" color="#B45309" />{e.stars}</span>
                  <span>{e.accuracy}%</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
