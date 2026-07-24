"use client";

import { useState, useTransition } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { SetlistItem } from "@/lib/data";
import { numberSongItems } from "@/lib/setlist-format";
import { formatDuration } from "@/lib/format";
import {
  addBreakAction,
  addDividerAction,
  removeItemAction,
  reorderAction,
  updateItemAction,
} from "@/app/actions";

function DragHandle(props: React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="cursor-grab touch-none px-1 text-neutral-500 hover:text-neutral-200"
      aria-label="Arrastrar para reordenar"
    >
      ⠿
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="ml-2 text-neutral-500 hover:text-red-500"
      aria-label="Quitar del repertorio"
      title="Quitar del repertorio"
    >
      ✕
    </button>
  );
}

function SortableWrapper({
  id,
  className,
  children,
}: {
  id: number;
  className: string;
  children: (
    attributes: ReturnType<typeof useSortable>["attributes"],
    listeners: ReturnType<typeof useSortable>["listeners"]
  ) => React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };
  return (
    <li ref={setNodeRef} style={style} className={className}>
      {children(attributes, listeners)}
    </li>
  );
}

function minutesSecondsToTotal(minutes: number, seconds: number) {
  return Math.max(0, minutes) * 60 + Math.max(0, Math.min(59, seconds));
}

function SongRow({
  item,
  index,
  onRemove,
}: {
  item: Extract<SetlistItem, { type: "song" }>;
  index: number;
  onRemove: () => void;
}) {
  return (
    <SortableWrapper
      id={item.id}
      className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2"
    >
      {(attributes, listeners) => (
        <>
          <DragHandle {...attributes} {...listeners} />
          <span className="w-6 shrink-0 text-sm text-neutral-500">{index + 1}.</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{item.song.title}</p>
            <p className="truncate text-xs text-neutral-500">{item.song.album}</p>
          </div>
          <span className="shrink-0 text-sm text-neutral-400">
            {formatDuration(item.song.durationSeconds)}
          </span>
          <RemoveButton onClick={onRemove} />
        </>
      )}
    </SortableWrapper>
  );
}

function BreakRow({
  item,
  onRemove,
  onChange,
}: {
  item: Extract<SetlistItem, { type: "break" }>;
  onRemove: () => void;
  onChange: (updates: { label?: string; durationSeconds?: number }) => void;
}) {
  const minutes = Math.floor(item.durationSeconds / 60);
  const seconds = item.durationSeconds % 60;

  return (
    <SortableWrapper
      id={item.id}
      className="flex flex-col gap-2 rounded-lg border border-dashed border-amber-800/60 bg-amber-950/20 px-3 py-2"
    >
      {(attributes, listeners) => (
        <>
          <div className="flex min-w-0 items-center gap-2">
            <DragHandle {...attributes} {...listeners} />
            <span className="shrink-0 text-amber-500">⏸</span>
            <input
              value={item.label}
              onChange={(e) => onChange({ label: e.target.value })}
              className="min-w-0 flex-1 rounded border border-transparent bg-transparent px-1 py-0.5 text-sm text-amber-200 outline-none hover:border-neutral-700 focus:border-amber-600 focus:bg-neutral-950"
              placeholder="Pausa"
            />
            <RemoveButton onClick={onRemove} />
          </div>
          <div className="flex flex-wrap items-center gap-1 pl-7 text-xs text-amber-300">
            <span className="text-amber-500/70">Duración:</span>
            <input
              type="number"
              min={0}
              value={minutes}
              onChange={(e) =>
                onChange({
                  durationSeconds: minutesSecondsToTotal(Number(e.target.value), seconds),
                })
              }
              className="w-10 rounded border border-neutral-700 bg-neutral-950 px-1 py-0.5 text-right outline-none focus:border-amber-600"
            />
            <span>min</span>
            <input
              type="number"
              min={0}
              max={59}
              value={seconds}
              onChange={(e) =>
                onChange({
                  durationSeconds: minutesSecondsToTotal(minutes, Number(e.target.value)),
                })
              }
              className="w-10 rounded border border-neutral-700 bg-neutral-950 px-1 py-0.5 text-right outline-none focus:border-amber-600"
            />
            <span>seg</span>
          </div>
        </>
      )}
    </SortableWrapper>
  );
}

function DividerRow({
  item,
  onRemove,
  onChange,
}: {
  item: Extract<SetlistItem, { type: "divider" }>;
  onRemove: () => void;
  onChange: (updates: { label?: string }) => void;
}) {
  return (
    <SortableWrapper
      id={item.id}
      className="flex min-w-0 items-center gap-2 rounded-lg border-y-2 border-red-800 bg-red-950/20 px-3 py-2"
    >
      {(attributes, listeners) => (
        <>
          <DragHandle {...attributes} {...listeners} />
          <span className="shrink-0 text-red-500">▬▬▬</span>
          <input
            value={item.label}
            onChange={(e) => onChange({ label: e.target.value })}
            className="min-w-0 flex-1 rounded border border-transparent bg-transparent px-1 py-0.5 text-sm font-semibold uppercase tracking-wide text-red-300 outline-none hover:border-neutral-700 focus:border-red-600 focus:bg-neutral-950"
            placeholder="Bloque"
          />
          <RemoveButton onClick={onRemove} />
        </>
      )}
    </SortableWrapper>
  );
}

export default function SetlistBuilder({
  setlistId,
  items,
}: {
  setlistId: number;
  items: SetlistItem[];
}) {
  const [prevItems, setPrevItems] = useState(items);
  const [localItems, setLocalItems] = useState(items);
  const [, startTransition] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    })
  );

  // Sincroniza el estado local cuando el servidor revalida (ej: se agregó una canción),
  // siguiendo el patrón de React para ajustar estado durante el render en vez de un efecto.
  if (items !== prevItems) {
    setPrevItems(items);
    setLocalItems(items);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = localItems.findIndex((i) => i.id === active.id);
    const newIndex = localItems.findIndex((i) => i.id === over.id);
    const newOrder = arrayMove(localItems, oldIndex, newIndex);
    setLocalItems(newOrder);

    startTransition(async () => {
      await reorderAction(
        setlistId,
        newOrder.map((i) => i.id)
      );
    });
  }

  function handleRemove(itemId: number) {
    setLocalItems((prev) => prev.filter((i) => i.id !== itemId));
    startTransition(async () => {
      await removeItemAction(setlistId, itemId);
    });
  }

  function handleUpdate(
    itemId: number,
    updates: { label?: string; durationSeconds?: number }
  ) {
    setLocalItems((prev) =>
      prev.map((i) => (i.id === itemId ? ({ ...i, ...updates } as SetlistItem) : i))
    );
    startTransition(async () => {
      await updateItemAction(setlistId, itemId, updates);
    });
  }

  function handleAddBreak() {
    startTransition(async () => {
      await addBreakAction(setlistId, 120);
    });
  }

  function handleAddDivider() {
    startTransition(async () => {
      await addDividerAction(setlistId, "Bloque");
    });
  }

  const totalSeconds = localItems.reduce((sum, i) => {
    if (i.type === "song") return sum + i.song.durationSeconds;
    if (i.type === "break") return sum + i.durationSeconds;
    return sum;
  }, 0);

  const songNumbers = numberSongItems(localItems);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleAddBreak}
          className="rounded border border-amber-800 px-3 py-1.5 text-xs font-semibold text-amber-400 hover:bg-amber-950/40"
        >
          + Agregar pausa
        </button>
        <button
          onClick={handleAddDivider}
          className="rounded border border-red-800 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-950/40"
        >
          + Agregar separador de bloque
        </button>
      </div>

      {localItems.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-800 p-6 text-center text-sm text-neutral-500">
          Todavía no agregaste canciones. Elegilas del catálogo a la derecha.
        </p>
      ) : (
        <>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={localItems.map((i) => i.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul className="flex flex-col gap-2">
                {localItems.map((item) => {
                  if (item.type === "song") {
                    return (
                      <SongRow
                        key={item.id}
                        item={item}
                        index={(songNumbers.get(item.id) ?? 1) - 1}
                        onRemove={() => handleRemove(item.id)}
                      />
                    );
                  }
                  if (item.type === "break") {
                    return (
                      <BreakRow
                        key={item.id}
                        item={item}
                        onRemove={() => handleRemove(item.id)}
                        onChange={(updates) => handleUpdate(item.id, updates)}
                      />
                    );
                  }
                  return (
                    <DividerRow
                      key={item.id}
                      item={item}
                      onRemove={() => handleRemove(item.id)}
                      onChange={(updates) => handleUpdate(item.id, updates)}
                    />
                  );
                })}
              </ul>
            </SortableContext>
          </DndContext>
          <p className="text-right text-sm font-semibold text-neutral-300">
            Duración total: {formatDuration(totalSeconds)}
          </p>
        </>
      )}
    </div>
  );
}
