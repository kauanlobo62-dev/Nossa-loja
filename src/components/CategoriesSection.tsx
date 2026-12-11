import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { CategorySlug } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CategoriesSectionProps {
  activeCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
}

export function CategoriesSection({
  activeCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  const handleCategoryClick = (slug: Exclude<CategorySlug, 'Todas'>) => {
    onSelectCategory(slug);
    const vitrine = document.getElementById('vitrine');
    if (vitrine) {
      vitrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#6E1B2B]">
            Curadoria por categoria
          </p>
          <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold text-[#22191B]">
            Explore o guarda-roupa essencial
          </h2>
        </div>
        <button
          type="button"
          onClick={() => handleCategoryClick('Camisetas')}
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[#6E1B2B] hover:text-[#561320] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Filtrar na vitrine</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {CATEGORIES.map((category) => {
          const count = PRODUCTS.filter((p) => p.category === category.slug).length;
          const isSelected = activeCategory === category.slug;

          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => handleCategoryClick(category.slug)}
              className={`group text-left relative rounded-xl overflow-hidden bg-[#EAE6E5] border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] ${
                isSelected
                  ? 'border-[#6E1B2B] ring-1 ring-[#6E1B2B]'
                  : 'border-[#22191B]/10 hover:border-[#6E1B2B]/50 hover:-translate-y-0.5'
              }`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#E2DCDA]">
                <ResilientImage
                  src={category.image}
                  alt={category.title}
                  fallbackTitle={category.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                    category.imagePosition || 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#22191B]/80 via-[#22191B]/20 to-transparent pointer-events-none" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-[#F4F1F0]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-tight">
                    {category.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </div>
                <p className="mt-1 text-xs text-[#F4F1F0]/80 line-clamp-1">
                  {category.subtitle} · {count} {count === 1 ? 'peça' : 'peças'}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
