# Who's That Pokémon? — Friend Edition

A Pokémon-inspired "Who's That Pokémon?" quiz game built with Next.js 14, featuring custom characters based on your friends.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Adding Characters

Edit `src/data/characters.json`. Each entry looks like:

```json
{
  "id": "eshazard",
  "name": "Eshaan",
  "pokemonName": "Eshazard",
  "image": "/characters/eshazard.png",
  "type": "Fire",
  "move": "Assignment Blaze",
  "description": "Rarely seen outside study sessions."
}
```

Then drop the image into `public/characters/eshazard.png`. **That's it — no code changes needed.**

---

## Adding Audio

Drop files into `public/audio/`:

| File | Purpose |
|---|---|
| `bgm.mp3` | Looping background music |
| `click.mp3` | Button click |
| `correct.mp3` | Correct answer |
| `wrong.mp3` | Wrong answer |
| `reveal.mp3` | Character reveal |
| `countdown.mp3` | Last 5 seconds tick |
| `victory.mp3` | End screen fanfare |

The game works without audio files — they just silently fail.

---

## Pokémon Types Available

Fire, Water, Grass, Electric, Psychic, Ice, Fighting, Poison, Ground, Flying, Bug, Rock, Ghost, Dragon, Dark, Steel, Normal, Fairy

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — animations
- **Howler.js** — audio

---

## Scoring

- Correct answer: **+10 pts**
- Wrong answer: **0 pts**
- Finish bonus: **+50 pts**

## Ranks

| Score % | Rank |
|---|---|
| 90%+ | Pokémon Master 👑 |
| 65-89% | Elite Four Member 💎 |
| 35-64% | Gym Challenger 🏅 |
| 0-34% | Beginner Trainer 🎮 |
