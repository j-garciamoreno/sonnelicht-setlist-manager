import Link from "next/link";
import { getSetlistsWithStats } from "@/lib/data";
import { formatDuration, formatEventDate } from "@/lib/format";
import { createSetlistAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function Home() {
  const setlists = await getSetlistsWithStats();

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-2xl font-bold">Repertorios</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Armá y organizá los setlists de Sonnelicht.
        </p>
      </section>

      <form
        action={createSetlistAction}
        className="flex flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-end"
      >
        <label className="flex-1 text-sm">
          <span className="mb-1 block text-neutral-400">Venue</span>
          <input
            type="text"
            name="venueName"
            required
            placeholder="Ej: Teatro Vorterix"
            className="w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-red-600"
          />
        </label>
        <label className="flex-1 text-sm">
          <span className="mb-1 block text-neutral-400">Ciudad / provincia / país</span>
          <input
            type="text"
            name="venueLocation"
            placeholder="Ej: CABA, Argentina"
            className="w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-red-600"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-neutral-400">Fecha</span>
          <input
            type="date"
            name="eventDate"
            required
            className="w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 outline-none focus:border-red-600"
          />
        </label>
        <button
          type="submit"
          className="rounded bg-red-700 px-4 py-2 text-sm font-semibold hover:bg-red-600"
        >
          Crear repertorio
        </button>
      </form>

      {setlists.length === 0 ? (
        <p className="text-neutral-500">
          Todavía no hay repertorios creados. Creá el primero arriba.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {setlists.map((s) => (
            <li
              key={s.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 hover:border-red-700"
            >
              <Link href={`/setlists/${s.id}`} className="min-w-0 flex-1">
                <p className="truncate font-semibold">{s.venueName}</p>
                <p className="truncate text-xs text-neutral-400">
                  {s.venueLocation ? `${s.venueLocation} · ` : ""}
                  {formatEventDate(s.eventDate)}
                  {" · "}
                  {s.songCount} {s.songCount === 1 ? "canción" : "canciones"}
                  {" · "}
                  {formatDuration(s.totalSeconds)}
                </p>
              </Link>
              <Link
                href={`/setlists/${s.id}/edit`}
                className="shrink-0 rounded border border-neutral-700 px-3 py-1.5 text-xs font-semibold hover:bg-neutral-800"
              >
                Editar
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
