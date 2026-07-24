import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import { getSetlist, getSetlistItems } from "@/lib/data";
import { numberSongItems } from "@/lib/setlist-format";
import { formatDuration, formatEventDate } from "@/lib/format";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const setlistId = Number(id);
  if (!Number.isInteger(setlistId)) {
    return NextResponse.json({ error: "Repertorio inválido" }, { status: 400 });
  }

  const setlist = await getSetlist(setlistId);
  if (!setlist) {
    return NextResponse.json({ error: "Repertorio no encontrado" }, { status: 404 });
  }

  const items = await getSetlistItems(setlistId);
  const songNumbers = numberSongItems(items);

  const totalSeconds = items.reduce((sum, item) => {
    if (item.type === "song") return sum + item.song.durationSeconds;
    if (item.type === "break") return sum + item.durationSeconds;
    return sum;
  }, 0);

  const doc = new PDFDocument({ margin: 50, size: "A4" });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk));
  const finished = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("#111111")
    .text("SONNELICHT", { align: "center" });
  doc
    .font("Helvetica")
    .fontSize(11)
    .fillColor("#666666")
    .text("Tributo a Rammstein", { align: "center" });
  doc.moveDown(1);
  doc
    .font("Helvetica-Bold")
    .fontSize(16)
    .fillColor("#111111")
    .text(setlist.venueName, { align: "center" });
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#888888")
    .text(
      [setlist.venueLocation, formatEventDate(setlist.eventDate)].filter(Boolean).join(" · "),
      { align: "center" }
    );
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#888888")
    .text(`Duración total: ${formatDuration(totalSeconds)}`, { align: "center" });
  doc.moveDown(1.5);

  for (const item of items) {
    if (item.type === "divider") {
      doc.moveDown(0.4);
      doc
        .font("Helvetica-Bold")
        .fontSize(12)
        .fillColor("#8b0000")
        .text(`— ${item.label.toUpperCase()} —`, { align: "center" });
      doc.moveDown(0.4);
      continue;
    }

    if (item.type === "break") {
      doc
        .font("Helvetica-Oblique")
        .fontSize(11)
        .fillColor("#a15c00")
        .text(`⏸  ${item.label} — ${formatDuration(item.durationSeconds)}`);
      doc.moveDown(0.35);
      continue;
    }

    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#111111")
      .text(`${songNumbers.get(item.id)}. ${item.song.title}`);
    doc
      .font("Helvetica")
      .fontSize(9.5)
      .fillColor("#666666")
      .text(`${item.song.album} · ${formatDuration(item.song.durationSeconds)}`, {
        indent: 16,
      });
    doc.moveDown(0.35);
  }

  doc.end();
  const pdfBuffer = await finished;

  const safeName =
    `${setlist.venueName}_${setlist.eventDate}`.replace(/[^a-zA-Z0-9._-]+/g, "_") ||
    "repertorio";

  return new NextResponse(new Uint8Array(pdfBuffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${safeName}.pdf"`,
    },
  });
}
