import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { CollectionId, Product } from '../types';
import { ProductCard } from './ProductCard';
import { SmartImage } from './SmartImage';

interface CollectionsViewProps {
  selectedCollectionId: CollectionId;
  onSelectCollection: (id: CollectionId) => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickAdd: (product: Product) => void;
}

export function CollectionsView({
  selectedCollectionId,
  onSelectCollection,
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
}: CollectionsViewProps) {
  const activeCollection =
    COLLECTIONS.find((c) => c.id === selectedCollectionId) ?? COLLECTIONS[0];
  const collectionProducts = PRODUCTS.filter((p) => p.collection === activeCollection.id);

  return (
    <div className="pb-20">
      {/* Header & Collection Switcher */}
      <section className="bg-[#F3EFE8] border-b border-[#DFD6C7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
          <p className="text-xs tracking-widest uppercase text-[#78685B]">
            HOMESTYLE Kolleksiyalari
          </p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-[#2C1E16]">
            Mualliflik interyer to‘plamlari
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {COLLECTIONS.map((col) => {
              const active = col.id === activeCollection.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => onSelectCollection(col.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2C1E16] text-[#FAF8F5]'
                      : 'bg-white border border-[#DFD6C7] text-[#4A3426] hover:border-[#2C1E16]'
                  }`}
                >
                  {col.title}
                </button>
              );
            })}
          </div>

          {/* Active Collection Editorial Feature */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7">
              <div className="aspect-[16/10] lg:h-full rounded-sm overflow-hidden border border-[#DFD6C7] bg-[#E8E1D5]">
                <SmartImage
                  src={activeCollection.heroImage}
                  alt={activeCollection.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DFD6C7] rounded-sm p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#78685B]">
                  {activeCollection.materialsSummary}
                </p>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-medium text-[#2C1E16]">
                  {activeCollection.title}
                </h2>
                <p className="mt-2 text-base font-medium text-[#4A3426]">
                  {activeCollection.subtitle}
                </p>
                <p className="mt-4 text-sm text-[#4A3426] leading-relaxed">
                  {activeCollection.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E1D5] flex items-center justify-between text-xs text-[#78685B]">
                <span>To‘plamdagi mahsulotlar soni</span>
                <span className="text-sm font-semibold text-[#2C1E16] tabular-nums">
                  {collectionProducts.length} dona
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Products */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {collectionProducts.map((product) => (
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
    </div>
  );
}
