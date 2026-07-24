import { query, getPool } from "./db";

export type Song = {
  id: number;
  title: string;
  album: string;
  trackNumber: number;
  durationSeconds: number;
};

export type Setlist = {
  id: number;
  venueName: string;
  venueLocation: string | null;
  eventDate: string; // "YYYY-MM-DD"
  createdAt: string;
};

type SetlistRow = {
  id: number;
  venue_name: string;
  venue_location: string | null;
  event_date: string;
  created_at: string;
};

function mapSetlist(row: SetlistRow): Setlist {
  return {
    id: row.id,
    venueName: row.venue_name,
    venueLocation: row.venue_location,
    eventDate: row.event_date,
    createdAt: row.created_at,
  };
}

export type SetlistSongItem = {
  id: number;
  type: "song";
  position: number;
  song: Song;
};

export type SetlistBreakItem = {
  id: number;
  type: "break";
  position: number;
  label: string;
  durationSeconds: number;
};

export type SetlistDividerItem = {
  id: number;
  type: "divider";
  position: number;
  label: string;
};

export type SetlistItem = SetlistSongItem | SetlistBreakItem | SetlistDividerItem;

type SongRow = {
  id: number;
  title: string;
  album: string;
  track_number: number;
  duration_seconds: number;
};

function mapSong(row: SongRow): Song {
  return {
    id: row.id,
    title: row.title,
    album: row.album,
    trackNumber: row.track_number,
    durationSeconds: row.duration_seconds,
  };
}

export async function getCatalog(): Promise<Song[]> {
  const rows = await query<SongRow>(
    "SELECT id, title, album, track_number, duration_seconds FROM songs ORDER BY album, track_number"
  );
  return rows.map(mapSong);
}

export async function getSetlists(): Promise<Setlist[]> {
  const rows = await query<SetlistRow>(
    "SELECT id, venue_name, venue_location, event_date, created_at FROM setlists ORDER BY event_date DESC, id DESC"
  );
  return rows.map(mapSetlist);
}

export type SetlistWithStats = Setlist & {
  songCount: number;
  totalSeconds: number;
};

export async function getSetlistsWithStats(): Promise<SetlistWithStats[]> {
  const rows = await query<
    SetlistRow & { song_count: string; total_seconds: string | null }
  >(
    `SELECT sl.id, sl.venue_name, sl.venue_location, sl.event_date, sl.created_at,
            COUNT(*) FILTER (WHERE si.item_type = 'song')::text AS song_count,
            COALESCE(SUM(
              CASE
                WHEN si.item_type = 'song' THEN s.duration_seconds
                WHEN si.item_type = 'break' THEN si.duration_seconds
                ELSE 0
              END
            ), 0)::text AS total_seconds
     FROM setlists sl
     LEFT JOIN setlist_items si ON si.setlist_id = sl.id
     LEFT JOIN songs s ON s.id = si.song_id
     GROUP BY sl.id
     ORDER BY sl.event_date DESC, sl.id DESC`
  );
  return rows.map((r) => ({
    ...mapSetlist(r),
    songCount: Number(r.song_count),
    totalSeconds: Number(r.total_seconds ?? 0),
  }));
}

export async function getSetlist(id: number): Promise<Setlist | null> {
  const rows = await query<SetlistRow>(
    "SELECT id, venue_name, venue_location, event_date, created_at FROM setlists WHERE id = $1",
    [id]
  );
  if (rows.length === 0) return null;
  return mapSetlist(rows[0]);
}

type SetlistItemRow = {
  id: number;
  position: number;
  item_type: "song" | "break" | "divider";
  label: string | null;
  duration_seconds: number | null;
  song_id: number | null;
  song_title: string | null;
  song_album: string | null;
  song_track_number: number | null;
  song_duration_seconds: number | null;
};

function mapSetlistItem(row: SetlistItemRow): SetlistItem {
  if (row.item_type === "song") {
    return {
      id: row.id,
      type: "song",
      position: row.position,
      song: {
        id: row.song_id!,
        title: row.song_title!,
        album: row.song_album!,
        trackNumber: row.song_track_number!,
        durationSeconds: row.song_duration_seconds!,
      },
    };
  }
  if (row.item_type === "break") {
    return {
      id: row.id,
      type: "break",
      position: row.position,
      label: row.label ?? "Pausa",
      durationSeconds: row.duration_seconds ?? 0,
    };
  }
  return {
    id: row.id,
    type: "divider",
    position: row.position,
    label: row.label ?? "Separador",
  };
}

export async function getSetlistItems(setlistId: number): Promise<SetlistItem[]> {
  const rows = await query<SetlistItemRow>(
    `SELECT si.id, si.position, si.item_type, si.label, si.duration_seconds,
            s.id AS song_id, s.title AS song_title, s.album AS song_album,
            s.track_number AS song_track_number, s.duration_seconds AS song_duration_seconds
     FROM setlist_items si
     LEFT JOIN songs s ON s.id = si.song_id
     WHERE si.setlist_id = $1
     ORDER BY si.position ASC`,
    [setlistId]
  );
  return rows.map(mapSetlistItem);
}

export type SetlistDetails = {
  venueName: string;
  venueLocation: string;
  eventDate: string;
};

export async function createSetlist(details: SetlistDetails): Promise<Setlist> {
  const rows = await query<SetlistRow>(
    `INSERT INTO setlists (venue_name, venue_location, event_date)
     VALUES ($1, $2, $3)
     RETURNING id, venue_name, venue_location, event_date, created_at`,
    [details.venueName, details.venueLocation || null, details.eventDate]
  );
  return mapSetlist(rows[0]);
}

export async function updateSetlistDetails(
  id: number,
  details: SetlistDetails
): Promise<void> {
  await query(
    "UPDATE setlists SET venue_name = $1, venue_location = $2, event_date = $3 WHERE id = $4",
    [details.venueName, details.venueLocation || null, details.eventDate, id]
  );
}

export async function deleteSetlist(id: number): Promise<void> {
  await query("DELETE FROM setlists WHERE id = $1", [id]);
}

async function nextPosition(setlistId: number): Promise<number> {
  const rows = await query<{ max: number | null }>(
    "SELECT MAX(position) AS max FROM setlist_items WHERE setlist_id = $1",
    [setlistId]
  );
  return (rows[0]?.max ?? -1) + 1;
}

export async function addSongToSetlist(setlistId: number, songId: number): Promise<void> {
  const position = await nextPosition(setlistId);
  await query(
    "INSERT INTO setlist_items (setlist_id, song_id, position, item_type) VALUES ($1, $2, $3, 'song')",
    [setlistId, songId, position]
  );
}

export async function addBreakToSetlist(
  setlistId: number,
  durationSeconds: number,
  label: string = "Pausa"
): Promise<void> {
  const position = await nextPosition(setlistId);
  await query(
    "INSERT INTO setlist_items (setlist_id, position, item_type, label, duration_seconds) VALUES ($1, $2, 'break', $3, $4)",
    [setlistId, position, label, durationSeconds]
  );
}

export async function addDividerToSetlist(
  setlistId: number,
  label: string = "Bloque"
): Promise<void> {
  const position = await nextPosition(setlistId);
  await query(
    "INSERT INTO setlist_items (setlist_id, position, item_type, label) VALUES ($1, $2, 'divider', $3)",
    [setlistId, position, label]
  );
}

export async function updateSetlistItem(
  itemId: number,
  updates: { label?: string; durationSeconds?: number }
): Promise<void> {
  if (updates.label !== undefined) {
    await query("UPDATE setlist_items SET label = $1 WHERE id = $2", [
      updates.label,
      itemId,
    ]);
  }
  if (updates.durationSeconds !== undefined) {
    await query("UPDATE setlist_items SET duration_seconds = $1 WHERE id = $2", [
      updates.durationSeconds,
      itemId,
    ]);
  }
}

export async function removeSetlistItem(itemId: number): Promise<void> {
  await query("DELETE FROM setlist_items WHERE id = $1", [itemId]);
}

// orderedItemIds: ids de setlist_items en el nuevo orden deseado.
export async function reorderSetlistItems(
  setlistId: number,
  orderedItemIds: number[]
): Promise<void> {
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    for (let i = 0; i < orderedItemIds.length; i++) {
      await client.query(
        "UPDATE setlist_items SET position = $1 WHERE id = $2 AND setlist_id = $3",
        [i, orderedItemIds[i], setlistId]
      );
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

export type SongStat = Song & { playCount: number };

export async function getSongStats(): Promise<SongStat[]> {
  const rows = await query<SongRow & { play_count: string }>(
    `SELECT s.id, s.title, s.album, s.track_number, s.duration_seconds,
            COUNT(si.id)::text AS play_count
     FROM songs s
     JOIN setlist_items si ON si.song_id = s.id AND si.item_type = 'song'
     GROUP BY s.id
     ORDER BY COUNT(si.id) DESC, s.title ASC`
  );
  return rows.map((r) => ({ ...mapSong(r), playCount: Number(r.play_count) }));
}
