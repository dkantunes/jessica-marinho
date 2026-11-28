"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { assetPath } from "@/config/site";
import { resultShots } from "@/content/results";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

// Ordem visual: visão geral em largura total; abaixo, tendência (larga) e tempo real (estreito).
const layout = ["lg:col-span-12", "lg:col-span-9", "lg:col-span-3"];

export function ResultsGallery() {
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  if (active !== null && active !== shown) setShown(active);

  const total = resultShots.length;
  const go = (step: number) =>
    setActive((current) => (current === null ? current : (current + step + total) % total));

  const shot = resultShots[active ?? shown];

  return (
    <>
      <ul className="grid gap-5 lg:grid-cols-12">
        {resultShots.map((item, index) => (
          <li key={item.src} className={cn("flex", layout[index])}>
            <figure className="flex w-full flex-col">
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-haspopup="dialog"
                className="group relative flex flex-1 items-center justify-center overflow-hidden rounded-[12px] bg-white p-2 ring-1 ring-dourado/35 transition-[transform,box-shadow] duration-500 ease-soft hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.6)] focus-visible:outline-dourado sm:p-3"
              >
                <img
                  src={assetPath(item.src)}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  decoding="async"
                  className="h-auto w-full rounded-[6px]"
                  loading="lazy"
                />
                <span className="absolute right-3 bottom-3 inline-flex sm:right-4 sm:bottom-4 items-center gap-2 rounded-full bg-cacau/90 px-3.5 py-2 text-[0.875rem] font-medium text-creme transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  Ampliar
                </span>
                <span className="sr-only">Ampliar imagem: {item.caption}</span>
              </button>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog.Root open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <AnimatePresence>
          {active !== null && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  className="fixed inset-0 z-50 bg-cacau/90 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                />
              </Dialog.Overlay>
              <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10">
                <Dialog.Content
                  asChild
                  forceMount
                  onKeyDown={(event) => {
                    if (event.key === "ArrowRight") go(1);
                    if (event.key === "ArrowLeft") go(-1);
                  }}
                >
                  <motion.div
                    className="pointer-events-auto relative flex max-h-full w-full max-w-[84rem] flex-col items-center"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <Dialog.Title className="sr-only">Resultado ampliado</Dialog.Title>
                    <Dialog.Description className="sr-only">{shot.caption}</Dialog.Description>

                    <div className="mb-3 flex w-full items-center justify-between gap-4 text-creme">
                      <span className="text-[0.9375rem] tabular-nums text-creme/75">
                        {(active ?? shown) + 1} de {total}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => go(-1)}
                          aria-label="Imagem anterior"
                          className="grid size-11 place-items-center rounded-full border border-creme/25 transition-colors hover:bg-creme hover:text-cacau"
                        >
                          <ChevronLeft className="size-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => go(1)}
                          aria-label="Próxima imagem"
                          className="grid size-11 place-items-center rounded-full border border-creme/25 transition-colors hover:bg-creme hover:text-cacau"
                        >
                          <ChevronRight className="size-5" />
                        </button>
                        <Dialog.Close
                          aria-label="Fechar"
                          className="grid size-11 place-items-center rounded-full bg-creme text-cacau transition-colors hover:bg-dourado"
                        >
                          <X className="size-5" />
                        </Dialog.Close>
                      </div>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={shot.src}
                        className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-[12px] bg-white p-2 sm:p-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <img
                          src={assetPath(shot.src)}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          className="h-auto max-h-[72dvh] w-auto max-w-full rounded-[6px] object-contain"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </Dialog.Content>
              </div>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}
