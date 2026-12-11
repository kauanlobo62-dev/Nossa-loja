import { useState, useEffect, FormEvent } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle2, ArrowLeft } from 'lucide-react';
import { CartItem, SavedOrder } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (order: SavedOrder) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'consult' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmitConsult = (e: FormEvent) => {
    e.preventDefault();
    const orderNumber = `NL-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: SavedOrder = {
      id: orderNumber,
      date: new Date().toLocaleDateString('pt-BR'),
      customerName: customerName.trim(),
      itemsCount: totalCount,
      status: 'Aguardando atendimento',
    };
    setConfirmedOrder(newOrder);
    onCompleteOrder(newOrder);
    setStep('confirmed');
    setCustomerName('');
    setCustomerPhone('');
    setCustomerNotes('');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#22191B]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de seleção"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-[#F4F1F0] text-[#22191B] h-full shadow-2xl border-l border-[#22191B]/10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#22191B]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'consult' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Voltar para a sacola"
                className="w-8 h-8 rounded-md hover:bg-[#EAE6E5] flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-editorial text-2xl font-semibold text-[#561320]">
              {step === 'cart' && `Sua Seleção (${totalCount})`}
              {step === 'consult' && 'Consultar Peças'}
              {step === 'confirmed' && 'Solicitação Enviada'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar sacola"
            className="w-9 h-9 rounded-md hover:bg-[#EAE6E5] flex items-center justify-center text-[#22191B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info Banner */}
        {step === 'cart' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#EAE6E5] border-b border-[#22191B]/10">
            <p className="text-xs text-[#4A3E40]">
              Catálogo de visualização · Monte sua lista para consultar disponibilidade e valores diretamente com nossa equipe.
            </p>
          </div>
        )}

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EDE2E4] text-[#6E1B2B] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[#6E1B2B]">
                Atendimento #{confirmedOrder.id}
              </p>
              <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#22191B]">
                Obrigada pelo interesse, {confirmedOrder.customerName}
              </h3>
              <p className="mt-3 text-sm text-[#5C4D50] leading-relaxed">
                Registramos suas {confirmedOrder.itemsCount}{' '}
                {confirmedOrder.itemsCount === 1 ? 'peça selecionada' : 'peças selecionadas'}.
                Nossa equipe confirmará disponibilidade e atendimento pelo WhatsApp.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 w-full py-3 px-5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium transition-colors cursor-pointer"
              >
                Continuar explorando a vitrine
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag
                className="w-10 h-10 mx-auto text-[#5C4D50]/60"
                strokeWidth={1.3}
              />
              <p className="mt-4 font-editorial text-2xl font-semibold text-[#22191B]">
                Nenhuma peça selecionada
              </p>
              <p className="mt-2 text-sm text-[#5C4D50]">
                Explore nossas camisetas, blusas, bermudas, camisas e conjuntos para montar sua seleção.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-5 py-2.5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium transition-colors cursor-pointer"
              >
                Ver vitrine
              </button>
            </div>
          ) : step === 'cart' ? (
            <ul className="divide-y divide-[#22191B]/10">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 h-26 rounded-lg overflow-hidden bg-[#EAE6E5] shrink-0 border border-[#22191B]/10">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className={`w-full h-full object-cover ${
                        item.imagePosition || 'object-center'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#22191B] truncate">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#5C4D50]">
                          {item.color.name} · Tam. {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remover ${item.name} da seleção`}
                        className="text-[#5C4D50] hover:text-[#6E1B2B] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#22191B]/15 rounded-md bg-[#EAE6E5] h-8">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label="Diminuir quantidade"
                          className="w-7 h-full flex items-center justify-center hover:text-[#6E1B2B] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label="Aumentar quantidade"
                          className="w-7 h-full flex items-center justify-center hover:text-[#6E1B2B] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs text-[#5C4D50]">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <form id="consult-form" onSubmit={handleSubmitConsult} className="space-y-4">
              <p className="text-xs text-[#5C4D50] leading-relaxed">
                Informe seus dados para que nossa equipe confira disponibilidade em loja e valores das peças escolhidas.
              </p>
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-medium text-[#22191B] mb-1.5"
                >
                  Seu nome
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex.: Mariana Albuquerque"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#EAE6E5] border border-[#22191B]/15 text-sm text-[#22191B] focus:outline-none focus:border-[#6E1B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-medium text-[#22191B] mb-1.5"
                >
                  WhatsApp para retorno
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(00) 90000-0000"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#EAE6E5] border border-[#22191B]/15 text-sm text-[#22191B] focus:outline-none focus:border-[#6E1B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-notes"
                  className="block text-xs font-medium text-[#22191B] mb-1.5"
                >
                  Observação (opcional)
                </label>
                <textarea
                  id="consult-notes"
                  rows={3}
                  value={customerNotes}
                  onChange={(e) => setCustomerNotes(e.target.value)}
                  placeholder="Dúvidas de numeração, disponibilidade ou reserva na Rua Barão do Rio Branco, 964..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#EAE6E5] border border-[#22191B]/15 text-sm text-[#22191B] focus:outline-none focus:border-[#6E1B2B]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 bg-[#EAE6E5] border-t border-[#22191B]/10 space-y-3">
            {step === 'cart' ? (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C4D50]">Total de peças selecionadas</span>
                  <span className="font-semibold text-[#561320] tabular-nums">
                    {totalCount} {totalCount === 1 ? 'peça' : 'peças'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('consult')}
                  className="w-full py-3 px-5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium transition-colors cursor-pointer"
                >
                  Consultar disponibilidade na loja
                </button>
              </>
            ) : (
              <button
                type="submit"
                form="consult-form"
                className="w-full py-3 px-5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium transition-colors cursor-pointer"
              >
                Enviar seleção ({totalCount} {totalCount === 1 ? 'peça' : 'peças'})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
