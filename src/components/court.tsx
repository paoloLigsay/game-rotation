"use client";

import { Player } from "@/lib/rotation";

interface CourtProps {
  players: Player[];
  roundNumber: number;
  onCourtDone: () => void;
}

export function Court({ players, roundNumber, onCourtDone }: CourtProps) {
  return (
    <div className="rounded-2xl bg-card p-5 border border-lime/20">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text">On Court</h2>
        <span className="rounded-full bg-lime-muted px-3 py-1 text-sm font-bold text-lime">
          R{roundNumber}
        </span>
      </div>
      {players.length === 0 ? (
        <p className="text-sm text-muted">No players on court.</p>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {players.map((player) => (
              <li
                key={player.id}
                className="flex items-center justify-between rounded-xl bg-lime-muted px-4 py-3 text-sm font-medium text-white"
              >
                <span>{player.name}</span>
                <span className="text-xs opacity-60">({player.gamesPlayed})</span>
              </li>
            ))}
          </ul>
          <button
            onClick={onCourtDone}
            className="mt-3 w-full cursor-pointer rounded-xl bg-lime px-4 py-3 font-bold uppercase tracking-wider text-black transition-colors hover:bg-lime-dark active:scale-95"
          >
            Game Done
          </button>
        </>
      )}
    </div>
  );
}
