"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function LoginPage() {
  
  const supabase = createClient();
const router = useRouter();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  setLoading(false);

  if (error) {
    setError(error.message);
    return;
  }

  router.push("/");
  router.refresh();
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-green-900">
      <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-10 shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-white">
          Welcome Back
        </h1>

        <p className="mt-3 text-center text-gray-300">
          Login to your Raahnamatrips account
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <button
  type="submit"
  disabled={loading}
  className="w-full rounded-xl bg-green-600 py-3 font-bold text-white hover:bg-green-700 disabled:opacity-50"
>
  {loading ? "Logging in..." : "Login"}
</button>
{error && (
  <p className="text-center text-sm text-red-400">
    {error}
  </p>
)}

        </form>
        <div className="mt-8 text-center">
  <p className="text-sm text-gray-300">
  Don&apos;t have an account?
</p>

  <Link
    href="/signup"
    className="mt-3 inline-block font-semibold text-emerald-400 transition hover:text-emerald-300 hover:underline"
  >
    Create Account
  </Link>
</div>

      </div>
    </div>
  );
}