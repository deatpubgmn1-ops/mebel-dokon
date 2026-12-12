import { INSPIRATION_SCENES, PRODUCTS } from '../data/catalog';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { SmartImage } from './SmartImage';

interface InspirationViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function InspirationView({
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
}: InspirationViewProps) {
  return (
    <div className="pb-20">
      <section className="bg-[#F3EFE8] border-b border-[#DFD6C7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
          <p className="text-xs tracking-widest uppercase text-[#78685B]">
            Interyer Ilhom Galereyasi
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#2C1E16] max-w-3xl text-balance">
            Haqiqiy uylar va me’moriy makonlarda HOMESTYLE uyg‘unligi
          </h1>
          <p className="mt-4 text-sm md:text-base text-[#4A3426] max-w-2xl leading-relaxed">
            Har bir loyihadagi barcha mebel va dekor buyumlari bilan tanishib, ularni
            bevosita o‘z uyingiz uchun xarid qilishingiz mumkin.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-12 space-y-20">
        {INSPIRATION_SCENES.map((scene, idx) => {
          const matchedProducts = scene.productIds
            .map((pid) => PRODUCTS.find((p) => p.id === pid))
            .filter((p): p is Product => Boolean(p));

          return (
            <section
              key={scene.id}
              className="pb-16 border-b border-[#DFD6C7] last:border-b-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
                <div className={`lg:col-span-8 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] lg:h-full rounded-sm overflow-hidden border border-[#DFD6C7] bg-[#E8E1D5]">
                    <SmartImage
                      src={scene.image}
                      alt={scene.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-4 bg-white border border-[#DFD6C7] rounded-sm p-7 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs tracking-wider uppercase text-[#78685B]">
                      {String(idx + 1).padStart(2, '0')}. {scene.room}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-medium text-[#2C1E16]">
                      {scene.title}
                    </h2>
                    <p className="mt-2 text-xs text-[#78685B]">{scene.location}</p>
                    <p className="mt-4 text-sm text-[#4A3426] leading-relaxed">
                      {scene.description}
                    </p>
                  </div>

                  <p className="mt-6 pt-5 border-t border-[#E8E1D5] text-xs font-medium text-[#2C1E16]">
                    Ushbu interyerdagi tanlangan mebellar ({matchedProducts.length} ta)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {matchedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favoriteIds.includes(product.id)}
                    onToggleFavorite={onToggleFavorite}
                    onOpenProduct={onOpenProduct}
                    onQuickAdd={onQuickAdd}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
