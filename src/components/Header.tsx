import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  cartCount: number;
  favoritesCount: number;
  onNavigate: (view: AppView) => void;
  onOpenCartDrawer: () => void;
}

export function Header({
  currentView,
  cartCount,
  favoritesCount,
  onNavigate,
  onOpenCartDrawer,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { view: AppView; label: string }[] = [
    { view: 'home', label: 'Bosh sahifa' },
    { view: 'catalog', label: 'Katalog' },
    { view: 'collections', label: 'Kolleksiyalar' },
    { view: 'inspiration', label: 'Ilhom galereyasi' },
    {
      view: 'favorites',
      label: favoritesCount > 0 ? `Sevimlilar (${favoritesCount})` : 'Sevimlilar',
    },
  ];

  const handleLinkClick = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#DFD6C7]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-2xl md:text-[26px] font-semibold tracking-[0.14em] text-[#2C1E16] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C1E16]"
        >
          HOMESTYLE
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A3426]"
        >
          {navItems.map((item) => {
            const isActive =
              currentView === item.view ||
              (item.view === 'catalog' && currentView === 'product');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleLinkClick(item.view)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C1E16] ${
                  isActive
                    ? 'text-[#2C1E16] font-semibold after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#2C1E16]'
                    : 'hover:text-[#2C1E16]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCartDrawer}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#2C1E16] text-[#FAF8F5] text-xs sm:text-sm font-medium rounded-sm hover:bg-[#4A3426] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C1E16] focus-visible:ring-offset-2"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
            <span className="tabular-nums">Savat ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="lg:hidden p-2.5 text-[#2C1E16] hover:bg-[#EFE9DF] rounded-sm transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DFD6C7] bg-[#FAF8F5] px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleLinkClick(item.view)}
                className={`block w-full text-left px-3 py-2.5 text-sm rounded-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EFE9DF] text-[#2C1E16] font-semibold'
                    : 'text-[#4A3426] hover:bg-[#F3EFE8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
