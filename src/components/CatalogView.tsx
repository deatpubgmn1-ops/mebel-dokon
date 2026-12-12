import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, ROOMS } from '../data/catalog';
import { CategoryName, Product, RoomName, StockStatus } from '../types';
import { ProductCard } from './ProductCard';

export interface CatalogFilters {
  search: string;
  category: CategoryName | 'Barchasi';
  room: RoomName | 'Barchasi';
  priceRange: 'all' | 'under5' | '5to15' | '15to25' | 'over25';
  stock: StockStatus | 'Barchasi';
  sort: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}

interface CatalogViewProps {
  filters: CatalogFilters;
  onChangeFilters: (next: CatalogFilters) => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onOpenProduct: (id: string) => void;
  onQuickAdd: (product: Product) => void;
}

const ITEMS_PER_PAGE = 18;

export function CatalogView({
  filters,
  onChangeFilters,
  favoriteIds,
  onToggleFavorite,
  onOpenProduct,
  onQuickAdd,
}: CatalogViewProps) {
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [
    filters.search,
    filters.category,
    filters.room,
    filters.priceRange,
    filters.stock,
    filters.sort,
  ]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of PRODUCTS) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (filters.category !== 'Barchasi' && p.category !== filters.category) return false;
      if (filters.room !== 'Barchasi' && p.room !== filters.room) return false;
      if (filters.stock !== 'Barchasi' && p.stockStatus !== filters.stock) return false;

      if (filters.priceRange === 'under5' && p.priceUZS >= 5_000_000) return false;
      if (
        filters.priceRange === '5to15' &&
        (p.priceUZS < 5_000_000 || p.priceUZS > 15_000_000)
      ) {
        return false;
      }
      if (
        filters.priceRange === '15to25' &&
        (p.priceUZS < 15_000_000 || p.priceUZS > 25_000_000)
      ) {
        return false;
      }
      if (filters.priceRange === 'over25' && p.priceUZS <= 25_000_000) return false;

      if (q) {
        const haystack = [
          p.name,
          p.brand,
          p.category,
          p.room,
          p.sku,
          p.description,
          ...p.materials,
          ...p.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'price-asc') {
      sorted.sort((a, b) => a.priceUZS - b.priceUZS);
    } else if (filters.sort === 'price-desc') {
      sorted.sort((a, b) => b.priceUZS - a.priceUZS);
    } else if (filters.sort === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else {
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return sorted;
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const pagedProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    onChangeFilters({
      search: '',
      category: 'Barchasi',
      room: 'Barchasi',
      priceRange: 'all',
      stock: 'Barchasi',
      sort: 'featured',
    });
  };

  const hasActiveFilters =
    filters.search !== '' ||
    filters.category !== 'Barchasi' ||
    filters.room !== 'Barchasi' ||
    filters.priceRange !== 'all' ||
    filters.stock !== 'Barchasi';

  const priceOptions: { value: CatalogFilters['priceRange']; label: string }[] = [
    { value: 'all', label: 'Barcha narxlar' },
    { value: 'under5', label: '5 mln so‘mgacha' },
    { value: '5to15', label: '5 – 15 mln so‘m' },
    { value: '15to25', label: '15 – 25 mln so‘m' },
    { value: 'over25', label: '25 mln so‘mdan yuqori' },
  ];

  const stockOptions: (StockStatus | 'Barchasi')[] = [
    'Barchasi',
    'Sotuvda mavjud',
    'Buyurtma asosida (7–14 kun)',
    'Cheklangan seriya',
  ];

  const filterSidebar = (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-semibold tracking-widest uppercase text-[#78685B] mb-3">
          Kategoriyalar
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onChangeFilters({ ...filters, category: 'Barchasi' })}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
              filters.category === 'Barchasi'
                ? 'bg-[#2C1E16] text-[#FAF8F5] font-medium'
                : 'text-[#4A3426] hover:bg-[#F3EFE8]'
            }`}
          >
            <span>Barchasi</span>
            <span className="text-xs tabular-nums opacity-80">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onChangeFilters({ ...filters, category: cat })}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2C1E16] text-[#FAF8F5] font-medium'
                    : 'text-[#4A3426] hover:bg-[#F3EFE8]'
                }`}
              >
                <span className="truncate">{cat}</span>
                <span className="text-xs tabular-nums opacity-80">
                  {categoryCounts.get(cat) ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Room filter */}
      <div className="pt-6 border-t border-[#DFD6C7]">
        <h3 className="text-xs font-semibold tracking-widest uppercase text-[#78685B] mb-3">
          Xona turi
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onChangeFilters({ ...filters, room: 'Barchasi' })}
            className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
              filters.room === 'Barchasi'
                ? 'bg-[#EFE9DF] text-[#2C1E16] font-semibold'
                : 'text-[#4A3426] hover:bg-[#F3EFE8]'
            }`}
          >
            Barcha xonalar
          </button>
          {ROOMS.map((room) => (
            <button
              key={room}
              type="button"
              onClick={() => onChangeFilters({ ...filters, room })}
              className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
                filters.room === room
                  ? 'bg-[#EFE9DF] text-[#2C1E16] font-semibold'
                  : 'text-[#4A3426] hover:bg-[#F3EFE8]'
              }`}
            >
              {room}
            </button>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="pt-6 border-t border-[#DFD6C7]">
        <h3 className="text-xs font-semibold tracking-widest uppercase text-[#78685B] mb-3">
          Narx oralig‘i (UZS)
        </h3>
        <div className="space-y-1">
          {priceOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChangeFilters({ ...filters, priceRange: opt.value })}
              className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
                filters.priceRange === opt.value
                  ? 'bg-[#EFE9DF] text-[#2C1E16] font-semibold'
                  : 'text-[#4A3426] hover:bg-[#F3EFE8]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stock Filter */}
      <div className="pt-6 border-t border-[#DFD6C7]">
        <h3 className="text-xs font-semibold tracking-widest uppercase text-[#78685B] mb-3">
          Mavjudlik holati
        </h3>
        <div className="space-y-1">
          {stockOptions.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => onChangeFilters({ ...filters, stock: status })}
              className={`w-full text-left px-3 py-2 text-sm rounded-sm transition-colors cursor-pointer ${
                filters.stock === status
                  ? 'bg-[#EFE9DF] text-[#2C1E16] font-semibold'
                  : 'text-[#4A3426] hover:bg-[#F3EFE8]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-14">
      {/* Page Header & Search / Sort Toolbar */}
      <div className="pb-8 border-b border-[#DFD6C7]">
        <p className="text-xs tracking-widest uppercase text-[#78685B]">
          HOMESTYLE To‘liq Katalog
        </p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-medium text-[#2C1E16]">
              {filters.category === 'Barchasi' ? 'Barcha mebellar' : filters.category}
            </h1>
            <p className="mt-2 text-sm text-[#78685B] tabular-nums">
              {filteredProducts.length} ta mahsulot topildi
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative min-w-[260px] sm:w-80">
              <Search className="w-4 h-4 text-[#78685B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
                placeholder="Nom, material yoki brend..."
                className="w-full pl-10 pr-8 py-2.5 bg-white border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] placeholder:text-[#78685B] focus:outline-none focus:border-[#2C1E16]"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, search: '' })}
                  aria-label="Qidiruvni tozalash"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78685B] hover:text-[#2C1E16] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Select */}
            <select
              value={filters.sort}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  sort: e.target.value as CatalogFilters['sort'],
                })
              }
              aria-label="Saralash tartibi"
              className="px-3.5 py-2.5 bg-white border border-[#DFD6C7] rounded-sm text-sm text-[#2C1E16] focus:outline-none focus:border-[#2C1E16] cursor-pointer"
            >
              <option value="featured">Tavsiya etilgan</option>
              <option value="newest">Yangi qo‘shilganlar</option>
              <option value="price-asc">Narx: arzondan qimmatga</option>
              <option value="price-desc">Narx: qimmatdan arzonga</option>
            </select>

            {/* Mobile Filter Toggle */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm text-sm font-medium text-[#2C1E16] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filtrlar</span>
            </button>
          </div>
        </div>

        {/* Active filter summary line */}
        {hasActiveFilters && (
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#4A3426]">
            <span>Faol filtrlar:</span>
            {filters.category !== 'Barchasi' && <span>{filters.category}</span>}
            {filters.room !== 'Barchasi' && (
              <>
                <span aria-hidden="true">·</span>
                <span>{filters.room}</span>
              </>
            )}
            {filters.priceRange !== 'all' && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {priceOptions.find((o) => o.value === filters.priceRange)?.label}
                </span>
              </>
            )}
            {filters.stock !== 'Barchasi' && (
              <>
                <span aria-hidden="true">·</span>
                <span>{filters.stock}</span>
              </>
            )}
            <button
              type="button"
              onClick={resetFilters}
              className="ml-2 underline underline-offset-4 font-medium text-[#2C1E16] hover:text-[#4A3426] cursor-pointer"
            >
              Barchasini tozalash
            </button>
          </div>
        )}
      </div>

      {/* Main Content Layout: Sidebar + 3-column Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">{filterSidebar}</aside>

        {/* Mobile Filters Panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm p-5">
            {filterSidebar}
          </div>
        )}

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {pagedProducts.length === 0 ? (
            <div className="bg-[#F3EFE8] border border-[#DFD6C7] rounded-sm p-12 text-center">
              <p className="font-display text-2xl text-[#2C1E16]">
                Tanlangan mezonlar bo‘yicha mahsulot topilmadi
              </p>
              <p className="mt-2 text-sm text-[#78685B]">
                Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalab qayta urinib ko‘ring.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-5 py-2.5 bg-[#2C1E16] text-[#FAF8F5] text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors cursor-pointer"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {pagedProducts.map((product) => (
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

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 pt-8 border-t border-[#DFD6C7] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#78685B] tabular-nums">
                    Sahifa {page} / {totalPages}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={page === 1}
                      onClick={() => {
                        setPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3.5 py-2 text-xs font-medium border border-[#DFD6C7] bg-white text-[#2C1E16] rounded-sm disabled:opacity-40 hover:bg-[#F3EFE8] transition-colors cursor-pointer disabled:cursor-default"
                    >
                      Oldingi
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => {
                          setPage(pNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-9 h-9 text-xs font-medium rounded-sm tabular-nums transition-colors cursor-pointer ${
                          page === pNum
                            ? 'bg-[#2C1E16] text-[#FAF8F5]'
                            : 'bg-white border border-[#DFD6C7] text-[#4A3426] hover:bg-[#F3EFE8]'
                        }`}
                      >
                        {pNum}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={page === totalPages}
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3.5 py-2 text-xs font-medium border border-[#DFD6C7] bg-white text-[#2C1E16] rounded-sm disabled:opacity-40 hover:bg-[#F3EFE8] transition-colors cursor-pointer disabled:cursor-default"
                    >
                      Keyingi
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
