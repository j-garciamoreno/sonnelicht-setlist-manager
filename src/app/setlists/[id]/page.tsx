import Link from "next/link";
import { notFound } from "next/navigation";
import { getSetlist, getSetlistItems } from "@/lib/data";
import { numberSongItems } from "@/lib/setlist-format";
import { formatDuration, formatEventDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function SetlistPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const setlistId = Number(id);
  if (!Number.isInteger(setlistId)) notFound();

  const setlist = await getSetlist(setlistId);
  if (!setlist) notFound();

  const items = await getSetlistItems(setlistId);
  const songNumbers = numberSongItems(items);

  const totalSeconds = items.reduce((sum, item) => {
    if (item.type === "song") return sum + item.song.durationSeconds;
    if (item.type === "break") return sum + item.durationSeconds;
    return sum;
  }, 0);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-2xl font-bold">{setlist.venueName}</p>
          <p className="text-sm text-neutral-400">
            {setlist.venueLocation ? `${setlist.venueLocation} · ` : ""}
            {formatEventDate(setlist.eventDate)}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            href={`/setlists/${setlist.id}/edit`}
            className="rounded bg-red-700 px-3 py-1.5 text-sm font-semibold hover:bg-red-600"
          >
            Editar
          </Link>
          <a
            href={`/api/setlists/${setlist.id}/pdf`}
            className="rounded border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-800"
          >
            Exportar PDF
          </a>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-800 p-6 text-center text-sm text-neutral-500">
          Este repertorio todavía no tiene canciones.{" "}
          <Link href={`/setlists/${setlist.id}/edit`} className="text-red-500 hover:underline">
            Empezá a armarlo
          </Link>
          .
        </p>
      ) : (
        <>
          <ul className="flex flex-col gap-2">
            {items.map((item) => {
              if (item.type === "divider") {
                return (
                  <li
                    key={item.id}
                    className="rounded-lg border-y-2 border-red-800 bg-red-950/20 px-3 py-2 text-center text-sm font-semibold uppercase tracking-wide text-red-300"
                  >
                    {item.label}
                  </li>
                );
              }
              if (item.type === "break") {
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg border border-dashed border-amber-800/60 bg-amber-950/20 px-3 py-2 text-sm text-amber-200"
                  >
                    <span className="text-amber-500">⏸</span>
                    <span className="flex-1">{item.label}</span>
                    <span className="text-amber-300">{formatDuration(item.durationSeconds)}</span>
                  </li>
                );
              }
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2"
                >
                  <span className="w-6 text-sm text-neutral-500">
                    {songNumbers.get(item.id)}.
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.song.title}</p>
                    <p className="text-xs text-neutral-500">{item.song.album}</p>
                  </div>
                  <span className="text-sm text-neutral-400">
                    {formatDuration(item.song.durationSeconds)}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="text-right text-sm font-semibold text-neutral-300">
            Duración total: {formatDuration(totalSeconds)}
          </p>
        </>
      )}
    </div>
  );
}
