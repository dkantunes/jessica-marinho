import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { HandDrawnFrame } from "@/components/sections/hand-drawn-frame";
import { Reveal } from "@/components/ui/reveal";
import { assetPath, site, whatsappLink } from "@/config/site";

function PortraitPlaceholder() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 grid place-items-center bg-oliva font-serif text-[clamp(5rem,18vw,8rem)] leading-none text-creme/95 italic [font-variation-settings:'SOFT'_100]"
    >
      JM
    </span>
  );
}

export function About() {
  return (
    <section
      id="sobre"
      tabIndex={-1}
      aria-labelledby="sobre-title"
      className="section-y overflow-hidden bg-creme-deep"
    >
      <div className="container-page grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto aspect-square w-full max-w-[26rem] sm:max-w-[30rem] lg:mx-0 lg:w-[calc(100%+2.5rem)] lg:max-w-none xl:-ml-8 xl:w-[calc(100%+4.5rem)]">
            <div className="absolute inset-[6%] overflow-hidden rounded-full bg-oliva">
              {site.photo ? (
                <img
                  src={assetPath(site.photo)}
                  alt="Jéssica Marinho, profissional de marketing digital"
                  width={1000}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover object-[50%_40%]"
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </div>
            <HandDrawnFrame />
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pl-8">
          <h2 id="sobre-title" className="text-heading text-terracota">
            Por trás de cada estratégia, existe um olhar para o crescimento do seu negócio.
          </h2>
          <div className="mt-8 flex max-w-[38rem] flex-col gap-5 text-cacau/85">
            <p className="text-lead text-cacau">
              Sou Jéssica Marinho, profissional de marketing digital, apaixonada por estratégias que
              conectam marcas às pessoas certas.
            </p>
            <p>
              Atuo com tráfego pago, Social Media, SEO e gestão de{" "}
              <span className="whitespace-nowrap">E-commerce</span>, desenvolvendo soluções
              que ajudam negócios a fortalecer sua presença digital, alcançar novos públicos e criar
              oportunidades de crescimento.
            </p>
            <p>
              Acredito que cada empresa possui sua própria história e que uma estratégia eficiente
              começa entendendo o que torna cada negócio único.
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={whatsappLink()} {...externalLinkProps} className={buttonStyles("primary")}>
              <WhatsAppIcon className="size-5" />
              Conversar pelo WhatsApp
            </a>
            <a href={site.instagramUrl} {...externalLinkProps} className={buttonStyles("outline")}>
              <InstagramIcon className="size-[1.125rem]" />
              Me acompanhar no Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
