"use client";

import { useRef, useState } from "react";
import { Player } from "@/lib/rotation";

interface QueueProps {
  players: Player[];
  canStart: boolean;
  onStartGame: () => void;
  draggedPlayerId: string | null;
  onDropSwap: (waitingId: string, queuedId: string) => void;
}

export function Queue({ players, canStart, onStartGame, draggedPlayerId, onDropSwap }: QueueProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const enterCounters = useRef<Map<string, number>>(new Map());
  const isDragging = draggedPlayerId !== null;

  function handleDragOver(e: React.DragEvent) {
    if (!isDragging) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }

  function handleDragEnter(playerId: string) {
    if (!isDragging) return;
    const count = (enterCounters.current.get(playerId) ?? 0) + 1;
    enterCounters.current.set(playerId, count);
    setHoveredId(playerId);
  }

  function handleDragLeave(playerId: string) {
    const count = (enterCounters.current.get(playerId) ?? 0) - 1;
    enterCounters.current.set(playerId, count);
    if (count <= 0) {
      enterCounters.current.delete(playerId);
      if (hoveredId === playerId) setHoveredId(null);
    }
  }

  function handleDrop(e: React.DragEvent, queuedId: string) {
    e.preventDefault();
    const waitingId = e.dataTransfer.getData("text/plain");
    if (waitingId && queuedId) {
      onDropSwap(waitingId, queuedId);
    }
    enterCounters.current.clear();
    setHoveredId(null);
  }

  return (
    <div className="rounded-2xl bg-card p-5 border border-violet/20">
      <h2 className="mb-3 text-lg font-semibold text-text">Queued</h2>
      {players.length === 0 ? (
        <p className="text-sm text-muted">No players queued.</p>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {players.map((player) => {
              const isHovered = hoveredId === player.id;

              return (
                <li
                  key={player.id}
                  onDragOver={handleDragOver}
                  onDragEnter={() => handleDragEnter(player.id)}
                  onDragLeave={() => handleDragLeave(player.id)}
                  onDrop={(e) => handleDrop(e, player.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150 ${
                    isHovered
                      ? "bg-lime/30 text-lime ring-2 ring-lime scale-[1.03]"
                      : "bg-violet-muted text-white"
                  }`}
                >
                  <span>{isHovered ? `Swap → ${player.name}` : player.name}</span>
                  <span className="text-xs opacity-60">({player.gamesPlayed})</span>
                </li>
              );
            })}
          </ul>
          <button
            onClick={onStartGame}
            disabled={!canStart}
            className="mt-3 w-full cursor-pointer rounded-xl bg-violet px-4 py-3 font-bold uppercase tracking-wider text-white transition-colors hover:bg-violet/80 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Start Game
          </button>
        </>
      )}
    </div>
  );
}
