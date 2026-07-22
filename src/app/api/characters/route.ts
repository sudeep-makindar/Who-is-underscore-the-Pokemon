import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Character, PokemonType } from '@/types/character';
import charactersData from '@/data/characters.json';

const POKEMON_TYPES: PokemonType[] = [
  'Fire', 'Water', 'Grass', 'Electric', 'Psychic', 'Ice',
  'Fighting', 'Poison', 'Ground', 'Flying', 'Bug', 'Rock',
  'Ghost', 'Dragon', 'Dark', 'Steel', 'Normal', 'Fairy'
];

const SIGNATURE_MOVES = [
  'Vibe Thunder', 'Assignment Blaze', 'Snack Attack', 'Chill Slam',
  'Glacial Surge', 'Oceanic Tsunami', 'Phoenix Flare', 'Cosmic Aura',
  'Dragon Cram', 'Aqua Surge', 'Shadow Strike', 'Charm Barrage'
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export async function GET() {
  try {
    const dirPath = path.join(process.cwd(), 'public', 'characters');
    if (!fs.existsSync(dirPath)) {
      return NextResponse.json(charactersData);
    }

    const files = fs.readdirSync(dirPath);
    const validExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

    const imageFiles = files.filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return validExtensions.includes(ext) && file.toLowerCase() !== 'placeholder.png';
    });

    if (imageFiles.length === 0) {
      return NextResponse.json(charactersData);
    }

    // Map of known static metadata
    const staticMap = new Map<string, Character>();
    (charactersData as Character[]).forEach((c) => {
      staticMap.set(c.id.toLowerCase(), c);
      staticMap.set(c.pokemonName.toLowerCase(), c);
    });

    const dynamicCharacters: Character[] = imageFiles.map((file) => {
      const ext = path.extname(file);
      const filenameWithoutExt = path.basename(file, ext).trim();
      const cleanId = filenameWithoutExt.toLowerCase();

      const existing = staticMap.get(cleanId);
      if (existing) {
        return {
          ...existing,
          image: `/characters/${file}`,
        };
      }

      const pokemonName = filenameWithoutExt.charAt(0).toUpperCase() + filenameWithoutExt.slice(1);
      const hash = hashString(cleanId);
      const type = POKEMON_TYPES[hash % POKEMON_TYPES.length];
      const move = SIGNATURE_MOVES[hash % SIGNATURE_MOVES.length];

      return {
        id: cleanId,
        name: pokemonName,
        pokemonName: pokemonName,
        image: `/characters/${file}`,
        type,
        move,
        description: `Custom friend character based on ${file}.`,
      };
    });

    return NextResponse.json(dynamicCharacters);
  } catch (error) {
    console.error('Error scanning characters folder:', error);
    return NextResponse.json(charactersData);
  }
}
