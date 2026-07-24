# Sonnelicht — Setlists

App web para armar y organizar los repertorios (setlists) de Sonnelicht, banda tributo a Rammstein.

## Funcionalidad

- **Catálogo**: discografía de estudio completa de Rammstein (8 álbumes + la recopilación *Raritäten*, 100 canciones) con duración de cada tema.
- **Repertorios**: se pueden crear tantos repertorios como se quiera, cada uno con **venue**, **ciudad/provincia/país** y **fecha** (date picker) — no un simple título.
- Cada repertorio tiene una **vista previa** de solo lectura (cómo se va a ver: orden, pausas, separadores y duración total) y un botón **Editar** que lleva a la pantalla de edición.
- Dentro de la edición se pueden **agregar y quitar canciones** del catálogo y **reordenarlas arrastrándolas** (drag & drop).
- También se pueden agregar **pausas** (afinación, hablar con el público) con **duración editable**, y **separadores de bloque** (ej. "Bloque 2") para dividir el show visualmente. Ambos se arrastran junto con las canciones para ubicarlos donde hagan falta.
- La **duración total** del repertorio se calcula sola (canciones + pausas).
- **Exportar a PDF**: cada repertorio tiene un botón para descargar un PDF listo para imprimir, con el orden, las pausas, los separadores de bloque y la duración total.
- **Stats**: pestaña con el ranking de canciones más tocadas, contando en cuántos repertorios aparece cada una.
- No tiene login: cualquiera con el link puede ver y editar. Pensada para uso interno de la banda.
- Los datos se guardan en una base de datos Postgres compartida, así todos los integrantes ven lo mismo.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS + Postgres (driver `pg`), sin ORM.

## Desarrollo local

1. Necesitás una base de datos Postgres. La forma más simple es con Docker:

   ```bash
   docker run -d --name sonnelicht-pg -e POSTGRES_PASSWORD=devpass -e POSTGRES_DB=sonnelicht -p 5433:5432 postgres:16-alpine
   ```

2. Copiá `.env.local.example` a `.env.local` y completá `DATABASE_URL`. Con el Docker de arriba:

   ```
   DATABASE_URL="postgresql://postgres:devpass@localhost:5433/sonnelicht"
   ```

3. Instalá dependencias y sincronizá el catálogo (crea/migra las tablas y carga las canciones que falten):

   ```bash
   npm install
   npm run db:seed
   ```

4. Corré el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abrí [http://localhost:3000](http://localhost:3000).

## Desplegar para que la banda lo use (Vercel + Postgres, gratis)

1. Subí este proyecto a un repositorio de GitHub (puede ser privado).
2. Entrá a [vercel.com](https://vercel.com), creá una cuenta con GitHub e importá el repositorio ("Add New Project").
3. Antes de desplegar, o desde el dashboard del proyecto ya creado, andá a la pestaña **Storage** → **Create Database** → elegí **Postgres** (Neon). Seguí los pasos; Vercel conecta automáticamente la variable `DATABASE_URL` (puede llamarse `POSTGRES_URL` según la integración — si es así, copiá su valor a una variable de entorno `DATABASE_URL` en **Settings → Environment Variables**).
4. Desplegá el proyecto (Vercel lo hace automáticamente al importarlo, o con el botón **Deploy**).
5. Una sola vez, hay que crear las tablas y cargar el catálogo en la base de datos de producción. Desde tu máquina local:

   ```bash
   # Pegá acá la DATABASE_URL de producción que te dio Vercel/Neon
   DATABASE_URL="postgresql://...neon.tech/..." npm run db:seed
   ```

   (En PowerShell: `$env:DATABASE_URL="postgresql://...neon.tech/..."; npm run db:seed`)

6. Listo. Compartí la URL que te dio Vercel (ej. `sonnelicht.vercel.app`) con la banda.

## Agregar canciones nuevas al catálogo más adelante

Si falta algún tema (por ejemplo, una canción de un álbum nuevo o algo del repertorio de rarezas), se agrega en `src/lib/catalog-data.ts` (título, álbum, número de track y duración) y se vuelve a correr:

```bash
npm run db:seed
```

El script sincroniza el catálogo: agrega las canciones nuevas sin duplicar ni tocar las que ya existen, así que es seguro correrlo tantas veces como haga falta (tanto local como en producción).

## Estructura relevante

- `src/lib/catalog-data.ts` — catálogo de canciones.
- `src/lib/data.ts` — funciones de acceso a la base de datos (setlists, items del repertorio, canciones, stats).
- `src/app/actions.ts` — acciones del servidor (crear/editar/borrar repertorio, agregar/quitar/reordenar canciones, pausas y separadores).
- `src/app/setlists/[id]/page.tsx` — vista previa de solo lectura de un repertorio.
- `src/app/setlists/[id]/edit/` — pantalla de edición (venue/fecha, canciones, pausas, separadores).
- `src/app/stats/page.tsx` — ranking de canciones más tocadas.
- `src/app/api/setlists/[id]/pdf/route.ts` — generación del PDF exportable.
