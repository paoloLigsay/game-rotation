"use client";

import { Player } from "@/lib/rotation";

interface PlayerListProps {
  players: Player[];
  onCourtIds: Set<string>;
  onRemove?: (id: string) => void;
  onTogglePause?: (id: string) => void;
  showPause: boolean;
}

export function PlayerList({
  players,
  onCourtIds,
  onRemove,
  onTogglePause,
  showPause,
}: PlayerListProps) {
  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold text-text">
        Players ({players.length})
      </h2>
      {players.length === 0 ? (
        <p className="text-sm text-muted">No players added yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {players.map((player) => {
            const isOnCourt = onCourtIds.has(player.id);

            return (
              <li
                key={player.id}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${
                  player.paused
                    ? "bg-sitting/10 text-sitting"
                    : isOnCourt
                      ? "bg-court-green/10 text-court-green"
                      : "bg-bg text-text"
                }`}
              >
                <span>
                  {player.name}{" "}
                  <span className="text-xs opacity-70">
                    ({player.gamesPlayed})
                  </span>
                  {player.paused && (
                    <span className="ml-2 text-xs text-sitting">paused</span>
                  )}
                  {isOnCourt && !player.paused && (
                    <span className="ml-2 text-xs text-court-green">
                      on court
                    </span>
                  )}
                </span>

                <span className="flex items-center gap-2">
                  {showPause && onTogglePause && !isOnCourt && (
                    <button
                      onClick={() => onTogglePause(player.id)}
                      className={`cursor-pointer rounded-lg px-2 py-1 text-xs transition-colors ${
                        player.paused
                          ? "bg-court-blue/10 text-court-blue hover:bg-court-blue/20"
                          : "bg-sitting/10 text-sitting hover:bg-sitting/20"
                      }`}
                    >
                      {player.paused ? "Resume" : "Pause"}
                    </button>
                  )}
                  {onRemove && !showPause && (
                    <button
                      onClick={() => onRemove(player.id)}
                      className="cursor-pointer text-muted hover:text-red-500 transition-colors"
                      aria-label={`Remove ${player.name}`}
                    >
                      &times;
                    </button>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
