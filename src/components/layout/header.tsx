"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type MouseEvent } from "react";

import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { Logo } from "@/components/layout/logo";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { navItems, site, whatsappLink, whatsappMessages } from "@/config/site";
import { goToSection, useActiveSection, useScrolledPast } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const sectionIds = navItems.map((item) => item.id);

export function Header() {
  const scrolled = useScrolledPast(24);
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingSection = useRef<string | null>(null);

  const handleMobileNav = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    pendingSection.current = id;
    setMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,padding] duration-500 ease-soft",
        scrolled
          ? "bg-creme/90 py-3 shadow-[0_1px_0_rgb(62_42_32/0.09)] backdrop-blur-md"
          : "bg-transparent py-5",
      )}
    >
      <div className="container-page flex items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[1rem] font-medium transition-colors duration-300",
                      isActive ? "text-terracota-deep" : "text-cacau/80 hover:text-cacau",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-terracota transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <MagneticButton asChild>
            <a
              href={whatsappLink(whatsappMessages.general)}
              {...externalLinkProps}
              className={buttonStyles("dark", "hidden min-h-11 px-5 py-3 text-[1rem] sm:inline-flex")}
            >
              Vamos conversar?
            </a>
          </MagneticButton>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              className="grid size-11 place-items-center rounded-full border border-cacau/15 text-cacau transition-colors hover:bg-cacau hover:text-creme md:hidden"
              aria-label="Abrir menu"
            >
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span className="h-[1.5px] w-full rounded-full bg-current" />
                <span className="h-[1.5px] w-3/4 self-end rounded-full bg-current" />
              </span>
            </Dialog.Trigger>

            <AnimatePresence>
              {menuOpen && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      className="fixed inset-0 z-50 bg-cacau/40 backdrop-blur-[2px]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </Dialog.Overlay>
                  <Dialog.Content
                    asChild
                    forceMount
                    onCloseAutoFocus={(event) => {
                      const id = pendingSection.current;
                      if (!id) return;
                      event.preventDefault();
                      pendingSection.current = null;
                      goToSection(id);
                    }}
                  >
                    <motion.div
                      className="fixed inset-x-0 top-0 z-50 flex max-h-dvh flex-col overflow-y-auto rounded-b-[18px] bg-creme px-[clamp(1.25rem,4vw,2.5rem)] pt-5 pb-8"
                      initial={{ y: "-100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex items-center justify-between">
                        <Dialog.Title className="sr-only">Menu</Dialog.Title>
                        <Dialog.Description className="sr-only">
                          Navegue pelas seções da página ou fale com Jéssica Marinho.
                        </Dialog.Description>
                        <Logo />
                        <Dialog.Close
                          className="relative grid size-11 place-items-center rounded-full border border-cacau/15 text-cacau transition-colors hover:bg-cacau hover:text-creme"
                          aria-label="Fechar menu"
                        >
                          <span aria-hidden="true" className="absolute h-[1.5px] w-5 rotate-45 rounded-full bg-current" />
                          <span aria-hidden="true" className="absolute h-[1.5px] w-5 -rotate-45 rounded-full bg-current" />
                        </Dialog.Close>
                      </div>

                      <nav aria-label="Navegação principal" className="mt-10">
                        <ul className="flex flex-col">
                          {navItems.map((item, index) => (
                            <motion.li
                              key={item.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.12 + index * 0.05, duration: 0.4 }}
                              className="border-b border-cacau/10"
                            >
                              <a
                                href={`#${item.id}`}
                                onClick={(event) => handleMobileNav(event, item.id)}
                                aria-current={active === item.id ? "location" : undefined}
                                className={cn(
                                  "flex items-center justify-between py-4 font-serif text-[2rem] leading-tight [font-variation-settings:'SOFT'_100]",
                                  active === item.id ? "text-terracota" : "text-cacau",
                                )}
                              >
                                {item.label}
                              </a>
                            </motion.li>
                          ))}
                        </ul>
                      </nav>

                      <div className="mt-8 flex flex-col gap-3">
                        <a
                          href={whatsappLink(whatsappMessages.general)}
                          {...externalLinkProps}
                          className={buttonStyles("primary", "w-full")}
                        >
                          <WhatsAppIcon className="size-5" />
                          Vamos conversar?
                        </a>
                        <a
                          href={site.instagramUrl}
                          {...externalLinkProps}
                          className={buttonStyles("outline", "w-full")}
                        >
                          <InstagramIcon className="size-[1.125rem]" />
                          Me acompanhar no Instagram
                        </a>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
