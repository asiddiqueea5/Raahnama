"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Map,
  Calendar,
  CreditCard,
  Ticket,
  Gift,
  Star,
  Image,
  HelpCircle,
  FileText,
  Mail,
  Settings,
  LogOut,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/auth/actions";

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/tours", label: "Tours", icon: Map },
  { href: "/admin/bookings", label: "Bookings", icon: Calendar },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/scratch-rewards", label: "Scratch Rewards", icon: Gift },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/gallery", label: "Gallery", icon: Image },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/blogs", label: "Blogs", icon: FileText },
  { href: "/admin/contacts", label: "Contact Requests", icon: Mail },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-forest/20 bg-forest text-cream">
      <div className="border-b border-cream/10 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-cream/50">Admin Panel</p>
        <Link href="/admin" className="font-display mt-1 block text-xl">
          Raahnamatrips
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {adminNav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition",
                active
                  ? "bg-cream/15 font-medium text-cream"
                  : "text-cream/70 hover:bg-cream/10 hover:text-cream"
              )}
            >
              {active && (
                <motion.span
                  layoutId="admin-nav"
                  className="absolute inset-0 rounded-xl bg-cream/15"
                />
              )}
              <Icon className="relative h-4 w-4" />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <form action={signOut} className="border-t border-cream/10 p-4">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-cream/70 transition hover:bg-red-500/20 hover:text-red-200"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </form>
    </aside>
  );
}
