export interface Character {
  id: string;
  name: string;
  pokemonName: string;
  image: string;
  type: PokemonType;
  move: string;
  description: string;
}

export type PokemonType =
  | 'Fire'
  | 'Water'
  | 'Grass'
  | 'Electric'
  | 'Psychic'
  | 'Ice'
  | 'Fighting'
  | 'Poison'
  | 'Ground'
  | 'Flying'
  | 'Bug'
  | 'Rock'
  | 'Ghost'
  | 'Dragon'
  | 'Dark'
  | 'Steel'
  | 'Normal'
  | 'Fairy';

export interface LeaderboardEntry {
  name: string;
  score: number;
  correct: number;
  total: number;
  rank: string;
  date: string;
}

export type GamePhase = 'home' | 'question' | 'reveal' | 'results' | 'pokedex' | 'settings' | 'leaderboard';

export type GameMode = 'classic' | 'presenter';

export type AnswerState = 'idle' | 'correct' | 'wrong' | 'timeout';

export interface GameState {
  phase: GamePhase;
  gameMode: GameMode;
  showPresenterOptions: boolean;
  shuffledCharacters: Character[];
  currentIndex: number;
  score: number;
  correctCount: number;
  selectedAnswer: string | null;
  answerState: AnswerState;
  timeLeft: number;
  playerName: string;
  leaderboard: LeaderboardEntry[];
  unlockedPokedex: boolean;
  options: string[];
  soundEnabled: boolean;
  musicEnabled: boolean;
  volume: number;
}
