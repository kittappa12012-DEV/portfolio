import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCatalog from './components/ProductCatalog';
import RecipeSection from './components/RecipeSection';
import FermentationLab from './components/FermentationLab';
import CartSection from './components/CartSection';
import { Product, CartItem } from './types';
import { NOSTALGI_TRIVIA } from './data';
import { ShieldAlert, BookOpen, Clock, Store, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('batters');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load cart from localStorage on first boot
  useEffect(() => {
    const savedCart = localStorage.getItem('pasumi_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Corrupted local storage basket state wiped.", e);
      }
    }
  }, []);

  // Save cart modifications to localStorage
  const saveCartToStorage = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('pasumi_cart', JSON.stringify(newCart));
  };

  const handleAddToCart = (product: Product, weight: number) => {
    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && item.selectedWeight === weight
    );

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      saveCartToStorage(updatedCart);
    } else {
      const newItem: CartItem = {
        product,
        selectedWeight: weight,
        quantity: 1
      };
      saveCartToStorage([...cart, newItem]);
    }
  };

  const handleUpdateQty = (productId: string, weight: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(productId, weight);
      return;
    }
    const updatedCart = cart.map(item => {
      if (item.product.id === productId && item.selectedWeight === weight) {
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCartToStorage(updatedCart);
  };

  const handleRemoveItem = (productId: string, weight: number) => {
    const updatedCart = cart.filter(
      item => !(item.product.id === productId && item.selectedWeight === weight)
    );
    saveCartToStorage(updatedCart);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  const getTotalCartItems = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-vibrant-bg text-vibrant-dark flex flex-col antialiased">
      
      {/* Dynamic Header & Sticky Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={getTotalCartItems()} 
        toggleCart={() => setIsCartOpen(!isCartOpen)} 
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
        
        {/* Render main landing features if we are on the Fresh Batters tab */}
        {activeTab === 'batters' && (
          <div className="space-y-12 animate-[fadeIn_0.2s_ease-out]">
            {/* Visual Header */}
            <HeroSection 
              onLearnMoreClick={() => {
                const catalogEl = document.getElementById('catalog-start');
                if (catalogEl) {
                  catalogEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              onExploreQuizClick={() => {
                setActiveTab('science-lab');
              }}
            />

            {/* Separator anchor */}
            <div id="catalog-start" className="pt-2" />

            {/* Product Catalog list */}
            <ProductCatalog onAddToCart={handleAddToCart} />

            {/* Heritage Process Spotlighting Module */}
            <section className="bg-vibrant-light/20 rounded-[32px] border border-vibrant-border p-6 sm:p-10 space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="font-mono text-[9px] tracking-widest font-bold text-vibrant-primary uppercase block">
                  The Way it should be
                </span>
                <h3 className="font-serif text-3xl font-normal text-vibrant-dark tracking-tight">
                  Ancient Milling Meets Modern Standards
                </h3>
                <p className="text-xs text-vibrant-sage leading-relaxed">
                  We don't take shortcuts. Discover why stone-ground batter behaves differently in your pans and brings back true nostalgic Indian breakfast comfort.
                </p>
              </div>

              {/* Informative Grid columns representing structural South Indian custom properties */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {NOSTALGI_TRIVIA.map((item, idx) => (
                  <div 
                    key={idx}
                    className="bg-white border border-vibrant-border p-5 rounded-2xl flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="space-y-2">
                      <span className="font-mono text-[9px] font-bold text-vibrant-primary bg-vibrant-light px-2.5 py-1 rounded-md inline-block select-none">
                        {item.accent}
                      </span>
                      <h4 className="font-serif text-base font-normal text-vibrant-dark leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-vibrant-sage leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* Grandma's Recipe section tab */}
        {activeTab === 'recipes' && (
          <div className="animate-[fadeIn_0.2s_ease-out]">
            <RecipeSection />
          </div>
        )}

        {/* Fermentation Lab section tab */}
        {activeTab === 'science-lab' && (
          <div className="animate-[fadeIn_0.2s_ease-out]">
            <FermentationLab />
          </div>
        )}

      </main>

      {/* Floating banana leaf sticky cart widget overlay */}
      {isCartOpen && (
        <div className="relative">
          {/* Dark backdrop */}
          <div 
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-40 bg-vibrant-dark/60 backdrop-blur-xs transition-opacity duration-300" 
          />
          <CartSection 
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClose={() => setIsCartOpen(false)}
            onClearCart={handleClearCart}
          />
        </div>
      )}

      {/* Structured informational traditional footer */}
      <footer className="bg-vibrant-dark text-white/95 border-t border-vibrant-border/20 mt-16 p-8 sm:p-12 relative overflow-hidden">
        
        {/* Visual Background Accent Lines */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="50" x2="100%" y2="50" stroke="#ffffff" strokeWidth="1" />
            <line x1="0" y1="150" x2="100%" y2="150" stroke="#ffffff" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Column 1: Organic Slabs Info */}
            <div className="space-y-3">
              <span className="font-serif text-lg tracking-tight text-white flex items-center gap-1.5 leading-none">
                PASUMI FRESH
              </span>
              <p className="font-mono text-[9px] tracking-widest text-vibrant-accent font-bold">
                100% PROBIOTIC STONE-GROUND COOPERATIVE
              </p>
              <p className="text-xs text-[#D4E2D4]/70 leading-relaxed max-w-xs">
                Restoring real kitchen biomes with active wet granite stones. Ground with love in south Indian mills, packaged in climate defense pouches, and dispatched raw.
              </p>
            </div>

            {/* Column 2: Hours and grinding batches */}
            <div className="space-y-3 p-5 bg-[#E1EFE1]/10 rounded-2xl border border-white/5">
              <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-vibrant-accent block mb-1">
                Wet Grind Mill Slots
              </span>
              <ul className="space-y-1 text-xs text-[#D4E2D4]/80 font-medium">
                <li className="flex justify-between">
                  <span>Midnight Batch Grinding:</span>
                  <span className="font-bold text-white font-mono">4:00 AM Daily</span>
                </li>
                <li className="flex justify-between border-t border-white/5 pt-1 mt-1">
                  <span>Mylapore Central Hub, Chennai:</span>
                  <span className="font-bold text-white">Active</span>
                </li>
                <li className="flex justify-between border-t border-white/5 pt-1 mt-1">
                  <span>Indiranagar Mill Central, BLR:</span>
                  <span className="font-bold text-white">Active</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Certifications */}
            <div className="space-y-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-vibrant-accent block mb-1">
                  Authenticity Pledge
                </span>
                <p className="text-xs text-[#D4E2D4]/75 leading-relaxed">
                  Every gram of our urad dal comes from cooperative farmer lots in Guntur, and our rice is Salem Gundu parboiled to guarantee natural dough thickness.
                </p>
              </div>
              <div className="text-[9px] font-mono text-[#D4E2D4]/50 uppercase flex items-center gap-3">
                <span>FSSAI Lic No: 11224999000124</span>
                <span>• SAFETY AUDITED 2026</span>
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[#E1EFE1]/10 text-[9px] font-mono text-[#D4E2D4]/40 font-bold">
            <p>© 2026 Pasumi Fresh Batter Company. Ground Traditional, Shared Clean.</p>
            <p className="flex items-center gap-1 mt-2 sm:mt-0">
              Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for Indian Breakfast Tables
            </p>
          </div>
        </div>

      </footer>

    </div>
  );
}
