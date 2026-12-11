import { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, User, X, Menu } from 'lucide-react';
import { CollectionFilter } from '../types/store';
import { LOGO_IMAGE } from '../data/catalog';

interface HeaderProps {
  activeCollection: CollectionFilter;
  onSelectCollection: (collection: CollectionFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

const NAV_COLLECTIONS: Array<Exclude<CollectionFilter, 'Todas'>> = [
  'Novidades',
  'Feminino',
  'Masculino',
  'Promoções',
];

export function Header({
  activeCollection,
  onSelectCollection,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenAccount,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleCollectionClick = (collection: CollectionFilter) => {
    onSelectCollection(collection);
    setMobileMenuOpen(false);
    const vitrine = document.getElementById('vitrine');
    if (vitrine) {
      vitrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAboutClick = () => {
    setMobileMenuOpen(false);
    const sobre = document.getElementById('sobre');
    if (sobre) {
      sobre.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (value.trim().length > 0) {
      const vitrine = document.getElementById('vitrine');
      if (vitrine && window.scrollY < 260) {
        vitrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F1F0]/95 backdrop-blur-md border-b border-[#22191B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Emblem + Wordmark */}
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            onSelectCollection('Todas');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] rounded-sm"
        >
          <img
            src={LOGO_IMAGE}
            alt="Emblema Nossa Loja Pedrinho"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-[#6E1B2B]/25 shrink-0"
          />
          <span className="font-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#561320]">
            Nossa Loja
          </span>
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#4A3E40]"
        >
          {NAV_COLLECTIONS.map((item) => {
            const isActive = activeCollection === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleCollectionClick(item)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] rounded-sm ${
                  isActive
                    ? 'text-[#6E1B2B] font-semibold'
                    : 'hover:text-[#22191B]'
                }`}
              >
                {item}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#6E1B2B] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleAboutClick}
            className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#22191B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B] rounded-sm"
          >
            Sobre
          </button>
        </nav>

        {/* Zone 3: Discreet Search, Account & Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden sm:flex items-center">
            {searchOpen || searchQuery ? (
              <div className="flex items-center bg-[#EAE6E5] border border-[#22191B]/15 rounded-md px-2.5 py-1.5 transition-all">
                <Search className="w-4 h-4 text-[#5C4D50] shrink-0 mr-2" strokeWidth={1.6} />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Buscar peças..."
                  aria-label="Buscar peças"
                  className="w-36 lg:w-44 bg-transparent text-xs text-[#22191B] placeholder:text-[#5C4D50]/80 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setSearchOpen(false);
                  }}
                  aria-label="Fechar busca"
                  className="ml-1 text-[#5C4D50] hover:text-[#22191B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Abrir busca"
                className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#4A3E40] hover:text-[#6E1B2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B]"
              >
                <Search className="w-4 h-4" strokeWidth={1.6} />
                <span className="hidden lg:inline">Buscar</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Minha conta"
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#4A3E40] hover:text-[#6E1B2B] hover:bg-[#EAE6E5]/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1B2B]"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir sacola de compras com ${cartCount} ${
              cartCount === 1 ? 'item' : 'itens'
            }`}
            className="relative flex items-center gap-2 px-3 py-2 rounded-md bg-[#6E1B2B] hover:bg-[#561320] text-[#F4F1F0] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6E1B2B]"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
            <span className="hidden sm:inline">Sacola</span>
            <span
              className="tabular-nums inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-sm bg-[#F4F1F0] text-[#561320] text-[11px] font-semibold"
              data-testid="cart-counter"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-md text-[#22191B] hover:bg-[#EAE6E5] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F4F1F0] border-t border-[#22191B]/10 px-4 py-4 space-y-3">
          <div className="flex items-center bg-[#EAE6E5] border border-[#22191B]/10 rounded-md px-3 py-2">
            <Search className="w-4 h-4 text-[#5C4D50] mr-2 shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder="Buscar camisetas, blusas, bermudas..."
              aria-label="Buscar peças no menu móvel"
              className="w-full bg-transparent text-sm text-[#22191B] placeholder:text-[#5C4D50] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {NAV_COLLECTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleCollectionClick(item)}
                className={`text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  activeCollection === item
                    ? 'bg-[#6E1B2B] text-[#F4F1F0]'
                    : 'bg-[#EAE6E5] text-[#22191B]'
                }`}
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              onClick={handleAboutClick}
              className="col-span-2 text-left px-3 py-2.5 rounded-md text-sm font-medium bg-[#EAE6E5] text-[#22191B] cursor-pointer"
            >
              Sobre a Nossa Loja
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
