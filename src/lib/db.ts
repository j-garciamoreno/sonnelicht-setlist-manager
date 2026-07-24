import { Pool, types } from "pg";

// Por defecto node-postgres parsea columnas DATE como objetos Date en UTC,
// lo que corre la fecha un día para atrás en husos horarios negativos.
// Devolvemos el string "YYYY-MM-DD" tal cual viene de la base.
types.setTypeParser(types.builtins.DATE, (value: string) => value);

declare global {
  var _pgPool: Pool | undefined;
}

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "Falta la variable de entorno DATABASE_URL con la conexión a Postgres."
    );
  }
  return new Pool({
    connectionString,
    ssl: connectionString.includes("localhost")
      ? false
      : { rejectUnauthorized: false },
  });
}

// El pool se crea recién en el primer query (no al importar el módulo), para que
// `next build` pueda analizar las rutas sin necesitar DATABASE_URL disponible.
// Se reutiliza entre invocaciones en desarrollo (hot reload) y en serverless.
export function getPool(): Pool {
  if (!global._pgPool) {
    global._pgPool = createPool();
  }
  return global._pgPool;
}

export async function query<T = unknown>(text: string, params?: unknown[]) {
  const result = await getPool().query(text, params);
  return result.rows as T[];
}
