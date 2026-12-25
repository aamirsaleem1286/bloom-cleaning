"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { type ReactNode, type MouseEvent } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap";
const variants: Record<Variant, string> = {
  primary:
    "btn-shine bg-brand text-white shadow-[0_10px_30px_rgba(15,138,95,0.28)] hover:bg-brand-dark hover:shadow-[0_14px_36px_rgba(15,138,95,0.34)] hover:-translate-y-0.5",
  secondary:
    "bg-brand-soft text-brand-dark hover:bg-brand-mint hover:-translate-y-0.5",
  outline:
    "border border-brand/30 text-brand-dark bg-white/50 hover:bg-brand-soft hover:border-brand",
  ghost: "text-brand-dark hover:bg-brand-soft",
  white:
    "btn-shine bg-white text-brand-dark shadow-lg hover:shadow-xl hover:-translate-y-0.5",
};
const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
  external?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  onClick,
  type = "button",
  disabled,
  ariaLabel,
  external,
}: Props) {
  const cls = cn(base, variants[variant], sizes[size], className);
  if (href) {
    const isExternal = external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("https://wa.me");
    if (isExternal) {
      return (
        <a href={href} className={cls} aria-label={ariaLabel} onClick={onClick} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
