"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogIn } from "lucide-react";
import { API_URL } from "@/lib/api";

export const ADMIN_TOKEN_KEY = "dropzone_admin_token";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      router.push("/admin/dashboard");
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Unable to sign in right now."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md border border-bone/10 bg-asphalt p-6 shadow-redhard"
    >
      <div className="mb-7">
        <span className="inline-grid h-12 w-12 place-items-center bg-ember text-bone">
          <Lock size={21} />
        </span>
        <p className="mt-5 text-xs font-black uppercase text-acid">Admin only</p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-none text-bone">
          Control room
        </h1>
        <p className="mt-4 text-sm leading-6 text-bone/60">
          Product management is locked to the store owner. Visitors can browse
          and place orders without creating accounts.
        </p>
      </div>

      <div className="space-y-4">
        <label className="block">
          <span className="text-xs font-black uppercase text-bone/55">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-bone outline-none transition focus:border-acid"
          />
        </label>

        <label className="block">
          <span className="text-xs font-black uppercase text-bone/55">Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="mt-2 h-12 w-full border border-bone/10 bg-ink px-3 text-bone outline-none transition focus:border-acid"
          />
        </label>
      </div>

      {error && (
        <p className="mt-4 border border-ember/50 bg-ember/10 px-3 py-2 text-sm font-bold text-ember">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 bg-acid px-5 text-sm font-black uppercase text-ink transition hover:bg-volt disabled:cursor-not-allowed disabled:opacity-60"
      >
        <LogIn size={18} />
        {loading ? "Signing in" : "Enter dashboard"}
      </button>
    </form>
  );
}
