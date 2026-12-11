import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, LOGO_IMAGE } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onExploreCollection: () => void;
  onExploreLook: () => void;
}

export function Hero({ onExploreCollection, onExploreLook }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative bg-[#EAE6E5] border-b border-[#22191B]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#561320] text-[#F4F1F0] rounded-xl p-7 sm:p-10 lg:p-12">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={LOGO_IMAGE}
                  alt="Nossa Loja Pedrinho"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-[#F4F1F0]/30 shrink-0"
                />
                <p className="text-xs font-medium tracking-wider uppercase text-[#E6CED3]">
                  Nossa Loja · Pedrinho
                </p>
              </div>

              <h1 className="mt-5 font-editorial text-4xl sm:text-5xl lg:text-[3.2rem] font-semibold leading-[1.06] tracking-tight text-[#F4F1F0]">
                Moda feminina, masculina e conforto para o seu dia.
              </h1>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#EADCE0] max-w-md">
                Das camisetas essenciais e blusas estampadas à linha social e
                conjuntos da nossa vitrine. Seleção pensada com carinho,
                qualidade e o atendimento próximo da Nossa Loja.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F4F1F0]/15 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#F4F1F0] text-[#561320] hover:bg-[#EDE2E4] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1F0]"
              >
                <span>Ver Coleção</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={onExploreLook}
                className="inline-flex items-center px-4 py-3 text-sm font-medium text-[#F4F1F0]/90 hover:text-[#F4F1F0] underline underline-offset-4 decoration-[#F4F1F0]/40 hover:decoration-[#F4F1F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ver looks da vitrine
              </button>
            </div>
          </div>

          {/* Storefront Lookbook Column */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-[#DDD5D3] min-h-[340px] sm:min-h-[440px] lg:min-h-[540px]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Vitrine interna da Nossa Loja com manequins vestindo conjuntos, vestidos e polos"
              fallbackTitle="Vitrine Nossa Loja"
              className="w-full h-full object-cover object-[50%_28%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A0A10]/80 via-[#2A0A10]/15 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[#F4F1F0]">
              <div>
                <p className="text-xs text-[#EADCE0]/90">
                  Rua Barão do Rio Branco, 964 · Urupês - SP
                </p>
                <p className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight mt-0.5">
                  Conjunto &amp; Vestido Vitrine Malwee
                </p>
              </div>
              <button
                type="button"
                onClick={onExploreLook}
                className="self-start sm:self-auto px-4 py-2 rounded-md bg-[#6E1B2B]/95 hover:bg-[#6E1B2B] text-[#F4F1F0] text-xs font-medium backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Espiar seleção
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
