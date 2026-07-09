import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  glass = false,
}: {
  className?: string;
  children: React.ReactNode;
  glass?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-sand p-6",
        glass
  ? "bg-white/75 backdrop-blur-2xl border border-white/40 shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(16,185,129,0.15)]"
  : "bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-2xl text-forest">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate/65">{description}</p>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  icon,
  trend,
}: {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: string;
}) {
  return (
    <Card glass className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-600">{label}</p>
          <p className="mt-3 font-display text-4xl font-bold tracking-tight text-forest">{value}</p>
          {trend && <p className="mt-1 text-xs text-pine">{trend}</p>}
        </div>
        {icon && (
          <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 to-green-400/10 p-4 text-emerald-600 shadow-lg">{icon}</div>
        )}
      </div>
    </Card>
  );
}
