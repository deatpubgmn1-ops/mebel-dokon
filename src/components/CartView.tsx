import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { AppView, CartItem } from '../types';
import {
  FREE_DELIVERY_THRESHOLD_UZS,
  STANDARD_DELIVERY_FEE_UZS,
  formatUZS,
} from '../utils/format';
import { SmartImage } from './SmartImage';

interface CartViewProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, selectedColor: string, nextQty: number) => void;
  onRemoveItem: (productId: string, selectedColor: string) => void;
  onOpenProduct: (productId: string) => void;
  onNavigate: (view: AppView) => void;
}

export function CartView({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenProduct,
  onNavigate,
}: CartViewProps) {
  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.priceUZS * entry.quantity,
    0
  );
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD_UZS
      ? 0
      : STANDARD_DELIVERY_FEE_UZS;
  const total = subtotal + deliveryFee;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 pb-20">
      <div className="pb-8 border-b border-[#DFD6C7]">
        <p className="text-xs tracking-widest uppercase text-[#78685B]">Buyurtma ro‘yxati</p>
        <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#2C1E16]">
          Savat
        </h1>
      </div>

      {resolvedItems.length === 0 ? (
        <div className="mt-10 bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm p-12 text-center">
          <p className="font-display text-2xl text-[#2C1E16]">Savatingiz hozircha bo‘sh</p>
          <p className="mt-2 text-sm text-[#78685B] max-w-md mx-auto">
            Katalogdagi 124 dan ortiq zamonaviy mebel va interyer buyumlari orasidan
            o‘zingizga mosini tanlang.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="mt-6 px-6 py-3 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
          >
            Katalogga qaytish
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Items */}
          <div className="lg:col-span-8 space-y-4">
            {resolvedItems.map(({ product, selectedColor, quantity }) => (
              <div
                key={`${product.id}-${selectedColor}`}
                className="bg-white border border-[#DFD6C7] rounded-sm p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  className="w-full sm:w-36 aspect-[4/3] bg-[#F3EFE8] rounded-sm overflow-hidden shrink-0 cursor-pointer"
                >
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#78685B]">
                    {product.brand} · {product.sku}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="mt-1 text-left font-semibold text-base text-[#2C1E16] hover:underline cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="mt-1 text-xs text-[#4A3426]">
                    Rang: {selectedColor} · O‘lcham: {product.dimensions}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#78685B] tabular-nums">
                    Birlik narxi: {formatUZS(product.priceUZS)}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4">
                  <div className="inline-flex items-center border border-[#DFD6C7] bg-[#FAF8F5] rounded-sm">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuantity(product.id, selectedColor, quantity - 1)
                      }
                      aria-label="Kamaytirish"
                      className="p-2.5 text-[#2C1E16] hover:bg-[#EFE9DF] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQuantity(product.id, selectedColor, quantity + 1)
                      }
                      aria-label="Oshirish"
                      className="p-2.5 text-[#2C1E16] hover:bg-[#EFE9DF] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-base font-semibold text-[#2C1E16] tabular-nums">
                      {formatUZS(product.priceUZS * quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id, selectedColor)}
                      aria-label="O‘chirish"
                      className="text-[#78685B] hover:text-[#2C1E16] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-4 bg-white border border-[#DFD6C7] rounded-sm p-6 sm:p-8 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl font-medium text-[#2C1E16]">
              Buyurtma xulosasi
            </h2>

            <div className="space-y-3 text-sm pt-2 border-t border-[#E8E1D5]">
              <div className="flex justify-between text-[#4A3426]">
                <span>Mahsulotlar qiymati</span>
                <span className="tabular-nums font-medium">{formatUZS(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4A3426]">
                <span>Yetkazib berish va o‘rnatish</span>
                <span className="tabular-nums font-medium">
                  {deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}
                </span>
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-[#78685B] tabular-nums">
                  15 000 000 so‘mdan yuqori buyurtmalarda yetkazib berish bepul.
                </p>
              )}
              <div className="pt-3 border-t border-[#DFD6C7] flex justify-between text-lg font-semibold text-[#2C1E16]">
                <span>Jami to‘lov</span>
                <span className="tabular-nums">{formatUZS(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('checkout')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
            >
              <span>Buyurtmani rasmiylashtirish</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="w-full px-6 py-3 border border-[#DFD6C7] text-[#4A3426] text-xs font-medium rounded-sm hover:border-[#2C1E16] hover:text-[#2C1E16] transition-colors cursor-pointer"
            >
              Katalogga qaytish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
