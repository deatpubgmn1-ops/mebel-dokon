import { Minus, Plus, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CartItem } from '../types';
import {
  FREE_DELIVERY_THRESHOLD_UZS,
  STANDARD_DELIVERY_FEE_UZS,
  formatUZS,
} from '../utils/format';
import { SmartImage } from './SmartImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, selectedColor: string, nextQty: number) => void;
  onRemoveItem: (productId: string, selectedColor: string) => void;
  onViewCartPage: () => void;
  onProceedCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onViewCartPage,
  onProceedCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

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
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD_UZS || subtotal === 0;
  const deliveryFee = qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_UZS;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_UZS - subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Xarid savati"
        className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#DFD6C7]"
      >
        <div className="px-6 py-5 border-b border-[#DFD6C7] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#2C1E16]">
              Xarid savati
            </h2>
            <p className="text-xs text-[#78685B] tabular-nums">
              {resolvedItems.reduce((s, i) => s + i.quantity, 0)} dona mahsulot
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Savatni yopish"
            className="p-2 text-[#4A3426] hover:bg-[#EFE9DF] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free delivery notice */}
        {resolvedItems.length > 0 && (
          <div className="px-6 py-3 bg-[#F3EFE8] border-b border-[#DFD6C7] text-xs text-[#4A3426]">
            {qualifiesFreeDelivery ? (
              <span>Toshkent bo‘ylab bepul yetkazib berish faollashtirildi.</span>
            ) : (
              <span className="tabular-nums">
                Bepul yetkazish uchun yana {formatUZS(remainingForFree)} qo‘shing.
              </span>
            )}
          </div>
        )}

        {/* Itemized list */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-display text-2xl text-[#2C1E16]">Savatingiz bo‘sh</p>
              <p className="mt-2 text-sm text-[#78685B] max-w-xs">
                Katalogdan o‘zingizga ma’qul kelgan mebellarni tanlab savatga qo‘shing.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
              >
                Xaridni davom ettirish
              </button>
            </div>
          ) : (
            resolvedItems.map(({ product, selectedColor, quantity }) => (
              <div
                key={`${product.id}-${selectedColor}`}
                className="flex gap-4 pb-5 border-b border-[#E8E1D5] last:border-b-0"
              >
                <div className="w-24 h-20 bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm overflow-hidden shrink-0">
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#2C1E16] leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(product.id, selectedColor)}
                      aria-label="O‘chirish"
                      className="text-[#78685B] hover:text-[#2C1E16] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-1 text-xs text-[#78685B]">Rang: {selectedColor}</p>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-[#DFD6C7] bg-white rounded-sm">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(product.id, selectedColor, quantity - 1)
                        }
                        aria-label="Kamaytirish"
                        className="p-1.5 text-[#2C1E16] hover:bg-[#F3EFE8] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(product.id, selectedColor, quantity + 1)
                        }
                        aria-label="Oshirish"
                        className="p-1.5 text-[#2C1E16] hover:bg-[#F3EFE8] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#2C1E16] tabular-nums">
                      {formatUZS(product.priceUZS * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {resolvedItems.length > 0 && (
          <div className="p-6 bg-white border-t border-[#DFD6C7] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#78685B]">
                <span>Oraliq jami</span>
                <span className="tabular-nums text-[#2C1E16] font-medium">
                  {formatUZS(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#78685B]">
                <span>Yetkazib berish</span>
                <span className="tabular-nums text-[#2C1E16]">
                  {deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E8E1D5] flex justify-between text-base font-semibold text-[#2C1E16]">
                <span>Jami to‘lov</span>
                <span className="tabular-nums">{formatUZS(subtotal + deliveryFee)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewCartPage();
                }}
                className="px-4 py-3 border border-[#2C1E16] text-[#2C1E16] text-xs font-medium rounded-sm hover:bg-[#F3EFE8] transition-colors cursor-pointer"
              >
                Savat sahifasi
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedCheckout();
                }}
                className="px-4 py-3 bg-[#2C1E16] text-[#FAF8F5] text-xs font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
              >
                Rasmiylashtirish
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
