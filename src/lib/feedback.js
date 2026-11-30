import prisma from "./prisma";

// Shared by the public board (server action) and the widget (API route).
export async function createIdea(slug, input, source, voterId) {
  const title = String(input.title ?? "").trim().slice(0, 140);
  const details = String(input.details ?? "").trim().slice(0, 2000) || null;
  const email = String(input.email ?? "").trim().slice(0, 120) || null;
  const pageUrl = String(input.pageUrl ?? "").slice(0, 500) || null;

  if (!title) return { error: "Give your idea a short title." };
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return { error: "That email doesn't look right." };

  const owner = await prisma.user.findUnique({ where: { slug: String(slug) }, select: { id: true } });
  if (!owner) return { error: "This board doesn't exist." };

  // The author's own upvote, so every idea starts at 1.
  await prisma.feedback.create({
    data: { ownerId: owner.id, title, details, email, pageUrl, source, votes: { create: { voterId } } },
  });
  return { ok: true };
}
