import { Rank, getRankColor, getRankIcon } from '@/lib/gameEngine';

interface RankBadgeProps {
  rank: Rank;
  score: number;
}

export default function RankBadge({ rank, score }: RankBadgeProps) {
  const color = getRankColor(rank);
  const icon  = getRankIcon(rank);

  return (
    <div
      className="relative flex flex-col items-center gap-2 px-8 py-5 rounded-2xl"
      style={{
        background: `linear-gradient(135deg, ${color}18 0%, ${color}08 100%)`,
        border:     `2px solid ${color}44`,
        boxShadow:  `0 0 40px ${color}30, inset 0 1px 0 rgba(255,255,255,0.08)`,
      }}
    >
      <span className="text-5xl" role="img" aria-label={rank}>{icon}</span>
      <div
        className="font-pixel text-sm text-center leading-relaxed"
        style={{ color }}
      >
        {rank}
      </div>
      <div className="text-3xl font-display font-black text-white">
        {score} <span className="text-lg font-normal opacity-60">pts</span>
      </div>
    </div>
  );
}
