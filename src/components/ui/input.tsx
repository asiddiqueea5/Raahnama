import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ className, label, error, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s/g, "-");

  return (
    <label className="block">
      {label && (
        <span className="text-xs uppercase tracking-[0.16em] text-slate/55">{label}</span>
      )}
      <input
        id={inputId}
        className={cn(
          "mt-2 w-full rounded-xl border bg-cream px-4 py-3 text-sm outline-none transition",
          "focus:border-pine focus:ring-2 focus:ring-pine/20",
          error ? "border-red-400" : "border-sand",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </label>
  );
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export function Textarea({ className, label, error, id, ...props }: TextareaProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s/g, "-");

  return (
    <label className="block">
      {label && (
        <span className="text-xs uppercase tracking-[0.16em] text-slate/55">{label}</span>
      )}
      <textarea
        id={inputId}
        className={cn(
          "mt-2 w-full rounded-xl border bg-cream px-4 py-3 text-sm outline-none transition resize-none",
          "focus:border-pine focus:ring-2 focus:ring-pine/20",
          error ? "border-red-400" : "border-sand",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </label>
  );
}
