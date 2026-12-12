import { PRODUCTS } from '../data/catalog';
import { AppView, Product } from '../types';
import { ProductCard } from './ProductCard';

interface FavoritesViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickAdd: (product: Product) => void;
  onNavigate: (view: AppView) => void;
}

export function FavoritesView({
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
  onNavigate,
}: FavoritesViewProps) {
  const favoriteProducts = PRODUCTS.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 pb-20">
      <div className="pb-8 border-b border-[#DFD6C7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-widest uppercase text-[#78685B]">
            Saqlangan tanlovlar
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#2C1E16]">
            Sevimli mebellar
          </h1>
        </div>
        <p className="text-sm text-[#78685B] tabular-nums">
          {favoriteProducts.length} ta mahsulot saqlangan
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="mt-10 bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm p-12 text-center">
          <p className="font-display text-2xl text-[#2C1E16]">
            Sevimlilar ro‘yxatingiz hozircha bo‘sh
          </p>
          <p className="mt-2 text-sm text-[#78685B] max-w-md mx-auto">
            Katalogdagi yoqqan mebellarning yurakcha belgisini bosib, keyinroq solishtirish
            uchun shu yerda saqlashingiz mumkin.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="mt-6 px-6 py-3 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
          >
            Katalogga o‘tish
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
