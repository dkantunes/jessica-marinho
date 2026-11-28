import { Plus } from "lucide-react";

import { CategoryTags } from "@/components/ui/category";
import type { ServicePackage } from "@/content/packages";
import { keepTogether } from "@/lib/text";

type PackageCardProps = {
  pkg: ServicePackage;
  onOpen: (id: string) => void;
};

export function PackageCard({ pkg, onOpen }: PackageCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-[10px] border border-cacau/10 bg-creme p-7 transition-[border-color,background-color,transform] duration-500 ease-soft hover:-translate-y-1 hover:border-terracota/35 hover:bg-creme-light has-[button:focus-visible]:border-terracota has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-terracota/30 md:p-8">
      <span
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-[2px] origin-left scale-x-0 rounded-full bg-terracota transition-transform duration-500 ease-soft group-hover:scale-x-100"
      />

      <CategoryTags categories={pkg.categories} />

      <h3 className="text-title mt-6 text-cacau">{keepTogether(pkg.name)}</h3>
      <p className="mt-3 text-[1.0625rem] text-cacau/80">{pkg.tagline}</p>

      <div className="mt-auto pt-8">
        <button
          type="button"
          onClick={() => onOpen(pkg.id)}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-3 text-[1.0625rem] font-semibold text-terracota-deep outline-none after:absolute after:inset-0 after:rounded-[10px] after:content-['']"
        >
          Saiba mais
          <span className="sr-only"> sobre o pacote {pkg.name}</span>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full border border-terracota/30 transition-[transform,background-color,color,border-color] duration-500 ease-soft group-hover:rotate-90 group-hover:border-terracota group-hover:bg-terracota group-hover:text-creme-light"
          >
            <Plus className="size-4" strokeWidth={2} />
          </span>
        </button>
      </div>
    </article>
  );
}
