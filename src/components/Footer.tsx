import { CATEGORIES, COLLECTIONS } from '../data/catalog';
import { AppView, CategoryName, CollectionId } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onSelectCategory: (category: CategoryName) => void;
  onSelectCollection: (collectionId: CollectionId) => void;
}

export function Footer({
  onNavigate,
  onSelectCategory,
  onSelectCollection,
}: FooterProps) {
  return (
    <footer className="bg-[#2C1E16] text-[#EFE9DF] border-t border-[#4A3426]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.14em] text-[#FAF8F5]">
              HOMESTYLE
            </p>
            <p className="mt-4 text-sm text-[#D8CBB8] leading-relaxed max-w-xs">
              Tabiiy yong‘oq, Rim travertini va yumshoq jun bukle matolaridan yaratilgan
              zamonaviy me’moriy mebellar galereyasi.
            </p>
            <div className="mt-6 text-xs text-[#C7B8A1] space-y-1.5">
              <p>Toshkent shahri, Amir Temur shoh ko‘chasi, 108</p>
              <p>Har kuni: 10:00 – 20:00</p>
              <p className="tabular-nums">+998 71 200 44 88</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#C7B8A1] mb-4">
              Kategoriyalar
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="text-[#EFE9DF]/85 hover:text-[#FAF8F5] transition-colors text-left cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#C7B8A1] mb-4">
              Kolleksiyalar
            </h3>
            <ul className="space-y-2 text-sm">
              {COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCollection(col.id)}
                    className="text-[#EFE9DF]/85 hover:text-[#FAF8F5] transition-colors text-left cursor-pointer"
                  >
                    {col.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#C7B8A1] mb-4">
              Xizmatlar va Xarid
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="text-[#EFE9DF]/85 hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  To‘liq katalog (124 mahsulot)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inspiration')}
                  className="text-[#EFE9DF]/85 hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  Interyer ilhom galereyasi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('favorites')}
                  className="text-[#EFE9DF]/85 hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  Tanlangan sevimlilar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="text-[#EFE9DF]/85 hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  Savat va yetkazib berish
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#4A3426] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C7B8A1]">
          <p>© 2026 HOMESTYLE. Barcha huquqlar himoyalangan.</p>
          <p>O‘zbekiston bo‘ylab ehtiyotkor yetkazib berish va o‘rnatish xizmati</p>
        </div>
      </div>
    </footer>
  );
}
