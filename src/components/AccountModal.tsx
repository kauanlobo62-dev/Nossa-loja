import { useState, useEffect } from 'react';
import { X, Heart, Package, User } from 'lucide-react';
import { Product, SavedOrder } from '../types/store';
import { PRODUCTS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  orders: SavedOrder[];
  onOpenProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
}

export function AccountModal({
  isOpen,
  onClose,
  favorites,
  orders,
  onOpenProduct,
  onToggleFavorite,
}: AccountModalProps) {
  const [activeTab, setActiveTab] = useState<'favorites' | 'orders'>('favorites');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#22191B]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Minha Conta"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F4F1F0] text-[#22191B] rounded-xl border border-[#22191B]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#EAE6E5] border-b border-[#22191B]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <User className="w-4 h-4 text-[#6E1B2B]" />
            <h2 className="font-editorial text-2xl font-semibold text-[#561320]">
              Minha Conta
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela da conta"
            className="w-9 h-9 rounded-md hover:bg-[#F4F1F0] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 flex gap-2 border-b border-[#22191B]/10">
          <button
            type="button"
            onClick={() => setActiveTab('favorites')}
            className={`pb-3 px-1 text-xs font-medium border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'favorites'
                ? 'border-[#6E1B2B] text-[#6E1B2B]'
                : 'border-transparent text-[#5C4D50] hover:text-[#22191B]'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Peças salvas ({favoriteProducts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-1 text-xs font-medium border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'orders'
                ? 'border-[#6E1B2B] text-[#6E1B2B]'
                : 'border-transparent text-[#5C4D50] hover:text-[#22191B]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Consultas ({orders.length})</span>
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'favorites' ? (
            favoriteProducts.length > 0 ? (
              <ul className="divide-y divide-[#22191B]/10">
                {favoriteProducts.map((product) => (
                  <li key={product.id} className="py-3 first:pt-0 last:pb-0 flex items-center gap-4">
                    <div className="w-14 h-18 rounded-md overflow-hidden bg-[#EAE6E5] shrink-0">
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-cover ${
                          product.imagePosition || 'object-center'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#22191B] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#5C4D50] mt-0.5">
                        {product.category} · {product.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenProduct(product);
                        }}
                        className="px-3 py-1.5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-xs font-medium cursor-pointer"
                      >
                        Ver peça
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(product.id)}
                        aria-label={`Remover ${product.name} dos favoritos`}
                        className="px-2 py-1.5 rounded-md text-xs text-[#5C4D50] hover:text-[#6E1B2B] cursor-pointer"
                      >
                        Remover
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#5C4D50] text-center py-8">
                Você ainda não favoritou nenhuma peça. Clique no coração em qualquer produto para salvá-lo aqui.
              </p>
            )
          ) : orders.length > 0 ? (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="p-4 rounded-lg bg-[#EAE6E5] border border-[#22191B]/10 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#22191B]">
                      Atendimento #{order.id}
                    </p>
                    <p className="text-xs text-[#5C4D50] mt-0.5">
                      {order.date} · {order.itemsCount}{' '}
                      {order.itemsCount === 1 ? 'peça' : 'peças'} · {order.status}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#5C4D50] text-center py-8">
              Nenhuma consulta registrada nesta sessão ainda.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
