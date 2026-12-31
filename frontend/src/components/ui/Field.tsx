import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "w-full rounded-lg border border-line px-3 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40";
const control = (tone: "white" | "mist" = "white") => cn(base, "h-11", tone === "mist" ? "bg-mist" : "bg-white");

type Tone = { tone?: "white" | "mist" };

export function Input({ tone, className, ...props }: ComponentProps<"input"> & Tone) {
  return <input {...props} className={cn(control(tone), className)} />;
}

export function Select({ tone, className, ...props }: ComponentProps<"select"> & Tone) {
  return <select {...props} className={cn(control(tone), className)} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea {...props} className={cn(base, "bg-white py-2", className)} />;
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Label + control + error line, with the error announced through aria-describedby. */
export function Field({ id, label, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>
      {children}
      <p id={`${id}-error`} className="num mt-1 min-h-4 text-xs text-red-700">
        {error}
      </p>
      {hint && <p className="num text-xs text-slate">{hint}</p>}
    </div>
  );
}
