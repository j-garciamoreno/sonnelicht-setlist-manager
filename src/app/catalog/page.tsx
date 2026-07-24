import { getCatalog } from "@/lib/data";
import { ALBUM_ORDER } from "@/lib/catalog-data";
import { formatDuration } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const songs = await getCatalog();
  const albums = ALBUM_ORDER.filter((album) =>
    songs.some((s) => s.album === album)
  );

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-2xl font-bold">Catálogo</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Discografía de estudio completa de Rammstein ({songs.length} canciones).
        </p>
      </section>

      {albums.map((album) => {
        const albumSongs = songs.filter((s) => s.album === album);
        return (
          <div key={album}>
            <h2 className="mb-2 border-b border-neutral-800 pb-1 text-lg font-semibold text-red-500">
              {album}
            </h2>
            <ul className="divide-y divide-neutral-900">
              {albumSongs.map((song) => (
                <li
                  key={song.id}
                  className="flex items-center justify-between py-2 text-sm"
                >
                  <span>
                    <span className="mr-2 text-neutral-500">
                      {song.trackNumber}.
                    </span>
                    {song.title}
                  </span>
                  <span className="text-neutral-400">
                    {formatDuration(song.durationSeconds)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
