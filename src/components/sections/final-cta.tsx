import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { buttonStyles, externalLinkProps } from "@/components/ui/button-styles";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { site, whatsappLink } from "@/config/site";

export function FinalCta() {
  return (
    <section
      id="contato"
      tabIndex={-1}
      aria-labelledby="contato-title"
      className="grain relative overflow-hidden bg-terracota text-creme-light"
    >
      <span
        aria-hidden="true"
        className="absolute -top-40 -right-40 size-[34rem] rounded-full border border-dourado/45"
      />
      <span
        aria-hidden="true"
        className="absolute -top-24 -right-24 size-[22rem] rounded-full border border-dourado/30"
      />

      <div className="container-page section-y relative grid gap-14 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <svg aria-hidden="true" viewBox="0 0 120 12" className="w-28 text-dourado">
            <line x1="0" y1="6" x2="50" y2="6" stroke="currentColor" strokeWidth="1" />
            <path d="M60 0 L61.8 4.2 L66 6 L61.8 7.8 L60 12 L58.2 7.8 L54 6 L58.2 4.2 Z" fill="currentColor" />
            <line x1="70" y1="6" x2="120" y2="6" stroke="currentColor" strokeWidth="1" />
          </svg>
          <h2
            id="contato-title"
            className="mt-8 max-w-[44rem] font-serif text-[clamp(2.5rem,1.5rem+3.6vw,4.5rem)] leading-[1.04] tracking-[-0.02em] [font-variation-settings:'SOFT'_100]"
          >
            Seu próximo passo para crescer começa aqui.
          </h2>
          <p className="text-lead mt-7 max-w-[38rem] text-creme-light">
            Vamos construir uma estratégia que faça sentido para o seu negócio? Me conte seus
            objetivos e vamos encontrar a melhor solução para sua marca.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <MagneticButton asChild>
              <a href={whatsappLink()} {...externalLinkProps} className={buttonStyles("light")}>
                <WhatsAppIcon className="size-5 text-terracota" />
                Conversar pelo WhatsApp
              </a>
            </MagneticButton>
            <a
              href={site.instagramUrl}
              {...externalLinkProps}
              className={buttonStyles("outline-light")}
            >
              <InstagramIcon className="size-[1.125rem]" />
              Me acompanhar no Instagram
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-4">
          <dl className="flex flex-col gap-6 border-t border-creme-light/25 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <dt className="text-[0.9375rem] text-creme-light">WhatsApp</dt>
              <dd className="mt-1">
                <a
                  href={whatsappLink()}
                  {...externalLinkProps}
                  className="inline-block py-1 font-serif text-[1.5rem] underline decoration-dourado/60 underline-offset-[6px] transition-colors hover:decoration-creme-light [font-variation-settings:'SOFT'_100]"
                >
                  {site.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.9375rem] text-creme-light">Instagram</dt>
              <dd className="mt-1">
                <a
                  href={site.instagramUrl}
                  {...externalLinkProps}
                  className="inline-block py-1 font-serif text-[1.1875rem] break-words underline decoration-dourado/60 underline-offset-[6px] transition-colors hover:decoration-creme-light [font-variation-settings:'SOFT'_100]"
                >
                  {site.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
