import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "light" | "outline-light";

const base =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[1.0625rem] font-semibold leading-none tracking-[-0.005em] whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 ease-soft select-none";

const variants: Record<Variant, string> = {
  primary: "bg-terracota text-creme-light hover:bg-terracota-deep",
  dark: "bg-cacau text-creme hover:bg-terracota",
  outline:
    "border border-cacau/25 text-cacau hover:border-cacau hover:bg-cacau hover:text-creme",
  light: "bg-creme-light text-cacau hover:bg-creme",
  "outline-light":
    "border border-creme-light/60 text-creme-light hover:border-creme-light hover:bg-creme-light hover:text-terracota-deep",
};

export function buttonStyles(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
