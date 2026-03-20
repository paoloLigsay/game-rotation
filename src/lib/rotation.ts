export interface Player {
  id: string;
  name: string;
  gamesPlayed: number;
  paused: boolean;
}

export function createPlayer(name: string): Player {
  return {
    id: crypto.randomUUID(),
    name,
    gamesPlayed: 0,
    paused: false,
  };
}

export function pickNextFour(
  players: Player[],
  excludeIds: Set<string>
): string[] {
  const eligible = players.filter((p) => !p.paused && !excludeIds.has(p.id));

  const grouped = Map.groupBy(eligible, (p) => p.gamesPlayed);
  const sorted = [...grouped.keys()]
    .sort((a, b) => a - b)
    .flatMap((key) => shuffle(grouped.get(key)!));

  return sorted.slice(0, 4).map((p) => p.id);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function incrementGames(
  players: Player[],
  ids: Set<string>
): Player[] {
  return players.map((p) =>
    ids.has(p.id) ? { ...p, gamesPlayed: p.gamesPlayed + 1 } : p
  );
}

export function getWaiting(
  players: Player[],
  inGameIds: Set<string>,
  queuedIds: Set<string>
): Player[] {
  return players
    .filter((p) => !inGameIds.has(p.id) && !queuedIds.has(p.id) && !p.paused)
    .sort((a, b) => a.gamesPlayed - b.gamesPlayed);
}

export function getPaused(players: Player[]): Player[] {
  return players.filter((p) => p.paused);
}

export function getPlayersByIds(
  players: Player[],
  ids: string[]
): Player[] {
  const idSet = new Set(ids);
  return players.filter((p) => idSet.has(p.id));
}
