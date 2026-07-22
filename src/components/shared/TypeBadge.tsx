import { PokemonType } from '@/types/character';
import { getTypeColor } from '@/lib/gameEngine';

interface TypeBadgeProps {
  type: PokemonType;
  size?: 'sm' | 'md' | 'lg';
}

const TYPE_ICONS: Partial<Record<PokemonType, string>> = {
  Fire:     '🔥',
  Water:    '💧',
  Grass:    '🌿',
  Electric: '⚡',
  Psychic:  '🔮',
  Ice:      '❄️',
  Fighting: '👊',
  Poison:   '☠️',
  Ground:   '🌍',
  Flying:   '🌪️',
  Bug:      '🐛',
  Rock:     '🪨',
  Ghost:    '👻',
  Dragon:   '🐉',
  Dark:     '🌑',
  Steel:    '⚙️',
  Normal:   '⭐',
  Fairy:    '✨',
};

export default function TypeBadge({ type, size = 'md' }: TypeBadgeProps) {
  const color = getTypeColor(type);
  const icon  = TYPE_ICONS[type] ?? '⭐';

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-display font-bold uppercase tracking-wide ${sizeClasses[size]}`}
      style={{
        background: `${color}22`,
        border:     `1px solid ${color}55`,
        color,
        boxShadow:  `0 0 10px ${color}33`,
      }}
    >
      <span>{icon}</span>
      <span>{type}</span>
    </span>
  );
}
