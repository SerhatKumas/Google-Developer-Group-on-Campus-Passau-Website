import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** Bold, uppercase label. `color` lets a heading sit on a fixed-colour surface (e.g. the blue hero). */
export function SectionHeading({
  children,
  icon: Icon,
  compact = false,
  muted = false,
}: {
  children: ReactNode;
  icon?: LucideIcon;
  compact?: boolean;
  muted?: boolean;
}) {
  return (
    <h2 className={muted ? "tp-sec-h text-(--text-muted)" : "tp-sec-h"} style={compact ? { marginBottom: 6 } : undefined}>
      {Icon && <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
      {children}
    </h2>
  );
}
