import React, { useState } from 'react';
import { CartItem } from '../types';
import { Trash2, ShoppingBag, X, Check, MapPin, Phone, User, CalendarDays } from 'lucide-react';

interface CartSectionProps {
  cart: CartItem[];
  onUpdateQty: (productId: string, weight: number, newQty: number) => void;
  onRemoveItem: (productId: string, weight: number) => void;
  onClose: () => void;
  onClearCart: () => void;
}

export default function CartSection({ cart, onUpdateQty, onRemoveItem, onClose, onClearCart }: CartSectionProps) {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [estimatedSlot, setEstimatedSlot] = useState('');

  const calculateItemPrice = (item: CartItem) => {
    const factor = item.selectedWeight / 1000;
    return Math.round(item.product.pricePerKg * factor) * item.quantity;
  };

  const getSubtotal = () => {
    return cart.reduce((total, item) => total + calculateItemPrice(item), 0);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phoneNumber || !deliveryAddress) {
      return;
    }
    
    // Calculate a delivery time slot based on current time
    const slots = ["Today Evening 5 PM - 8 PM", "Tomorrow Morning 7 AM - 10 AM", "Tomorrow Evening 4 PM - 7 PM"];
    const randomSlot = slots[Math.floor(Math.random() * slots.length)];
    setEstimatedSlot(randomSlot);

    setIsOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
    }, 6000); // Clear after screen display
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl border-l border-vibrant-border animate-[slideIn_0.3s_ease-out]">
      
      {/* Drawer Header */}
      <div className="flex h-20 items-center justify-between border-b border-vibrant-border px-6 bg-vibrant-bg">
        <div className="flex items-center gap-2.5">
          <ShoppingBag className="h-5 w-5 text-vibrant-primary" />
          <h2 className="font-serif text-lg font-normal text-vibrant-dark">
            Fresh Batter Basket
          </h2>
        </div>
        <button 
          onClick={onClose}
          className="rounded-full p-2 text-vibrant-sage hover:bg-vibrant-light hover:text-vibrant-dark transition-colors cursor-pointer"
          aria-label="Close basket"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {isOrderPlaced ? (
        /* Order Confirmed Screen */
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center space-y-6 bg-vibrant-bg/40 relative">
          
          {/* subtle pattern overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#2D5A27_1.5px,transparent_1.5px)] [background-size:16px_16px]" />

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-vibrant-accent text-white shadow-md animate-bounce">
            <Check className="h-8 w-8" />
          </div>

          <div className="space-y-2 relative z-10">
            <p className="font-mono text-[9px] tracking-widest font-bold text-vibrant-primary uppercase">
              Wet Grinder Order Scheduled!
            </p>
            <h3 className="font-serif text-2xl font-normal text-vibrant-dark">
              Vannakkam, {customerName}!
            </h3>
            <p className="font-sans text-xs text-vibrant-dark/80 max-w-sm mx-auto leading-relaxed">
              Your stone-ground batter package has been reserved at our mill. The cold-chain dispatch courier is being scheduled now.
            </p>
          </div>

          <div className="w-full bg-white border border-vibrant-border rounded-2xl p-5 text-left space-y-3 shadow-xs">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-vibrant-sage uppercase font-bold text-[9px]">DELIVERY TO:</span>
              <span className="font-bold text-vibrant-dark">{deliveryAddress}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-mono border-t border-vibrant-border/50 pt-2">
              <span className="text-vibrant-sage uppercase font-bold text-[9px]">PHONE:</span>
              <span className="font-bold text-vibrant-dark">{phoneNumber}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-mono border-t border-vibrant-border/50 pt-2">
              <span className="text-vibrant-sage uppercase font-bold text-[9px]">COLD DISPATCH SLOT:</span>
              <span className="font-bold text-vibrant-primary bg-vibrant-light px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" />
                {estimatedSlot}
              </span>
            </div>
          </div>

          <p className="font-mono text-[9px] text-vibrant-sage uppercase absolute bottom-6">
            Automatic Screen Resetting in 5 seconds...
          </p>
        </div>
      ) : (
        /* Standard Basket view */
        <div className="flex flex-1 flex-col justify-between overflow-y-auto">
          
          {cart.length === 0 ? (
            /* Empty state */
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-vibrant-bg border border-vibrant-border text-vibrant-primary">
                <ShoppingBag className="h-7 w-7 opacity-40" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-base font-normal text-vibrant-dark">Your basket is empty</p>
                <p className="font-sans text-xs text-vibrant-sage max-w-xs mx-auto leading-relaxed">
                  Browse our range of alive, slow stone-ground batters to start preparing your crispy dosa morning!
                </p>
              </div>
            </div>
          ) : (
            /* Basket Items List */
            <div className="flex-1 space-y-6 p-6">
              
              {!isCheckoutOpen ? (
                /* Primary item lists */
                <>
                  <div className="flex justify-between items-center border-b border-vibrant-border pb-2.5">
                    <span className="font-mono text-[9px] tracking-widest text-vibrant-sage font-bold uppercase">
                      Pouch Items
                    </span>
                    <button 
                      onClick={onClearCart}
                      className="font-mono text-[10px] text-red-650 font-bold hover:underline hover:text-red-800 cursor-pointer"
                    >
                      CLEAR ALL
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[360px] overflow-y-auto pr-1">
                    {cart.map((item, idx) => {
                      const itemTotal = calculateItemPrice(item);
                      const key = `${item.product.id}-${item.selectedWeight}`;
                      return (
                        <div 
                          key={key}
                          className="flex items-center justify-between gap-3 bg-vibrant-bg/30 p-3.5 rounded-2xl border border-vibrant-border/60 hover:border-vibrant-border transition-all"
                        >
                          {/* Item Metadata */}
                          <div className="flex-1">
                            <span className="font-mono text-[9px] text-vibrant-primary font-bold tracking-wider">
                              {item.product.teluguName}
                            </span>
                            <h4 className="font-sans text-xs font-bold text-vibrant-dark leading-snug">
                              {item.product.name}
                            </h4>
                            <span className="font-sans text-[11px] text-vibrant-sage font-bold flex items-center gap-1.5 mt-1">
                              Pouch: {item.selectedWeight < 1000 ? `${item.selectedWeight}g` : `${item.selectedWeight/1000}kg`}
                            </span>
                          </div>

                          {/* Controls */}
                          <div className="flex items-center gap-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center gap-1.5 bg-white border border-vibrant-border px-1.5 py-1 rounded-xl">
                              <button
                                onClick={() => onUpdateQty(item.product.id, item.selectedWeight, item.quantity - 1)}
                                className="w-5 h-5 text-sm font-bold flex items-center justify-center text-vibrant-dark hover:bg-vibrant-light rounded transition-colors"
                              >
                                –
                              </button>
                              <span className="w-6 text-center font-mono text-xs font-bold text-vibrant-dark">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQty(item.product.id, item.selectedWeight, item.quantity + 1)}
                                className="w-5 h-5 text-sm font-bold flex items-center justify-center text-vibrant-dark hover:bg-vibrant-light rounded transition-colors"
                              >
                                +
                              </button>
                            </div>

                            {/* Cost */}
                            <div className="text-right min-w-[50px] font-mono text-xs font-bold text-vibrant-dark">
                              ₹{itemTotal}
                            </div>

                            {/* Trash button */}
                            <button
                              onClick={() => onRemoveItem(item.product.id, item.selectedWeight)}
                              className="p-1 px-1.5 text-vibrant-sage hover:text-red-700 transition-colors cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Vazhai Ilai (Banana Leaf) styled packaging metrics */}
                  <div className="relative rounded-3xl bg-vibrant-primary p-5 overflow-hidden text-white shadow-inner select-none pointer-events-none">
                    
                    {/* Visual Diagonal Ribbed Leaf Rib Lines */}
                    <div className="absolute inset-0 opacity-[0.12]">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="1,6" />
                        <line x1="-30" y1="50" x2="100%" y2="180%" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="1,6" />
                        <line x1="40" y1="-20" x2="100%" y2="110%" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="1,6" />
                        <path d="M 0 0 Q 30 100 100% 100%" fill="none" stroke="#ffffff" strokeWidth="2" />
                      </svg>
                    </div>

                    <div className="relative z-10 space-y-3">
                      <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest text-[#E1EFE1] font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-vibrant-accent animate-pulse" />
                        <span>Pasumi Purity Standard</span>
                      </div>
                      <p className="font-sans text-xs font-medium leading-relaxed text-vibrant-light/95">
                        Our batters are packed in breathable 3-layer pouches backfilled with food-safe shield barriers to stop carbon dioxide burst events while maintaining probiotic viability.
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[9px] text-[#D4E2D4] uppercase font-bold">
                        <div>🌿 Curry leaf freshness seal</div>
                        <div>🧊 4°C Active Cold chain</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                /* Checkout Form Layer */
                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="border-b border-vibrant-border pb-2.5 flex justify-between items-center">
                    <span className="font-mono text-[9px] tracking-widest text-vibrant-sage font-bold uppercase">
                      Cold-Chain Booking Slate
                    </span>
                    <button 
                      type="button"
                      onClick={() => setIsCheckoutOpen(false)}
                      className="font-sans text-xs text-vibrant-primary font-bold underline"
                    >
                      Back to Basket
                    </button>
                  </div>

                  {/* Customer Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-vibrant-dark font-sans flex items-center gap-1.5 uppercase tracking-wider">
                      <User className="h-4.5 w-4.5 text-vibrant-accent" />
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Anand Krishnan"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-sm h-11 px-3.5 rounded-xl border border-vibrant-border bg-vibrant-bg/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vibrant-primary transition-all font-sans font-medium"
                    />
                  </div>

                  {/* Phone number */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-vibrant-dark font-sans flex items-center gap-1.5 uppercase tracking-wider">
                      <Phone className="h-4.5 w-4.5 text-vibrant-accent" />
                      Contact Telephone
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. +91 98450 12345"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full text-sm h-11 px-3.5 rounded-xl border border-vibrant-border bg-vibrant-bg/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vibrant-primary transition-all font-sans font-medium"
                    />
                  </div>

                  {/* Delivery details */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-vibrant-dark font-sans flex items-center gap-1.5 uppercase tracking-wider">
                      <MapPin className="h-4.5 w-4.5 text-vibrant-accent" />
                      Delivery Household Address
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="e.g. Apartment 4B, Emerald Residency, Indiranagar, Bengaluru"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full text-sm p-3 rounded-xl border border-vibrant-border bg-vibrant-bg/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-vibrant-primary transition-all resize-none font-sans font-medium"
                    />
                  </div>

                  {/* Interactive details */}
                  <div className="bg-[#E1EFE1]/40 border border-vibrant-border p-4 rounded-xl text-xs text-vibrant-dark font-semibold leading-relaxed">
                    <strong>Note:</strong> We currently dispatch directly from our local mill centers across Bengaluru, Chennai, and Hyderabad. Orders are packed in cold storage containers and brought by hand under low ambient temperature zones.
                  </div>
                </form>
              )}

            </div>
          )}

          {/* Subtotal drawer bottom panel */}
          {cart.length > 0 && (
            <div className="bg-vibrant-bg p-6 border-t border-vibrant-border space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-wider text-vibrant-sage">
                  <span>Mill Batter Subtotal</span>
                  <span className="font-mono font-bold text-vibrant-dark text-sm">₹{getSubtotal()}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-wider text-vibrant-primary">
                  <span>Carbon-Neutral Wet Transport</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-vibrant-border/70">
                  <span className="font-sans font-bold text-vibrant-dark uppercase text-xs tracking-wider">Total</span>
                  <span className="font-serif text-3xl font-normal text-vibrant-primary">₹{getSubtotal()}</span>
                </div>
              </div>

              {!isCheckoutOpen ? (
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full h-12 bg-vibrant-primary hover:bg-vibrant-primary/95 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full shadow-md flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                >
                  <span>DRAFT DISPATCH COURIER</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full h-12 bg-vibrant-accent hover:bg-vibrant-accent/95 text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full shadow-md flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                >
                  <Check className="h-4.5 w-4.5" />
                  <span>VERIFY AND BOOK BAGS</span>
                </button>
              )}
            </div>
          )}

        </div>
      )}
    </div>
  );
}
export { CartSection };
