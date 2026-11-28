import { BadgeCheck, ChartLine, Compass, Magnet } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";

const pillars = [
  { icon: Compass, title: "Estratégia personalizada" },
  { icon: Magnet, title: "Atração de clientes qualificados" },
  { icon: BadgeCheck, title: "Presença digital profissional" },
  { icon: ChartLine, title: "Decisões orientadas por resultados" },
];

export function Positioning() {
  return (
    <section id="proposta" aria-labelledby="proposta-title" className="section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <h2 id="proposta-title" className="text-heading text-terracota">
            Mais do que presença digital. Estratégia para crescer.
          </h2>
          <p className="mt-7 max-w-[32rem] text-cacau/85">
            Cada negócio possui objetivos, desafios e oportunidades diferentes. Por isso, cada
            estratégia é pensada de forma personalizada, combinando criatividade, análise de dados e
            posicionamento digital para alcançar resultados consistentes.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pl-6">
          <ul className="grid overflow-hidden rounded-[10px] border border-cacau/12 bg-cacau/12 sm:grid-cols-2 [&>li]:bg-creme gap-px">
            {pillars.map(({ icon: Icon, title }) => (
              <li
                key={title}
                className="flex items-center gap-5 p-6 sm:min-h-[12.5rem] sm:flex-col sm:items-start sm:justify-between sm:gap-10 sm:p-7 md:p-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-oliva/35 text-oliva">
                  <Icon className="size-[1.375rem]" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="text-title max-w-[15rem] text-cacau">{title}</h3>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
