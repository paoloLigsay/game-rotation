"use client";

import { useMemo, useState } from "react";
import {
  Player,
  createPlayer,
  pickNextFour,
  incrementGames,
  getWaiting,
  getPaused,
  getPlayersByIds,
} from "@/lib/rotation";
import { Court } from "@/components/court";
import { Queue } from "@/components/queue";
import { Waiting } from "@/components/waiting";

type Phase = "landing" | "playing";

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [nameInput, setNameInput] = useState("");
  const [phase, setPhase] = useState<Phase>("landing");
  const [roundNumber, setRoundNumber] = useState(0);
  const [inGameIds, setInGameIds] = useState<string[]>([]);
  const [queuedIds, setQueuedIds] = useState<string[]>([]);
  const [draggedPlayerId, setDraggedPlayerId] = useState<string | null>(null);

  const inGameSet = useMemo(() => new Set(inGameIds), [inGameIds]);
  const queuedSet = useMemo(() => new Set(queuedIds), [queuedIds]);

  function addPlayer() {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setPlayers((prev) => [...prev, createPlayer(trimmed)]);
    setNameInput("");
  }

  function removePlayer(id: string) {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  }

  function togglePause(id: string) {
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, paused: !p.paused } : p))
    );
  }

  function courtDone() {
    const updated = incrementGames(players, inGameSet);
    setPlayers(updated);
    setInGameIds([]);
  }

  function queuePlayers() {
    const excludeIds = new Set(inGameIds);
    const next = pickNextFour(players, excludeIds);
    setQueuedIds(next);
  }

  function startGame() {
    setInGameIds(queuedIds);
    setQueuedIds([]);
    setRoundNumber((r) => r + 1);
  }

  function swapWithQueued(waitingId: string, queuedId: string) {
    setQueuedIds((prev) => prev.map((id) => (id === queuedId ? waitingId : id)));
  }

  function resetSession() {
    setPlayers([]);
    setInGameIds([]);
    setQueuedIds([]);
    setRoundNumber(0);
    setPhase("landing");
  }

  const inGamePlayers = getPlayersByIds(players, inGameIds);
  const queuedPlayers = getPlayersByIds(players, queuedIds);
  const waiting = getWaiting(players, inGameSet, queuedSet);
  const paused = getPaused(players);

  if (phase === "landing") {
    return (
      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[clamp(3rem,12vw,7rem)] font-black uppercase leading-none tracking-tighter text-text">
              Serve
            </span>
            <span className="text-[clamp(3rem,12vw,7rem)] font-black uppercase leading-none tracking-tighter text-lime">
              Dink
            </span>
            <span className="text-[clamp(3rem,12vw,7rem)] font-black uppercase leading-none tracking-tighter text-text">
              Smash
            </span>
          </div>

          <p className="max-w-sm text-lg text-muted">
            Fair court rotation for your pickleball crew.
            Everyone plays. No one sits too long.
          </p>

          <button
            onClick={() => setPhase("playing")}
            className="cursor-pointer rounded-2xl bg-lime px-10 py-4 text-lg font-bold uppercase tracking-wider text-black transition-all hover:bg-lime-dark hover:scale-105 active:scale-95"
          >
            Start Game
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 p-5">
      <div className="flex items-center justify-between">
        <button
          onClick={resetSession}
          className="cursor-pointer text-sm text-muted transition-colors hover:text-text"
        >
          &larr; End Session
        </button>
        <h1 className="text-sm font-bold uppercase tracking-widest text-muted">
          {roundNumber > 0 ? `Round ${roundNumber}` : "Add Players"}
        </h1>
        <div className="w-24" />
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
          placeholder="Player name"
          className="flex-1 rounded-xl border border-border bg-card px-4 py-3 text-text placeholder:text-muted focus:border-lime/50 focus:outline-none focus:ring-2 focus:ring-lime/20"
        />
        <button
          onClick={addPlayer}
          className="cursor-pointer rounded-xl bg-lime px-5 py-3 font-bold text-black transition-colors hover:bg-lime-dark active:scale-95"
        >
          Add
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Waiting
          players={waiting}
          pausedPlayers={paused}
          onTogglePause={togglePause}
          onRemovePlayer={removePlayer}
          canQueue={waiting.length >= 4 && queuedIds.length === 0}
          onQueuePlayers={queuePlayers}
          onDragStart={setDraggedPlayerId}
          onDragEnd={() => setDraggedPlayerId(null)}
        />
        <Queue
          players={queuedPlayers}
          canStart={queuedIds.length > 0 && inGameIds.length === 0}
          onStartGame={startGame}
          draggedPlayerId={draggedPlayerId}
          onDropSwap={swapWithQueued}
        />
        <Court
          players={inGamePlayers}
          roundNumber={roundNumber}
          onCourtDone={courtDone}
        />
      </div>
    </main>
  );
}
