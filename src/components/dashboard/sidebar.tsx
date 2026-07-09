"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  House,
  LayoutDashboard,
  User,
  Calendar,
  Ticket,
  Gift,
  Bell,
  Heart,
  MapPin,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/auth/actions";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "My Profile", icon: User },
  { href: "/dashboard/bookings", label: "My Bookings", icon: Calendar },
  { href: "/dashboard/coupons", label: "Coupons", icon: Ticket },
  { href: "/dashboard/scratch-cards", label: "Scratch Cards", icon: Gift },
  { href: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
  { href: "/dashboard/destinations", label: "Saved Destinations", icon: MapPin },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar({ userName }: { userName?: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-sand bg-white/80 backdrop-blur-xl">
      <div className="border-b border-sand p-6">
        <Link href="/" className="font-display text-xl text-forest">
          Raahnamatrips
        </Link>
        <p className="mt-1 text-xs text-slate/55">Welcome, {userName ?? "Traveller"}</p>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        <Link
  href="/"
  className="mb-4 flex items-center gap-3 rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-pine"
>
  <House className="h-4 w-4" />
  Home
</Link>
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition",
                active
                  ? "bg-pine/10 font-medium text-forest"
                  : "text-slate/70 hover:bg-cream hover:text-forest"
              )}
            >
              {active && (
                <motion.span
                  layoutId="dashboard-nav"
                  className="absolute inset-0 rounded-xl bg-pine/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <Icon className="relative h-4 w-4" />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <form action={signOut} className="border-t border-sand p-4">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-slate/70 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </form>
    </aside>
  );
}
