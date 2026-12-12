import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { CategoryName, Product } from '../types';
import { formatUZS } from '../utils/format';
import { ProductCard } from './ProductCard';
import { SmartImage } from './SmartImage';

interface ProductDetailViewProps {
  product: Product;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product, colorName: string, quantity: number) => void;
  onOpenProduct: (id: string) => void;
  onBackToCatalog: (category?: CategoryName) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductDetailView({
  product,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
  onOpenProduct,
  onBackToCatalog,
  onQuickAdd,
}: ProductDetailViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? 'Standart');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColor(product.colors[0]?.name ?? 'Standart');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product]);

  const isFavorite = favoriteIds.includes(product.id);
  const collectionInfo = COLLECTIONS.find((c) => c.id === product.collection);

  const relatedProducts = useMemo(() => {
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const sameRoom = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category && p.room === product.room
    );
    return [...sameCategory.slice(0, 3), ...sameRoom.slice(0, 3)].slice(0, 3);
  }, [product]);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-12 pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Yo‘l ko‘rsatkichi" className="flex flex-wrap items-center gap-2 text-xs text-[#78685B] mb-8">
        <button
          type="button"
          onClick={() => onBackToCatalog()}
          className="inline-flex items-center gap-1.5 text-[#2C1E16] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Katalog</span>
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onBackToCatalog(product.category)}
          className="hover:text-[#2C1E16] hover:underline cursor-pointer"
        >
          {product.category}
        </button>
        <span aria-hidden="true">·</span>
        <span className="text-[#4A3426] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Split: Sticky Left Gallery + Sticky Right Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] w-full bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm overflow-hidden">
            <SmartImage
              src={product.images[activeImageIdx] ?? product.images[0]}
              alt={`${product.name} — ko‘rinish ${activeImageIdx + 1}`}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            {product.images.map((imgUrl, idx) => {
              const active = idx === activeImageIdx;
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-[4/3] rounded-sm overflow-hidden border transition-all cursor-pointer ${
                    active
                      ? 'border-[#2C1E16] ring-1 ring-[#2C1E16]'
                      : 'border-[#DFD6C7] opacity-80 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={imgUrl}
                    alt={`${product.name} galereya ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#DFD6C7] rounded-sm p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#78685B]">
              <span className="uppercase tracking-wider font-medium text-[#4A3426]">
                {product.brand}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.sku}</span>
              {collectionInfo && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{collectionInfo.title}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#2C1E16] leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-[#E8E1D5]">
              <span className="text-2xl font-semibold text-[#2C1E16] tabular-nums">
                {formatUZS(product.priceUZS)}
              </span>
              <span className="text-xs font-medium text-[#4A3426]">
                {product.stockStatus}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#4A3426] leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78685B] mb-2.5">
              Rang: <span className="text-[#2C1E16]">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colors.map((color) => {
                const selected = color.name === selectedColor;
                const swatchBgMap: Record<string, string> = {
                  '#EFE9DD': 'bg-[#EFE9DD]',
                  '#D8CBB8': 'bg-[#D8CBB8]',
                  '#4A3426': 'bg-[#4A3426]',
                  '#2C1E16': 'bg-[#2C1E16]',
                  '#B69574': 'bg-[#B69574]',
                  '#DFD5C5': 'bg-[#DFD5C5]',
                  '#9E6B43': 'bg-[#9E6B43]',
                  '#B49456': 'bg-[#B49456]',
                  '#FAF8F5': 'bg-[#FAF8F5]',
                  '#C7B8A1': 'bg-[#C7B8A1]',
                };
                const swatchBg = swatchBgMap[color.hex] ?? 'bg-[#D8CBB8]';
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-xs rounded-sm border transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#2C1E16] bg-[#F3EFE8] text-[#2C1E16] font-semibold'
                        : 'border-[#DFD6C7] bg-white text-[#4A3426] hover:border-[#78685B]'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border border-black/15 shrink-0 ${swatchBg}`}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Primary Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#DFD6C7] rounded-sm bg-[#FAF8F5]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Soni kamaytirish"
                  className="p-3 text-[#2C1E16] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Soni oshirish"
                  className="p-3 text-[#2C1E16] hover:bg-[#EFE9DF] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Savatga qo‘shildi</span>
                  </>
                ) : (
                  <span>Savatga qo‘shish</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
                className={`p-3.5 border rounded-sm transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-[#2C1E16] bg-[#F3EFE8] text-[#2C1E16]'
                    : 'border-[#DFD6C7] bg-white text-[#4A3426] hover:border-[#2C1E16]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#2C1E16]' : ''}`} />
              </button>
            </div>
          </div>

          {/* Architectural Specs */}
          <dl className="pt-5 border-t border-[#E8E1D5] space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#78685B]">O‘lchamlar</dt>
              <dd className="text-[#2C1E16] font-medium text-right tabular-nums">
                {product.dimensions}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#78685B]">Xona turi</dt>
              <dd className="text-[#2C1E16] font-medium text-right">{product.room}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#78685B] shrink-0">Materiallar</dt>
              <dd className="text-[#2C1E16] text-right">{product.materials.join(' · ')}</dd>
            </div>
          </dl>

          {/* Delivery & Warranty */}
          <div className="pt-5 border-t border-[#E8E1D5] space-y-2.5 text-xs text-[#4A3426]">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#78685B] shrink-0" />
              <span>15 000 000 so‘mdan yuqori buyurtmalarga Toshkent bo‘ylab bepul yetkazish</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#78685B] shrink-0" />
              <span>Rasmiy 24 oylik kafolat va mutaxassislar tomonidan yig‘ib berish</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Furniture */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#DFD6C7]">
          <div className="mb-8">
            <p className="text-xs tracking-widest uppercase text-[#78685B]">
              Uyg‘unlashgan tanlov
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-medium text-[#2C1E16]">
              O‘xshash va mos mebellar
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isFavorite={favoriteIds.includes(rel.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenProduct={onOpenProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
