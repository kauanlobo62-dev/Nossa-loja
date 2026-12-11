import { MapPin, RefreshCw, CreditCard, MessageCircle } from 'lucide-react';

interface BenefitsBarProps {
  onOpenWhatsAppInfo: () => void;
}

export function BenefitsBar({ onOpenWhatsAppInfo }: BenefitsBarProps) {
  return (
    <section
      aria-label="Benefícios da Nossa Loja"
      className="bg-[#EAE6E5] border-b border-[#22191B]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#F4F1F0] border border-[#22191B]/10 flex items-center justify-center text-[#6E1B2B] shrink-0">
              <MapPin className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#22191B]">
                Loja física em Urupês
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4D50]">
                Visite nosso salão na Rua Barão do Rio Branco, 964 e conheça todas as coleções pessoalmente.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#F4F1F0] border border-[#22191B]/10 flex items-center justify-center text-[#6E1B2B] shrink-0">
              <RefreshCw className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#22191B]">
                Troca fácil em 30 dias
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4D50]">
                Troca simples e rápida diretamente na loja com atendimento atencioso da nossa equipe.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#F4F1F0] border border-[#22191B]/10 flex items-center justify-center text-[#6E1B2B] shrink-0">
              <CreditCard className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#22191B]">
                Facilidade no pagamento
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4D50]">
                Parcele no cartão em até 6x sem juros ou consulte condições especiais diretamente na loja.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#6E1B2B] flex items-center justify-center text-[#F4F1F0] shrink-0">
              <MessageCircle className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#22191B]">
                Atendimento e WhatsApp
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4D50] tabular-nums">
                Ligue (17) 3552-1504 ou chame no (17) 98209-7609.{' '}
                <button
                  type="button"
                  onClick={onOpenWhatsAppInfo}
                  className="font-medium text-[#6E1B2B] hover:text-[#561320] underline underline-offset-2 cursor-pointer"
                >
                  Falar com a loja
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
