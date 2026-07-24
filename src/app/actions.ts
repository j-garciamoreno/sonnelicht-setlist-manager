"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addBreakToSetlist,
  addDividerToSetlist,
  addSongToSetlist,
  createSetlist,
  deleteSetlist,
  removeSetlistItem,
  reorderSetlistItems,
  updateSetlistDetails,
  updateSetlistItem,
  type SetlistDetails,
} from "@/lib/data";

function readSetlistDetails(formData: FormData): SetlistDetails | null {
  const venueName = String(formData.get("venueName") ?? "").trim();
  const venueLocation = String(formData.get("venueLocation") ?? "").trim();
  const eventDate = String(formData.get("eventDate") ?? "").trim();
  if (!venueName || !eventDate) return null;
  return { venueName, venueLocation, eventDate };
}

export async function createSetlistAction(formData: FormData) {
  const details = readSetlistDetails(formData);
  if (!details) return;
  const setlist = await createSetlist(details);
  revalidatePath("/");
  redirect(`/setlists/${setlist.id}/edit`);
}

export async function updateSetlistDetailsAction(setlistId: number, formData: FormData) {
  const details = readSetlistDetails(formData);
  if (!details) return;
  await updateSetlistDetails(setlistId, details);
  revalidatePath("/");
  revalidatePath(`/setlists/${setlistId}`);
  revalidatePath(`/setlists/${setlistId}/edit`);
}

export async function deleteSetlistAction(setlistId: number) {
  await deleteSetlist(setlistId);
  revalidatePath("/");
  redirect("/");
}

function revalidateSetlist(setlistId: number) {
  revalidatePath("/");
  revalidatePath(`/setlists/${setlistId}`);
  revalidatePath(`/setlists/${setlistId}/edit`);
  revalidatePath("/stats");
}

export async function addSongAction(setlistId: number, songId: number) {
  await addSongToSetlist(setlistId, songId);
  revalidateSetlist(setlistId);
}

export async function addBreakAction(setlistId: number, durationSeconds: number) {
  await addBreakToSetlist(setlistId, durationSeconds);
  revalidateSetlist(setlistId);
}

export async function addDividerAction(setlistId: number, label: string) {
  await addDividerToSetlist(setlistId, label);
  revalidateSetlist(setlistId);
}

export async function updateItemAction(
  setlistId: number,
  itemId: number,
  updates: { label?: string; durationSeconds?: number }
) {
  await updateSetlistItem(itemId, updates);
  revalidateSetlist(setlistId);
}

export async function removeItemAction(setlistId: number, itemId: number) {
  await removeSetlistItem(itemId);
  revalidateSetlist(setlistId);
}

export async function reorderAction(setlistId: number, orderedItemIds: number[]) {
  await reorderSetlistItems(setlistId, orderedItemIds);
  revalidateSetlist(setlistId);
}
