import React from 'react';
import { ISLANDS } from '../../data/curriculum';
import { useGameStore } from '../../store/useGameStore';
import { Activity, AlertCircle, Clock, Flame, Target, TrendingUp } from 'lucide-react';

export const DashboardScreen: React.FC = () => {
  const { lang, bkt, elo, streak, bestStreak, totalAnswered, totalCorrect, totalSeconds, getDueQuestionIds, openIsland, isIslandUnlocked } =
    useGameStore();

  const accuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const dueCount = getDueQuestionIds().length;

  // Radar SVG geometry (real BKT mastery pL!)
  const cx = 170;
  const cy = 155;
  const R = 104;
  const pts = ISLANDS.map((isl, i) => {
    const angle = (Math.PI * 2 * i) / ISLANDS.length - Math.PI / 2;
    const val = bkt[isl.id]?.pL ?? 0.25;
    return {
      isl,
      val,
      x: cx + Math.cos(angle) * R * val,
      y: cy + Math.sin(angle) * R * val,
      lx: cx + Math.cos(angle) * (R + 28),
      ly: cy + Math.sin(angle) * (R + 28),
      ox: cx + Math.cos(angle) * R,
      oy: cy + Math.sin(angle) * R,
    };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const confused = ISLANDS.filter((isl) => {
    const st = bkt[isl.id];
    return st && st.attempts >= 2 && (st.pL < 0.55 || st.highConfErrors > 0);
  });

  const nextMission = ISLANDS.filter((i) => isIslandUnlocked(i.id)).sort(
    (a, b) => (bkt[a.id]?.pL ?? 0.25) - (bkt[b.id]?.pL ?? 0.25)
  )[0];

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-24">
      <div className="text-center space-y-1">
        <h2 className="text-3xl font-display font-bold">
          {lang === 'fr' ? 'Tableau de bord (données réelles mesurées)' : 'Mastery Dashboard (Real Measured Data)'}
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {lang === 'fr'
            ? 'Bayesian Knowledge Tracing (BKT) · Elo adaptatif · ts-fsrs (voir MODEL.md)'
            : 'Bayesian Knowledge Tracing (BKT) · Adaptive Elo · ts-fsrs (see MODEL.md)'}
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="gloss-card p-4 text-center">
          <Target size={22} color="#16C784" className="mx-auto mb-1" />
          <div className="text-2xl font-display font-bold">{totalAnswered ? `${accuracy}%` : '—'}</div>
          <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr' ? `Précision (${totalCorrect}/${totalAnswered})` : `Accuracy (${totalCorrect}/${totalAnswered})`}
          </div>
        </div>
        <div className="gloss-card p-4 text-center">
          <Flame size={22} color="#FF5D7A" className="mx-auto mb-1" />
          <div className="text-2xl font-display font-bold">{streak} / {bestStreak}</div>
          <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr' ? 'Série / Record' : 'Streak / Best'}
          </div>
        </div>
        <div className="gloss-card p-4 text-center">
          <TrendingUp size={22} color="#6D4AFF" className="mx-auto mb-1" />
          <div className="text-2xl font-display font-bold">{elo}</div>
          <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr' ? 'Score Elo adaptatif' : 'Adaptive Elo'}
          </div>
        </div>
        <div className="gloss-card p-4 text-center">
          <Clock size={22} color="#22C1F5" className="mx-auto mb-1" />
          <div className="text-2xl font-display font-bold">{mins}m {secs}s</div>
          <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            {lang === 'fr' ? 'Temps actif' : 'Active Time'}
          </div>
        </div>
      </div>

      {/* Radar + Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="gloss-card p-5 flex flex-col items-center">
          <h3 className="font-display font-bold text-lg mb-2 flex items-center gap-2">
            <Activity size={18} color="#6D4AFF" />
            {lang === 'fr' ? 'Radar de maîtrise BKT' : 'BKT Mastery Radar'}
          </h3>
          <svg viewBox="0 0 340 310" className="w-full max-w-[340px]">
            {[0.25, 0.5, 0.75, 1].map((r) => (
              <polygon
                key={r}
                points={ISLANDS.map((_, i) => {
                  const a = (Math.PI * 2 * i) / ISLANDS.length - Math.PI / 2;
                  return `${(cx + Math.cos(a) * R * r).toFixed(1)},${(cy + Math.sin(a) * R * r).toFixed(1)}`;
                }).join(' ')}
                fill="none"
                stroke="rgba(109,74,255,0.22)"
                strokeWidth="1.2"
              />
            ))}
            {pts.map((p) => (
              <line key={p.isl.id} x1={cx} y1={cy} x2={p.ox} y2={p.oy} stroke="rgba(109,74,255,0.18)" strokeWidth="1" />
            ))}
            <polygon points={poly} fill="rgba(109,74,255,0.3)" stroke="#6D4AFF" strokeWidth="3" />
            {pts.map((p) => (
              <g key={p.isl.id}>
                <circle cx={p.x} cy={p.y} r="5" fill={p.isl.color} stroke="#fff" strokeWidth="2" />
                <text x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="800" fill="currentColor">
                  Î{p.isl.number} ({Math.round(p.val * 100)}%)
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="space-y-4">
          {/* Next Mission Card */}
          {nextMission && (
            <div className="gloss-card p-5 space-y-3">
              <span className="pill-badge text-xs inline-flex items-center gap-1" style={{ background: '#F0E4FF', color: '#6D4AFF' }}>
                <Target size={13} /> {lang === 'fr' ? 'Prochaine mission recommandée' : 'Recommended Next Mission'}
              </span>
              <h3 className="text-xl font-display font-bold">{nextMission.name[lang]}</h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {nextMission.topics[lang]} · {lang === 'fr' ? `Maîtrise estimée : ${Math.round((bkt[nextMission.id]?.pL ?? 0.25) * 100)}%` : `Estimated mastery: ${Math.round((bkt[nextMission.id]?.pL ?? 0.25) * 100)}%`}
              </p>
              <button className="game-btn" onClick={() => openIsland(nextMission.id)}>
                {lang === 'fr' ? 'Y aller maintenant →' : 'Launch Island →'}
              </button>
            </div>
          )}

          {/* Blind Spots / Confused Concepts */}
          <div className="gloss-card p-5 space-y-3">
            <h3 className="font-display font-bold text-base flex items-center gap-2">
              <AlertCircle size={18} color="#FF4D6A" />
              {lang === 'fr' ? `Points à renforcer (${dueCount} à revoir)` : `Confused Concepts (${dueCount} due)`}
            </h3>
            {confused.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {totalAnswered === 0
                  ? lang === 'fr'
                    ? 'Joue quelques combats pour mesurer tes vraies forces et faiblesses !'
                    : 'Play a few battles to measure your real strengths and blind spots!'
                  : lang === 'fr'
                  ? 'Aucun concept critique détecté pour l’instant. Bravo !'
                  : 'No critical weak spots detected yet. Great job!'}
              </p>
            ) : (
              <div className="space-y-2">
                {confused.map((c) => (
                  <div key={c.id} className="p-3 rounded-2xl flex items-center justify-between text-xs font-bold" style={{ background: 'rgba(255,77,106,0.12)' }}>
                    <span>{c.name[lang]} ({Math.round((bkt[c.id]?.pL ?? 0) * 100)}%)</span>
                    <button className="underline" style={{ color: '#FF4D6A' }} onClick={() => openIsland(c.id)}>
                      {lang === 'fr' ? 'Réviser' : 'Review'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
