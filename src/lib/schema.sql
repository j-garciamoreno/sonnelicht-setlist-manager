-- Esquema de la base de datos de Sonnelicht Setlists
-- Este script es idempotente: se puede correr repetidas veces (npm run db:seed)
-- para crear tablas nuevas o migrar instalaciones existentes.

CREATE TABLE IF NOT EXISTS songs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  album TEXT NOT NULL,
  track_number INTEGER NOT NULL,
  duration_seconds INTEGER NOT NULL
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'songs_title_album_key'
  ) THEN
    ALTER TABLE songs ADD CONSTRAINT songs_title_album_key UNIQUE (title, album);
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS setlists (
  id SERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Reemplazamos el título libre por datos estructurados del show: venue, ubicación y fecha.
ALTER TABLE setlists ADD COLUMN IF NOT EXISTS venue_name TEXT;
ALTER TABLE setlists ADD COLUMN IF NOT EXISTS venue_location TEXT;
ALTER TABLE setlists ADD COLUMN IF NOT EXISTS event_date DATE;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'setlists' AND column_name = 'name') THEN
    UPDATE setlists SET venue_name = COALESCE(venue_name, name) WHERE venue_name IS NULL;
    ALTER TABLE setlists DROP COLUMN name;
  END IF;
END $$;

UPDATE setlists SET venue_name = 'Sin nombre' WHERE venue_name IS NULL;
UPDATE setlists SET event_date = created_at::date WHERE event_date IS NULL;

ALTER TABLE setlists ALTER COLUMN venue_name SET NOT NULL;
ALTER TABLE setlists ALTER COLUMN event_date SET NOT NULL;

-- Nombre viejo de la tabla, de cuando un item de repertorio solo podía ser una canción.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'setlist_songs')
     AND NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'setlist_items') THEN
    ALTER TABLE setlist_songs RENAME TO setlist_items;
  END IF;
END $$;

-- Un setlist_item puede ser una canción, una pausa (afinación/hablar con el público) o
-- un separador de bloque dentro del repertorio.
CREATE TABLE IF NOT EXISTS setlist_items (
  id SERIAL PRIMARY KEY,
  setlist_id INTEGER NOT NULL REFERENCES setlists(id) ON DELETE CASCADE,
  position INTEGER NOT NULL
);

ALTER TABLE setlist_items ADD COLUMN IF NOT EXISTS song_id INTEGER REFERENCES songs(id) ON DELETE CASCADE;
ALTER TABLE setlist_items ADD COLUMN IF NOT EXISTS item_type TEXT NOT NULL DEFAULT 'song';
ALTER TABLE setlist_items ADD COLUMN IF NOT EXISTS label TEXT;
ALTER TABLE setlist_items ADD COLUMN IF NOT EXISTS duration_seconds INTEGER;
ALTER TABLE setlist_items ALTER COLUMN song_id DROP NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'setlist_items_item_type_check'
  ) THEN
    ALTER TABLE setlist_items ADD CONSTRAINT setlist_items_item_type_check
      CHECK (item_type IN ('song', 'break', 'divider'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_setlist_items_setlist_id ON setlist_items(setlist_id);
