import React from 'react';
import { ShoppingBag, Leaf, Compass, Calendar, BookOpen } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  toggleCart: () => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, toggleCart }: NavbarProps) {
  const navItems = [
    { id: 'batters', label: 'Fresh Batters', icon: Leaf },
    { id: 'recipes', label: 'Grandma\'s Recipes', icon: BookOpen },
    { id: 'science-lab', label: 'Fermentation Science', icon: Calendar },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-vibrant-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand identity */}
        <div 
          onClick={() => setActiveTab('batters')} 
          className="flex cursor-pointer items-center gap-3 group"
          id="brand-logo"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-vibrant-primary transition-all duration-300 group-hover:bg-vibrant-primary/90 shadow-sm border border-white/20">
            <Leaf className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-sans text-xl font-bold tracking-tight text-vibrant-primary flex items-center gap-1.5">
              PASUMI <span className="font-light text-vibrant-sage">FRESH</span>
            </span>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-vibrant-sage font-semibold leading-none">
              STONE-GROUND NATURAL
            </p>
          </div>
        </div>

        {/* Navigation links styled like the Design HTML */}
        <nav className="hidden md:flex space-x-1" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'bg-vibrant-primary text-white shadow-sm'
                    : 'text-vibrant-sage hover:text-vibrant-dark hover:bg-vibrant-light/40'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-3">
          {/* Ambient Temperature / Freshness Banner */}
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-vibrant-light px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wide text-vibrant-primary font-bold">
            <span className="h-2 w-2 rounded-full bg-vibrant-accent animate-ping" />
            <span>Chilled Cold-Chain Active</span>
          </div>

          {/* Cart Icon */}
          <button
            id="cart-toggle-btn"
            onClick={toggleCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-vibrant-bg text-vibrant-primary border border-vibrant-border hover:bg-vibrant-light hover:text-vibrant-dark transition-all duration-250 shadow-xs cursor-pointer"
            aria-label="Open your cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-vibrant-accent text-[10px] font-bold text-white ring-2 ring-white scale-100 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation row */}
      <div className="flex md:hidden border-t border-vibrant-border bg-vibrant-bg px-2 py-2 justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg font-sans text-[10px] font-bold uppercase tracking-wider transition-colors ${
                isActive
                  ? 'text-vibrant-primary font-semibold bg-vibrant-light'
                  : 'text-vibrant-sage hover:text-vibrant-dark'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
export { Navbar };
