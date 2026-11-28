import { assetPath, site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Logotipo oficial (monograma + nome), usado no cabeçalho e no menu mobile. */
export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#inicio"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${site.name}, ir para o início`}
    >
      <img
        src={assetPath("/images/logo-jessica-marinho.webp")}
        alt=""
        width={763}
        height={225}
        fetchPriority="high"
        decoding="async"
        className="h-10 w-auto sm:h-11 lg:h-[3.25rem]"
      />
    </a>
  );
}

/** Selo circular da marca, para fundos escuros e espaços pequenos. */
export function BrandSeal({ className }: { className?: string }) {
  return (
    <img
      src={assetPath("/images/selo-jessica-marinho.webp")}
      alt=""
      width={512}
      height={512}
      loading="lazy"
      decoding="async"
      className={cn("rounded-full", className)}
    />
  );
}
