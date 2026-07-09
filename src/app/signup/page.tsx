"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import FloatingParticles from "@/components/floating-particles";

export default function SignupPage() {
  const supabase = createClient();
const router = useRouter();

const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();

  setError("");

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  setLoading(true);
  const { data: existingProfile } = await supabase
  .from("profiles")
  .select("id")
  .eq("email", email.trim().toLowerCase())
  .maybeSingle();

if (existingProfile) {
  setLoading(false);
  setError("An account with this email already exists. Please login.");
  return;
}

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone: phone,
      },
    },
  });

  setLoading(false);

  if (error) {
    setError(error.message);
    return;
  }

 const { error: loginError } = await supabase.auth.signInWithPassword({
  email,
  password,
});

if (loginError) {
  setError(loginError.message);
  return;
}

router.push("/");
router.refresh();
};

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0">

  <img
  src="/photos/travel-bg.jpg"
  className="h-full w-full object-cover"
  alt="Travel Background"
/>

  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/70" />
  <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-emerald-500/20 blur-[140px]" />

<div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-green-400/15 blur-[180px]" />

</div>

      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-green-500/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      <FloatingParticles />

      <motion.div
  initial={{ opacity: 0, y: 40, scale: 0.95 }}
  animate={{ opacity: 1, y: 0, scale: 1 }}
  whileHover={{
    rotateX: 3,
    rotateY: -3,
    scale: 1.02,
  }}
  transition={{
    duration: 0.5,
    type: "spring",
    stiffness: 120,
  }}
  style={{
    transformStyle: "preserve-3d",
    perspective: 1000,
  }}
  className="relative z-10 ml-auto flex min-h-screen w-full max-w-xl items-center px-6"
>
        <div className="w-full rounded-[38px]
border border-white/20
bg-white/10
p-10
backdrop-blur-3xl
shadow-[0_30px_100px_rgba(0,0,0,.55)]
transition-all duration-500
hover:shadow-[0_40px_120px_rgba(16,185,129,.45)]
hover:border-green-400/40">
        <motion.div
  className="mb-6 flex justify-center"
  animate={{
    y: [0, -8, 0],
    scale: [1, 1.03, 1],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <img
    src="/photos/profile.jpg"
    alt="Raahnamatrips Logo"
    className="h-28 w-28 rounded-full border-4 border-white shadow-2xl"
  />
</motion.div>
        <p className="text-center text-sm uppercase tracking-[6px] text-green-300">
          Welcome To
        </p>

        <motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3, duration: 0.8 }}
  className="mt-3 text-center text-5xl font-extrabold bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent"
>
  Raahnamatrips
</motion.h1>

        <motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.6 }}
  className="mt-4 text-center text-gray-300 leading-7"
>
  Create your account and unlock exclusive travel rewards.
</motion.p>

        {/* Google Button */}
        <button
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-white py-3 font-semibold text-gray-900 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl active:scale-[0.98]"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            className="h-6 w-6"
          />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/20"></div>
          <span className="text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-white/20"></div>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">

          <input
  type="text"
  value={fullName}
  onChange={(e) => setFullName(e.target.value)}
  placeholder="Full Name"
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Email"
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <input
  type="tel"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  placeholder="Phone Number"
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Password"
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <input
  type="password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  placeholder="Confirm Password"
  className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-gray-400 outline-none"
/>

          <button
          type="submit"
          disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-green-600 via-emerald-500 to-green-400 py-3 font-bold text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(34,197,94,.45)] active:scale-[0.98]"
          >
            {loading ? "Creating Account..." : "Create Account"}

          </button>
          {error && (
  <p className="text-center text-red-400 text-sm">
    {error}
  </p>
)}

        </form>

        <p className="mt-6 text-center text-gray-300">
          Already have an account?
          <a
            href="/login"
            className="ml-2 font-semibold text-green-400 hover:underline"
          >
            Login
          </a>
        </p>
        </div>

      </motion.div>

    </div>
  );
}