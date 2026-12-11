import { useState, useEffect, FormEvent } from 'react';
import { X, MessageCircle, CheckCircle2 } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WhatsAppModal({ isOpen, onClose }: WhatsAppModalProps) {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Dúvida de medidas e numeração');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
  };

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#22191B]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Atendimento personalizado via WhatsApp"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-[#F4F1F0] text-[#22191B] rounded-xl border border-[#22191B]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#561320] text-[#F4F1F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-4 h-4" />
            <h2 className="font-editorial text-2xl font-semibold">
              Consultoria Nossa Loja
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fechar atendimento"
            className="w-8 h-8 rounded-md hover:bg-[#3E0F18] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {sent ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#6E1B2B] mx-auto" />
              <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#22191B]">
                Solicitação registrada
              </h3>
              <p className="mt-2 text-sm text-[#5C4D50]">
                Nossa equipe responderá em instantes pelo WhatsApp (17) 98209-7609 ou telefone (17) 3552-1504.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 w-full py-2.5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium cursor-pointer"
              >
                Voltar à loja
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-[#4A3E40] leading-relaxed">
                Atendimento direto com nossa equipe para dúvidas de medidas, disponibilidade de peças ou reservas na loja.
              </p>
              <div className="p-3 rounded-lg bg-[#EAE6E5] border border-[#22191B]/10 text-xs text-[#22191B] space-y-1">
                <p>
                  WhatsApp: <strong className="tabular-nums">(17) 98209-7609</strong> · Telefone:{' '}
                  <strong className="tabular-nums">(17) 3552-1504</strong>
                </p>
                <p className="text-[#5C4D50]">
                  Rua Barão do Rio Branco, 964 — Urupês - SP · Instagram:{' '}
                  <a
                    href="https://www.instagram.com/pedrinhonossaloja/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#6E1B2B] hover:underline"
                  >
                    pedrinhonossaloja
                  </a>
                </p>
              </div>

              <div>
                <label
                  htmlFor="wa-name"
                  className="block text-xs font-medium text-[#22191B] mb-1.5"
                >
                  Seu nome
                </label>
                <input
                  id="wa-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Como prefere ser chamado(a)?"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#EAE6E5] border border-[#22191B]/15 text-sm focus:outline-none focus:border-[#6E1B2B]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-topic"
                  className="block text-xs font-medium text-[#22191B] mb-1.5"
                >
                  Assunto
                </label>
                <select
                  id="wa-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#EAE6E5] border border-[#22191B]/15 text-sm focus:outline-none focus:border-[#6E1B2B]"
                >
                  <option>Dúvida de medidas e numeração</option>
                  <option>Combinações e tecidos</option>
                  <option>Acompanhamento de troca ou pedido</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-sm font-medium transition-colors cursor-pointer"
              >
                Iniciar atendimento
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
