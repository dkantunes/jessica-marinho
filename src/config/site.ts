/**
 * Configurações centrais do site.
 * Para trocar telefone, Instagram, mensagens do WhatsApp ou a foto, edite apenas este arquivo.
 */

function resolveSiteUrl() {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    process.env.URL || // Netlify
    "http://localhost:3000";
  return fromEnv.replace(/\/$/, "");
}

export const site = {
  name: "Jéssica Marinho",
  tagline: "Marketing Digital & Estratégia",
  title: "Jéssica Marinho | Social Media, Tráfego Pago e Marketing Digital",
  description:
    "Social media, tráfego pago, SEO e gestão de e-commerce com estratégia personalizada para atrair clientes e fortalecer sua marca. Fale com Jéssica Marinho.",
  /**
   * Endereço público do site, usado em SEO, Open Graph e sitemap.
   * Na Vercel e na Netlify é detectado automaticamente. Com domínio próprio ou outra
   * hospedagem, defina NEXT_PUBLIC_SITE_URL (ex.: https://www.seudominio.com.br).
   */
  url: resolveSiteUrl(),
  whatsappNumber: "5548988759916",
  whatsappDisplay: "+55 48 98875-9916",
  instagramUrl: "https://www.instagram.com/jessicamarinhosocialmedia/",
  instagramHandle: "@jessicamarinhosocialmedia",
  /**
   * Foto profissional da seção "Sobre".
   * Coloque o arquivo em /public/images e informe o caminho, por exemplo: "/images/jessica-marinho.jpg".
   * Enquanto for null, a página exibe uma composição gráfica com o monograma.
   */
  photo: "/images/jessica-marinho.webp" as string | null,
};

export const whatsappMessages = {
  general:
    "Olá, Jéssica! Vim pelo seu site e gostaria de conversar sobre marketing digital para o meu negócio.",
  boost:
    "Olá, Jéssica! Quero impulsionar meu negócio e gostaria de saber como você pode me ajudar.",
  results:
    "Olá, Jéssica! Vi os resultados no seu site e quero conversar sobre a estratégia do meu negócio.",
  recommendation:
    "Olá, Jéssica! Vi os pacotes no seu site e gostaria de ajuda para escolher o mais adequado para o meu negócio.",
  package: (packageName: string) =>
    `Olá, Jéssica! Vi seu site e tenho interesse no pacote ${packageName}. Podemos conversar?`,
};

export function whatsappLink(message: string = whatsappMessages.general) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { id: "inicio", label: "Início" },
  { id: "resultados", label: "Resultados" },
  { id: "servicos", label: "Serviços" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
] as const;

/** Caminho de arquivos da pasta /public. Permite gerar prévias com caminhos relativos. */
export function assetPath(path: string) {
  const prefix = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${prefix}${path}`;
}
