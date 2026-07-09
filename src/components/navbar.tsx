"use client";
import { Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const supabase = createClient();
  const router = useRouter();

const [user, setUser] = useState<User | null>(null);
const [menuOpen, setMenuOpen] = useState(false);
const menuRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  })
  useEffect(() => {
  async function getUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);
  }

  getUser();
}, []);
useEffect(() => {
  function handleClickOutside(event: MouseEvent) {
    if (
      menuRef.current &&
      !menuRef.current.contains(event.target as Node)
    ) {
      setMenuOpen(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);
;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
  ? "border-b border-black/5 bg-white/95 shadow-xl backdrop-blur-xl"
  : "border-b border-white/20 bg-white/75 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-10 md:py-4">
        <div className="flex items-center gap-3">
          <button
  onClick={() => {
    if (user) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  }}
  className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-gray-50"
>
  <Menu className="h-5 w-5 text-forest" />
</button>
        <motion.div
  whileHover={{ scale: 1.06 }}
  transition={{ duration: 0.25 }}
>
  
  <Link href="/" className="flex items-center gap-3">
  
          <motion.span
  whileHover={{
    rotate: 8,
    scale: 1.12,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
    damping: 15,
  }}
  className="relative h-10 w-10 overflow-hidden rounded-full border border-emerald-300 shadow-lg shadow-emerald-500/20 md:h-11 md:w-11"
>
            <Image src={siteConfig.logo} alt="" fill className="object-cover" sizes="44px" />
          </motion.span>
          <span className="flex flex-col">
            <span className="font-display text-base tracking-tight text-forest md:text-lg">
              {siteConfig.name}
            </span>
            <span className="hidden text-[10px] tracking-wide text-pine/70 sm:block">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>
        </motion.div>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-slate/80 md:flex">
          <a
  href="#trips"
  className="relative pb-1 text-slate/80 transition-all duration-300 hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 after:transition-all after:duration-300 hover:after:w-full"
>
  Trips
</a>

<a
  href="#gallery"
  className="relative pb-1 text-slate/80 transition-all duration-300 hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 after:transition-all after:duration-300 hover:after:w-full"
>
  Gallery
</a>

<a
  href="#about"
  className="relative pb-1 text-slate/80 transition-all duration-300 hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 after:transition-all after:duration-300 hover:after:w-full"
>
  About
</a>

<a
  href="#contact"
  className="relative pb-1 text-slate/80 transition-all duration-300 hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 after:transition-all after:duration-300 hover:after:w-full"
>
  Contact
</a>

<a
  href="#faq"
  className="relative pb-1 text-slate/80 transition-all duration-300 hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 after:transition-all after:duration-300 hover:after:w-full"
>
  FAQ
</a>
        </nav>

        <div
  ref={menuRef}
  className="relative flex items-center gap-2 md:gap-3"
>
          {user ? (
  <div className="relative hidden md:block">
    <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="group flex items-center gap-2 rounded-full border border-white/40 bg-white/75 px-3 py-2 backdrop-blur-2xl shadow-[0_10px_35px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(16,185,129,0.18)]"
>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2D6A4F] via-[#1B4332] to-[#081C15] text-sm font-bold text-white shadow-[0_8px_25px_rgba(27,67,50,0.35)]">

  {user.email?.charAt(0).toUpperCase()}

  

</div>

      <div className="flex flex-col text-left">

  <span className="text-sm font-semibold text-slate-900">
    {(user.user_metadata?.full_name || "Traveler").split(" ")[0]}
  </span>


</div>
<ChevronDown
  className={`h-4 w-4 text-slate-500 transition-transform duration-300 ${
    menuOpen ? "rotate-180" : ""
  }`}
/>
    </button>

    {menuOpen && (
      <div className="absolute right-0 top-16 w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
        
        <Link
  href="/dashboard"
  className="block px-5 py-3 hover:bg-gray-100"
>
  📊 My Dashboard
</Link>

        <Link href="/dashboard" className="block px-5 py-3 hover:bg-gray-100">
          🎒 My Bookings
        </Link>

        <Link href="/rewards" className="block px-5 py-3 hover:bg-gray-100">
          🎁 Rewards
        </Link>

        <button
          onClick={async () => {
            await supabase.auth.signOut();
            window.location.href = "/";
          }}
          className="w-full px-5 py-3 text-left text-red-500 hover:bg-red-50"
        >
          🚪 Logout
        </button>
      </div>
    )}
  </div>
) : (
  <Link
    href="/login"
    className="hidden rounded-full px-4 py-2.5 text-xs font-medium text-forest transition hover:bg-forest/5 md:inline-block md:text-sm"
  >
    Login
  </Link>
)}
          
          <a
  href={siteConfig.whatsappLink}
  target="_blank"
  rel="noopener noreferrer"
  className="group relative overflow-hidden rounded-full bg-forest px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_10px_30px_rgba(22,74,55,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-pine hover:shadow-[0_18px_45px_rgba(22,74,55,0.45)]"
>
  <span className="relative z-10">Plan a Trip ✈️</span>

  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
</a>
        </div>
      </div>
    </motion.header>
  );
}
