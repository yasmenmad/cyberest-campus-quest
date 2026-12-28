import React from 'react';

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const colors = ['#6D4AFF', '#FF4F9A', '#FFB020', '#16C784', '#22C1F5', '#A855F7'];
  return (
    <div aria-hidden="true">
      {Array.from({ length: 42 }).map((_, i) => (
        <i
          key={i}
          className="confetti-piece"
          style={{
            left: `${(i * 19.3) % 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${(i % 10) * 0.11}s`,
            animationDuration: `${2.2 + (i % 5) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
};
