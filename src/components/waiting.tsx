"use client";

import { Player } from "@/lib/rotation";

interface WaitingProps {
  players: Player[];
  pausedPlayers: Player[];
  onTogglePause: (id: string) => void;
  onRemovePlayer: (id: string) => void;
  canQueue: boolean;
  onQueuePlayers: () => void;
  onDragStart: (playerId: string) => void;
  onDragEnd: () => void;
}

export function Waiting({ players, pausedPlayers, onTogglePause, onRemovePlayer, canQueue, onQueuePlayers, onDragStart, onDragEnd }: WaitingProps) {
  return (
    <div className="rounded-2xl bg-card p-5 border border-border">
      <h2 className="mb-3 text-lg font-semibold text-text">Waiting</h2>
      {players.length === 0 && pausedPlayers.length === 0 ? (
        <p className="text-sm text-muted">No players waiting.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {players.map((player) => (
            <li
              key={player.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", player.id);
                e.dataTransfer.effectAllowed = "move";
                onDragStart(player.id);
              }}
              onDragEnd={onDragEnd}
              className="flex cursor-grab items-center justify-between rounded-xl bg-bg px-4 py-3 text-sm font-medium text-text active:cursor-grabbing"
            >
              <span>
                {player.name}{" "}
                <span className="text-xs text-muted">({player.gamesPlayed})</span>
              </span>
              <span className="flex items-center gap-1">
                <button
                  onClick={() => onTogglePause(player.id)}
                  className="cursor-pointer rounded-lg bg-sitting/20 px-2 py-1 text-xs text-muted transition-colors hover:bg-sitting/30"
                >
                  Pause
                </button>
                <button
                  onClick={() => onRemovePlayer(player.id)}
                  className="cursor-pointer rounded-lg px-2 py-1 text-xs text-muted transition-colors hover:text-red-500"
                  aria-label={`Remove ${player.name}`}
                >
                  &times;
                </button>
              </span>
            </li>
          ))}
          {pausedPlayers.map((player) => (
            <li
              key={player.id}
              className="flex items-center justify-between rounded-xl bg-sitting/10 px-4 py-3 text-sm font-medium text-sitting"
            >
              <span>
                {player.name}{" "}
                <span className="text-xs opacity-70">({player.gamesPlayed})</span>
                <span className="ml-2 text-xs">paused</span>
              </span>
              <button
                onClick={() => onTogglePause(player.id)}
                className="cursor-pointer rounded-lg bg-lime-muted px-2 py-1 text-xs text-lime transition-colors hover:bg-lime/20"
              >
                Resume
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        onClick={onQueuePlayers}
        disabled={!canQueue}
        className="mt-3 w-full cursor-pointer rounded-xl border border-border bg-bg px-4 py-3 font-semibold text-text transition-colors hover:bg-card-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
      >
        {canQueue ? "Queue Players" : players.length < 4 ? `Need ${4 - players.length} more waiting` : "Queue full"}
      </button>
    </div>
  );
}
