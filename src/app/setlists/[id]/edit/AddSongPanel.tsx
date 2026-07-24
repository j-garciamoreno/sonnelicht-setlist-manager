"use client";

import { useMemo, useState, useTransition } from "react";
import type { Song } from "@/lib/data";
import { formatDuration } from "@/lib/format";
import { addSongAction } from "@/app/actions";

export default function AddSongPanel({
  setlistId,
  availableSongs,
}: {
  setlistId: number;
  availableSongs: Song[];
}) {
  const [search, setSearch] = useState("");
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return availableSongs;
    return availableSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.album.toLowerCase().includes(term)
    );
  }, [search, availableSongs]);

  function handleAdd(songId: number) {
    setAddedIds((prev) => new Set(prev).add(songId));
    startTransition(async () => {
      await addSongAction(setlistId, songId);
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Buscar canción o álbum..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none focus:border-red-600"
      />
      <ul className="flex max-h-[32rem] flex-col gap-1 overflow-y-auto">
        {filtered.map((song) => {
          const added = addedIds.has(song.id);
          return (
            <li
              key={song.id}
              className="flex items-center justify-between gap-3 rounded border border-neutral-800 px-3 py-2 text-sm"
            >
              <div>
                <p className="font-medium">{song.title}</p>
                <p className="text-xs text-neutral-500">
                  {song.album} · {formatDuration(song.durationSeconds)}
                </p>
              </div>
              <button
                onClick={() => handleAdd(song.id)}
                disabled={added}
                className="rounded bg-red-700 px-3 py-1 text-xs font-semibold hover:bg-red-600 disabled:cursor-not-allowed disabled:bg-neutral-700"
              >
                {added ? "Agregada" : "Agregar"}
              </button>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <p className="p-4 text-center text-sm text-neutral-500">
            No se encontraron canciones{search ? ` para "${search}"` : ""}.
          </p>
        )}
      </ul>
    </div>
  );
}
