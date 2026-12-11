import { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategorySlug,
  CollectionFilter,
  Product,
  ProductColor,
  SavedOrder,
} from './types/store';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoriesSection } from './components/CategoriesSection';
import { ProductShowcase, SortOption } from './components/ProductShowcase';
import { EditorialAbout } from './components/EditorialAbout';
import { BenefitsBar } from './components/BenefitsBar';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { AccountModal } from './components/AccountModal';
import { WhatsAppModal } from './components/WhatsAppModal';

const STORAGE_CART_KEY = 'nossa_loja_cart_v1';
const STORAGE_FAVS_KEY = 'nossa_loja_favs_v1';
const STORAGE_ORDERS_KEY = 'nossa_loja_orders_v1';

export default function App() {
  const [activeCollection, setActiveCollection] = useState<CollectionFilter>('Todas');
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<SavedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      return saved ? (JSON.parse(saved) as SavedOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      const matchesCollection =
        activeCollection === 'Todas' ||
        product.collections.includes(activeCollection);
      const matchesCategory =
        activeCategory === 'Todas' || product.category === activeCategory;
      const matchesSearch =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCollection && matchesCategory && matchesSearch;
    });

    if (sortBy === 'name-asc') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    }
    return matched;
  }, [activeCollection, activeCategory, searchQuery, sortBy]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (
    product: Product,
    color: ProductColor,
    size: string,
    quantity = 1
  ) => {
    const key = `${product.id}__${color.name}__${size}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          imagePosition: product.imagePosition,
          color,
          size,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleCompleteOrder = (order: SavedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
  };

  const handleExploreCollection = () => {
    setActiveCollection('Todas');
    setActiveCategory('Todas');
    const vitrine = document.getElementById('vitrine');
    if (vitrine) {
      vitrine.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const featuredLook =
    PRODUCTS.find((p) => p.id === 'look-vitrine-malwee') || PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1F0] text-[#22191B]">
      <Header
        activeCollection={activeCollection}
        onSelectCollection={(col) => {
          setActiveCollection(col);
          setActiveCategory('Todas');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      <main className="flex-1">
        <Hero
          onExploreCollection={handleExploreCollection}
          onExploreLook={() => setQuickViewProduct(featuredLook)}
        />

        <CategoriesSection
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setActiveCollection('Todas');
          }}
        />

        <ProductShowcase
          products={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          activeCollection={activeCollection}
          onSelectCollection={setActiveCollection}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          sortBy={sortBy}
          onSortChange={setSortBy}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onQuickView={setQuickViewProduct}
          onAddToCart={(product, color, size) =>
            handleAddToCart(product, color, size, 1)
          }
        />

        <EditorialAbout />

        <BenefitsBar onOpenWhatsAppInfo={() => setIsWhatsAppOpen(true)} />
      </main>

      <Footer
        onSelectCollection={(col) => {
          setActiveCollection(col);
          setActiveCategory('Todas');
        }}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setActiveCollection('Todas');
        }}
        onOpenWhatsAppInfo={() => setIsWhatsAppOpen(true)}
      />

      <QuickViewModal
        product={quickViewProduct}
        isFavorite={
          quickViewProduct ? favorites.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        favorites={favorites}
        orders={orders}
        onOpenProduct={(product) => setQuickViewProduct(product)}
        onToggleFavorite={handleToggleFavorite}
      />

      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
      />
    </div>
  );
}
