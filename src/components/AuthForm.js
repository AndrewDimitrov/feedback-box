"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { register } from "@/app/actions";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const isSignup = mode === "signup";

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setPending(true);
    setError("");

    if (isSignup) {
      const res = await register(data);
      if (res.error) {
        setError(res.error);
        setPending(false);
        return;
      }
    }

    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (!res?.ok) {
      setError("Wrong email or password.");
      setPending(false);
      return;
    }
    router.push(isSignup ? "/dashboard/widget" : "/dashboard");
    router.refresh();
  }

  return (
    <div className="flex justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-box bg-base-100 p-8 sticker">
        <h1 className="font-display text-3xl font-extrabold">{isSignup ? "Create your board" : "Welcome back"}</h1>
        <p className="mt-1 mb-4 text-sm opacity-70">
          {isSignup ? "Free forever. Takes about a minute." : "Log in to see what your users want."}
        </p>

        <form onSubmit={onSubmit} className="flex flex-col gap-1">
          {isSignup && (
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Product name</legend>
              <input name="productName" className="input w-full border-2 border-base-content" placeholder="Acme" maxLength={60} required />
            </fieldset>
          )}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input name="email" type="email" className="input w-full border-2 border-base-content" placeholder="you@company.com" required />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              name="password"
              type="password"
              className="input w-full border-2 border-base-content"
              placeholder={isSignup ? "At least 6 characters" : "Your password"}
              minLength={6}
              required
            />
          </fieldset>

          {error && <p className="mt-2 text-sm text-error">{error}</p>}

          <button className="btn btn-primary mt-4" disabled={pending}>
            {pending && <span className="loading loading-spinner loading-sm" />}
            {isSignup ? "Create my board" : "Log in"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm opacity-70">
          {isSignup ? "Already have a board? " : "New here? "}
          <Link href={isSignup ? "/login" : "/signup"} className="link font-semibold">
            {isSignup ? "Log in" : "Create one free"}
          </Link>
        </p>
      </div>
    </div>
  );
}
