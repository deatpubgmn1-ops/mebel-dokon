import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { AppView, CartItem, OrderRecord } from '../types';
import {
  FREE_DELIVERY_THRESHOLD_UZS,
  STANDARD_DELIVERY_FEE_UZS,
  formatUZS,
} from '../utils/format';
import { SmartImage } from './SmartImage';

interface CheckoutViewProps {
  items: CartItem[];
  lastOrder: OrderRecord | null;
  onPlaceOrder: (order: OrderRecord) => void;
  onNavigate: (view: AppView) => void;
}

const CITIES = [
  'Toshkent shahri',
  'Samarqand',
  'Buxoro',
  "Farg'ona",
  'Andijon',
  'Namangan',
  'Navoiy',
  'Qarshi',
  'Urganch',
  'Nukus',
];

export function CheckoutView({
  items,
  lastOrder,
  onPlaceOrder,
  onNavigate,
}: CheckoutViewProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [city, setCity] = useState(CITIES[0]);
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'showroom'>('courier');
  const [paymentMethod, setPaymentMethod] = useState<
    'cash_on_delivery' | 'card_online' | 'installment'
  >('cash_on_delivery');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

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
    deliveryMethod === 'showroom' ||
    subtotal === 0 ||
    subtotal >= FREE_DELIVERY_THRESHOLD_UZS
      ? 0
      : STANDARD_DELIVERY_FEE_UZS;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (customerName.trim().length < 2) {
      setErrorMsg('Iltimos, to‘liq ismingizni kiriting.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Iltimos, aloqa uchun to‘g‘ri telefon raqamini kiriting.');
      return;
    }
    if (deliveryMethod === 'courier' && address.trim().length < 5) {
      setErrorMsg('Iltimos, yetkazib berish manzilini to‘liq kiriting.');
      return;
    }

    const orderNum = `HS-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: OrderRecord = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleDateString('uz-Latn-UZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      city,
      address:
        deliveryMethod === 'showroom'
          ? 'Toshkent, Amir Temur shoh ko‘chasi, 108 (Ko‘rgazma zali)'
          : address.trim(),
      deliveryMethod,
      paymentMethod,
      notes: notes.trim(),
      items: resolvedItems.map(({ product, selectedColor, quantity }) => ({
        productId: product.id,
        name: product.name,
        sku: product.sku,
        selectedColor,
        quantity,
        unitPriceUZS: product.priceUZS,
        image: product.images[0],
      })),
      subtotalUZS: subtotal,
      deliveryFeeUZS: deliveryFee,
      totalUZS: total,
    };

    setConfirmedOrder(record);
    onPlaceOrder(record);
  };

  const displayOrder = confirmedOrder ?? (resolvedItems.length === 0 ? lastOrder : null);

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-14 pb-20">
        <div className="bg-white border border-[#DFD6C7] rounded-sm p-8 sm:p-10 space-y-6">
          <div className="flex items-start gap-4 pb-6 border-b border-[#E8E1D5]">
            <CheckCircle2 className="w-8 h-8 text-[#2C1E16] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs tracking-widest uppercase text-[#78685B]">
                Buyurtma qabul qilindi
              </p>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#2C1E16]">
                Buyurtma #{confirmedOrder.orderNumber} tasdiqlandi
              </h1>
              <p className="mt-2 text-sm text-[#4A3426]">
                Rahmat, {confirmedOrder.customerName}. Menejerimiz 30 daqiqa ichida{' '}
                <span className="font-medium tabular-nums">{confirmedOrder.phone}</span>{' '}
                raqami orqali bog‘lanib yetkazib berish vaqtini aniqlashtiradi.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-[#78685B]">Sana</dt>
              <dd className="mt-0.5 font-medium text-[#2C1E16]">
                {confirmedOrder.createdAt}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#78685B]">Shahar va manzil</dt>
              <dd className="mt-0.5 font-medium text-[#2C1E16]">
                {confirmedOrder.city}, {confirmedOrder.address}
              </dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-[#E8E1D5] space-y-3">
            {confirmedOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.selectedColor}`}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <span className="text-[#2C1E16]">
                  {item.name} ({item.selectedColor}) × {item.quantity}
                </span>
                <span className="font-medium tabular-nums text-[#2C1E16]">
                  {formatUZS(item.unitPriceUZS * item.quantity)}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[#DFD6C7] flex justify-between text-base font-semibold text-[#2C1E16]">
              <span>Jami to‘lov</span>
              <span className="tabular-nums">{formatUZS(confirmedOrder.totalUZS)}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="px-6 py-3 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
            >
              Katalogga qaytish
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-6 py-3 border border-[#DFD6C7] text-[#2C1E16] text-sm font-medium rounded-sm hover:bg-[#F3EFE8] transition-colors cursor-pointer"
            >
              Bosh sahifaga o‘tish
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (resolvedItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-14 pb-20">
        <div className="bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm p-10 text-center space-y-4">
          <h1 className="font-display text-3xl text-[#2C1E16]">
            Rasmiylashtirish uchun savatda mahsulot yo‘q
          </h1>
          {displayOrder && (
            <p className="text-sm text-[#4A3426]">
              Oxirgi tasdiqlangan buyurtmangiz: #{displayOrder.orderNumber} (
              {formatUZS(displayOrder.totalUZS)})
            </p>
          )}
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="px-6 py-3 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
          >
            Katalogni ochish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-14 pb-20">
      <button
        type="button"
        onClick={() => onNavigate('cart')}
        className="inline-flex items-center gap-1.5 text-xs text-[#4A3426] hover:text-[#2C1E16] hover:underline mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Savatga qaytish</span>
      </button>

      <h1 className="font-display text-4xl md:text-5xl font-medium text-[#2C1E16] pb-8 border-b border-[#DFD6C7]">
        Buyurtmani rasmiylashtirish
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Left: Customer & Delivery Form */}
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white border border-[#DFD6C7] rounded-sm p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-medium text-[#2C1E16]">
              01. Aloqa ma’lumotlari
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#4A3426] mb-1.5"
                >
                  To‘liq ism va familiya
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Masalan: Azizbek Karimov"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] focus:outline-none focus:border-[#2C1E16]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#4A3426] mb-1.5"
                >
                  Telefon raqami
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] tabular-nums focus:outline-none focus:border-[#2C1E16]"
                />
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#DFD6C7] rounded-sm p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-medium text-[#2C1E16]">
              02. Yetkazib berish usuli
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliveryMethod('courier')}
                className={`p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                  deliveryMethod === 'courier'
                    ? 'border-[#2C1E16] bg-[#F3EFE8]'
                    : 'border-[#DFD6C7] hover:border-[#78685B]'
                }`}
              >
                <p className="text-sm font-semibold text-[#2C1E16]">Kuryer yetkazib berishi</p>
                <p className="mt-1 text-xs text-[#78685B]">
                  Eshikgacha yetkazish va xonaga o‘rnatib berish
                </p>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod('showroom')}
                className={`p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                  deliveryMethod === 'showroom'
                    ? 'border-[#2C1E16] bg-[#F3EFE8]'
                    : 'border-[#DFD6C7] hover:border-[#78685B]'
                }`}
              >
                <p className="text-sm font-semibold text-[#2C1E16]">
                  Ko‘rgazma zalidan olib ketish
                </p>
                <p className="mt-1 text-xs text-[#78685B]">
                  Toshkent, Amir Temur shoh ko‘chasi, 108 (Bepul)
                </p>
              </button>
            </div>

            {deliveryMethod === 'courier' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-medium text-[#4A3426] mb-1.5"
                  >
                    Shahar / Viloyat
                  </label>
                  <select
                    id="checkout-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] focus:outline-none focus:border-[#2C1E16]"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#4A3426] mb-1.5"
                  >
                    Ko‘cha, uy va xonadon raqami
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Masalan: Fidokor ko‘chasi, 12-uy, 45-xonadon"
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] focus:outline-none focus:border-[#2C1E16]"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-medium text-[#4A3426] mb-1.5"
              >
                Qo‘shimcha izoh (ixtiyoriy)
              </label>
              <textarea
                id="checkout-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Lift o‘lchami, qavat yoki qulay qo‘ng‘iroq vaqti..."
                className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] focus:outline-none focus:border-[#2C1E16]"
              />
            </div>
          </section>

          <section className="bg-white border border-[#DFD6C7] rounded-sm p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-medium text-[#2C1E16]">
              03. To‘lov turi
            </h2>

            <div className="space-y-2.5">
              {[
                {
                  id: 'cash_on_delivery' as const,
                  title: 'Yetkazib berilganda to‘lash (Naqd yoki Terminal)',
                  desc: 'Mebelni qabul qilib, ko‘zdan kechirganingizdan so‘ng to‘lov qilasiz.',
                },
                {
                  id: 'card_online' as const,
                  title: 'Uzcard / Humo / Visa orqali onlayn to‘lov',
                  desc: 'Payme yoki Click hisobvaraq orqali tezkor tasdiqlash.',
                },
                {
                  id: 'installment' as const,
                  title: '6 oygacha foizsiz bo‘lib to‘lash',
                  desc: 'Pasport va bank kartasi orqali 15 daqiqada rasmiylashtiriladi.',
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`w-full p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                    paymentMethod === opt.id
                      ? 'border-[#2C1E16] bg-[#F3EFE8]'
                      : 'border-[#DFD6C7] hover:border-[#78685B]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#2C1E16]">{opt.title}</p>
                  <p className="mt-0.5 text-xs text-[#78685B]">{opt.desc}</p>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-white border border-[#DFD6C7] rounded-sm p-6 sm:p-8 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-medium text-[#2C1E16]">
            Buyurtma tarkibi
          </h2>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {resolvedItems.map(({ product, selectedColor, quantity }) => (
              <div
                key={`${product.id}-${selectedColor}`}
                className="flex items-center gap-3 pb-3 border-b border-[#E8E1D5] last:border-b-0"
              >
                <div className="w-16 h-14 bg-[#F3EFE8] rounded-sm overflow-hidden shrink-0">
                  <SmartImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#2C1E16] truncate">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-[#78685B]">
                    {selectedColor} · {quantity} dona
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#2C1E16] tabular-nums shrink-0">
                  {formatUZS(product.priceUZS * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E8E1D5] space-y-2 text-sm">
            <div className="flex justify-between text-[#4A3426]">
              <span>Oraliq jami</span>
              <span className="tabular-nums">{formatUZS(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#4A3426]">
              <span>Yetkazib berish</span>
              <span className="tabular-nums">
                {deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#DFD6C7] flex justify-between text-lg font-semibold text-[#2C1E16]">
              <span>Jami to‘lov</span>
              <span className="tabular-nums">{formatUZS(total)}</span>
            </div>
          </div>

          {errorMsg && (
            <p className="p-3 bg-[#F3EFE8] border border-[#2C1E16] text-xs font-medium text-[#2C1E16] rounded-sm">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="w-full px-6 py-4 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
          >
            Buyurtmani tasdiqlash
          </button>
        </aside>
      </form>
    </div>
  );
}
