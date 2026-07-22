'use client';

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { Character, GameState, GameMode, LeaderboardEntry } from '@/types/character';
import {
  shuffleArray,
  buildOptions,
  calculateFinalScore,
  calculateRank,
  saveLeaderboard,
  loadLeaderboard,
  savePokedexUnlocked,
  loadPokedexUnlocked,
  POINTS_CORRECT,
} from '@/lib/gameEngine';
import initialCharactersData from '@/data/characters.json';

// ─── Initial State ──────────────────────────────────────────────────────────

const initialState: GameState = {
  phase:             'home',
  gameMode:          'classic',
  showPresenterOptions: true,
  shuffledCharacters: [],
  currentIndex:      0,
  score:             0,
  correctCount:      0,
  selectedAnswer:    null,
  answerState:       'idle',
  timeLeft:          15,
  playerName:        'Trainer',
  leaderboard:       [],
  unlockedPokedex:   false,
  options:           [],
  soundEnabled:      true,
  musicEnabled:      true,
  volume:            0.8,
};

// ─── Actions ────────────────────────────────────────────────────────────────

type Action =
  | { type: 'START_GAME'; payload?: { mode?: GameMode; characterPool?: Character[] } }
  | { type: 'SET_GAME_MODE'; payload: GameMode }
  | { type: 'TOGGLE_PRESENTER_OPTIONS' }
  | { type: 'REVEAL_PRESENTER' }
  | { type: 'ANSWER'; payload: string }
  | { type: 'TICK' }
  | { type: 'TIMEOUT' }
  | { type: 'NEXT_ROUND' }
  | { type: 'GO_HOME' }
  | { type: 'GO_POKEDEX' }
  | { type: 'GO_SETTINGS' }
  | { type: 'GO_LEADERBOARD' }
  | { type: 'SET_PLAYER_NAME'; payload: string }
  | { type: 'SAVE_SCORE' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'TOGGLE_MUSIC' }
  | { type: 'HYDRATE' };

// ─── Reducer ────────────────────────────────────────────────────────────────

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'HYDRATE': {
      return {
        ...state,
        leaderboard:     loadLeaderboard(),
        unlockedPokedex: loadPokedexUnlocked(),
      };
    }

    case 'SET_GAME_MODE': {
      return { ...state, gameMode: action.payload };
    }

    case 'TOGGLE_PRESENTER_OPTIONS': {
      return { ...state, showPresenterOptions: !state.showPresenterOptions };
    }

    case 'REVEAL_PRESENTER': {
      if (state.phase !== 'question') return state;
      const current = state.shuffledCharacters[state.currentIndex];
      return {
        ...state,
        selectedAnswer: current ? current.pokemonName : null,
        answerState:    'correct',
        correctCount:   state.correctCount + 1,
        score:          state.score + POINTS_CORRECT,
        phase:          'reveal',
      };
    }

    case 'START_GAME': {
      const mode = action.payload?.mode ?? state.gameMode;
      const pool = action.payload?.characterPool && action.payload.characterPool.length > 0
        ? action.payload.characterPool
        : initialCharactersData as Character[];

      const shuffled = shuffleArray(pool);
      const first = shuffled[0];
      return {
        ...state,
        phase:             'question',
        gameMode:          mode,
        shuffledCharacters: shuffled,
        currentIndex:      0,
        score:             0,
        correctCount:      0,
        selectedAnswer:    null,
        answerState:       'idle',
        timeLeft:          15,
        options:           buildOptions(first, pool),
      };
    }

    case 'TICK': {
      if (state.phase !== 'question' || state.selectedAnswer !== null || state.gameMode === 'presenter') return state;
      const next = state.timeLeft - 1;
      return { ...state, timeLeft: next };
    }

    case 'TIMEOUT': {
      if (state.phase !== 'question' || state.gameMode === 'presenter') return state;
      return { ...state, answerState: 'timeout', phase: 'reveal', selectedAnswer: null };
    }

    case 'ANSWER': {
      if (state.phase !== 'question' || state.selectedAnswer !== null) return state;
      const current = state.shuffledCharacters[state.currentIndex];
      const isCorrect = action.payload === current.pokemonName;
      return {
        ...state,
        selectedAnswer: action.payload,
        answerState:    isCorrect ? 'correct' : 'wrong',
        score:          state.score + (isCorrect ? POINTS_CORRECT : 0),
        correctCount:   state.correctCount + (isCorrect ? 1 : 0),
        phase:          'reveal',
      };
    }

    case 'NEXT_ROUND': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.shuffledCharacters.length) {
        return { ...state, phase: 'results' };
      }
      const next = state.shuffledCharacters[nextIndex];
      return {
        ...state,
        phase:          'question',
        currentIndex:   nextIndex,
        selectedAnswer: null,
        answerState:    'idle',
        timeLeft:       15,
        options:        buildOptions(next, state.shuffledCharacters),
      };
    }

    case 'SAVE_SCORE': {
      const finalScore = calculateFinalScore(state.correctCount, state.shuffledCharacters.length);
      const rank = calculateRank(finalScore, state.shuffledCharacters.length);
      const entry: LeaderboardEntry = {
        name:    state.playerName,
        score:   finalScore,
        correct: state.correctCount,
        total:   state.shuffledCharacters.length,
        rank,
        date:    new Date().toLocaleDateString(),
      };
      const updated = [...state.leaderboard, entry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
      saveLeaderboard(updated);
      savePokedexUnlocked(true);
      return { ...state, leaderboard: updated, score: finalScore, unlockedPokedex: true };
    }

    case 'GO_HOME':        return { ...state, phase: 'home' };
    case 'GO_POKEDEX':     return { ...state, phase: 'pokedex' };
    case 'GO_SETTINGS':    return { ...state, phase: 'settings' };
    case 'GO_LEADERBOARD': return { ...state, phase: 'leaderboard' };

    case 'SET_PLAYER_NAME': return { ...state, playerName: action.payload };
    case 'SET_VOLUME':      return { ...state, volume: action.payload };
    case 'TOGGLE_SOUND':    return { ...state, soundEnabled: !state.soundEnabled };
    case 'TOGGLE_MUSIC':    return { ...state, musicEnabled: !state.musicEnabled };

    default: return state;
  }
}

// ─── Context ────────────────────────────────────────────────────────────────

interface GameContextValue {
  state:       GameState;
  dispatch:    React.Dispatch<Action>;
  allCharacters: Character[];
  currentCharacter: Character | null;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [allCharacters, setAllCharacters] = useState<Character[]>(initialCharactersData as Character[]);

  // Fetch real characters dynamic scan on mount
  useEffect(() => {
    dispatch({ type: 'HYDRATE' });
    fetch('/api/characters')
      .then((res) => res.json())
      .then((data: Character[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setAllCharacters(data);
        }
      })
      .catch((err) => console.warn('Using static characters.json fallback:', err));
  }, []);

  const currentCharacter =
    state.shuffledCharacters.length > 0
      ? state.shuffledCharacters[state.currentIndex]
      : null;

  return (
    <GameContext.Provider value={{ state, dispatch, allCharacters, currentCharacter }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
