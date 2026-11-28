import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Positioning } from "@/components/sections/positioning";
import { Process } from "@/components/sections/process";
import { Results } from "@/components/sections/results";
import { Services } from "@/components/sections/services";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { site } from "@/config/site";
import { packages } from "@/content/packages";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "pt-BR",
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#jessica`,
      name: site.name,
      jobTitle: "Profissional de marketing digital",
      description: site.description,
      url: `${site.url}/`,
      image: `${site.url}/images/jessica-marinho.jpg`,
      telephone: "+55-48-98875-9916",
      sameAs: [site.instagramUrl],
      knowsAbout: [
        "Social media",
        "Gestão de redes sociais",
        "Tráfego pago",
        "SEO",
        "Gestão de e-commerce",
        "Marketing digital",
        "Geração de leads",
      ],
      makesOffer: packages.map((pkg) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pkg.name,
          description: pkg.description.join(" "),
          provider: { "@id": `${site.url}/#jessica` },
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-cacau focus:px-5 focus:py-3 focus:text-creme"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Positioning />
        <Results />
        <Services />
        <Process />
        <About />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
