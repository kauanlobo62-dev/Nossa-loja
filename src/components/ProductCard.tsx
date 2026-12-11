import { useState } from 'react';
import { Eye, Heart, Check, ShoppingBag } from 'lucide-react';
import { Product, ProductColor } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, color: ProductColor, size: string) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[1] || product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-[#F4F1F0] border border-[#22191B]/10 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6E1B2B]/30">
      {/* Image Area */}
      <div className="relative aspect-[3/4] w-full bg-[#EAE6E5] overflow-hidden">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Visualização rápida de ${product.name}`}
          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6E1B2B]"
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
              product.secondaryImage ? 'group-hover:opacity-0' : ''
            } ${product.imagePosition || 'object-center'}`}
          />
          {product.secondaryImage && (
            <ResilientImage
              src={product.secondaryImage}
              alt={`${product.name} — vista traseira`}
              fallbackTitle={product.name}
              className={`absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.03] ${
                product.imagePosition || 'object-center'
              }`}
            />
          )}
        </button>

        {/* Single Restrained Tag (if present) */}
        {product.tag && (
          <span className="absolute top-3 left-3 bg-[#6E1B2B] text-[#F4F1F0] text-[11px] font-medium px-2.5 py-1 rounded-sm pointer-events-none">
            {product.tag}
          </span>
        )}

        {/* Favorite Toggle */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite
              ? `Remover ${product.name} dos favoritos`
              : `Salvar ${product.name} nos favoritos`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-md flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] ${
            isFavorite
              ? 'bg-[#6E1B2B] text-[#F4F1F0]'
              : 'bg-[#F4F1F0]/85 text-[#22191B] hover:bg-[#F4F1F0] hover:text-[#6E1B2B]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.7}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        {/* Quick View Bar */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="w-full py-2.5 px-3 rounded-md bg-[#F4F1F0]/95 hover:bg-[#F4F1F0] text-[#22191B] text-xs font-medium flex items-center justify-center gap-2 border border-[#22191B]/10 shadow-sm cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#6E1B2B]" />
            <span>Visualização rápida</span>
          </button>
        </div>
      </div>

      {/* Product Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#5C4D50]">
            <span>{product.category}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{product.subtitle}</span>
          </p>

          <h3 className="mt-1.5 text-base font-semibold text-[#22191B] leading-snug">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:text-[#6E1B2B] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
        </div>

        {/* Quick Color & Size Selectors */}
        <div className="space-y-3 pt-3 border-t border-[#22191B]/10">
          {/* Colors */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#5C4D50] truncate">
              Cor: <strong className="font-medium text-[#22191B]">{selectedColor.name}</strong>
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {product.colors.map((color) => {
                const isSelected = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    aria-label={`Selecionar cor ${color.name}`}
                    className={`w-5 h-5 rounded-full border transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-offset-[#F4F1F0] ring-[#6E1B2B] scale-105 border-[#22191B]/20'
                        : 'border-[#22191B]/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Sizes */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#5C4D50] shrink-0">Tamanho:</span>
            <div className="flex flex-wrap justify-end gap-1">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-label={`Selecionar tamanho ${size}`}
                    className={`min-w-[30px] h-7 px-1.5 rounded-sm text-xs font-medium tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] ${
                      isSelected
                        ? 'bg-[#6E1B2B] text-[#F4F1F0]'
                        : 'bg-[#EAE6E5] text-[#22191B] hover:bg-[#DED8D6]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-2.5 px-4 rounded-md text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6E1B2B] ${
              justAdded
                ? 'bg-[#3E0F18] text-[#F4F1F0]'
                : 'bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2} />
                <span>Adicionado à seleção</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
                <span>Adicionar à sacola</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
