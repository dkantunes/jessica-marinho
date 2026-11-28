"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { CategoryTags } from "@/components/ui/category";
import { whatsappLink, whatsappMessages } from "@/config/site";
import type { ServicePackage } from "@/content/packages";
import { useMediaQuery } from "@/lib/hooks";
import { keepTogether } from "@/lib/text";

type PackageDialogProps = {
  pkg: ServicePackage | null;
  onClose: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Modal individual de cada pacote (Radix Dialog + Motion).
 * Centralizado no desktop e em formato de bottom sheet no celular, com cabeçalho e
 * rodapé fixos enquanto o conteúdo rola. Fecha com ESC, clique fora ou no botão.
 */
export function PackageDialog({ pkg, onClose }: PackageDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 640px)", true);
  // Mantém o último pacote visível durante a animação de saída.
  const [shown, setShown] = useState<ServicePackage | null>(pkg);
  if (pkg && pkg !== shown) setShown(pkg);

  const open = pkg !== null;
  const current = pkg ?? shown;

  const panelMotion = isDesktop
    ? {
        initial: { opacity: 0, y: 24, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 16, scale: 0.98 },
      }
    : {
        initial: { y: "100%" },
        animate: { y: 0 },
        exit: { y: "100%" },
      };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AnimatePresence>
        {open && current && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-cacau/50 backdrop-blur-[3px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Dialog.Overlay>

            <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
              <Dialog.Content asChild forceMount>
                <motion.div
                  {...panelMotion}
                  transition={{ duration: 0.5, ease }}
                  className="pointer-events-auto relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[20px] bg-creme shadow-[0_40px_80px_-40px_rgb(62_42_32/0.6)] sm:max-h-[88dvh] sm:max-w-[44rem] sm:rounded-[14px]"
                >
                  <span aria-hidden="true" className="mx-auto mt-3 h-1 w-10 rounded-full bg-cacau/20 sm:hidden" />

                  <div className="flex items-start justify-between gap-4 border-b border-cacau/10 px-6 pt-4 pb-5 sm:px-10 sm:pt-8">
                    <CategoryTags categories={current.categories} />
                    <Dialog.Close
                      className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-cacau transition-colors hover:bg-cacau hover:text-creme"
                      aria-label="Fechar"
                    >
                      <X className="size-5" strokeWidth={1.75} />
                    </Dialog.Close>
                  </div>

                  <div className="overflow-y-auto overscroll-contain px-6 py-7 sm:px-10 sm:py-9">
                    <Dialog.Title className="font-serif text-[clamp(1.875rem,1.5rem+1.4vw,2.5rem)] leading-[1.08] tracking-[-0.015em] text-terracota [font-variation-settings:'SOFT'_100]">
                      {keepTogether(current.name)}
                    </Dialog.Title>
                    <Dialog.Description className="mt-3 font-serif text-[1.25rem] leading-snug text-cacau italic [font-variation-settings:'SOFT'_100]">
                      {current.tagline}
                    </Dialog.Description>

                    <div className="mt-6 flex flex-col gap-4 text-cacau/85">
                      {current.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <h3 className="mt-9 text-[1rem] font-semibold text-oliva">Serviços contemplados</h3>
                    <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {current.services.map((service) => (
                        <li key={service} className="flex items-start gap-3 text-[1.0625rem] leading-snug text-cacau">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-dourado/25 text-[#7a6136]">
                            <Check className="size-3" strokeWidth={2.75} aria-hidden="true" />
                          </span>
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col-reverse gap-3 border-t border-cacau/10 bg-creme-deep/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-end sm:px-10">
                    <Dialog.Close className={buttonStyles("outline", "sm:w-auto")}>Fechar</Dialog.Close>
                    <a
                      href={whatsappLink(whatsappMessages.package(current.name))}
                      {...externalLinkProps}
                      className={buttonStyles("primary")}
                    >
                      <WhatsAppIcon className="size-5" />
                      Tenho interesse neste pacote
                    </a>
                  </div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
