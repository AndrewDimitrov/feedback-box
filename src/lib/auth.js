import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "./prisma";

export const authOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) return null;
        return { id: String(user.id), email: user.email };
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      session.user.id = Number(token.sub);
      return session;
    },
  },
};

export async function getSession() {
  // next-auth v4 uses crypto before reading cookies, so defer to request time.
  await connection();
  return getServerSession(authOptions);
}

// The signed-in user's row, or a redirect to /login.
export async function requireUser() {
  const session = await getSession();
  const id = session?.user?.id;
  const user = id ? await prisma.user.findUnique({ where: { id } }) : null;
  if (!user) redirect("/login");
  return user;
}
