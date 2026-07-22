import { Character, LeaderboardEntry, PokemonType } from '@/types/character';

// Fisher-Yates shuffle
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Pick n wrong options from the character pool
export function getWrongOptions(
  correct: Character,
  all: Character[],
  count = 3
): Character[] {
  const pool = all.filter((c) => c.id !== correct.id);
  return shuffleArray(pool).slice(0, count);
}

const DISTRACTOR_NAMES = [
  'Rainachu', 'Eshazard', 'Jefreypuff', 'Tahilax', 'Pikachu',
  'Charizard', 'Gengar', 'Snorlax', 'Eevee', 'Mewtwo', 'Lucario', 'Blastoise'
];

// Build 4 shuffled options (1 correct + wrong options)
export function buildOptions(correct: Character, all: Character[]): string[] {
  const wrong = getWrongOptions(correct, all);
  let optionNames = [correct.pokemonName, ...wrong.map((c) => c.pokemonName)];
  
  // Fill distractors if fewer than 4 total characters in folder
  if (optionNames.length < 4) {
    const distractors = DISTRACTOR_NAMES.filter((n) => !optionNames.includes(n));
    const needed = 4 - optionNames.length;
    optionNames = [...optionNames, ...shuffleArray(distractors).slice(0, needed)];
  }

  return shuffleArray(optionNames);
}

// Points per correct answer
export const POINTS_CORRECT = 10;
// Bonus for finishing all rounds
export const POINTS_FINISH_BONUS = 50;

export function calculateFinalScore(correctCount: number, total: number): number {
  const base = correctCount * POINTS_CORRECT;
  // Award finish bonus only if player answered all questions
  return base + POINTS_FINISH_BONUS;
}

export type Rank = 'Beginner Trainer' | 'Gym Challenger' | 'Elite Four Member' | 'Pokémon Master';

export function calculateRank(score: number, total: number): Rank {
  const maxScore = total * POINTS_CORRECT + POINTS_FINISH_BONUS;
  const pct = score / maxScore;
  if (pct >= 0.9) return 'Pokémon Master';
  if (pct >= 0.65) return 'Elite Four Member';
  if (pct >= 0.35) return 'Gym Challenger';
  return 'Beginner Trainer';
}

export function getRankColor(rank: Rank): string {
  switch (rank) {
    case 'Pokémon Master':   return '#FFD700';
    case 'Elite Four Member': return '#9D4EDD';
    case 'Gym Challenger':   return '#4CC9F0';
    default:                  return '#6B7280';
  }
}

export function getRankIcon(rank: Rank): string {
  switch (rank) {
    case 'Pokémon Master':   return '👑';
    case 'Elite Four Member': return '💎';
    case 'Gym Challenger':   return '🏅';
    default:                  return '🎮';
  }
}

export function getAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getTypeColor(type: PokemonType): string {
  const colors: Record<PokemonType, string> = {
    Fire:     '#FF6B35',
    Water:    '#4CC9F0',
    Grass:    '#2DC653',
    Electric: '#FFD700',
    Psychic:  '#FF006E',
    Ice:      '#90E0EF',
    Fighting: '#E63946',
    Poison:   '#9D4EDD',
    Ground:   '#C77DFF',
    Flying:   '#74B3CE',
    Bug:      '#80B918',
    Rock:     '#A8763E',
    Ghost:    '#4A0080',
    Dragon:   '#3A0CA3',
    Dark:     '#1D1B26',
    Steel:    '#778DA9',
    Normal:   '#ADB5BD',
    Fairy:    '#FF85A1',
  };
  return colors[type] ?? '#ADB5BD';
}

export function saveLeaderboard(entries: LeaderboardEntry[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('wtp_leaderboard', JSON.stringify(entries));
}

export function loadLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem('wtp_leaderboard');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function savePokedexUnlocked(val: boolean): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('wtp_pokedex', val ? '1' : '0');
}

export function loadPokedexUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('wtp_pokedex') === '1';
}
