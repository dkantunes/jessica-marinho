import { Heart, Search, ShoppingBag, Target, type LucideIcon } from "lucide-react";

import { type Category, categoryLabels } from "@/content/packages";
import { cn } from "@/lib/utils";

export const categoryIcons: Record<Category, LucideIcon> = {
  trafego: Target,
  social: Heart,
  seo: Search,
  ecommerce: ShoppingBag,
};

export function CategoryTags({
  categories,
  className,
}: {
  categories: Category[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Categorias">
      {categories.map((category) => {
        const Icon = categoryIcons[category];
        return (
          <li
            key={category}
            className="inline-flex items-center gap-1.5 rounded-full bg-oliva/10 px-3 py-1 text-[0.875rem] font-medium text-oliva"
          >
            <Icon className="size-3.5" strokeWidth={2} aria-hidden="true" />
            {categoryLabels[category]}
          </li>
        );
      })}
    </ul>
  );
}
