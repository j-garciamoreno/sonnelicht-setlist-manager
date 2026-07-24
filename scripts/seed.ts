// Crea/migra las tablas y sincroniza el catálogo de canciones de Rammstein
// (agrega las que falten, sin duplicar ni tocar las que ya existen).
// Uso: npm run db:seed

import { readFileSync } from "node:fs";
import path from "node:path";
import { config } from "dotenv";
import { Pool } from "pg";
import { CATALOG } from "../src/lib/catalog-data";

config({ path: ".env.local" });

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Falta la variable de entorno DATABASE_URL.");
  }

  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes("localhost")
      ? false
      : { rejectUnauthorized: false },
  });

  const schemaPath = path.join(__dirname, "..", "src", "lib", "schema.sql");
  const schema = readFileSync(schemaPath, "utf-8");

  console.log("Creando tablas...");
  await pool.query(schema);

  console.log(`Sincronizando catálogo (${CATALOG.length} canciones conocidas)...`);
  let added = 0;
  for (const song of CATALOG) {
    const { rowCount } = await pool.query(
      `INSERT INTO songs (title, album, track_number, duration_seconds)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (title, album) DO NOTHING`,
      [song.title, song.album, song.trackNumber, song.durationSeconds]
    );
    added += rowCount ?? 0;
  }

  console.log(
    added > 0
      ? `Se agregaron ${added} canciones nuevas al catálogo.`
      : "El catálogo ya estaba al día, no se agregó ninguna canción nueva."
  );
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
