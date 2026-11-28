import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Exportação estática: gera a pasta /out, publicável em qualquer hospedagem
  // (Vercel, Netlify, Hostinger, Cloudflare Pages, GitHub Pages...).
  output: "export",
  trailingSlash: true,
  basePath,
  // Usado apenas para gerar uma prévia com caminhos relativos (não necessário em produção).
  assetPrefix: process.env.NEXT_ASSET_PREFIX || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
