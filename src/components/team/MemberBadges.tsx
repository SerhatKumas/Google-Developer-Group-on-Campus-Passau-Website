import { GraduationCap, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function LeadBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide bg-(--google-yellow) text-(--ink)",
        className
      )}
    >
      <Star className="w-3 h-3 fill-current" aria-hidden="true" />
      {label}
    </span>
  );
}

export function RoleBadge({ role, accentColor, className }: { role: string; accentColor: string; className?: string }) {
  return (
    <span
      className={cn("inline-flex max-w-full items-center gap-2 rounded-full py-1 pl-2.5 pr-3 text-[13px] font-semibold", className)}
      style={{ backgroundColor: `color-mix(in srgb, ${accentColor} 14%, transparent)` }}
    >
      <span className="w-2 h-2 shrink-0 rounded-full" style={{ backgroundColor: accentColor }} aria-hidden="true" />
      <span className="min-w-0 wrap-anywhere">{role}</span>
    </span>
  );
}

export function Degree({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("flex items-start gap-2", className)}>
      <GraduationCap className="mt-0.5 w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </p>
  );
}
