import { useState, useEffect } from 'react';
import { X, Heart, ShoppingBag, Minus, Plus, Ruler, Check } from 'lucide-react';
import { Product, ProductColor } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface QuickViewModalProps {
  product: Product | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (
    product: Product,
    color: ProductColor,
    size: string,
    quantity: number
  ) => void;
}

export function QuickViewModal({
  product,
  isFavorite,
  onClose,
  onToggleFavorite,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setQuantity(1);
      setAdded(false);
      setViewSide('front');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product || !selectedColor) return null;

  const activeImageSrc =
    viewSide === 'back' && product.secondaryImage
      ? product.secondaryImage
      : product.image;

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedColor, selectedSize, quantity);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#22191B]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F4F1F0] text-[#22191B] rounded-xl border border-[#22191B]/15 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização rápida"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-md bg-[#F4F1F0]/90 hover:bg-[#EAE6E5] text-[#22191B] flex items-center justify-center border border-[#22191B]/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Column */}
        <div className="relative md:col-span-6 bg-[#EAE6E5] aspect-[4/3] md:aspect-auto md:h-full max-h-[340px] md:max-h-none overflow-hidden">
          <ResilientImage
            src={activeImageSrc}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full object-cover ${
              product.imagePosition || 'object-center'
            }`}
          />
          {product.secondaryImage && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 p-1 rounded-md bg-[#F4F1F0]/90 backdrop-blur-sm border border-[#22191B]/10">
              <button
                type="button"
                onClick={() => setViewSide('front')}
                className={`px-2.5 py-1 rounded-sm text-xs font-medium cursor-pointer transition-colors ${
                  viewSide === 'front'
                    ? 'bg-[#6E1B2B] text-[#F4F1F0]'
                    : 'text-[#22191B] hover:bg-[#EAE6E5]'
                }`}
              >
                Frente
              </button>
              <button
                type="button"
                onClick={() => setViewSide('back')}
                className={`px-2.5 py-1 rounded-sm text-xs font-medium cursor-pointer transition-colors ${
                  viewSide === 'back'
                    ? 'bg-[#6E1B2B] text-[#F4F1F0]'
                    : 'text-[#22191B] hover:bg-[#EAE6E5]'
                }`}
              >
                Costas
              </button>
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <p className="text-xs text-[#5C4D50]">
              <span>{product.category}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{product.subtitle}</span>
            </p>

            <h2
              id="quickview-title"
              className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#22191B]"
            >
              {product.name}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#4A3E40]">
              {product.description}
            </p>

            <div className="mt-4 pt-4 border-t border-[#22191B]/10 space-y-1.5 text-xs text-[#5C4D50]">
              <p>
                <strong className="font-medium text-[#22191B]">Composição:</strong>{' '}
                {product.composition}
              </p>
              <p className="flex items-start gap-1.5">
                <Ruler className="w-3.5 h-3.5 text-[#6E1B2B] mt-0.5 shrink-0" />
                <span>
                  <strong className="font-medium text-[#22191B]">Caimento:</strong>{' '}
                  {product.fit}
                </span>
              </p>
            </div>

            {/* Color Selection */}
            <div className="mt-5">
              <span className="text-xs text-[#5C4D50]">
                Cor selecionada:{' '}
                <strong className="font-medium text-[#22191B]">
                  {selectedColor.name}
                </strong>
              </span>
              <div className="mt-2 flex items-center gap-2.5">
                {product.colors.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Cor ${color.name}`}
                      className={`w-7 h-7 rounded-full border transition-transform cursor-pointer ${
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

            {/* Size Selection */}
            <div className="mt-5">
              <span className="text-xs text-[#5C4D50]">Tamanho</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[42px] h-9 px-3 rounded-md text-xs font-medium tabular-nums transition-colors cursor-pointer ${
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
          </div>

          {/* Actions Row */}
          <div className="mt-6 pt-5 border-t border-[#22191B]/10 flex items-center gap-3">
            {/* Quantity Stepper */}
            <div className="flex items-center border border-[#22191B]/15 rounded-md bg-[#EAE6E5] h-11">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="w-9 h-full flex items-center justify-center text-[#22191B] hover:text-[#6E1B2B] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar quantidade"
                className="w-9 h-full flex items-center justify-center text-[#22191B] hover:text-[#6E1B2B] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="flex-1 h-11 px-5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Adicionado</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Adicionar à sacola</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              aria-label={isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
              className={`w-11 h-11 rounded-md border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                isFavorite
                  ? 'bg-[#6E1B2B] border-[#6E1B2B] text-[#F4F1F0]'
                  : 'border-[#22191B]/15 text-[#22191B] hover:border-[#6E1B2B] hover:text-[#6E1B2B]'
              }`}
            >
              <Heart className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
