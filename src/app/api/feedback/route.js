import { randomUUID } from "node:crypto";
import prisma from "@/lib/prisma";
import { createIdea } from "@/lib/feedback";
import { accentColor, accentInk } from "@/lib/board";

// The widget runs on customers' sites, so this endpoint is open to any origin.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}

// Board name, colour and public URL for the widget header.
export async function GET(request) {
  const url = new URL(request.url);
  const slug = url.searchParams.get("board") ?? "";
  const board = await prisma.user.findUnique({ where: { slug }, select: { boardName: true, accent: true } });
  if (!board) return Response.json({ error: "Unknown board" }, { status: 404, headers: cors });
  return Response.json(
    { name: board.boardName, color: accentColor(board.accent), ink: accentInk(board.accent), boardUrl: `${url.origin}/f/${slug}` },
    { headers: cors },
  );
}

// The widget sends one free-text message: first line becomes the title.
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const text = String(body.message ?? "").trim();
  const [first, ...rest] = text.split("\n");
  const title = first.length > 140 ? `${first.slice(0, 137)}...` : first;
  const details = first.length > 140 ? text : rest.join("\n");

  const result = await createIdea(body.board, { ...body, title, details }, "WIDGET", `widget:${randomUUID()}`);
  return Response.json(result, { status: result.ok ? 201 : 400, headers: cors });
}
