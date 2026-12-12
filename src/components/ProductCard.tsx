import { Heart, Plus, Check } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';
import { formatUZS } from '../utils/format';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  return (
    <article
      onClick={() => onOpenProduct(product.id)}
      className="group flex flex-col bg-white border border-[#E8E1D5] rounded-sm overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C7B8A1]"
    >
      {/* Product Photography (4:3 uniform) */}
      <div className="relative aspect-[4/3] w-full bg-[#F3EFE8] overflow-hidden">
        <SmartImage
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={isFavorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#FAF8F5]/90 hover:bg-white text-[#2C1E16] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C1E16]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-[#2C1E16] text-[#2C1E16]' : 'text-[#4A3426]'
            }`}
          />
        </button>
      </div>

      {/* Clean unboxed metadata & pricing */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-[#78685B]">
          <span className="truncate">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.category}</span>
        </div>

        <h3 className="mt-1.5 font-sans text-base font-semibold text-[#2C1E16] leading-snug line-clamp-2 group-hover:text-[#4A3426] transition-colors">
          {product.name}
        </h3>

        <p className="mt-1 text-xs text-[#78685B] truncate">
          {product.dimensions} · {product.stockStatus}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#F3EFE8]">
          <span className="text-[15px] font-semibold text-[#2C1E16] tabular-nums whitespace-nowrap">
            {formatUZS(product.priceUZS)}
          </span>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#4A3426] text-[#FAF8F5]'
                : 'bg-[#F3EFE8] text-[#2C1E16] hover:bg-[#2C1E16] hover:text-[#FAF8F5]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Qo‘shildi</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Savatga</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
