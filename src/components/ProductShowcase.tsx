import { ArrowDownUp, X } from 'lucide-react';
import { CategorySlug, CollectionFilter, Product, ProductColor } from '../types/store';
import { ProductCard } from './ProductCard';

export type SortOption = 'featured' | 'name-asc';

interface ProductShowcaseProps {
  products: Product[];
  activeCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
  activeCollection: CollectionFilter;
  onSelectCollection: (collection: CollectionFilter) => void;
  searchQuery: string;
  onClearSearch: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  favorites: string[];
  onToggleFavorite: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, color: ProductColor, size: string) => void;
}

const CATEGORY_TABS: CategorySlug[] = [
  'Todas',
  'Camisetas',
  'Blusas',
  'Bermudas',
  'Camisas',
  'Conjuntos',
];

export function ProductShowcase({
  products,
  activeCategory,
  onSelectCategory,
  activeCollection,
  onSelectCollection,
  searchQuery,
  onClearSearch,
  sortBy,
  onSortChange,
  favorites,
  onToggleFavorite,
  onQuickView,
  onAddToCart,
}: ProductShowcaseProps) {
  const hasFilters =
    activeCategory !== 'Todas' ||
    activeCollection !== 'Todas' ||
    searchQuery.trim().length > 0;

  const resetAllFilters = () => {
    onSelectCategory('Todas');
    onSelectCollection('Todas');
    onClearSearch();
  };

  return (
    <section
      id="vitrine"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-[#22191B]/10"
    >
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#6E1B2B]">
            Vitrine da estação
          </p>
          <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-semibold text-[#22191B]">
            {activeCollection !== 'Todas'
              ? `Seleção ${activeCollection}`
              : 'Peças selecionadas'}
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar por categoria"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE6E5] rounded-lg border border-[#22191B]/10"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] ${
                    isActive
                      ? 'bg-[#6E1B2B] text-[#F4F1F0]'
                      : 'text-[#4A3E40] hover:text-[#22191B]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 bg-[#EAE6E5] border border-[#22191B]/10 rounded-lg px-3 py-1.5 shrink-0">
            <ArrowDownUp className="w-3.5 h-3.5 text-[#5C4D50]" />
            <label htmlFor="sort-select" className="sr-only">
              Ordenar produtos
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-xs font-medium text-[#22191B] focus:outline-none cursor-pointer"
            >
              <option value="featured">Destaques</option>
              <option value="name-asc">Ordem alfabética (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Summary Line */}
      {hasFilters && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 rounded-lg bg-[#EAE6E5]/80 border border-[#22191B]/10 text-xs text-[#4A3E40]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular-nums font-medium text-[#22191B]">
              {products.length} {products.length === 1 ? 'peça encontrada' : 'peças encontradas'}
            </span>
            {activeCollection !== 'Todas' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Coleção: {activeCollection}</span>
              </>
            )}
            {activeCategory !== 'Todas' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Categoria: {activeCategory}</span>
              </>
            )}
            {searchQuery.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>Busca: &ldquo;{searchQuery.trim()}&rdquo;</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1 font-medium text-[#6E1B2B] hover:text-[#561320] cursor-pointer whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5" />
            <span>Limpar filtros</span>
          </button>
        </div>
      )}

      {/* Grid or Empty State */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 text-center bg-[#EAE6E5] rounded-xl border border-[#22191B]/10">
          <p className="font-editorial text-2xl font-semibold text-[#22191B]">
            Nenhuma peça encontrada com esses filtros
          </p>
          <p className="mt-2 text-sm text-[#5C4D50] max-w-md mx-auto">
            Tente outro termo na busca ou redefina os filtros para ver toda a coleção da Nossa Loja.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 px-5 py-2.5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium transition-colors cursor-pointer"
          >
            Ver todas as peças
          </button>
        </div>
      )}
    </section>
  );
}
