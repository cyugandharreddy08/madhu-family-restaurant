import React, { useState, useMemo } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MENU_CATEGORIES, REWARDS_PRIZES, FOOD_TRIVIA_QUESTIONS } from '../data/mockData';
import { 
  Utensils, 
  Flame, 
  Sparkles, 
  Soup, 
  IceCream, 
  GlassWater, 
  Plus, 
  Minus, 
  Clock, 
  Check, 
  Wifi, 
  BellRing, 
  Gift, 
  Receipt, 
  ChevronRight, 
  X, 
  Heart, 
  Search,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Share2,
  Copy
} from 'lucide-react';

export default function CustomerView() {
  const { 
    restaurantInfo, 
    menu, 
    activeTableId, 
    setActiveTableId, 
    tables, 
    cart, 
    addToCart, 
    updateCartQuantity, 
    clearCart, 
    placeOrder, 
    orders, 
    callWaiter,
    serviceCalls
  } = useRestaurant();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' | 'status' | 'lounge'
  
  // Customization Modal
  const [customizingItem, setCustomizingItem] = useState(null);
  const [selectedSpice, setSelectedSpice] = useState('Regular 🟡');
  const [selectedAddon, setSelectedAddon] = useState('');
  const [itemNote, setItemNote] = useState('');

  // Cart Drawer
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderCookingNote, setOrderCookingNote] = useState('');

  // Waiter Call Modal / Toast
  const [showCallModal, setShowCallModal] = useState(false);
  const [callToast, setCallToast] = useState(null);

  // Rewards & Lounge
  const [spinResult, setSpinResult] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wifiCopied, setWifiCopied] = useState(false);
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [triviaScore, setTriviaScore] = useState(0);

  // Active table info
  const currentTable = tables.find(t => t.id === activeTableId) || { number: `Table ${activeTableId}` };
  
  // Find current table's active order
  const currentOrder = orders.find(o => o.tableId === activeTableId && o.status !== 'served' && o.status !== 'paid');

  // Active call for this table
  const activeTableCall = serviceCalls.find(c => c.tableId === activeTableId);

  // Filtered Menu
  const filteredMenu = useMemo(() => {
    return menu.filter(dish => {
      const matchesCat = selectedCategory === 'all' || dish.category === selectedCategory;
      const matchesVeg = !vegOnly || dish.isVeg;
      const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            dish.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesVeg && matchesSearch;
    });
  }, [menu, selectedCategory, vegOnly, searchQuery]);

  // Cart calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartTax = Math.round(cartSubtotal * (restaurantInfo.taxPercent / 100));
  const cartTotal = cartSubtotal + cartTax;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleOpenCustomizer = (dish) => {
    setCustomizingItem(dish);
    setSelectedSpice(dish.customizations?.[0]?.options?.[0] || 'Regular 🟡');
    setSelectedAddon(dish.customizations?.[1]?.options?.[0] || '');
    setItemNote('');
  };

  const handleConfirmAddToCart = () => {
    if (!customizingItem) return;
    addToCart(customizingItem, {
      spice: selectedSpice,
      addon: selectedAddon,
      notes: itemNote
    });
    setCustomizingItem(null);
  };

  const handleSendOrder = () => {
    const placed = placeOrder(orderCookingNote);
    if (placed) {
      setIsCartOpen(false);
      setActiveTab('status');
      triggerToast('Order placed successfully! Kitchen has received your ticket 🔥');
    }
  };

  const handleCallAction = (type, label) => {
    callWaiter(type);
    setShowCallModal(false);
    triggerToast(`${label} sent! Staff notified.`);
  };

  const triggerToast = (msg) => {
    setCallToast(msg);
    setTimeout(() => setCallToast(null), 3500);
  };

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setTimeout(() => {
      const prize = REWARDS_PRIZES[Math.floor(Math.random() * REWARDS_PRIZES.length)];
      setSpinResult(prize);
      setIsSpinning(false);
    }, 1500);
  };

  const handleCopyWifi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(restaurantInfo.wifiPass);
    }
    setWifiCopied(true);
    setTimeout(() => setWifiCopied(false), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 max-w-md mx-auto relative border-x border-slate-800 shadow-2xl">
      
      {/* Toast Notification */}
      {callToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-orange-600 text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 text-sm font-medium animate-bounce-short">
          <CheckCircle2 className="w-4 h-4" />
          <span>{callToast}</span>
        </div>
      )}

      {/* Top Banner / Restaurant Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl">🍽️</span>
              <h1 className="font-bold text-base text-white tracking-tight">{restaurantInfo.name}</h1>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20">
                📍 {currentTable.number}
              </span>
              <span className="text-xs text-slate-400">★ {restaurantInfo.rating} (1.4k+ reviews)</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Table Switcher (Demo helper) */}
            <select 
              value={activeTableId} 
              onChange={(e) => setActiveTableId(e.target.value)}
              className="bg-slate-800 text-xs text-slate-300 border border-slate-700 rounded-lg px-2 py-1.5 focus:outline-none focus:border-orange-500"
              title="Change active table for demo"
            >
              {tables.map(t => (
                <option key={t.id} value={t.id}>{t.number}</option>
              ))}
            </select>

            {/* Waiter Call Button */}
            <button 
              onClick={() => setShowCallModal(true)}
              className="relative p-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-600/30 transition-transform active:scale-95 flex items-center justify-center"
              title="Call Waiter / Staff"
            >
              <BellRing className="w-4 h-4 animate-pulse" />
              {activeTableCall && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full ring-2 ring-slate-950 animate-ping" />
              )}
            </button>
          </div>
        </div>

        {/* Quick Service Status Notice if Waiter was called */}
        {activeTableCall && (
          <div className="mt-2.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs text-amber-300">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              {activeTableCall.title}
            </span>
            <span className="text-[10px] text-amber-400/80">Staff notified</span>
          </div>
        )}

        {/* 3 Main Tabs */}
        <div className="flex items-center bg-slate-950/70 p-1 rounded-xl mt-3 border border-slate-800">
          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'menu' ? 'bg-orange-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            📜 Menu & Order
          </button>
          <button 
            onClick={() => setActiveTab('status')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all relative ${activeTab === 'status' ? 'bg-orange-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            🔥 Order Status
            {currentOrder && (
              <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full ml-1 animate-pulse" />
            )}
          </button>
          <button 
            onClick={() => setActiveTab('lounge')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'lounge' ? 'bg-orange-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            🎁 Lounge & WiFi
          </button>
        </div>
      </header>

      {/* TAB 1: MENU & ORDER */}
      {activeTab === 'menu' && (
        <div className="flex-1 pb-28 px-4 pt-3">
          
          {/* Search & Veg Filter */}
          <div className="flex items-center gap-2 mb-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search dishes (Tandoori, Biryani, Naan)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
            </div>
            
            {/* Veg toggle button */}
            <button 
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                vegOnly 
                  ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className={`w-3 h-3 rounded-sm border flex items-center justify-center ${vegOnly ? 'border-emerald-500' : 'border-slate-500'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${vegOnly ? 'bg-emerald-500' : 'bg-slate-500'}`} />
              </span>
              Veg Only
            </button>
          </div>

          {/* Categories Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none mb-3">
            {MENU_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40 shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Quick Special Promotion Banner */}
          <div className="bg-gradient-to-r from-orange-950/60 via-amber-950/40 to-slate-900 border border-orange-500/20 rounded-2xl p-3.5 mb-4 relative overflow-hidden">
            <div className="relative z-10">
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
                Today's Special Deal
              </span>
              <h3 className="font-bold text-sm text-white mt-1">Order 1 Royal Handi, Get 50% OFF Dessert!</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Freshly hand-churned Gulab Jamun & Kulfi available.</p>
            </div>
            <span className="absolute -right-2 -bottom-2 text-5xl opacity-20 pointer-events-none">🍲</span>
          </div>

          {/* Menu Items List */}
          <div className="space-y-3.5">
            {filteredMenu.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm">
                No dishes found matching your search.
              </div>
            ) : (
              filteredMenu.map(dish => {
                const cartItem = cart.find(i => i.id === dish.id);
                const isOut = !dish.available;

                return (
                  <div 
                    key={dish.id}
                    className={`bg-slate-900/90 border border-slate-800/80 rounded-2xl p-3 flex gap-3.5 transition-all hover:border-slate-700/80 ${isOut ? 'opacity-50' : ''}`}
                  >
                    {/* Dish Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        {/* Veg/Non-veg & Badges */}
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center ${dish.isVeg ? 'border-emerald-500' : 'border-red-500'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${dish.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
                          </span>
                          {dish.isBestseller && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              ★ Bestseller
                            </span>
                          )}
                          {dish.isChefSpecial && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                              Chef's Special
                            </span>
                          )}
                        </div>

                        <h4 className="font-bold text-sm text-white leading-tight">{dish.name}</h4>
                        <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div>
                          <span className="text-base font-extrabold text-white">₹{dish.price}</span>
                          <span className="text-[10px] text-slate-500 ml-1.5 font-medium">({dish.prepTime})</span>
                        </div>
                      </div>
                    </div>

                    {/* Dish Image + Add Button Container */}
                    <div className="relative w-28 h-28 flex-shrink-0">
                      <img 
                        src={dish.image} 
                        alt={dish.name} 
                        className="w-full h-full object-cover rounded-xl border border-slate-800"
                        loading="lazy"
                      />
                      
                      {isOut ? (
                        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs rounded-xl flex items-center justify-center p-1 text-center">
                          <span className="text-[10px] font-bold text-red-400 uppercase">Sold Out</span>
                        </div>
                      ) : (
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20">
                          {dish.customizations ? (
                            <button 
                              onClick={() => handleOpenCustomizer(dish)}
                              className="w-full bg-slate-900 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/40 text-[11px] font-bold py-1 px-2 rounded-lg shadow-lg flex items-center justify-center gap-1 transition-all"
                            >
                              <span>ADD</span>
                              <Plus className="w-3 h-3" />
                            </button>
                          ) : (
                            <button 
                              onClick={() => addToCart(dish)}
                              className="w-full bg-slate-900 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/40 text-[11px] font-bold py-1 px-2 rounded-lg shadow-lg flex items-center justify-center gap-1 transition-all"
                            >
                              <span>ADD</span>
                              <Plus className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: LIVE ORDER TRACKER */}
      {activeTab === 'status' && (
        <div className="flex-1 pb-28 px-4 pt-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Active Ticket</span>
                <h3 className="font-bold text-base text-white">{currentTable.number} Live Progress</h3>
              </div>
              {currentOrder ? (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-orange-500/10 text-orange-400 border border-orange-500/20">
                  {currentOrder.id}
                </span>
              ) : (
                <span className="text-xs text-slate-500">No active order</span>
              )}
            </div>

            {currentOrder ? (
              <div>
                {/* 4-Step Visual Tracker */}
                <div className="space-y-4 relative pl-7 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                  {/* Step 1: Placed */}
                  <div className="relative">
                    <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      ['placed', 'cooking', 'ready', 'served'].includes(currentOrder.status) 
                        ? 'bg-emerald-500 text-slate-950 font-bold' 
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      ✓
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-white">Order Received</h4>
                      <p className="text-xs text-slate-400">Order successfully sent to kitchen display</p>
                    </div>
                  </div>

                  {/* Step 2: Cooking */}
                  <div className="relative">
                    <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      ['cooking', 'ready', 'served'].includes(currentOrder.status)
                        ? 'bg-orange-500 text-slate-950 font-bold animate-pulse'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      🔥
                    </div>
                    <div>
                      <h4 className={`font-semibold text-sm ${currentOrder.status === 'cooking' ? 'text-orange-400' : 'text-white'}`}>
                        Preparing in Kitchen
                      </h4>
                      <p className="text-xs text-slate-400">Chef is cooking your fresh tandoori items</p>
                      {currentOrder.status === 'cooking' && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/10 text-orange-300 text-xs font-medium border border-orange-500/20">
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          <span>Estimated: ~8-12 mins remaining</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step 3: Food Ready */}
                  <div className="relative">
                    <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      ['ready', 'served'].includes(currentOrder.status)
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      🛎️
                    </div>
                    <div>
                      <h4 className={`font-semibold text-sm ${currentOrder.status === 'ready' ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                        Plated & Ready for Table
                      </h4>
                      <p className="text-xs text-slate-400">Food is hot and waiter is bringing it to your table</p>
                      {currentOrder.status === 'ready' && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 animate-bounce-short">
                          <span>🚀 On the way to {currentTable.number}!</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step 4: Served */}
                  <div className="relative">
                    <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      currentOrder.status === 'served'
                        ? 'bg-purple-500 text-white font-bold'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      🍽️
                    </div>
                    <div>
                      <h4 className={`font-semibold text-sm ${currentOrder.status === 'served' ? 'text-purple-300' : 'text-slate-500'}`}>
                        Served & Enjoy!
                      </h4>
                      <p className="text-xs text-slate-500">Bon appétit! Need extra chutney or drinks? Tap Menu.</p>
                    </div>
                  </div>
                </div>

                {/* Ordered Items Summary */}
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">Items on this Order:</h5>
                  <div className="space-y-2">
                    {currentOrder.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <span className="text-slate-300">
                          <span className="font-bold text-white">{it.quantity}x</span> {it.name}
                        </span>
                        <span className="font-semibold text-slate-300">₹{it.price * it.quantity}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center text-sm font-bold pt-2 border-t border-slate-800/80 text-orange-400">
                      <span>Total Amount:</span>
                      <span>₹{currentOrder.total}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <span className="text-4xl">🛒</span>
                <p className="text-sm text-slate-400 mt-2">No active orders yet.</p>
                <button 
                  onClick={() => setActiveTab('menu')}
                  className="mt-3 px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl shadow-lg transition-transform active:scale-95"
                >
                  Explore Menu & Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: WHILE YOU WAIT LOUNGE & WIFI */}
      {activeTab === 'lounge' && (
        <div className="flex-1 pb-28 px-4 pt-4 space-y-4">
          
          {/* Free WiFi Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-900/90 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <Wifi className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">Free High-Speed WiFi</span>
                <h4 className="font-bold text-sm text-white">{restaurantInfo.wifiName}</h4>
              </div>
              <button 
                onClick={handleCopyWifi}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all"
              >
                {wifiCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{wifiCopied ? 'Copied!' : 'Copy Key'}</span>
              </button>
            </div>
            <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>Password: <code className="text-white font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">{restaurantInfo.wifiPass}</code></span>
              <span className="text-emerald-400 font-medium">⚡ 150 Mbps Fiber</span>
            </div>
          </div>

          {/* Spin To Win Rewards Game */}
          <div className="bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Gift className="w-5 h-5 text-amber-400" />
              <h4 className="font-bold text-sm text-white">Wait & Win Discount Coupon</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Spin the wheel while your tandoor dishes are sizzling in the kitchen! Instant discount or free dessert today.
            </p>

            {spinResult ? (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-center">
                <span className="text-2xl">{spinResult.icon}</span>
                <h5 className="font-bold text-sm text-amber-300 mt-1">{spinResult.label}</h5>
                <p className="text-[11px] text-slate-400 mt-0.5">Use Coupon Code: <span className="font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded">{spinResult.code}</span></p>
                <button 
                  onClick={() => setSpinResult(null)}
                  className="mt-2 text-xs text-amber-400 underline font-medium"
                >
                  Spin again for fun
                </button>
              </div>
            ) : (
              <button 
                onClick={handleSpinWheel}
                disabled={isSpinning}
                className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-50"
              >
                <span>{isSpinning ? '🎡 Sizzling & Spinning...' : '🎡 Spin the Lucky Wheel!'}</span>
              </button>
            )}
          </div>

          {/* Quick Restaurant Trivia */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                <HelpCircle className="w-4 h-4 text-orange-400" />
                <span>Chef's Food Trivia ({triviaIndex + 1}/{FOOD_TRIVIA_QUESTIONS.length})</span>
              </div>
              <span className="text-xs text-orange-400 font-semibold">Score: {triviaScore} pts</span>
            </div>

            <p className="text-xs text-white font-medium mb-3">
              {FOOD_TRIVIA_QUESTIONS[triviaIndex].question}
            </p>

            <div className="space-y-1.5">
              {FOOD_TRIVIA_QUESTIONS[triviaIndex].options.map((opt, i) => {
                const isSelected = selectedAnswer === i;
                const isCorrect = i === FOOD_TRIVIA_QUESTIONS[triviaIndex].correctIndex;

                let btnStyle = "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700";
                if (selectedAnswer !== null) {
                  if (isCorrect) btnStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-300 font-semibold";
                  else if (isSelected) btnStyle = "bg-red-950/80 border-red-500 text-red-300";
                }

                return (
                  <button
                    key={i}
                    disabled={selectedAnswer !== null}
                    onClick={() => {
                      setSelectedAnswer(i);
                      if (i === FOOD_TRIVIA_QUESTIONS[triviaIndex].correctIndex) {
                        setTriviaScore(s => s + 10);
                      }
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs border transition-all ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="mt-3 pt-2.5 border-t border-slate-800 text-xs">
                <p className="text-slate-400 leading-relaxed">
                  💡 <span className="text-slate-200">{FOOD_TRIVIA_QUESTIONS[triviaIndex].fact}</span>
                </p>
                <button
                  onClick={() => {
                    setSelectedAnswer(null);
                    setTriviaIndex((triviaIndex + 1) % FOOD_TRIVIA_QUESTIONS.length);
                  }}
                  className="mt-2 text-xs text-orange-400 font-bold underline"
                >
                  Next Question →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Bottom Cart Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-40">
          <div className="bg-orange-600 text-white rounded-2xl p-3 shadow-2xl shadow-orange-950/80 flex items-center justify-between border border-orange-400/40 backdrop-blur-md">
            <div>
              <div className="text-xs font-bold text-orange-100 flex items-center gap-1.5">
                <span className="w-5 h-5 bg-white text-orange-600 rounded-full flex items-center justify-center font-black text-[11px]">
                  {cartCount}
                </span>
                <span>{cartCount === 1 ? 'Dish in Cart' : 'Dishes in Cart'}</span>
              </div>
              <div className="text-base font-black tracking-tight mt-0.5">
                ₹{cartTotal} <span className="text-xs font-normal opacity-80">(incl. taxes)</span>
              </div>
            </div>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 bg-white text-orange-600 font-black text-xs rounded-xl shadow-md hover:bg-orange-50 active:scale-95 transition-all flex items-center gap-1"
            >
              <span>View Cart</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Customization Modal */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl w-full max-w-md p-5 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">Customise Your Dish</span>
                <h3 className="font-bold text-base text-white mt-0.5">{customizingItem.name}</h3>
                <span className="text-sm font-extrabold text-orange-400">₹{customizingItem.price}</span>
              </div>
              <button 
                onClick={() => setCustomizingItem(null)}
                className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customization Options */}
            <div className="mt-4 space-y-4">
              {customizingItem.customizations?.[0] && (
                <div>
                  <h4 className="text-xs font-bold text-slate-300 mb-2">
                    {customizingItem.customizations[0].name}
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {customizingItem.customizations[0].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedSpice(opt)}
                        className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                          selectedSpice === opt
                            ? 'bg-orange-500/20 border-orange-500 text-orange-300 font-bold'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {customizingItem.customizations?.[1] && (
                <div>
                  <h4 className="text-xs font-bold text-slate-300 mb-2">
                    {customizingItem.customizations[1].name}
                  </h4>
                  <div className="space-y-1.5">
                    {customizingItem.customizations[1].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedAddon(opt)}
                        className={`w-full py-2 px-3 rounded-xl text-xs font-medium border text-left transition-all ${
                          selectedAddon === opt
                            ? 'bg-orange-500/20 border-orange-500 text-orange-300 font-bold'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Special Note Input */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 mb-1.5">Special Instruction for Chef:</h4>
                <input 
                  type="text"
                  placeholder="e.g. Less spicy, Jain prep, no onion..."
                  value={itemNote}
                  onChange={(e) => setItemNote(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            <button 
              onClick={handleConfirmAddToCart}
              className="mt-5 w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Add to My Order • ₹{customizingItem.price}</span>
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-slate-900 border-t sm:border border-slate-800 rounded-t-3xl sm:rounded-3xl w-full max-w-md p-5 max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-base text-white">Your Order Details</h3>
                <span className="text-xs text-orange-400 font-medium">Ordering for {currentTable.number}</span>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {cart.map(item => (
                <div key={item.cartKey} className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  <div className="flex-1 pr-2">
                    <h5 className="font-bold text-xs text-white">{item.name}</h5>
                    {item.selectedOptions && (
                      <p className="text-[10px] text-slate-400">
                        {item.selectedOptions.spice && `${item.selectedOptions.spice} `}
                        {item.selectedOptions.addon && `• ${item.selectedOptions.addon} `}
                        {item.customNotes && `• Note: "${item.customNotes}"`}
                      </p>
                    )}
                    <span className="text-xs font-semibold text-orange-400">₹{item.price * item.quantity}</span>
                  </div>

                  <div className="flex items-center gap-2 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800">
                    <button 
                      onClick={() => updateCartQuantity(item.cartKey, -1)}
                      className="text-slate-400 hover:text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-white min-w-[14px] text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.cartKey, 1)}
                      className="text-slate-400 hover:text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Cooking note */}
              <div className="pt-2">
                <label className="text-[11px] font-semibold text-slate-400">Table Special Instruction:</label>
                <input 
                  type="text"
                  placeholder="e.g. Serve starters first, bring warm water..."
                  value={orderCookingNote}
                  onChange={(e) => setOrderCookingNote(e.target.value)}
                  className="mt-1 w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              {/* Bill Breakdown */}
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>GST & Service ({restaurantInfo.taxPercent}%)</span>
                  <span>₹{cartTax}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-white pt-2 border-t border-slate-800">
                  <span>Total Amount</span>
                  <span className="text-orange-400">₹{cartTotal}</span>
                </div>
              </div>
            </div>

            {/* Place Order Button */}
            <div className="pt-3 border-t border-slate-800">
              <button 
                onClick={handleSendOrder}
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-sm rounded-xl shadow-xl shadow-orange-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <span>🚀 Send Order Directly to Kitchen</span>
              </button>
              <p className="text-center text-[10px] text-slate-500 mt-2">
                Orders go straight to the Chef's Display • Pay after your meal
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Waiter Assistance Modal */}
      {showCallModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-sm p-5 animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                <BellRing className="w-4 h-4 text-orange-400" />
                <span>Need Assistance at {currentTable.number}?</span>
              </h3>
              <button 
                onClick={() => setShowCallModal(false)}
                className="p-1 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              No need to wave or wait. Tap any button and our floor captain will be at your table instantly.
            </p>

            <div className="space-y-2">
              <button 
                onClick={() => handleCallAction('waiter', 'Waiter Assistance')}
                className="w-full p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left text-xs font-semibold text-white flex items-center gap-2.5 transition-all"
              >
                <span className="text-lg">🙋‍♂️</span>
                <div className="flex-1">
                  <div>Call Waiter to Table</div>
                  <div className="text-[10px] text-slate-400 font-normal">Need recommendations or help</div>
                </div>
              </button>

              <button 
                onClick={() => handleCallAction('water', 'Water Refill')}
                className="w-full p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left text-xs font-semibold text-white flex items-center gap-2.5 transition-all"
              >
                <span className="text-lg">💧</span>
                <div className="flex-1">
                  <div>Refill Water Jug</div>
                  <div className="text-[10px] text-slate-400 font-normal">Regular or chilled bottled water</div>
                </div>
              </button>

              <button 
                onClick={() => handleCallAction('cutlery', 'Extra Plates / Cutlery')}
                className="w-full p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left text-xs font-semibold text-white flex items-center gap-2.5 transition-all"
              >
                <span className="text-lg">🍽️</span>
                <div className="flex-1">
                  <div>Extra Plates & Cutlery</div>
                  <div className="text-[10px] text-slate-400 font-normal">Extra forks, spoons or paper napkins</div>
                </div>
              </button>

              <button 
                onClick={() => handleCallAction('bill', 'Request Final Bill')}
                className="w-full p-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-left text-xs font-semibold text-white flex items-center gap-2.5 transition-all"
              >
                <span className="text-lg">🧾</span>
                <div className="flex-1">
                  <div>Request Final Bill</div>
                  <div className="text-[10px] text-slate-400 font-normal">Staff brings bill with QR scanner / Card machine</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
