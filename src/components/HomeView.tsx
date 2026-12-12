import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { COLLECTIONS, INSPIRATION_SCENES, PRODUCTS, ROOMS } from '../data/catalog';
import { SCENE_IMAGES } from '../data/media';
import { AppView, CollectionId, Product, RoomName } from '../types';
import { ProductCard } from './ProductCard';
import { SmartImage } from './SmartImage';

interface HomeViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickAdd: (product: Product) => void;
  onNavigate: (view: AppView) => void;
  onSearchCatalog: (query: string) => void;
  onBrowseRoom: (room: RoomName) => void;
  onSelectCollection: (collectionId: CollectionId) => void;
}

export function HomeView({
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
  onNavigate,
  onSearchCatalog,
  onBrowseRoom,
  onSelectCollection,
}: HomeViewProps) {
  const [heroSearch, setHeroSearch] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<RoomName>('Mehmonxona');

  const roomProducts = PRODUCTS.filter((p) => p.room === selectedRoom)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, 6);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchCatalog(heroSearch);
  };

  return (
    <div className="space-y-20 lg:space-y-24 pb-20">
      {/* Section 1: Storefront Hero */}
      <section className="bg-[#F3EFE8] border-b border-[#DFD6C7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs tracking-widest uppercase text-[#78685B] font-medium">
                  HOMESTYLE Atelye · Toshkent
                </p>
                <h1 className="mt-4 font-display text-[clamp(2.4rem,4vw,3.75rem)] leading-[1.08] font-medium text-[#2C1E16] text-balance">
                  Uyingiz uchun sokin hashamat va me’moriy uyg‘unlik
                </h1>
                <p className="mt-5 text-[15px] md:text-base text-[#4A3426] leading-relaxed max-w-md">
                  Tabiiy yong‘oq yog‘ochi, Rim travertini va yumshoq Italiya buklesidan
                  yaratilgan 124 dan ortiq eksklyuziv mebel namunalari.
                </p>

                {/* Instant Search into Catalog */}
                <form onSubmit={handleHeroSearchSubmit} className="mt-7 max-w-md">
                  <label htmlFor="hero-search" className="sr-only">
                    Mebel izlash
                  </label>
                  <div className="flex items-center bg-white border border-[#DFD6C7] rounded-sm focus-within:border-[#2C1E16] transition-colors">
                    <Search className="w-4 h-4 text-[#78685B] ml-3.5 shrink-0" />
                    <input
                      id="hero-search"
                      type="text"
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      placeholder="Divan, travertin stol, shkaf izlash..."
                      className="w-full px-3 py-3 text-sm bg-transparent text-[#2C1E16] placeholder:text-[#78685B] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 m-1 bg-[#2C1E16] text-[#FAF8F5] text-xs font-medium rounded-sm hover:bg-[#4A3426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Izlash
                    </button>
                  </div>
                </form>
              </div>

              <div className="mt-8 pt-6 border-t border-[#DFD6C7] flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Katalogni ko‘rish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="text-sm font-medium text-[#2C1E16] underline underline-offset-4 hover:text-[#4A3426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Kolleksiyalarni o‘rganish
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[300px] lg:min-h-[480px] rounded-sm overflow-hidden border border-[#DFD6C7] bg-[#E8E1D5]">
                <SmartImage
                  src={SCENE_IMAGES.living}
                  alt="Qaymoqrang bukle egri divan va travertin stoldan iborat hashamatli mehmonxona"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/75 via-black/30 to-transparent text-[#FAF8F5]">
                  <p className="text-xs tracking-wider uppercase text-[#E8E1D5]">
                    Buxoro Bukle · Yangi mavsum
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium">
                    Tonggi nurdagi sokin mehmonxona ansambli
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Room-based Browsing + Featured 3-Column Product Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD6C7]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78685B]">
              Xonalar bo‘yicha tanlov
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#2C1E16] text-balance">
              Har bir xona uchun muvozanatli yechimlar
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#F3EFE8] p-1 rounded-sm border border-[#E8E1D5]">
            {ROOMS.map((room) => {
              const active = selectedRoom === room;
              return (
                <button
                  key={room}
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2C1E16] text-[#FAF8F5]'
                      : 'text-[#4A3426] hover:text-[#2C1E16] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {room}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {roomProducts.map((product) => (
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E8E1D5]">
          <p className="text-sm text-[#78685B]">
            <span className="font-medium text-[#2C1E16]">{selectedRoom}</span> bo‘limidagi tanlangan
            mebellar ko‘rsatilmoqda
          </p>
          <button
            type="button"
            onClick={() => onBrowseRoom(selectedRoom)}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#2C1E16] text-[#2C1E16] text-sm font-medium rounded-sm hover:bg-[#2C1E16] hover:text-[#FAF8F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{selectedRoom} katalogni to‘liq ochish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Section 3: Signature Collections & Craftsmanship */}
      <section className="bg-[#F3EFE8] border-y border-[#DFD6C7] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#78685B]">
                Mualliflik kolleksiyalari
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#2C1E16]">
                Tabiiy materiallar falsafasi
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#2C1E16] underline underline-offset-4 hover:text-[#4A3426] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Barcha 5 kolleksiya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {COLLECTIONS.slice(0, 3).map((col) => (
              <article
                key={col.id}
                onClick={() => onSelectCollection(col.id)}
                className="group bg-white border border-[#DFD6C7] rounded-sm overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E8E1D5]">
                  <SmartImage
                    src={col.heroImage}
                    alt={col.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#78685B]">{col.materialsSummary}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#2C1E16]">
                    {col.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A3426] leading-relaxed line-clamp-3">
                    {col.description}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#2C1E16]">
                    Kolleksiyani ko‘rish <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Interior Inspiration Gallery Preview */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78685B]">
              Ilhom galereyasi
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium text-[#2C1E16]">
              Tayyor interyer loyihalari
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('inspiration')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#2C1E16] underline underline-offset-4 hover:text-[#4A3426] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>To‘liq galereyani ochish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {INSPIRATION_SCENES.slice(1, 3).map((scene) => (
            <article
              key={scene.id}
              onClick={() => onNavigate('inspiration')}
              className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-[#DFD6C7] cursor-pointer bg-[#E8E1D5]"
            >
              <SmartImage
                src={scene.image}
                alt={scene.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-black/80 via-black/45 to-transparent text-[#FAF8F5]">
                <p className="text-xs text-[#DFD6C7]">
                  {scene.room} · {scene.location}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-medium">
                  {scene.title}
                </h3>
                <p className="mt-2 text-sm text-[#EFE9DF]/90 line-clamp-2 max-w-xl">
                  {scene.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
