import { Reveal } from "@/components/ui/reveal";

// Estrutura adaptada do componente "Vertical How It Works Timeline" (ln-dev7), obtido via 21st.dev:
// lista ordenada com trilho tracejado e marcadores numerados. Aqui o trilho fica vertical no
// celular e horizontal no desktop, com a numeração editorial da marca.

const steps = [
  {
    title: "Diagnóstico",
    body: "Entendimento do negócio, público, objetivos e necessidades.",
  },
  {
    title: "Planejamento",
    body: "Definição das estratégias e escolha dos serviços mais adequados.",
  },
  {
    title: "Execução",
    body: "Implementação das campanhas, gestão das redes e desenvolvimento dos conteúdos.",
  },
  {
    title: "Acompanhamento",
    body: "Análise de resultados, reuniões de alinhamento e otimização contínua.",
  },
];

export function Process() {
  return (
    <section id="como-funciona" aria-labelledby="processo-title" className="section-y">
      <div className="container-page">
        <Reveal>
          <h2 id="processo-title" className="text-heading max-w-[46rem] text-terracota">
            Uma parceria estratégica, do planejamento aos resultados.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ol className="relative mt-16 ml-4 flex flex-col gap-12 border-l border-dashed border-cacau/25 pl-10 sm:pl-12 lg:ml-0 lg:grid lg:grid-cols-4 lg:gap-10 lg:border-t lg:border-l-0 lg:pt-14 lg:pl-0">
            {steps.map((step, index) => (
              <li key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[3.05rem] grid size-5 place-items-center rounded-full border border-dourado bg-creme sm:-left-[3.55rem] lg:-top-[4.15rem] lg:left-0"
                >
                  <span className="size-2 rounded-full bg-oliva" />
                </span>
                <span className="block font-serif text-[3.75rem] leading-none text-terracota tabular-nums [font-variation-settings:'SOFT'_100] lg:text-[4.5rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-title mt-5 text-cacau">{step.title}</h3>
                <p className="mt-3 max-w-[22rem] text-cacau/80">{step.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
