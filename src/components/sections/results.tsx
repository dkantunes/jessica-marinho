import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { ResultsGallery } from "@/components/sections/results-gallery";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { whatsappLink, whatsappMessages } from "@/config/site";
import { resultHighlights } from "@/content/results";

export function Results() {
  return (
    <section
      id="resultados"
      tabIndex={-1}
      aria-labelledby="resultados-title"
      className="section-y relative overflow-hidden bg-cacau text-creme"
    >
      <span
        aria-hidden="true"
        className="absolute -top-48 -left-48 size-[30rem] rounded-full border border-dourado/20"
      />

      <div className="container-page relative">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="resultados-title"
            className="text-heading text-creme-light lg:col-span-7"
          >
            Resultados reais, direto do painel de vendas.
          </h2>
          <p className="text-lead text-creme/80 lg:col-span-5 lg:pb-1">
            <span className="block">Estratégia aplicada, crescimento no painel.</span>
            <span className="block font-medium text-creme-light">O próximo pode ser o seu negócio.</span>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] bg-dourado/25 lg:grid-cols-4">
            {resultHighlights.map((item) => (
              <div key={item.label} className="flex flex-col bg-cacau p-5 sm:p-7 lg:p-8">
                <dt className="order-2 mt-2 text-[1rem] font-medium text-creme sm:text-[1.0625rem]">
                  {item.label}
                </dt>
                <dd className="order-1 font-serif text-[clamp(2rem,1.25rem+2vw,3rem)] leading-none tracking-[-0.02em] text-dourado tabular-nums [font-variation-settings:'SOFT'_100]">
                  {item.value}
                </dd>
                <dd className="order-3 mt-1 text-[0.9375rem] leading-snug text-creme/70">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <ResultsGallery />
        </Reveal>

        <div className="mt-14 flex flex-col gap-6 border-t border-creme/12 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[36rem]">
            <p className="font-serif text-[1.625rem] leading-tight text-creme-light [font-variation-settings:'SOFT'_100]">
              Vamos construir a estratégia do seu negócio?
            </p>
            <p className="mt-2 text-[0.9375rem] text-creme/65">
              Cada resultado depende do negócio, do investimento e do período. Na primeira conversa,
              a Jéssica entende o seu cenário e indica o melhor caminho.
            </p>
          </div>
          <MagneticButton asChild>
            <a
              href={whatsappLink(whatsappMessages.results)}
              {...externalLinkProps}
              className={buttonStyles("primary", "self-start md:self-auto")}
            >
              <WhatsAppIcon className="size-5" />
              Quero crescer meu negócio
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
