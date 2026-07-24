"use client";

import { useState, useTransition } from "react";
import type { Setlist } from "@/lib/data";
import { formatEventDate } from "@/lib/format";
import { deleteSetlistAction, updateSetlistDetailsAction } from "@/app/actions";

export default function EditHeader({ setlist }: { setlist: Setlist }) {
  const [editing, setEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await updateSetlistDetailsAction(setlist.id, formData);
      setEditing(false);
    });
  }

  function handleDelete() {
    if (
      !confirm(
        `¿Eliminar el repertorio de "${setlist.venueName}"? Esta acción no se puede deshacer.`
      )
    ) {
      return;
    }
    startTransition(async () => {
      await deleteSetlistAction(setlist.id);
    });
  }

  if (editing) {
    return (
      <form
        onSubmit={handleSave}
        className="flex flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-end"
      >
        <label className="flex-1 text-sm">
          <span className="mb-1 block text-neutral-400">Venue</span>
          <input
            name="venueName"
            defaultValue={setlist.venueName}
            required
            autoFocus
            className="w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-red-600"
          />
        </label>
        <label className="flex-1 text-sm">
          <span className="mb-1 block text-neutral-400">Ciudad / provincia / país</span>
          <input
            name="venueLocation"
            defaultValue={setlist.venueLocation ?? ""}
            className="w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-red-600"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-neutral-400">Fecha</span>
          <input
            type="date"
            name="eventDate"
            defaultValue={setlist.eventDate}
            required
            className="w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-red-600"
          />
        </label>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isPending}
            className="rounded bg-red-700 px-3 py-2 text-sm font-semibold hover:bg-red-600"
          >
            Guardar
          </button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800"
          >
            Cancelar
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <button
        onClick={() => setEditing(true)}
        className="text-left hover:text-red-500"
        title="Click para editar venue y fecha"
      >
        <p className="text-2xl font-bold">{setlist.venueName}</p>
        <p className="text-sm text-neutral-400">
          {setlist.venueLocation ? `${setlist.venueLocation} · ` : ""}
          {formatEventDate(setlist.eventDate)}
        </p>
      </button>

      <button
        onClick={handleDelete}
        disabled={isPending}
        className="shrink-0 rounded border border-red-900 px-3 py-1.5 text-sm text-red-500 hover:bg-red-950"
      >
        Eliminar repertorio
      </button>
    </div>
  );
}
