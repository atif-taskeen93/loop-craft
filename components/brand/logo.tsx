import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Loop Craft — brand logo (original).
 *
 * The mark is a gradient tile with a glass sheen holding an open "orbit loop"
 * — a continuous ring with a travelling node = iteration + craft in motion.
 * `animated` makes the node orbit (used in the hero).
 *
 * Variants keep the same premium tile:
 *   - "loop"      : orbit loop (default)
 *   - "interlock" : two interlocking rounded squares
 *   - "monogram"  : "LC" lettermark
 */
export type LogoVariant = "loop" | "interlock" | "monogram";

type LogoMarkProps = {
  variant?: LogoVariant;
  className?: string;
  uid?: string;
  animated?: boolean;
  title?: string;
};

export function LogoMark({
  variant = "loop",
  className,
  uid,
  animated = false,
  title = "Loop Craft",
}: LogoMarkProps) {
  const id = `${variant}-${uid ?? "d"}`;
  return (
    <svg
      viewBox="0 0 44 44"
      role="img"
      aria-label={title}
      className={cn("size-9 shrink-0", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`tile-${id}`} x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="48%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id={`sheen-${id}`} x1="0" y1="0" x2="0" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Tile + glass sheen + inner light border for depth */}
      <rect x="0" y="0" width="44" height="44" rx="13" fill={`url(#tile-${id})`} />
      <rect x="0" y="0" width="44" height="44" rx="13" fill={`url(#sheen-${id})`} />
      <rect x="0.75" y="0.75" width="42.5" height="42.5" rx="12.25" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.2" />

      {variant === "loop" && (
        <g>
          {/* open ring */}
          <circle
            cx="22"
            cy="22"
            r="11"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.95"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeDasharray="50 19"
            transform="rotate(-52 22 22)"
          />
          {/* travelling node — orbits when animated */}
          <g
            style={{ transformOrigin: "22px 22px" }}
            className={animated ? "[animation:spin_7s_linear_infinite]" : undefined}
          >
            <circle cx="22" cy="11" r="3.1" fill="#ffffff" />
            <circle cx="22" cy="11" r="5.4" fill="#ffffff" fillOpacity="0.25" />
          </g>
        </g>
      )}

      {variant === "interlock" && (
        <g fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinejoin="round" strokeOpacity="0.95">
          <rect x="11.5" y="11.5" width="14" height="14" rx="4.5" />
          <rect x="18.5" y="18.5" width="14" height="14" rx="4.5" />
        </g>
      )}

      {variant === "monogram" && (
        <g fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.96">
          <path d="M15 13 V31 H23" />
          <path d="M33 17 A7 7 0 1 0 33 27" />
        </g>
      )}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-heading text-xl font-bold leading-none tracking-tight text-foreground",
        className
      )}
    >
      Loop<span className="text-gradient">Craft</span>
    </span>
  );
}

type LogoProps = {
  variant?: LogoVariant;
  showWordmark?: boolean;
  animated?: boolean;
  className?: string;
  markClassName?: string;
  uid?: string;
};

export function Logo({
  variant = "loop",
  showWordmark = true,
  animated = false,
  className,
  markClassName,
  uid,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark variant={variant} className={markClassName} uid={uid} animated={animated} />
      {showWordmark && <Wordmark />}
    </span>
  );
}
