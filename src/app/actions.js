"use server";

import { randomBytes, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { createIdea } from "@/lib/feedback";
import { ACCENTS, STATUSES } from "@/lib/board";

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
}

// Anonymous per-browser id used for voting.
async function voterId() {
  const jar = await cookies();
  let id = jar.get("fb_voter")?.value;
  if (!id) {
    id = randomUUID();
    jar.set("fb_voter", id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 730 });
  }
  return id;
}

export async function submitIdea(_prev, formData) {
  const slug = String(formData.get("slug"));
  const result = await createIdea(slug, Object.fromEntries(formData), "BOARD", await voterId());
  if (result.ok) revalidatePath(`/f/${slug}`);
  return result;
}

export async function toggleVote(feedbackId) {
  const voter = await voterId();
  const key = { feedbackId_voterId: { feedbackId, voterId: voter } };
  if (await prisma.vote.findUnique({ where: key })) {
    await prisma.vote.delete({ where: key });
  } else {
    await prisma.vote.create({ data: { feedbackId, voterId: voter } });
  }
}

export async function register({ productName, email, password }) {
  const boardName = String(productName ?? "").trim().slice(0, 60);
  email = String(email ?? "").trim().toLowerCase();
  password = String(password ?? "");

  if (!boardName) return { error: "Tell us your product's name." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email." };
  if (password.length < 6) return { error: "Password must be at least 6 characters." };
  if (await prisma.user.findUnique({ where: { email } })) {
    return { error: "That email is already registered. Try logging in." };
  }

  let slug = slugify(boardName).padEnd(3, "x");
  if (await prisma.user.findUnique({ where: { slug } })) {
    slug = `${slug.slice(0, 32)}-${randomBytes(2).toString("hex")}`;
  }

  await prisma.user.create({
    data: { email, boardName, slug, passwordHash: await bcrypt.hash(password, 10) },
  });
  return { ok: true };
}

export async function updateStatus(id, status) {
  if (!STATUSES.some((s) => s.key === status)) return;
  const user = await requireUser();
  await prisma.feedback.updateMany({ where: { id, ownerId: user.id }, data: { status } });
  revalidatePath("/dashboard", "layout");
}

export async function deleteFeedback(id) {
  const user = await requireUser();
  await prisma.feedback.deleteMany({ where: { id, ownerId: user.id } });
  revalidatePath("/dashboard", "layout");
}

export async function updateSettings(_prev, formData) {
  const user = await requireUser();
  const boardName = String(formData.get("boardName") ?? "").trim().slice(0, 60);
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const accent = String(formData.get("accent") ?? "");

  if (!boardName) return { error: "Product name can't be empty." };
  if (!SLUG_RE.test(slug)) {
    return { error: "Link name: 3-40 characters, lowercase letters, numbers and dashes." };
  }
  if (!(accent in ACCENTS)) return { error: "Pick a colour." };
  const taken = await prisma.user.findFirst({ where: { slug, NOT: { id: user.id } } });
  if (taken) return { error: "That link name is taken." };

  await prisma.user.update({ where: { id: user.id }, data: { boardName, slug, accent } });
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}
