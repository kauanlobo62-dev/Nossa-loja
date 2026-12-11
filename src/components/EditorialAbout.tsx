import { MapPin, Phone, Instagram } from 'lucide-react';
import { LOGO_IMAGE, STORE_PHOTOS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function EditorialAbout() {
  return (
    <section
      id="sobre"
      className="bg-[#561320] text-[#F4F1F0] border-y border-[#3E0F18]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <img
                src={LOGO_IMAGE}
                alt="Nossa Loja Pedrinho"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#F4F1F0]/30 shrink-0"
              />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#E6CED3]">
                  Sobre a Nossa Loja
                </p>
                <p className="text-xs text-[#EADCE0]/85 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Rua Barão do Rio Branco, 964 · Urupês - SP</span>
                </p>
              </div>
            </div>

            <h2 className="mt-5 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[0.01em]">
              Da nossa vitrine na cidade direto para o seu guarda-roupa.
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#EADCE0] max-w-2xl">
              Na Nossa Loja, reunimos moda feminina e masculina para todas as ocasiões —
              de camisetas em algodão macio e blusas exclusivas a camisas sociais,
              bermudas jeans ViaGrafit e linhas completas Malwee — com a confiança de
              uma loja física de portas abertas.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EADCE0] max-w-2xl">
              Nosso salão amplo e organizado também conta com enxoval de cama, mesa e
              banho, bolsas e atendimento próximo de quem conhece cada peça pelo nome.
            </p>

            {/* Location & Contact Line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#EADCE0]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E6CED3] shrink-0" />
                <span>Rua Barão do Rio Branco, 964 — Urupês - SP</span>
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#E6CED3] shrink-0" />
                <span>(17) 3552-1504 · (17) 98209-7609</span>
              </span>
              <a
                href="https://www.instagram.com/pedrinhonossaloja/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E6CED3] shrink-0" />
                <span>pedrinhonossaloja</span>
              </a>
            </div>

            {/* Highlights */}
            <div className="mt-8 pt-8 border-t border-[#F4F1F0]/15 grid grid-cols-3 gap-6">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums">
                  Urupês - SP
                </p>
                <p className="mt-1 text-xs text-[#EADCE0]/85 leading-snug">
                  Rua Barão do Rio Branco, 964
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums">
                  30 dias
                </p>
                <p className="mt-1 text-xs text-[#EADCE0]/85 leading-snug">
                  Troca descomplicada direto na loja
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold tabular-nums">
                  WhatsApp
                </p>
                <p className="mt-1 text-xs text-[#EADCE0]/85 leading-snug">
                  (17) 98209-7609 · (17) 3552-1504
                </p>
              </div>
            </div>
          </div>

          {/* Real Store Photography Grid */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-xl overflow-hidden bg-[#3E0F18] border border-[#F4F1F0]/15 aspect-[16/10]">
              <ResilientImage
                src={STORE_PHOTOS.facade}
                alt="Fachada da Nossa Loja na Rua Barão do Rio Branco, 964 em Urupês - SP"
                fallbackTitle="Fachada Nossa Loja"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A0A10]/85 via-[#2A0A10]/30 to-transparent p-4">
                <p className="text-xs font-medium text-[#F4F1F0]">
                  Rua Barão do Rio Branco, 964 · Urupês - SP
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden bg-[#3E0F18] border border-[#F4F1F0]/15 aspect-[4/3]">
                <ResilientImage
                  src={STORE_PHOTOS.interiorRacks}
                  alt="Araras de roupas femininas, masculinas e bolsas no salão da Nossa Loja"
                  fallbackTitle="Salão de Vestuário"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A0A10]/85 via-[#2A0A10]/25 to-transparent p-3">
                  <p className="text-[11px] font-medium text-[#F4F1F0]">
                    Moda Feminina &amp; Masculina
                  </p>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden bg-[#3E0F18] border border-[#F4F1F0]/15 aspect-[4/3]">
                <ResilientImage
                  src={STORE_PHOTOS.interiorTextiles}
                  alt="Balcão de atendimento e prateleiras de cama, mesa e banho na Nossa Loja"
                  fallbackTitle="Cama, Mesa & Banho"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A0A10]/85 via-[#2A0A10]/25 to-transparent p-3">
                  <p className="text-[11px] font-medium text-[#F4F1F0]">
                    Cama, Mesa, Banho &amp; Enxoval
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
