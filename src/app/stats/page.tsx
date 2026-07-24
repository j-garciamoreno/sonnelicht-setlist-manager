import { getSongStats } from "@/lib/data";
import { formatDuration } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function StatsPage() {
  const stats = await getSongStats();
  const maxPlayCount = stats[0]?.playCount ?? 0;

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-2xl font-bold">Stats</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Canciones más tocadas, contando en cuántos repertorios aparece cada una.
        </p>
      </section>

      {stats.length === 0 ? (
        <p className="text-neutral-500">
          Todavía no hay canciones agregadas a ningún repertorio.
        </p>
      ) : (
        <ol className="flex flex-col gap-2">
          {stats.map((song, index) => (
            <li
              key={song.id}
              className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3"
            >
              <span className="w-6 shrink-0 text-sm text-neutral-500">{index + 1}.</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{song.title}</p>
                <p className="truncate text-xs text-neutral-500">
                  {song.album} · {formatDuration(song.durationSeconds)}
                </p>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
                  <div
                    className="h-full rounded-full bg-red-700"
                    style={{
                      width: `${maxPlayCount > 0 ? (song.playCount / maxPlayCount) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
              <span className="shrink-0 text-sm font-semibold text-neutral-300">
                {song.playCount} {song.playCount === 1 ? "vez" : "veces"}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
