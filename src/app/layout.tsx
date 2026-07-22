import type { Metadata } from 'next';
import './globals.css';
import { GameProvider } from '@/store/GameContext';

export const metadata: Metadata = {
  title: "Who's That Pokémon? — Friend Edition",
  description:
    "A nostalgic Pokémon-inspired quiz game featuring custom characters based on your friends. Guess the silhouette!",
  keywords: ['pokemon', 'quiz', 'game', 'whos that pokemon', 'friends'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-poke-dark text-white font-body antialiased">
        <GameProvider>
          {children}
        </GameProvider>
      </body>
    </html>
  );
}
