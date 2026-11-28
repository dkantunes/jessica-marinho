"use client";

import { AnimatePresence, motion } from "motion/react";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { externalLinkProps } from "@/components/ui/button-styles";
import { whatsappLink, whatsappMessages } from "@/config/site";
import { useScrolledPast } from "@/lib/hooks";

/** Botão fixo de WhatsApp. Aparece depois da primeira dobra, para não competir com os CTAs do topo. */
export function WhatsAppFloat() {
  const visible = useScrolledPast(560);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="whatsapp-float"
          href={whatsappLink(whatsappMessages.general)}
          {...externalLinkProps}
          aria-label="Conversar com Jéssica Marinho pelo WhatsApp"
          className="group fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-terracota text-creme-light shadow-[0_14px_32px_-12px_rgb(62_42_32/0.6)] outline-offset-4 transition-colors duration-300 hover:bg-terracota-deep sm:right-7 sm:bottom-7 sm:size-[3.75rem]"
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 12 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <span
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full border border-dourado/70"
          />
          <WhatsAppIcon className="size-7" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-4 hidden translate-x-1 rounded-full bg-cacau px-4 py-2 text-[0.9375rem] font-medium whitespace-nowrap text-creme opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
          >
            Fale comigo no WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
