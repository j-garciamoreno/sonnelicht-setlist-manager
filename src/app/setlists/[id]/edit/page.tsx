import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog, getSetlist, getSetlistItems } from "@/lib/data";
import EditHeader from "./EditHeader";
import SetlistBuilder from "./SetlistBuilder";
import AddSongPanel from "./AddSongPanel";

export const dynamic = "force-dynamic";

export default async function EditSetlistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const setlistId = Number(id);
  if (!Number.isInteger(setlistId)) notFound();

  const setlist = await getSetlist(setlistId);
  if (!setlist) notFound();

  const [items, catalog] = await Promise.all([
    getSetlistItems(setlistId),
    getCatalog(),
  ]);

  const usedSongIds = new Set(
    items.filter((i) => i.type === "song").map((i) => i.song.id)
  );
  const availableSongs = catalog.filter((song) => !usedSongIds.has(song.id));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link
          href={`/setlists/${setlist.id}`}
          className="text-sm text-neutral-400 hover:text-white"
        >
          ← Ver vista previa
        </Link>
      </div>

      <EditHeader setlist={setlist} />

      <div className="grid gap-8 md:grid-cols-2">
        <section className="min-w-0">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            Orden del repertorio
          </h2>
          <SetlistBuilder setlistId={setlist.id} items={items} />
        </section>

        <section className="min-w-0">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            Agregar canciones
          </h2>
          <AddSongPanel setlistId={setlist.id} availableSongs={availableSongs} />
        </section>
      </div>
    </div>
  );
}
