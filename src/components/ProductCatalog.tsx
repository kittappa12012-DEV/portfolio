import React, { useState } from 'react';
import { PRODUCTS } from '../data';
import { Product } from '../types';
import { ShoppingBag, Check, Timer, Sparkles, Scale, Percent } from 'lucide-react';

interface ProductCatalogProps {
  onAddToCart: (product: Product, weight: number) => void;
}

export default function ProductCatalog({ onAddToCart }: ProductCatalogProps) {
  // Store selected package size weights per product. Defaults to 500g or the first option
  const [selectedWeights, setSelectedWeights] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map(p => [p.id, p.weightOptions[0]]))
  );

  // Success state when adding to cart
  const [addedStates, setAddedStates] = useState<Record<string, boolean>>({});

  const handleWeightChange = (productId: string, weight: number) => {
    setSelectedWeights(prev => ({ ...prev, [productId]: weight }));
  };

  const handleAddToCartClick = (product: Product) => {
    const chosenWeight = selectedWeights[product.id] || product.weightOptions[0];
    onAddToCart(product, chosenWeight);

    // Provide immediate physical action feedback
    setAddedStates(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedStates(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const calculatePrice = (product: Product, weightGrams: number) => {
    const factor = weightGrams / 1000;
    return Math.round(product.pricePerKg * factor);
  };

  return (
    <div className="space-y-10">
      {/* Intro section */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-block px-3 py-1 bg-[#E1EFE1] text-[#2D5A27] text-xs font-bold rounded-md uppercase tracking-widest">
          Stone-Ground Everyday
        </div>
        <h2 className="font-serif text-4xl font-normal tracking-tight text-vibrant-dark">
          The Alive Stone-Ground Collection
        </h2>
        <p className="text-sm text-vibrant-sage leading-relaxed">
          Zero heat, zero preservatives—just pure, bubbling yeast cultures slowly ground in wet granite stones over 12 hours. Delivered in fresh cold-chain pouches to protect viability.
        </p>
      </div>

      {/* Grid of fresh batters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PRODUCTS.map((product) => {
          const activeWeight = selectedWeights[product.id] || product.weightOptions[0];
          const activePrice = calculatePrice(product, activeWeight);
          const isRecentlyAdded = !!addedStates[product.id];

          return (
            <div 
              key={product.id}
              id={`product-${product.id}`}
              className="flex flex-col bg-white border border-vibrant-border rounded-[32px] overflow-hidden hover:shadow-xl hover:shadow-vibrant-primary/5 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Product Info main area */}
              <div className="p-6 sm:p-8 flex-1 space-y-6">
                
                {/* Status bar */}
                <div className="flex items-center justify-between">
                  {/* Grinding stamp */}
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-vibrant-primary font-bold uppercase tracking-wider">
                    <Timer className="h-3.5 w-3.5 text-vibrant-accent animate-pulse" />
                    Ground {product.stoneGroundHoursAgo}h ago
                  </span>

                  {/* Freshness Badge */}
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase bg-vibrant-light text-vibrant-primary border border-vibrant-border/40">
                    {product.freshnessGrade}
                  </span>
                </div>

                {/* Headings */}
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline gap-2 flex-wrap">
                    <h3 className="font-serif text-2xl font-normal text-vibrant-dark tracking-tight">
                      {product.name}
                    </h3>
                    <p className="font-mono text-xs text-vibrant-sage font-semibold tracking-wide">
                      {product.teluguName}
                    </p>
                  </div>
                  <p className="text-sm text-vibrant-dark/80 leading-relaxed pt-1">
                    {product.description}
                  </p>
                </div>

                {/* Nutritional Micro-grid (appeals to both wellness Gen Z and healthy Millennials) */}
                <div className="bg-vibrant-bg/40 border border-vibrant-border rounded-xl p-4 grid grid-cols-4 gap-2 font-mono text-[10px]">
                  <div className="text-center">
                    <span className="text-vibrant-sage uppercase block font-semibold text-[9px]">ENERGY</span>
                    <span className="font-bold text-vibrant-dark text-xs">{product.nutritionalFacts.calories} kcal</span>
                  </div>
                  <div className="text-center border-l border-vibrant-border">
                    <span className="text-vibrant-sage uppercase block font-semibold text-[9px]">CARBS</span>
                    <span className="font-bold text-vibrant-dark text-xs">{product.nutritionalFacts.carbs}</span>
                  </div>
                  <div className="text-center border-l border-vibrant-border">
                    <span className="text-vibrant-sage uppercase block font-semibold text-[9px]">PROTEIN</span>
                    <span className="font-bold text-vibrant-dark text-xs">{product.nutritionalFacts.protein}</span>
                  </div>
                  <div className="text-center border-l border-vibrant-border">
                    <span className="text-vibrant-sage uppercase block font-semibold text-[9px]">FAT</span>
                    <span className="font-bold text-vibrant-dark text-xs">{product.nutritionalFacts.fat}</span>
                  </div>
                </div>

                {/* Clean Ingredients text list */}
                <div className="space-y-2">
                  <span className="font-mono text-[9px] uppercase font-bold text-vibrant-primary tracking-wider">
                    Pure Grains & Clean Ingredients
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing, idx) => (
                      <span 
                        key={idx}
                        className="font-sans text-[11px] font-medium text-vibrant-dark bg-vibrant-bg border border-vibrant-border/50 px-2.5 py-1 rounded-lg"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features bulletin dots */}
                <ul className="space-y-2 pt-1 border-t border-vibrant-light">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-vibrant-dark/80">
                      <Check className="h-4 w-4 text-vibrant-accent shrink-0 mt-0.5" />
                      <span className="font-sans font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Card Footer controls */}
              <div className="bg-vibrant-bg/25 p-6 border-t border-vibrant-border flex items-center justify-between gap-4">
                
                {/* Weight selector */}
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] font-bold text-vibrant-sage uppercase block tracking-wider">
                    CHOPPED POUCH SIZE
                  </span>
                  <div className="flex gap-1.5">
                    {product.weightOptions.map((weight) => (
                      <button
                        key={weight}
                        onClick={() => handleWeightChange(product.id, weight)}
                        className={`text-xs px-3 py-1.5 rounded-full font-bold transition-all border ${
                          activeWeight === weight
                            ? 'bg-vibrant-primary text-white border-vibrant-primary'
                            : 'bg-white text-vibrant-dark border-vibrant-border hover:bg-vibrant-light hover:text-vibrant-primary'
                        }`}
                      >
                        {weight < 1000 ? `${weight}g` : `${weight/1000}kg`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pricing & Add call to actions */}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="font-mono text-[9px] font-bold text-vibrant-sage uppercase block leading-none">
                      PRICE
                    </span>
                    <span className="font-sans text-xl font-black text-vibrant-dark block mt-1">
                      ₹{activePrice}
                    </span>
                  </div>

                  <button
                    id={`add-btn-${product.id}`}
                    onClick={() => handleAddToCartClick(product)}
                    className={`h-11 px-6 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-sm cursor-pointer ${
                      isRecentlyAdded
                        ? 'bg-vibrant-accent text-white cursor-default'
                        : 'bg-vibrant-primary text-white hover:bg-vibrant-primary/95 hover:scale-[1.03] active:scale-[0.98]'
                    }`}
                  >
                    {isRecentlyAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>ADD TO BASKET</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
export { ProductCatalog };
