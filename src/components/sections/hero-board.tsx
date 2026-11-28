"use client";

import { Heart, MousePointerClick, Search, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

import { assetPath } from "@/config/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

type Tile = { className: string; content: ReactNode };

/**
 * Composição editorial inspirada na grade de planejamento de feed usada por social medias.
 * As peças entram em sequência, como publicações sendo organizadas no perfil.
 */
const tiles: Tile[] = [
  {
    className: "bg-terracota grain",
    content: (
      <>
        <span className="absolute right-[17%] top-[16%] size-[17%] rounded-full bg-dourado" />
        <span className="absolute bottom-0 left-1/2 h-[60%] w-[50%] -translate-x-1/2 rounded-t-full bg-creme/95" />
      </>
    ),
  },
  {
    className: "bg-creme-deep",
    content: (
      <span className="absolute inset-0 grid place-items-center font-serif text-[40cqw] leading-none text-cacau italic [font-variation-settings:'SOFT'_100]">
        Aa
      </span>
    ),
  },
  {
    className: "bg-oliva grain",
    content: (
      <>
        <span className="absolute left-1/2 top-[22%] size-[44%] -translate-x-1/2 rounded-full bg-dourado" />
        <span className="absolute inset-x-0 bottom-0 h-[38%] bg-cacau/25" />
      </>
    ),
  },
  {
    className: "bg-cacau",
    content: (
      <span className="absolute inset-[15%] flex flex-col justify-between">
        <span className="flex items-center gap-[7cqw]">
          <span className="size-[17cqw] rounded-full bg-terracota" />
          <span className="flex flex-col gap-[4cqw]">
            <span className="h-[4cqw] w-[30cqw] rounded-full bg-creme/45" />
            <span className="h-[4cqw] w-[20cqw] rounded-full bg-creme/25" />
          </span>
        </span>
        <span className="flex items-center gap-[5cqw]">
          <Heart className="size-[18cqw] fill-terracota text-terracota" strokeWidth={1.5} />
          <span className="h-[4cqw] w-[26cqw] rounded-full bg-creme/30" />
        </span>
      </span>
    ),
  },
  {
    className: "bg-creme-light ring-1 ring-inset ring-dourado/60",
    content: (
      <>
        <span className="absolute inset-[7%] rounded-full border border-dourado/70" />
        <img
          src={assetPath("/images/selo-jessica-marinho.webp")}
          alt=""
          width={512}
          height={512}
          decoding="async"
          className="absolute inset-[13%] size-[74%] rounded-full"
        />
      </>
    ),
  },
  {
    className: "bg-[#ecdcc0]",
    content: (
      <span className="absolute inset-0 grid place-items-center">
        <Search className="size-[46cqw] text-cacau" strokeWidth={1.1} />
      </span>
    ),
  },
  {
    className: "bg-creme-deep",
    content: (
      <span className="absolute inset-0 grid place-items-center">
        <ShoppingBag className="size-[46cqw] text-terracota" strokeWidth={1.1} />
      </span>
    ),
  },
  {
    className: "bg-terracota grain",
    content: (
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
        <motion.path
          d="M12 74 C 30 72, 34 54, 50 56 S 72 32, 88 26"
          fill="none"
          stroke="#FAF3EB"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.05, duration: 1.1, ease }}
        />
        <motion.circle
          cx="88"
          cy="26"
          r="5.5"
          fill="#C9A96A"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2, duration: 0.4, ease }}
        />
      </svg>
    ),
  },
  {
    className: "bg-oliva grain",
    content: (
      <span className="absolute inset-0 grid place-items-center">
        <span className="absolute size-[62%] rounded-full border border-creme/25" />
        <span className="absolute size-[42%] rounded-full border border-creme/35" />
        <MousePointerClick className="relative size-[34cqw] text-creme" strokeWidth={1.3} />
      </span>
    ),
  },
];

function Seal() {
  return (
    <svg viewBox="0 0 120 120" className="size-full" aria-hidden="true">
      <circle cx="60" cy="60" r="59" fill="#3E2A20" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="#C9A96A" strokeOpacity="0.5" strokeWidth="0.75" />
      <defs>
        <path id="seal-circle" d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0" />
      </defs>
      <text
        fill="#C9A96A"
        fontSize="10.5"
        style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
      >
        <textPath href="#seal-circle" textLength="255" lengthAdjust="spacing">
          estratégia ✦ criatividade ✦ presença digital ✦
        </textPath>
      </text>
      <path
        d="M60 49 L62.6 57.4 L71 60 L62.6 62.6 L60 71 L57.4 62.6 L49 60 L57.4 57.4 Z"
        fill="#C9A96A"
      />
    </svg>
  );
}

export function HeroBoard() {
  return (
    <div className="relative mx-auto w-full max-w-[23rem] sm:max-w-[27rem] lg:max-w-[30rem]">
      <svg
        aria-hidden="true"
        viewBox="-100 -100 200 200"
        className="absolute -top-[14%] -right-[18%] w-[120%] text-creme-deep"
      >
        <path
          fill="currentColor"
          d="M44.7,-58.3C57.1,-48.8,65.6,-34.1,69.9,-18.2C74.2,-2.3,74.3,14.7,67.4,28.4C60.5,42.1,46.6,52.5,31.4,59.9C16.2,67.3,-0.3,71.7,-16.7,68.8C-33.1,65.9,-49.4,55.7,-60.3,41.4C-71.2,27.1,-76.7,8.7,-74,-8.4C-71.3,-25.5,-60.4,-41.3,-46.4,-50.6C-32.4,-59.9,-16.2,-62.7,-0.2,-62.5C15.8,-62.3,32.3,-67.8,44.7,-58.3Z"
        />
      </svg>

      <figure className="relative">
        <motion.div
          className="relative -rotate-2 rounded-[14px] border border-cacau/10 bg-creme-light p-2.5 shadow-[0_32px_64px_-36px_rgb(62_42_32/0.45)]"
          initial={{ opacity: 0, rotate: -5, y: 16 }}
          animate={{ opacity: 1, rotate: -2, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <div className="grid grid-cols-3 gap-2">
            {tiles.map((tile, index) => (
              <motion.div
                key={index}
                className={cn("@container relative aspect-square overflow-hidden rounded-[6px]", tile.className)}
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.08, duration: 0.55, ease }}
              >
                {tile.content}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="absolute -bottom-9 -left-2 size-28 sm:-left-8 sm:size-32"
          initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ delay: 1.1, duration: 1.1, ease }}
        >
          <Seal />
        </motion.div>

        <figcaption className="sr-only">
          Composição gráfica em grade, inspirada no planejamento de feed das redes sociais, com
          elementos que representam tráfego pago, social media, SEO e e-commerce.
        </figcaption>
      </figure>
    </div>
  );
}
