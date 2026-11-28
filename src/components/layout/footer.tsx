import { InstagramIcon, WhatsAppIcon } from "@/components/icons/brand-icons";
import { BrandSeal } from "@/components/layout/logo";
import { externalLinkProps } from "@/components/ui/button-styles";
import { navItems, site, whatsappLink } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cacau text-creme/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <a href="#inicio" className="inline-flex items-center gap-4" aria-label={`${site.name}, ir para o início`}>
            <BrandSeal className="size-16" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.5rem] text-creme [font-variation-settings:'SOFT'_100]">
                {site.name}
              </span>
              <span className="mt-1.5 text-[0.9375rem] font-medium text-dourado">{site.tagline}</span>
            </span>
          </a>
          <p className="mt-6 max-w-[22rem] text-[1rem] leading-relaxed text-creme/70">
            Tráfego pago, social media, SEO e gestão de{" "}
            <span className="whitespace-nowrap">e-commerce</span> para negócios que querem crescer com
            estratégia.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="text-[0.9375rem] font-semibold text-dourado">Navegação</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-[1rem] transition-colors hover:text-creme">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.9375rem] font-semibold text-dourado">Contato</h2>
          <ul className="mt-4 flex flex-col gap-3">
            <li>
              <a
                href={whatsappLink()}
                {...externalLinkProps}
                className="inline-flex items-center gap-2.5 text-[1rem] transition-colors hover:text-creme"
              >
                <WhatsAppIcon className="size-[1.125rem] text-dourado" />
                {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                {...externalLinkProps}
                className="inline-flex items-center gap-2.5 text-[1rem] transition-colors hover:text-creme"
              >
                <InstagramIcon className="size-[1.0625rem] text-dourado" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-creme/10">
        <div className="container-page flex flex-col gap-2 py-6 text-[0.9375rem] text-creme/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
