"use client";

import { CalendarCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { PackageCard } from "@/components/sections/package-card";
import { PackageDialog } from "@/components/sections/package-dialog";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { Reveal } from "@/components/ui/reveal";
import { whatsappLink, whatsappMessages } from "@/config/site";
import { type Category, categoryLabels, packages } from "@/content/packages";
import { cn } from "@/lib/utils";

type Filter = "todos" | Category;

const filters: Filter[] = ["todos", "trafego", "social", "seo", "ecommerce"];

const countFor = (filter: Filter) =>
  filter === "todos" ? packages.length : packages.filter((p) => p.categories.includes(filter)).length;

export function Services() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === "todos" ? packages : packages.filter((p) => p.categories.includes(filter))),
    [filter],
  );
  const openPackage = packages.find((p) => p.id === openId) ?? null;

  return (
    <section
      id="servicos"
      tabIndex={-1}
      aria-labelledby="servicos-title"
      className="section-y bg-creme-deep"
    >
      <div className="container-page">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 id="servicos-title" className="text-heading text-terracota lg:col-span-7">
            Encontre a estratégia ideal para o seu negócio.
          </h2>
          <p className="text-lead text-cacau/85 lg:col-span-5 lg:pb-1">
            Soluções personalizadas para diferentes momentos e objetivos da sua empresa.
          </p>
        </Reveal>

        <div
          role="group"
          aria-label="Filtrar pacotes por serviço"
          className="mt-12 -mx-[clamp(1.25rem,4vw,2.5rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {filters.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[0.9375rem] font-medium transition-colors duration-300",
                  active
                    ? "border-cacau bg-cacau text-creme"
                    : "border-cacau/15 text-cacau hover:border-cacau/40",
                )}
              >
                {item === "todos" ? "Todos os pacotes" : categoryLabels[item]}
                <span className={cn("text-[0.8125rem] tabular-nums", active ? "text-dourado" : "text-oliva")}>
                  {countFor(item)}
                </span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {visible.length === 1 ? "1 pacote exibido" : `${visible.length} pacotes exibidos`}
        </p>

        <motion.ul layout className="mt-8 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((pkg) => (
              <motion.li
                key={pkg.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <PackageCard pkg={pkg} onOpen={setOpenId} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-10">
          <div className="grain flex flex-col gap-6 overflow-hidden rounded-[14px] bg-oliva p-7 text-creme-light sm:flex-row sm:items-center sm:gap-8 md:p-10">
            <span className="grid size-[4.5rem] shrink-0 place-items-center rounded-full border border-dourado/80 text-dourado">
              <span className="grid size-[3.5rem] place-items-center rounded-full border border-dourado/40">
                <CalendarCheck className="size-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </span>
            <div>
              <h3 className="font-serif text-[1.5rem] leading-tight [font-variation-settings:'SOFT'_100]">
                Acompanhamento semanal em todas as modalidades
              </h3>
              <p className="mt-2 max-w-[46rem] text-creme-light/90">
                Em todas as modalidades, contamos com reuniões semanais para alinhamento estratégico,
                acompanhamento das demandas e direcionamento dos próximos passos, em dia e horário
                conveniente para o seu negócio.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-5 border-t border-cacau/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[34rem] text-cacau/85">
            Ainda em dúvida sobre qual pacote escolher? Me conte sobre o seu negócio e eu te ajudo a
            encontrar o mais adequado.
          </p>
          <a
            href={whatsappLink(whatsappMessages.recommendation)}
            {...externalLinkProps}
            className={buttonStyles("outline", "self-start sm:self-auto")}
          >
            <WhatsAppIcon className="size-5" />
            Pedir uma indicação
          </a>
        </div>
      </div>

      <PackageDialog pkg={openPackage} onClose={() => setOpenId(null)} />
    </section>
  );
}
