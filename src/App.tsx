import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CartView } from './components/CartView';
import { CatalogFilters, CatalogView } from './components/CatalogView';
import { CheckoutView } from './components/CheckoutView';
import { CollectionsView } from './components/CollectionsView';
import { FavoritesView } from './components/FavoritesView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { InspirationView } from './components/InspirationView';
import { ProductDetailView } from './components/ProductDetailView';
import { PRODUCTS } from './data/catalog';
import {
  AppView,
  CartItem,
  CategoryName,
  CollectionId,
  OrderRecord,
  Product,
  RoomName,
} from './types';
import { loadStorage, saveStorage } from './utils/format';

const STORAGE_KEYS = {
  CART: 'homestyle_cart_v1',
  FAVORITES: 'homestyle_favorites_v1',
  LAST_ORDER: 'homestyle_last_order_v1',
};

const DEFAULT_FILTERS: CatalogFilters = {
  search: '',
  category: 'Barchasi',
  room: 'Barchasi',
  priceRange: 'all',
  stock: 'Barchasi',
  sort: 'featured',
};

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [selectedCollectionId, setSelectedCollectionId] =
    useState<CollectionId>('sokin-minimalizm');
  const [catalogFilters, setCatalogFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadStorage<string[]>(STORAGE_KEYS.FAVORITES, [])
  );
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() =>
    loadStorage<OrderRecord | null>(STORAGE_KEYS.LAST_ORDER, null)
  );
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  useEffect(() => {
    saveStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    saveStorage(STORAGE_KEYS.FAVORITES, favorites);
  }, [favorites]);

  useEffect(() => {
    if (lastOrder) {
      saveStorage(STORAGE_KEYS.LAST_ORDER, lastOrder);
    }
  }, [lastOrder]);

  const navigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (productId: string) => {
    setSelectedProductId(productId);
    navigate('product');
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleAddToCart = (product: Product, colorName: string, quantity: number) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.selectedColor === colorName
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { productId: product.id, selectedColor: colorName, quantity }];
    });
  };

  const handleQuickAdd = (product: Product) => {
    const defaultColor = product.colors[0]?.name ?? 'Standart';
    handleAddToCart(product, defaultColor, 1);
  };

  const handleUpdateCartQuantity = (
    productId: string,
    selectedColor: string,
    nextQty: number
  ) => {
    if (nextQty <= 0) {
      handleRemoveCartItem(productId, selectedColor);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.selectedColor === selectedColor
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, selectedColor: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.selectedColor === selectedColor)
      )
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setLastOrder(order);
    setCart([]);
  };

  const handleSearchFromHome = (query: string) => {
    setCatalogFilters({ ...DEFAULT_FILTERS, search: query });
    navigate('catalog');
  };

  const handleBrowseRoom = (room: RoomName) => {
    setCatalogFilters({ ...DEFAULT_FILTERS, room });
    navigate('catalog');
  };

  const handleSelectCategoryFromFooter = (category: CategoryName) => {
    setCatalogFilters({ ...DEFAULT_FILTERS, category });
    navigate('catalog');
  };

  const handleSelectCollection = (collectionId: CollectionId) => {
    setSelectedCollectionId(collectionId);
    navigate('collections');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2C1E16]">
      <Header
        currentView={currentView}
        cartCount={cartCount}
        favoritesCount={favorites.length}
        onNavigate={navigate}
        onOpenCartDrawer={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenProduct={handleOpenProduct}
            onQuickAdd={handleQuickAdd}
            onNavigate={navigate}
            onSearchCatalog={handleSearchFromHome}
            onBrowseRoom={handleBrowseRoom}
            onSelectCollection={handleSelectCollection}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            filters={catalogFilters}
            onChangeFilters={setCatalogFilters}
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenProduct={handleOpenProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentView === 'collections' && (
          <CollectionsView
            selectedCollectionId={selectedCollectionId}
            onSelectCollection={setSelectedCollectionId}
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenProduct={handleOpenProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentView === 'inspiration' && (
          <InspirationView
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenProduct={handleOpenProduct}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentView === 'favorites' && (
          <FavoritesView
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenProduct={handleOpenProduct}
            onQuickAdd={handleQuickAdd}
            onNavigate={navigate}
          />
        )}

        {currentView === 'product' && (
          <ProductDetailView
            product={activeProduct}
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onOpenProduct={handleOpenProduct}
            onBackToCatalog={(cat) => {
              if (cat) {
                setCatalogFilters({ ...DEFAULT_FILTERS, category: cat });
              }
              navigate('catalog');
            }}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            items={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onOpenProduct={handleOpenProduct}
            onNavigate={navigate}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            items={cart}
            lastOrder={lastOrder}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectCategory={handleSelectCategoryFromFooter}
        onSelectCollection={handleSelectCollection}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        items={cart}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onViewCartPage={() => navigate('cart')}
        onProceedCheckout={() => navigate('checkout')}
      />
    </div>
  );
}
