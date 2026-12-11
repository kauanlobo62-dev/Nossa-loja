import { useState, FormEvent } from 'react';
import { ArrowRight, Check, Instagram, MessageCircle, MapPin, Phone } from 'lucide-react';
import { CategorySlug, CollectionFilter } from '../types/store';
import { LOGO_IMAGE } from '../data/catalog';

interface FooterProps {
  onSelectCollection: (collection: CollectionFilter) => void;
  onSelectCategory: (category: CategorySlug) => void;
  onOpenWhatsAppInfo: () => void;
}

export function Footer({
  onSelectCollection,
  onSelectCategory,
  onOpenWhatsAppInfo,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToVitrine = () => {
    const vitrine = document.getElementById('vitrine');
    if (vitrine) {
      vitrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#2A0A10] text-[#F4F1F0] border-t border-[#561320]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#topo"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-3"
            >
              <img
                src={LOGO_IMAGE}
                alt="Nossa Loja Pedrinho"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-[#F4F1F0]/30 shrink-0"
              />
              <span className="font-editorial text-3xl font-semibold tracking-tight text-[#F4F1F0]">
                Nossa Loja
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#E6CED3]/85 max-w-xs">
              Moda feminina, masculina, jeans e cama, mesa e banho com atendimento próximo e qualidade que acompanha o seu dia.
            </p>
            <div className="space-y-1.5 text-xs text-[#E6CED3]/90">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#E6CED3]" />
                <span>Rua Barão do Rio Branco, 964 — Urupês - SP</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Phone className="w-3.5 h-3.5 shrink-0 text-[#E6CED3]" />
                <a href="tel:+551735521504" className="hover:underline">
                  (17) 3552-1504
                </a>
                <span aria-hidden="true">·</span>
                <a href="tel:+5517982097609" className="hover:underline">
                  (17) 98209-7609
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 shrink-0 text-[#E6CED3]" />
                <a
                  href="https://www.instagram.com/pedrinhonossaloja/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  pedrinhonossaloja
                </a>
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/pedrinhonossaloja/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram pedrinhonossaloja"
                className="inline-flex items-center gap-2 px-3.5 h-10 rounded-md bg-[#3E0F18] hover:bg-[#561320] border border-[#F4F1F0]/15 text-xs font-medium text-[#F4F1F0] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>pedrinhonossaloja</span>
              </a>
              <button
                type="button"
                onClick={onOpenWhatsAppInfo}
                aria-label="Atendimento via WhatsApp"
                className="w-10 h-10 rounded-md bg-[#3E0F18] hover:bg-[#561320] border border-[#F4F1F0]/15 flex items-center justify-center text-[#F4F1F0] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Useful Links: Coleções */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6CED3]">
              Coleções
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4F1F0]/85">
              {(['Novidades', 'Feminino', 'Masculino', 'Promoções'] as const).map(
                (col) => (
                  <li key={col}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCollection(col);
                        scrollToVitrine();
                      }}
                      className="hover:text-[#F4F1F0] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {col}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Useful Links: Categorias */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6CED3]">
              Categorias
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4F1F0]/85">
              {(['Camisetas', 'Blusas', 'Bermudas', 'Camisas', 'Conjuntos'] as const).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat);
                        scrollToVitrine();
                      }}
                      className="hover:text-[#F4F1F0] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6CED3]">
              Newsletter
            </h3>
            <p className="text-sm text-[#E6CED3]/85 leading-relaxed">
              Receba lançamentos em pequenos lotes, convites de showroom e pré-vendas exclusivas.
            </p>

            {subscribed ? (
              <div className="p-3.5 rounded-lg bg-[#3E0F18] border border-[#F4F1F0]/20 flex items-center gap-2.5 text-sm text-[#F4F1F0]">
                <Check className="w-4 h-4 text-[#E6CED3] shrink-0" />
                <span>Inscrição confirmada! Em breve você receberá nossas novidades.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2 pt-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  Seu e-mail para newsletter
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com.br"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-md bg-[#3E0F18] border border-[#F4F1F0]/20 text-sm text-[#F4F1F0] placeholder:text-[#E6CED3]/60 focus:outline-none focus:border-[#F4F1F0]"
                />
                <button
                  type="submit"
                  aria-label="Assinar newsletter"
                  className="px-4 py-2.5 rounded-md bg-[#F4F1F0] hover:bg-[#EDE2E4] text-[#2A0A10] text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Assinar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-[#F4F1F0]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E6CED3]/75">
          <p>© {new Date().getFullYear()} Nossa Loja. Todos os direitos reservados.</p>
          <p>Rua Barão do Rio Branco, 964 · Urupês - SP · (17) 3552-1504 / (17) 98209-7609</p>
        </div>
      </div>
    </footer>
  );
}
