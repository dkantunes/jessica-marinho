import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { HeroBoard } from "@/components/sections/hero-board";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { categoryIcons } from "@/components/ui/category";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { whatsappLink, whatsappMessages } from "@/config/site";
import { type Category, categoryLabels } from "@/content/packages";

const highlights: Category[] = ["trafego", "social", "seo", "ecommerce"];

export function Hero() {
  return (
    <section
      id="inicio"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-12"
    >
      <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h1 id="hero-title" className="text-display text-cacau">
            <span className="block">Seu negócio merece crescer.</span>
            <span className="mt-1 block text-terracota italic">
              Sua presença digital precisa acompanhar.
            </span>
          </h1>

          <p className="text-lead mt-7 max-w-[35rem] text-cacau/85">
            Estratégias inteligentes de marketing digital para atrair clientes, fortalecer sua marca e
            transformar presença online em resultados reais.
          </p>

          <ul aria-label="Principais serviços" className="mt-8 flex flex-wrap gap-2.5">
            {highlights.map((category) => {
              const Icon = categoryIcons[category];
              return (
                <li
                  key={category}
                  className="inline-flex items-center gap-2 rounded-full border border-oliva/25 bg-creme-light/70 px-4 py-2 text-[0.9375rem] font-medium text-cacau"
                >
                  <Icon className="size-4 text-oliva" strokeWidth={2} aria-hidden="true" />
                  {categoryLabels[category]}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <MagneticButton asChild>
              <a href="#servicos" className={buttonStyles("primary")}>
                Conheça meus serviços
              </a>
            </MagneticButton>
            <a
              href={whatsappLink(whatsappMessages.boost)}
              {...externalLinkProps}
              className={buttonStyles("outline")}
            >
              <WhatsAppIcon className="size-5" />
              Quero impulsionar meu negócio
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroBoard />
        </div>
      </div>
    </section>
  );
}
