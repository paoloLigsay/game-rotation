# Game Rotation

A lightweight web app for managing pickleball court rotation. Ensures all players get roughly equal playing time when more than 4 players show up.

## The problem

In pickleball, a court holds 4 players. With 6, 8, or 10+ players, someone has to sit out. Without tracking, some players end up playing far more games than others.

## How it works

Each round, the 4 players with the fewest games played rotate onto the court. This naturally balances play counts over time, keeping the difference between any two players to 1-2 games.

All state lives in the browser for the duration of a session -- no accounts, no database.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Lint |
