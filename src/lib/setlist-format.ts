// Funciones puras (sin acceso a la base de datos) para usar también desde
// Client Components. Si vivieran en src/lib/data.ts arrastrarían el driver
// de Postgres al bundle del navegador.
import type { SetlistItem } from "./data";

// Asigna un número de orden solo a los items de tipo canción (las pausas y separadores
// no cuentan), sin mutar nada durante el render de un componente.
export function numberSongItems(items: SetlistItem[]): Map<number, number> {
  const numbers = new Map<number, number>();
  items.reduce((count, item) => {
    if (item.type !== "song") return count;
    numbers.set(item.id, count + 1);
    return count + 1;
  }, 0);
  return numbers;
}
