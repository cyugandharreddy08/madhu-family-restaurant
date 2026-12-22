import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRestaurant } from '../../context/RestaurantContext';
import { COURSES } from '../../data/restaurantData';
import { 
  Bell, 
  Search, 
  Clock, 
  ChevronRight, 
  X, 
  Plus, 
  Minus, 
  Check, 
  Receipt, 
  Flame, 
  UtensilsCrossed,
  Droplets,
  CreditCard,
  Phone,
  MapPin,
  Star,
  Sparkles,
  ShoppingBag,
  RotateCcw,
  CheckCircle2,
  Users,
  ChevronDown,
  Info,
  SlidersHorizontal,
  Trash2,
  AlertCircle
} from 'lucide-react';

export default function CustomerWebsite() {
  const { 
    establishment, 
    menu, 
    tables, 
    activeTableId, 
    setActiveTableId, 
    cart, 
    addToCart, 
    updateCartQty, 
    clearCart, 
    fireTableOrder, 
    chits, 
    requestService,
    serviceQueue,
    getTableBillDetails,
    requestTableBill,
    startNewTableSession,
    kitchenAlerts,
    dismissKitchenAlert
  } = useRestaurant();

  const [activeCourse, setActiveCourse] = useState('all');
  const [dietaryFilter, setDietaryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' | 'live_ticket' | 'running_bill' | 'about'

  // Modals & Drawers
  const [activeDishModal, setActiveDishModal] = useState(null);
  const [selectedModifiers, setSelectedModifiers] = useState({});
  const [specialInstruction, setSpecialInstruction] = useState('');
  const [modalQty, setModalQty] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [chitNote, setChitNote] = useState('');
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [serviceNotice, setServiceNotice] = useState(null);
  const [splitCovers, setSplitCovers] = useState(4);
  const [hasCelebratedPayment, setHasCelebratedPayment] = useState(false);

  const activeTable = tables.find(t => t.id === activeTableId) || { id: activeTableId, name: `Table ${activeTableId.replace('T0', '')}`, zone: "Dining Hall" };
  const activeTableChits = (chits || []).filter(c => c.tableId === activeTableId);
  const activeChits = activeTableChits.filter(c => c.status !== 'completed');
  const currentChit = activeChits[0] || null;
  const activeTableServiceCall = serviceQueue.find(s => s.tableId === activeTableId);
  const activeTableAlerts = (kitchenAlerts || []).filter(a => a.tableId === activeTableId);

  // Cumulative session bill for active table
  const tableBill = getTableBillDetails(activeTableId);

  // Cart calculations (checking live menu stock)
  const outOfStockCartIds = useMemo(() => {
    const outIds = new Set();
    cart.forEach(item => {
      const liveDish = menu.find(m => m.id === item.id);
      if (liveDish && liveDish.available === false) outIds.add(item.id);
    });
    return outIds;
  }, [cart, menu]);
  const hasOutOfStockInCart = outOfStockCartIds.size > 0;

  const cartSubtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  const cartTax = Math.round(cartSubtotal * (establishment.taxRatePercent / 100));
  const cartGrandTotal = cartSubtotal + cartTax;
  const cumulativeTotal = tableBill.grandTotal + cartGrandTotal;
  const totalItemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // Trigger celebration when owner confirms payment
  useEffect(() => {
    if (tableBill.status === 'paid' && !hasCelebratedPayment) {
      try {
        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.5 },
          colors: ['#4ADE80', '#DC2626', '#F59E0B', '#FDE047', '#FFFFFF']
        });
      } catch {}
      setHasCelebratedPayment(true);
    } else if (tableBill.status !== 'paid') {
      setHasCelebratedPayment(false);
    }
  }, [tableBill.status, hasCelebratedPayment]);

  // Filtered dishes
  const filteredDishes = useMemo(() => {
    return menu.filter(dish => {
      const matchCourse = activeCourse === 'all' || dish.course === activeCourse;
      const matchDietary = dietaryFilter === 'ALL' || dish.dietary?.includes(dietaryFilter);
      const matchSearch = searchQuery.trim() === '' || 
                          dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dish.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCourse && matchDietary && matchSearch;
    });
  }, [menu, activeCourse, dietaryFilter, searchQuery]);

  const openModifierModal = (dish) => {
    setActiveDishModal(dish);
    const initialMods = {};
    dish.modifiers?.forEach(mod => {
      if (mod.options?.[0]) initialMods[mod.id] = mod.options[0];
    });
    setSelectedModifiers(initialMods);
    setSpecialInstruction('');
    setModalQty(1);
  };

  const handleQuickAdd = (dish, e) => {
    e?.stopPropagation();
    if (!dish.available) {
      triggerNotice(`${dish.name} is currently Sold Out`);
      return;
    }
    addToCart(dish, {}, '', 1);
    triggerNotice(`Added ${dish.name} to order`);
  };

  const handleIncrement = (dishId, e) => {
    e?.stopPropagation();
    const dish = menu.find(m => m.id === dishId);
    if (dish && !dish.available) return;
    const item = cart.find(i => i.id === dishId);
    if (item) {
      updateCartQty(item.cartId || item.id, 1);
    }
  };

  const handleDecrement = (dishId, e) => {
    e?.stopPropagation();
    const matching = cart.filter(i => i.id === dishId);
    const target = matching[matching.length - 1];
    if (target) {
      updateCartQty(target.cartId || target.id, -1);
    }
  };

  const handleConfirmAddToCart = () => {
    if (!activeDishModal || !activeDishModal.available) return;
    addToCart(activeDishModal, selectedModifiers, specialInstruction, modalQty);
    setActiveDishModal(null);
    triggerNotice(`Added ${modalQty}x ${activeDishModal.name} to order`);
  };

  const handleFireChit = () => {
    const chit = fireTableOrder(chitNote);
    if (chit) {
      setIsCartOpen(false);
      setChitNote('');
      setActiveTab('live_ticket');
      
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#DC2626', '#F59E0B', '#22C55E', '#FFFFFF']
        });
      } catch {}

      triggerNotice(`Order fired to the kitchen! Added to your table bill.`);
    }
  };

  const triggerNotice = (msg) => {
    setServiceNotice(msg);
    setTimeout(() => setServiceNotice(null), 3500);
  };

  const handleCallService = (type, label) => {
    requestService(type, label);
    setIsServiceModalOpen(false);
    triggerNotice(`Waiter summoned to ${activeTable.name}`);
  };

  return (
    <div className="min-h-screen bg-[#140E0A] text-[#FFF8F0] flex flex-col font-sans selection:bg-[#DC2626] selection:text-white pb-36">
      
      {/* TOAST SERVICE NOTICE */}
      <AnimatePresence>
        {serviceNotice && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed bottom-24 left-4 right-4 sm:top-4 sm:bottom-auto z-50 max-w-sm mx-auto bg-[#1C1410]/95 backdrop-blur-xl border border-[#F59E0B]/40 text-[#F59E0B] px-4 py-2.5 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.8)] flex items-center gap-2.5 text-xs font-medium pointer-events-none"
          >
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse flex-shrink-0" />
            <span className="flex-1 text-[#FFF8F0]">{serviceNotice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP HEADER: AUTHENTIC WOODEN BANNER & GLASSMORPHIC MARQUEE */}
      <header className="timber-slats border-b border-[#3D2B21] shadow-2xl sticky top-0 z-30">
        
        {/* Subtle Top Brass Trim */}
        <div className="bg-[#120B07]/90 backdrop-blur-md border-b border-[#3D2B21]/60 px-3.5 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] text-[#D4C5B8] font-mono">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse flex-shrink-0" />
            <span className="text-[#FFF8F0] font-semibold truncate">{establishment.cuisine}</span>
            <span className="text-[#8A847A] whitespace-nowrap">• Kurnool</span>
          </div>
          <div className="flex items-center flex-shrink-0">
            <span className="text-[#F59E0B] font-mono font-bold whitespace-nowrap">5% GST Incl.</span>
          </div>
        </div>

        {/* Main Brand Marquee Bar */}
        <div className="max-w-5xl mx-auto px-3.5 sm:px-4 py-2">
          <div className="flex items-center justify-between gap-2.5">
            
            {/* Brand Logo & Name */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1C130E] border border-[#DC2626] flex items-center justify-center text-center shadow-[0_2px_10px_rgba(220,38,38,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] flex-shrink-0">
                <span className="font-telugu font-black text-sm sm:text-base text-[#DC2626]">మధు</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5 truncate">
                  <h1 className="font-telugu text-sm sm:text-lg font-black tracking-wide text-[#FFF8F0] truncate">
                    {establishment.teluguName}
                  </h1>
                </div>
                <div className="text-[10px] sm:text-[11px] text-[#F59E0B] font-serif font-bold tracking-wide truncate">
                  {establishment.name} · Rayalaseema Ruchulu
                </div>
              </div>
            </div>

            {/* Quick Action Controls: Table Pill + Call Waiter */}
            <div className="flex items-center gap-2 flex-shrink-0">
              
              {/* Tactile Skeuomorphic Table Selector Badge */}
              <button
                onClick={() => setIsTableModalOpen(true)}
                className="h-8 px-2.5 bg-gradient-to-b from-[#2B1D15] to-[#1C130E] border border-[#F59E0B]/40 hover:border-[#F59E0B] rounded-xl text-xs flex items-center gap-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.15)] active:translate-y-0.5 transition-all"
                title="Tap to switch Table 1 - 6"
              >
                <span className="text-[10px] text-[#A8988B] uppercase font-mono">Table</span>
                <span className="font-mono font-bold text-[#F59E0B]">{activeTable.name.replace('Table ', '')}</span>
                <ChevronDown className="w-3 h-3 text-[#A8988B]" />
              </button>

              {/* Call Waiter Tactile Button */}
              <button
                onClick={() => setIsServiceModalOpen(true)}
                className="h-8 px-3 bg-gradient-to-b from-[#2E2018] to-[#20150F] hover:from-[#3D2B21] hover:to-[#2A1C14] text-[#FFF8F0] border border-[#3D2B21] rounded-xl text-xs font-medium flex items-center gap-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] active:translate-y-0.5 transition-all relative"
                title="Call attendant for water, bill, or service"
              >
                <Bell className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span className="hidden sm:inline">Call Waiter</span>
                {activeTableServiceCall && (
                  <span className="w-2 h-2 rounded-full bg-[#EF4444] absolute -top-0.5 -right-0.5 animate-ping" />
                )}
              </button>

            </div>

          </div>

          {/* Active Waiter Call Banner */}
          {activeTableServiceCall && (
            <div className="mt-2 px-3 py-1.5 bg-[#2B1D15]/90 border border-[#F59E0B]/40 rounded-xl flex items-center justify-between text-xs text-[#F59E0B] shadow">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
                <span>Waiter notified for: <strong>{activeTableServiceCall.title}</strong></span>
              </span>
              <span className="text-[10px] text-[#D4C5B8] font-mono">Staff dispatched</span>
            </div>
          )}

          {/* Glassmorphic Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-1.5 mt-2 pt-2 border-t border-[#3D2B21]/60 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('menu')}
              className={`h-8 px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold rounded-xl transition-all whitespace-nowrap flex items-center gap-1 ${
                activeTab === 'menu'
                  ? 'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white shadow-[0_2px_8px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'text-[#D4C5B8] hover:text-white bg-[#1C1410]/80 border border-white/[0.06]'
              }`}
            >
              <span>Menu</span>
              <span className="text-[10px] opacity-80 font-mono">(141)</span>
            </button>

            <button
              onClick={() => setActiveTab('live_ticket')}
              className={`h-8 px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold rounded-xl transition-all whitespace-nowrap relative flex items-center gap-1.5 ${
                activeTab === 'live_ticket'
                  ? 'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white shadow-[0_2px_8px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'text-[#D4C5B8] hover:text-white bg-[#1C1410]/80 border border-white/[0.06]'
              }`}
            >
              <span>Tracker</span>
              {currentChit && (
                <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('running_bill')}
              className={`h-8 px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold rounded-xl transition-all whitespace-nowrap relative flex items-center gap-1 ${
                activeTab === 'running_bill'
                  ? 'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white shadow-[0_2px_8px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'text-[#D4C5B8] hover:text-white bg-[#1C1410]/80 border border-white/[0.06]'
              }`}
            >
              <Receipt className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Bill</span>
              {tableBill.grandTotal > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#F59E0B] text-black font-mono font-bold text-[10px] leading-none">
                  ₹{tableBill.grandTotal}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('about')}
              className={`h-8 px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold rounded-xl transition-all whitespace-nowrap flex items-center gap-1 ${
                activeTab === 'about'
                  ? 'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white shadow-[0_2px_8px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'text-[#D4C5B8] hover:text-white bg-[#1C1410]/80 border border-white/[0.06]'
              }`}
            >
              <Info className="w-3.5 h-3.5 text-[#A8988B]" />
              <span>About</span>
            </button>
          </nav>

        </div>
      </header>

      {/* KITCHEN NOTICES & ALERTS (STOCK OVER / EDITED ORDERS) */}
      {activeTableAlerts.length > 0 && (
        <div className="max-w-5xl mx-auto w-full px-3.5 pt-3.5 space-y-2">
          {activeTableAlerts.map(alert => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-gradient-to-r from-[#3B120C] to-[#26150D] border border-[#DC2626] rounded-2xl flex items-center justify-between gap-3 shadow-[0_4px_20px_rgba(220,38,38,0.35)]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#DC2626]/20 border border-[#DC2626]/40 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-[#EF4444] animate-pulse" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-mono font-bold text-[#F87171] tracking-wider block">
                    Kitchen Notice · {activeTable.name}
                  </span>
                  <p className="text-xs text-[#FFF8F0] font-medium leading-snug">
                    {alert.message}
                  </p>
                </div>
              </div>
              <button
                onClick={() => dismissKitchenAlert(alert.id)}
                className="px-3 py-1 bg-[#DC2626] hover:bg-[#EF4444] text-white text-xs font-bold rounded-xl transition-all shadow flex-shrink-0 active:scale-95"
              >
                Understood
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* VIEW 1: FULL MENU & ORDERING */}
      {activeTab === 'menu' && (
        <main className="flex-1 max-w-5xl mx-auto w-full px-3.5 py-4 space-y-4">
          
          {/* Editorial Heritage Welcome Banner */}
          <section className="relative overflow-hidden rounded-2xl border border-[#F59E0B]/20 bg-gradient-to-r from-[#241811] via-[#1C130E] to-[#241811] px-4 py-3 shadow-[0_6px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B] block">
                  Kurnool Heritage Dining · {activeTable.name}
                </span>
                <h2 className="font-serif text-sm sm:text-base font-bold text-[#FFF8F0] mt-0.5 truncate">
                  Rayalaseema Ruchulu — Freshly Prepared to Order
                </h2>
              </div>
              <button
                onClick={() => setDietaryFilter(dietaryFilter === 'CHEF_SPECIAL' ? 'ALL' : 'CHEF_SPECIAL')}
                className={`h-8 px-3 rounded-xl text-[11px] font-semibold border transition-all flex items-center gap-1.5 flex-shrink-0 active:scale-95 ${
                  dietaryFilter === 'CHEF_SPECIAL'
                    ? 'bg-[#F59E0B] text-black border-[#F59E0B] font-bold shadow'
                    : 'bg-[#140E0A]/80 text-[#F59E0B] border-[#F59E0B]/30 hover:border-[#F59E0B]'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>Chef's Picks</span>
              </button>
            </div>
          </section>

          {/* Running Bill Sticky Reminder if Table Has Active Fired Orders */}
          {tableBill.grandTotal > 0 && (
            <div className="p-3 bg-gradient-to-r from-[#2B1D15] to-[#1C130E] border border-[#F59E0B]/40 rounded-2xl flex items-center justify-between gap-3 shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <Receipt className="w-5 h-5 text-[#F59E0B] flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs text-[#D4C5B8] truncate">
                    Current Table Total: <strong className="text-[#F59E0B] font-mono text-sm">₹{tableBill.grandTotal}</strong>
                  </div>
                  <div className="text-[10px] text-[#A8988B] font-mono truncate">
                    {tableBill.items.length} items ordered · Keep ordering freely!
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('running_bill')}
                className="h-7 px-3 bg-[#1F1510] hover:bg-[#F59E0B] hover:text-black text-xs font-mono font-bold text-[#F59E0B] rounded-xl border border-[#F59E0B]/40 transition-colors flex-shrink-0 shadow"
              >
                View Bill
              </button>
            </div>
          )}

          {/* Search Bar & Filter Controls */}
          <div className="space-y-2.5">
            
            {/* Glassmorphic Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#A8988B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search Biryani, Natu Kodi, Gongura Mutton, Pesarattu, Idli..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1C1410]/90 backdrop-blur-md border border-[#3D2B21] rounded-2xl pl-10 pr-9 h-10 text-base sm:text-xs text-[#FFF8F0] placeholder-[#8A7B70] focus:outline-none focus:border-[#F59E0B] shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A8988B] hover:text-white p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Dietary Filters: Clean Editorial Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
              {[
                { code: 'ALL', label: 'All Dishes', dot: null },
                { code: 'NON_VEG', label: 'Non-Veg', dot: 'bg-[#DC2626] border-[#DC2626]' },
                { code: 'VEG', label: 'Pure Veg', dot: 'bg-[#22C55E] border-[#22C55E]' },
                { code: 'RAYALASEEMA_SPICY', label: 'Rayalaseema Spicy', icon: Flame },
                { code: 'CHEF_SPECIAL', label: 'Madhu Specials', icon: Star }
              ].map(opt => {
                const IconComp = opt.icon;
                const isActive = dietaryFilter === opt.code;
                return (
                  <button
                    key={opt.code}
                    onClick={() => setDietaryFilter(opt.code)}
                    className={`h-7 px-3 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white shadow-[0_2px_6px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] font-bold'
                        : 'bg-[#1C1410] text-[#D4C5B8] border border-[#3D2B21] hover:text-white hover:border-[#F59E0B]/40'
                    }`}
                  >
                    {opt.dot && (
                      <span className={`w-2.5 h-2.5 rounded-sm border flex items-center justify-center bg-black/50 ${isActive ? 'border-white/80' : opt.dot.split(' ')[1]}`}>
                        <span className={`w-1 h-1 rounded-full ${opt.dot.split(' ')[0]}`} />
                      </span>
                    )}
                    {IconComp && <IconComp className={`w-3 h-3 ${isActive ? 'text-white' : 'text-[#F59E0B]'}`} />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Course Category Horizontal Pills (All 10 Authentic Andhra Categories) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#3D2B21]/60 scrollbar-none">
              <button
                onClick={() => setActiveCourse('all')}
                className={`pb-1 text-xs font-semibold whitespace-nowrap border-b-2 transition-all ${
                  activeCourse === 'all'
                    ? 'border-[#F59E0B] text-[#F59E0B]'
                    : 'border-transparent text-[#8A7B70] hover:text-[#FFF8F0]'
                }`}
              >
                All Menu ({menu.length})
              </button>
              {COURSES.map(course => (
                <button
                  key={course.id}
                  onClick={() => setActiveCourse(course.id)}
                  className={`pb-1 text-xs font-semibold whitespace-nowrap border-b-2 transition-all ${
                    activeCourse === course.id
                      ? 'border-[#F59E0B] text-[#F59E0B]'
                      : 'border-transparent text-[#8A7B70] hover:text-[#FFF8F0]'
                  }`}
                >
                  {course.label} ({course.count})
                </button>
              ))}
            </div>

          </div>

          {/* Active Results Count Strip */}
          <div className="flex items-center justify-between text-[11px] font-mono text-[#9E8C7F] px-0.5">
            <span>
              Showing <strong className="text-[#FFF8F0]">{filteredDishes.length}</strong> {filteredDishes.length === 1 ? 'dish' : 'dishes'}
              {activeCourse !== 'all' ? ` in ${COURSES.find(c => c.id === activeCourse)?.label || activeCourse}` : ''}
            </span>
            {(searchQuery || dietaryFilter !== 'ALL' || activeCourse !== 'all') && (
              <button
                onClick={() => { setSearchQuery(''); setDietaryFilter('ALL'); setActiveCourse('all'); }}
                className="text-[#F59E0B] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Dish Cards Grid: Skeuomorphic Wood Cards with Real Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredDishes.length === 0 ? (
              <div className="col-span-full py-16 text-center text-[#8A7B70]">
                <UtensilsCrossed className="w-9 h-9 mx-auto text-[#3D2B21] mb-2 stroke-[1.5]" />
                <p className="text-xs">No dishes match "{searchQuery}"</p>
                <button
                  onClick={() => { setSearchQuery(''); setDietaryFilter('ALL'); setActiveCourse('all'); }}
                  className="mt-3 text-xs text-[#F59E0B] underline font-mono"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              filteredDishes.map((dish) => {
                const isOut = !dish.available;
                const inCartQty = cart
                  .filter(i => i.id === dish.id)
                  .reduce((sum, i) => sum + i.qty, 0);

                return (
                  <article
                    key={dish.id}
                    onClick={() => openModifierModal(dish)}
                    className={`group bg-gradient-to-b from-[#221711] to-[#1A110D] border rounded-2xl p-3.5 flex flex-col justify-between shadow-[0_4px_16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#DC2626]/50 transition-all cursor-pointer relative ${
                      isOut
                        ? 'border-red-900/40 opacity-60'
                        : inCartQty > 0
                        ? 'border-[#F59E0B]/50 ring-1 ring-[#F59E0B]/20'
                        : 'border-[#3D2B21]'
                    }`}
                  >
                    <div>
                      <div className="flex gap-3">
                        
                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          
                          {/* Veg/Non-Veg & Badges */}
                          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                            {dish.dietary?.includes('VEG') ? (
                              <span className="w-3.5 h-3.5 rounded-sm border border-[#22C55E] flex items-center justify-center bg-black/60" title="Pure Veg">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                              </span>
                            ) : (
                              <span className="w-3.5 h-3.5 rounded-sm border border-[#DC2626] flex items-center justify-center bg-black/60" title="Non-Veg">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                              </span>
                            )}

                            {dish.isChefSignature && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#DC2626]/20 text-[#EF4444] border border-[#DC2626]/40 font-bold">
                                Madhu Special
                              </span>
                            )}

                            {dish.spiceLevel >= 3 && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30 inline-flex items-center gap-0.5">
                                <Flame className="w-2.5 h-2.5" />
                                <span>{dish.spiceLevel >= 4 ? 'Fiery' : 'Spicy'}</span>
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif font-bold text-sm text-[#FFF8F0] leading-snug line-clamp-1">
                            {dish.name}
                          </h3>

                          <p className="text-[11px] text-[#C4B5A8] mt-1 line-clamp-2 leading-relaxed">
                            {dish.description}
                          </p>
                        </div>

                        {/* Exact Authentic Food Image */}
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-[#3D2B21] flex-shrink-0 relative bg-[#120B07] shadow-inner">
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          {isOut && (
                            <div className="absolute inset-0 bg-black/85 flex items-center justify-center text-[9px] font-mono text-[#EF4444] font-bold">
                              Sold Out
                            </div>
                          )}
                        </div>

                      </div>
                    </div>

                    {/* Pricing & Skeuomorphic Action Button */}
                    <div className="mt-3 pt-2.5 border-t border-[#3D2B21]/80 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm sm:text-base font-bold text-[#FFF8F0] font-mono tabular-nums">
                          ₹{dish.price}
                        </span>
                        <span className="text-[10px] text-[#8A7B70] font-mono">
                          ~{dish.prepTimeMins}m
                        </span>
                      </div>

                      {isOut ? (
                        <span className="text-xs font-mono text-[#8A7B70]">Sold Out</span>
                      ) : inCartQty > 0 ? (
                        /* Direct Quantity Stepper on Card */
                        <div 
                          className="flex items-center bg-[#1C130E] border border-[#F59E0B] rounded-xl p-0.5 shadow-[0_2px_8px_rgba(245,158,11,0.25)]"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={(e) => handleDecrement(dish.id, e)}
                            className="w-7 h-7 rounded-lg bg-[#2E2018] hover:bg-[#3D2B21] text-white flex items-center justify-center text-xs font-bold active:scale-95 transition-all"
                            title="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5 text-[#F59E0B]" />
                          </button>
                          <span className="w-7 text-center font-mono font-bold text-xs text-white tabular-nums">
                            {inCartQty}
                          </span>
                          <button
                            onClick={(e) => handleIncrement(dish.id, e)}
                            className="w-7 h-7 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white flex items-center justify-center text-xs font-bold active:scale-95 transition-all shadow"
                            title="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5 text-white" />
                          </button>
                        </div>
                      ) : (
                        /* Tactile + Add Button */
                        <button
                          onClick={(e) => handleQuickAdd(dish, e)}
                          className="h-7 px-3 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] hover:to-[#DC2626] text-white text-xs font-bold rounded-xl shadow-[0_2px_6px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] active:translate-y-0.5 transition-all flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3 stroke-[3]" />
                          <span>ADD</span>
                        </button>
                      )}
                    </div>

                  </article>
                );
              })
            )}
          </div>

        </main>
      )}

      {/* VIEW 2: LIVE KITCHEN ORDER TRACKER */}
      {activeTab === 'live_ticket' && (
        <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-4 space-y-4">
          <div className="flex items-center justify-between border-b border-[#3D2B21] pb-2">
            <div>
              <span className="text-xs text-[#F59E0B] font-mono">
                Live Kitchen Expediter Tracker
              </span>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#FFF8F0] mt-0.5">
                {activeTable.name} Orders
              </h3>
            </div>
            <span className="text-xs text-[#8A7B70] font-mono">
              {activeChits.length} {activeChits.length === 1 ? 'Active Round' : 'Active Rounds'}
            </span>
          </div>

          {activeChits.length > 0 ? (
            <div className="space-y-4">
              {activeChits.map((chit, cIdx) => (
                <div 
                  key={chit.id}
                  className={`bg-gradient-to-b from-[#221711] to-[#1A110D] border rounded-2xl p-5 shadow-2xl transition-all ${
                    chit.status === 'plated_pass' ? 'border-[#4ADE80]/70 shadow-[0_0_20px_rgba(74,222,128,0.2)]' : 'border-[#3D2B21]'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#3D2B21] pb-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#F59E0B] font-mono font-bold">
                          Round {chit.round || (cIdx + 1)} · {chit.id}
                        </span>
                        {chit.status === 'plated_pass' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#4ADE80] text-black font-mono font-black text-[10px] animate-pulse">
                            READY ON PASS
                          </span>
                        )}
                      </div>
                      <h4 className="font-serif text-base font-bold text-[#FFF8F0] mt-0.5">
                        {activeTable.name} Kitchen Chit
                      </h4>
                    </div>

                    <span className={`px-2.5 py-1 rounded-xl font-mono text-xs font-bold shadow ${
                      chit.status === 'plated_pass'
                        ? 'bg-[#4ADE80] text-black'
                        : chit.status === 'in_fire'
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-[#2E2018] text-[#F59E0B] border border-[#F59E0B]/40'
                    }`}>
                      {chit.status === 'plated_pass' ? 'Food Ready' : chit.status === 'in_fire' ? 'Cooking in Fire' : 'Order Received'}
                    </span>
                  </div>

                  {/* 4 Linear Kitchen Stages */}
                  <div className="relative pl-7 space-y-5 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#3D2B21]">
                    
                    {/* Step 1: Received */}
                    <div className="relative">
                      <div className="absolute -left-7 top-0 w-6 h-6 rounded-full bg-[#22C55E] text-black flex items-center justify-center text-xs font-bold shadow">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#FFF8F0]">
                          Order Received at Kitchen
                        </h4>
                        <p className="text-[11px] text-[#C4B5A8] mt-0.5">Assigned to Biryani masters & Tandoor chefs</p>
                      </div>
                    </div>

                    {/* Step 2: Cooking */}
                    <div className="relative">
                      <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        ['in_fire', 'plated_pass', 'completed'].includes(chit.status)
                          ? 'bg-[#DC2626] text-white shadow animate-pulse'
                          : 'bg-[#2E2018] text-[#8A7B70]'
                      }`}>
                        <Flame className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className={`text-xs font-bold ${
                          chit.status === 'in_fire' ? 'text-[#F59E0B]' : 'text-[#FFF8F0]'
                        }`}>
                          Cooking in Fire
                        </h4>
                        <p className="text-[11px] text-[#C4B5A8] mt-0.5">Simmering with authentic Andhra spices</p>
                        {chit.status === 'in_fire' && (
                          <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#2E2018] border border-[#F59E0B]/30 text-[11px] text-[#F59E0B] font-mono">
                            <Clock className="w-3 h-3 animate-spin" />
                            <span>Estimated: ~5-7 minutes</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Step 3: Plated on Pass */}
                    <div className="relative">
                      <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        ['plated_pass', 'completed'].includes(chit.status)
                          ? 'bg-[#4ADE80] text-black font-black'
                          : 'bg-[#2E2018] text-[#8A7B70]'
                      }`}>
                        <Bell className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className={`text-xs font-bold ${
                          chit.status === 'plated_pass' ? 'text-[#4ADE80]' : 'text-[#8A7B70]'
                        }`}>
                          Food Ready · Delivering to Table
                        </h4>
                        <p className="text-[11px] text-[#C4B5A8] mt-0.5">Waiter is carrying dishes to {activeTable.name}</p>
                      </div>
                    </div>

                    {/* Step 4: Served */}
                    <div className="relative">
                      <div className={`absolute -left-7 top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        chit.status === 'completed'
                          ? 'bg-[#22C55E] text-black'
                          : 'bg-[#2E2018] text-[#8A7B70]'
                      }`}>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <div>
                        <h4 className={`text-xs font-bold ${
                          chit.status === 'completed' ? 'text-[#22C55E]' : 'text-[#8A7B70]'
                        }`}>
                          Course Served
                        </h4>
                        <p className="text-[11px] text-[#C4B5A8] mt-0.5">Enjoy your Andhra meal · Add more dishes anytime</p>
                      </div>
                    </div>

                  </div>

                  {/* Items in this Ticket */}
                  <div className="pt-3 border-t border-[#3D2B21] mt-4">
                    <h5 className="text-[11px] text-[#8A7B70] font-mono mb-2 uppercase tracking-wider">
                      Dishes in this Ticket ({chit.items?.length || 0})
                    </h5>
                    <div className="space-y-1.5 text-xs">
                      {chit.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[#D4C5B8]">
                          <span>
                            <span className="font-mono font-bold text-white">{item.qty}x</span> {item.name}
                            {item.notes && <span className="text-[10px] text-[#A8988B] block italic">{item.notes}</span>}
                          </span>
                          <span className="font-mono tabular-nums">₹{item.price * item.qty}</span>
                        </div>
                      ))}
                      <div className="flex justify-between items-center text-sm font-bold text-[#FFF8F0] pt-2 border-t border-[#3D2B21] font-mono tabular-nums">
                        <span>Ticket Total (incl. GST)</span>
                        <span className="text-[#F59E0B]">₹{chit.total}</span>
                      </div>
                    </div>
                  </div>

                </div>
              ))}

              {/* Action Buttons */}
              <div className="pt-2 flex gap-2">
                <button
                  onClick={() => setActiveTab('menu')}
                  className="flex-1 h-9 bg-[#2E2018] hover:bg-[#3D2B21] text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-[#3D2B21]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Order More Dishes</span>
                </button>
                <button
                  onClick={() => setActiveTab('running_bill')}
                  className="flex-1 h-9 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>View Full Bill (₹{tableBill.grandTotal})</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-gradient-to-b from-[#221711] to-[#1A110D] border border-[#3D2B21] rounded-2xl p-8 shadow-2xl text-center text-[#8A7B70]">
              <UtensilsCrossed className="w-9 h-9 mx-auto text-[#3D2B21] mb-2 stroke-[1.5]" />
              <p className="text-xs">No active orders cooking right now.</p>
              {tableBill.grandTotal > 0 ? (
                <div className="mt-4 space-y-2.5">
                  <p className="text-xs text-[#4ADE80] font-medium">All dishes from your orders have been prepared & served!</p>
                  <div className="flex flex-col sm:flex-row gap-2 justify-center max-w-sm mx-auto pt-2">
                    <button
                      onClick={() => setActiveTab('running_bill')}
                      className="h-9 px-4 bg-[#2E2018] hover:bg-[#3D2B21] text-[#F59E0B] text-xs font-bold rounded-xl border border-[#F59E0B]/30 flex items-center justify-center gap-1.5 shadow"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      <span>View Table Bill (₹{tableBill.grandTotal})</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('menu')}
                      className="h-9 px-4 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white text-xs font-bold rounded-xl shadow flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Order More Dishes</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setActiveTab('menu')}
                  className="mt-4 h-9 px-4 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white text-xs font-bold rounded-xl shadow inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Explore Menu</span>
                </button>
              )}
            </div>
          )}
        </main>
      )}

      {/* VIEW 3: CUMULATIVE RUNNING BILL & SETTLEMENT */}
      {activeTab === 'running_bill' && (
        <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-4 space-y-4">
          <div className="bg-gradient-to-b from-[#221711] to-[#1A110D] border border-[#3D2B21] rounded-2xl p-5 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-[#3D2B21] pb-3 mb-4">
              <div>
                <span className="text-[11px] text-[#F59E0B] font-mono uppercase tracking-wider">
                  Guest Dining Check
                </span>
                <h3 className="font-serif text-lg font-bold text-[#FFF8F0] mt-0.5">
                  {activeTable.name} Cumulative Bill
                </h3>
              </div>

              <span className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold uppercase ${
                tableBill.status === 'paid'
                  ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                  : tableBill.status === 'bill_requested'
                  ? 'bg-[#DC2626]/20 text-[#EF4444] border border-[#DC2626]/40 animate-pulse'
                  : 'bg-[#2E2018] text-[#F59E0B] border border-[#3D2B21]'
              }`}>
                {tableBill.status === 'paid' ? 'Paid ✓' : tableBill.status === 'bill_requested' ? 'Bill Requested' : 'Active Dining'}
              </span>
            </div>

            {tableBill.items.length === 0 ? (
              <div className="py-12 text-center text-[#8A7B70]">
                <Receipt className="w-8 h-8 mx-auto text-[#3D2B21] mb-2 stroke-[1.5]" />
                <p className="text-xs">No orders placed yet for this table.</p>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="mt-3 h-8 px-4 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] text-white text-xs font-bold rounded-xl shadow inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Start Ordering Dishes</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                
                {/* Authentic Restaurant Bill Parchment */}
                <div className="bg-[#120B07] border border-white/[0.08] rounded-xl p-4 text-xs font-mono shadow-inner">
                  
                  {/* Bill Header */}
                  <div className="text-center pb-3 border-b border-white/[0.08] mb-3">
                    <div className="font-telugu font-black text-sm text-[#FFF8F0]">
                      {establishment.teluguName}
                    </div>
                    <div className="font-serif font-bold text-xs text-[#F59E0B]">
                      {establishment.name} · Rayalaseema Ruchulu
                    </div>
                    <div className="text-[10px] text-[#8A7B70] mt-0.5">
                      {activeTable.name} · {tableBill.roundsCount} {tableBill.roundsCount === 1 ? 'Round Fired' : 'Rounds Fired'}
                    </div>
                  </div>

                  {/* Multi-Round Itemized Breakdown */}
                  <div className="space-y-3">
                    {tableBill.orders.map((order, orderIdx) => (
                      <div key={order.id || orderIdx} className="space-y-1.5 pb-2.5 border-b border-white/[0.05]">
                        <div className="text-[10px] text-[#F59E0B] font-bold flex justify-between">
                          <span>Round {order.round || (orderIdx + 1)} · {order.id}</span>
                          <span className="text-[#8A7B70]">
                            {new Date(order.firedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[#D4C5B8]">
                            <span>
                              <span className="text-white font-bold">{item.qty}x</span> {item.name}
                            </span>
                            <span className="tabular-nums">₹{item.price * item.qty}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="pt-3 space-y-1 text-xs">
                    <div className="flex justify-between text-[#8A7B70]">
                      <span>Items Subtotal:</span>
                      <span className="text-[#D4C5B8] tabular-nums">₹{tableBill.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#8A7B70]">
                      <span>GST (5% Total):</span>
                      <span className="text-[#D4C5B8] tabular-nums">₹{tableBill.tax}</span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base font-bold text-[#FFF8F0] pt-2 border-t border-white/[0.1] mt-2">
                      <span className="text-[#F59E0B]">Total Bill Amount:</span>
                      <span className="text-[#4ADE80] tabular-nums text-base">₹{tableBill.grandTotal}</span>
                    </div>
                  </div>

                </div>

                {/* Settle Action Button */}
                {tableBill.status !== 'paid' && (
                  <div className="pt-2 space-y-2">
                    <button
                      onClick={() => {
                        requestTableBill(activeTableId);
                        triggerNotice(`Bill settlement requested for ${activeTable.name}. Owner notified!`);
                      }}
                      className="w-full h-11 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white text-xs font-bold rounded-xl transition-all shadow-[0_4px_16px_rgba(220,38,38,0.4)] flex items-center justify-center gap-2 active:translate-y-0.5"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>{tableBill.status === 'bill_requested' ? 'Bill Requested (Staff Coming)' : 'Request Bill / Settle at Counter'}</span>
                    </button>
                    <p className="text-[11px] text-center text-[#8A7B70]">
                      Payment can be made via UPI QR, Cash, or Card at table or billing counter.
                    </p>
                  </div>
                )}

              </div>
            )}

          </div>
        </main>
      )}

      {/* VIEW 4: ABOUT RESTAURANT & TIMINGS (ZERO WI-FI / ZERO OWNER STUFF) */}
      {activeTab === 'about' && (
        <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-4 space-y-4">
          
          {/* Family Bill Splitter Tool */}
          <div className="bg-gradient-to-b from-[#221711] to-[#1A110D] border border-[#3D2B21] rounded-2xl p-4 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#F59E0B]" />
                <h4 className="text-xs font-bold text-[#FFF8F0]">Family Bill Splitter</h4>
              </div>
              <span className="text-[10px] text-[#8A7B70] font-mono">Equal Split</span>
            </div>

            <div className="bg-[#140E0A] p-3 rounded-xl border border-[#3D2B21] mb-2">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-[#D4C5B8]">Number of Guests:</span>
                <div className="flex items-center gap-2 bg-[#221812] px-2 py-1 rounded-lg border border-[#3D2B21]">
                  <button
                    onClick={() => setSplitCovers(Math.max(1, splitCovers - 1))}
                    className="text-[#8A7B70] hover:text-white p-0.5"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-xs font-bold text-[#FFF8F0] w-5 text-center tabular-nums">{splitCovers}</span>
                  <button
                    onClick={() => setSplitCovers(splitCovers + 1)}
                    className="text-[#8A7B70] hover:text-white p-0.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {tableBill.grandTotal > 0 ? (
                <div className="pt-2 border-t border-[#3D2B21] flex justify-between items-center text-xs">
                  <span className="text-[#D4C5B8]">Share per person:</span>
                  <span className="font-mono text-sm font-bold text-[#F59E0B] tabular-nums">
                    ₹{Math.ceil(tableBill.grandTotal / splitCovers)} <span className="text-[10px] text-[#8A7B70] font-normal">incl. tax</span>
                  </span>
                </div>
              ) : (
                <p className="text-[11px] text-[#8A7B70] pt-1">
                  Active bill will compute once orders are added
                </p>
              )}
            </div>
          </div>

          {/* Restaurant Details & Heritage */}
          <div className="bg-gradient-to-b from-[#221711] to-[#1A110D] border border-[#3D2B21] rounded-2xl p-5 space-y-3 shadow-xl">
            <h4 className="font-serif text-base font-bold text-[#FFF8F0]">
              About Madhu Family Restaurant (మధు ఫ్యామిలీ రెస్టారెంట్)
            </h4>
            <p className="text-xs text-[#C4B5A8] leading-relaxed">
              Serving the authentic heritage culinary flavors of Rayalaseema in Kurnool. Known for our signature Rayalaseema Chicken Dum Biryani, fiery Natu Kodi Pulusu, Gongura Mutton, MLA Pesarattu, and warm family dining.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#C4B5A8] pt-3 border-t border-[#3D2B21] font-mono">
              <div><strong>Address:</strong> {establishment.address}</div>
              <div><strong>Phone:</strong> {establishment.phone}</div>
              <div><strong>Timings:</strong> {establishment.timings}</div>
              <div><strong>FSSAI Lic:</strong> {establishment.fssaiLicense}</div>
            </div>
          </div>

        </main>
      )}

      {/* FLOATING CART SUMMARY PILL (GLASSMORPHIC & SKEUOMORPHIC) */}
      {cart.length > 0 && (
        <div className="fixed bottom-3 left-3 right-3 max-w-md mx-auto z-40">
          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-[#1C1410]/95 backdrop-blur-xl text-[#FFF8F0] rounded-2xl p-3 border border-[#DC2626]/50 shadow-[0_12px_40px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.15)] flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#FFF8F0] flex items-center gap-1.5">
                <span className="w-5 h-5 bg-[#DC2626] text-white rounded-full flex items-center justify-center font-mono text-[10px] font-bold shadow">
                  {totalItemCount}
                </span>
                <span className="truncate">{totalItemCount === 1 ? 'Dish selected' : 'Dishes selected'}</span>
              </div>
              <div className="text-sm sm:text-base font-serif font-bold text-[#F59E0B] tabular-nums mt-0.5">
                ₹{cartGrandTotal} <span className="text-[10px] text-[#8A7B70] font-normal">(Cart)</span>
                {tableBill.grandTotal > 0 && (
                  <span className="text-[10px] text-[#4ADE80] ml-1.5 font-mono">
                    · Bill: ₹{cumulativeTotal}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="h-9 px-4 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-[0_2px_8px_rgba(220,38,38,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] active:translate-y-0.5 transition-all flex-shrink-0"
            >
              <span>View Cart</span>
              <ChevronRight className="w-4 h-4 stroke-[2]" />
            </button>
          </motion.div>
        </div>
      )}

      {/* TABLE SELECTOR MODAL (TABLE 1 TO 6) */}
      <AnimatePresence>
        {isTableModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1C1410] border border-[#3D2B21] rounded-2xl max-w-sm w-full p-5 shadow-2xl relative"
            >
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#3D2B21]">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#FFF8F0]">Select Your Table</h3>
                  <p className="text-[11px] text-[#8A7B70]">Dining Hall (Tables 1 - 6)</p>
                </div>
                <button
                  onClick={() => setIsTableModalOpen(false)}
                  className="w-7 h-7 rounded-lg bg-[#2E2018] text-[#8A7B70] hover:text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 my-3">
                {tables.map(t => {
                  const isCurrent = t.id === activeTableId;
                  const tBill = getTableBillDetails(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setActiveTableId(t.id);
                        setIsTableModalOpen(false);
                      }}
                      className={`p-3 rounded-xl border text-left transition-all active:scale-95 ${
                        isCurrent
                          ? 'bg-[#DC2626]/20 border-[#DC2626] text-white shadow'
                          : 'bg-[#140E0A] border-[#3D2B21] text-[#D4C5B8] hover:border-[#F59E0B]'
                      }`}
                    >
                      <div className="font-serif font-bold text-sm text-[#FFF8F0]">{t.name}</div>
                      <div className="text-[10px] text-[#8A7B70] font-mono mt-0.5">{t.zone}</div>
                      {tBill.grandTotal > 0 && (
                        <div className="text-[10px] text-[#F59E0B] font-mono font-bold mt-1">
                          Bill: ₹{tBill.grandTotal}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CALL WAITER BOTTOM SHEET MODAL */}
      <AnimatePresence>
        {isServiceModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              className="bg-[#1C1410] border-t sm:border border-[#3D2B21] rounded-t-2xl sm:rounded-2xl max-w-sm w-full p-5 shadow-2xl relative"
            >
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#3D2B21]">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#FFF8F0]">Call Waiter</h3>
                  <p className="text-[11px] text-[#8A7B70]">Assistance for {activeTable.name}</p>
                </div>
                <button
                  onClick={() => setIsServiceModalOpen(false)}
                  className="w-7 h-7 rounded-lg bg-[#2E2018] text-[#8A7B70] hover:text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 my-3">
                {[
                  { type: 'water_refill', label: 'Water Refill', desc: 'Bring fresh drinking water', icon: Droplets },
                  { type: 'extra_cutlery', label: 'Extra Plates & Cutlery', desc: 'Spoons, forks, and quarter plates', icon: UtensilsCrossed },
                  { type: 'table_clean', label: 'Table Clearing', desc: 'Clear used plates and wipe table', icon: Sparkles },
                  { type: 'steward_assist', label: 'Call Floor Steward', desc: 'Speak to the dining hall captain', icon: Users }
                ].map(opt => {
                  const OptIcon = opt.icon;
                  return (
                    <button
                      key={opt.type}
                      onClick={() => handleCallService(opt.type, opt.label)}
                      className="w-full p-3 rounded-xl bg-[#140E0A] hover:bg-[#2B1D15] border border-[#3D2B21] hover:border-[#F59E0B]/40 text-left transition-all active:scale-95 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#221711] border border-[#3D2B21] flex items-center justify-center flex-shrink-0 text-[#F59E0B]">
                          <OptIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#FFF8F0]">{opt.label}</div>
                          <div className="text-[10px] text-[#8A7B70]">{opt.desc}</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#8A7B70] flex-shrink-0" />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DISH CUSTOMIZER & DETAIL MODAL */}
      <AnimatePresence>
        {activeDishModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="bg-[#1C1410] border-t sm:border border-[#3D2B21] rounded-t-2xl sm:rounded-2xl w-full max-w-md p-5 max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex justify-between items-start border-b border-[#3D2B21] pb-3">
                <div className="min-w-0 pr-3">
                  <span className="text-[10px] font-mono text-[#F59E0B] uppercase">
                    Dish Customization
                  </span>
                  <h3 className="font-serif font-bold text-base text-[#FFF8F0] mt-0.5 truncate">
                    {activeDishModal.name}
                  </h3>
                  <span className="text-sm font-mono font-bold text-[#F59E0B] tabular-nums">
                    ₹{activeDishModal.price}
                  </span>
                </div>
                <button
                  onClick={() => setActiveDishModal(null)}
                  className="w-7 h-7 rounded-lg bg-[#2E2018] text-[#8A7B70] hover:text-[#FFF8F0] flex items-center justify-center flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Dish Photo & Full Description */}
              <div className="my-3">
                <img
                  src={activeDishModal.image}
                  alt={activeDishModal.name}
                  className="w-full h-44 object-cover rounded-xl border border-[#3D2B21]"
                />
                <p className="text-xs text-[#C4B5A8] mt-2 leading-relaxed">
                  {activeDishModal.description}
                </p>
              </div>

              {/* Modifiers (Spice Level, etc.) */}
              {activeDishModal.modifiers?.length > 0 && (
                <div className="space-y-3 mt-3 pt-3 border-t border-[#3D2B21]/60">
                  {activeDishModal.modifiers.map(mod => (
                    <div key={mod.id}>
                      <label className="block text-[11px] font-bold text-[#D4C5B8] mb-1.5 font-mono uppercase tracking-wider">
                        {mod.name}
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {mod.options?.map(opt => {
                          const isSelected = selectedModifiers[mod.id]?.label === opt.label;
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => setSelectedModifiers(prev => ({ ...prev, [mod.id]: opt }))}
                              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-all active:scale-95 ${
                                isSelected
                                  ? 'bg-[#DC2626] border-[#EF4444] text-white font-bold shadow'
                                  : 'bg-[#140E0A] border-[#3D2B21] text-[#D4C5B8] hover:border-[#F59E0B]/50'
                              }`}
                            >
                              {opt.label}{opt.extraPrice > 0 ? ` (+₹${opt.extraPrice})` : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Special Cooking Instruction */}
              <div className="mt-3">
                <label className="block text-[11px] font-bold text-[#D4C5B8] mb-1">
                  Special Kitchen Request (Optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g. Less spicy, Extra crispy, No onions..."
                  value={specialInstruction}
                  onChange={(e) => setSpecialInstruction(e.target.value)}
                  className="w-full bg-[#140E0A] border border-[#3D2B21] rounded-xl px-3 py-2 text-base sm:text-xs text-white placeholder-[#8A7B70] focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              {/* Confirm Button & Quantity */}
              <div className="mt-4 pt-3 border-t border-[#3D2B21]">
                {activeDishModal.available ? (
                  (() => {
                    const extra = Object.values(selectedModifiers).reduce((s, o) => s + (o?.extraPrice || 0), 0);
                    const unit = activeDishModal.price + extra;
                    return (
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-center bg-[#140E0A] border border-[#3D2B21] rounded-xl p-1">
                          <button
                            type="button"
                            onClick={() => setModalQty(q => Math.max(1, q - 1))}
                            className="w-8 h-8 rounded-lg bg-[#2E2018] text-white flex items-center justify-center active:scale-95"
                          >
                            <Minus className="w-3.5 h-3.5 text-[#F59E0B]" />
                          </button>
                          <span className="w-8 text-center font-mono font-bold text-sm text-white tabular-nums">{modalQty}</span>
                          <button
                            type="button"
                            onClick={() => setModalQty(q => q + 1)}
                            className="w-8 h-8 rounded-lg bg-[#2E2018] text-white flex items-center justify-center active:scale-95"
                          >
                            <Plus className="w-3.5 h-3.5 text-[#F59E0B]" />
                          </button>
                        </div>

                        <button
                          onClick={handleConfirmAddToCart}
                          className="flex-1 h-10 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white font-bold text-xs rounded-xl shadow-[0_2px_10px_rgba(220,38,38,0.4)] active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Add {modalQty > 1 ? `${modalQty}x ` : ''}to Order (₹{unit * modalQty})</span>
                        </button>
                      </div>
                    );
                  })()
                ) : (
                  <div className="w-full h-10 bg-red-950/60 border border-red-800/50 text-red-300 font-mono font-bold text-xs rounded-xl flex items-center justify-center">
                    Currently Sold Out in Kitchen
                  </div>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CART REVIEW DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 120, opacity: 0 }}
              className="bg-[#1C1410] border-t sm:border border-[#3D2B21] rounded-t-2xl sm:rounded-2xl max-w-md w-full p-5 max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-[#3D2B21] pb-3 mb-3">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#FFF8F0]">Review Order</h3>
                  <p className="text-[11px] text-[#8A7B70]">{activeTable.name} · Round {(tableBill.roundsCount || 0) + 1}</p>
                </div>
                <div className="flex items-center gap-2">
                  {cart.length > 0 && (
                    <button
                      onClick={() => { clearCart(); setIsCartOpen(false); }}
                      className="h-7 px-2 rounded-lg bg-[#2E2018] hover:bg-red-950 text-[#A8988B] hover:text-red-300 text-[10px] font-mono flex items-center gap-1 transition-colors"
                      title="Clear cart"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  )}
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-7 h-7 rounded-lg bg-[#2E2018] text-[#8A7B70] hover:text-white flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Out-of-stock warning inside cart */}
              {hasOutOfStockInCart && (
                <div className="mb-3 p-2.5 rounded-xl bg-red-950/70 border border-red-500/60 text-xs text-red-200 flex items-center justify-between gap-2">
                  <span>Some items in your cart just sold out in the kitchen. Please remove them to send your order.</span>
                </div>
              )}

              {/* Items in Cart */}
              <div className="space-y-2.5 my-3">
                {cart.map((item) => {
                  const isItemOut = outOfStockCartIds.has(item.id);
                  const modLabels = item.selectedModifiers
                    ? Object.values(item.selectedModifiers).map(o => o?.label).filter(Boolean).join(', ')
                    : '';
                  return (
                    <div
                      key={item.cartId || item.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                        isItemOut ? 'bg-red-950/30 border-red-600/60' : 'bg-[#140E0A] border-[#3D2B21]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#FFF8F0] truncate">{item.name}</span>
                          {isItemOut && (
                            <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-mono font-bold flex-shrink-0">
                              Sold Out
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-[#8A7B70] font-mono">₹{item.unitPrice} each</div>
                        {(modLabels || item.specialNote) && (
                          <div className="text-[10px] text-[#F59E0B] truncate mt-0.5">
                            {[modLabels, item.specialNote].filter(Boolean).join(' · ')}
                          </div>
                        )}
                      </div>

                      {isItemOut ? (
                        <button
                          onClick={() => updateCartQty(item.cartId || item.id, -item.qty)}
                          className="h-7 px-2.5 rounded-lg bg-red-700 hover:bg-red-600 text-white text-[11px] font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 bg-[#1C1410] rounded-lg border border-[#3D2B21] p-0.5">
                          <button
                            onClick={() => updateCartQty(item.cartId || item.id, -1)}
                            className="w-6 h-6 rounded bg-[#2E2018] text-white flex items-center justify-center active:scale-95"
                          >
                            <Minus className="w-3 h-3 text-[#F59E0B]" />
                          </button>
                          <span className="w-6 text-center font-mono font-bold text-xs text-white tabular-nums">{item.qty}</span>
                          <button
                            onClick={() => updateCartQty(item.cartId || item.id, 1)}
                            className="w-6 h-6 rounded bg-[#DC2626] text-white flex items-center justify-center active:scale-95"
                          >
                            <Plus className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      )}

                      <div className="text-xs font-mono font-bold text-[#F59E0B] w-14 text-right tabular-nums">
                        ₹{item.unitPrice * item.qty}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Kitchen Note */}
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Note for kitchen (e.g. serve hot, extra spicy)..."
                  value={chitNote}
                  onChange={(e) => setChitNote(e.target.value)}
                  className="w-full bg-[#140E0A] border border-[#3D2B21] rounded-xl px-3 py-2 text-base sm:text-xs text-white placeholder-[#8A7B70] focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              {/* Bill Breakdown */}
              <div className="mt-3 pt-3 border-t border-[#3D2B21] space-y-1 text-xs font-mono">
                <div className="flex justify-between text-[#8A7B70]">
                  <span>Cart Subtotal:</span>
                  <span className="text-[#D4C5B8] tabular-nums">₹{cartSubtotal}</span>
                </div>
                <div className="flex justify-between text-[#8A7B70]">
                  <span>GST (5%):</span>
                  <span className="text-[#D4C5B8] tabular-nums">₹{cartTax}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#FFF8F0] pt-1.5 border-t border-white/[0.08] mt-1">
                  <span>Cart Total:</span>
                  <span className="text-[#F59E0B] tabular-nums">₹{cartGrandTotal}</span>
                </div>
              </div>

              {/* Fire Button */}
              <div className="mt-4">
                <button
                  onClick={handleFireChit}
                  disabled={hasOutOfStockInCart || cart.length === 0}
                  className={`w-full h-11 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 ${
                    hasOutOfStockInCart || cart.length === 0
                      ? 'bg-[#2E2018] text-[#8A7B70] cursor-not-allowed border border-[#3D2B21]'
                      : 'bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white shadow-[0_4px_16px_rgba(220,38,38,0.4)] active:translate-y-0.5'
                  }`}
                >
                  <Flame className="w-4 h-4" />
                  <span>{hasOutOfStockInCart ? 'Remove Sold-Out Items First' : `Send Order to Kitchen (₹${cartGrandTotal})`}</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PAYMENT CONFIRMED CELEBRATION MODAL */}
      <AnimatePresence>
        {tableBill.status === 'paid' && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1C1410] border-2 border-[#4ADE80] rounded-2xl max-w-sm w-full p-6 shadow-2xl text-center space-y-4"
            >
              <div className="w-14 h-14 bg-[#4ADE80]/20 border-2 border-[#4ADE80] rounded-full mx-auto flex items-center justify-center text-[#4ADE80] shadow-[0_0_20px_rgba(74,222,128,0.35)]">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#4ADE80] font-bold">
                  Official Payment Verified
                </span>
                <h3 className="font-serif text-lg font-black text-[#FFF8F0] mt-1">
                  Payment Received!
                </h3>
                <p className="text-xs text-[#C4B5A8] mt-1">
                  Thank you for dining at Madhu Family Restaurant / Rayalaseema Ruchulu. We look forward to serving you again!
                </p>
              </div>

              {/* Paid Receipt Summary */}
              <div className="bg-[#120B07] p-3.5 rounded-xl border border-white/[0.08] text-xs font-mono text-left space-y-1.5">
                <div className="flex justify-between text-[#8A7B70] border-b border-white/[0.08] pb-1">
                  <span>Table Number:</span>
                  <span className="text-[#FFF8F0] font-bold">{activeTable.name}</span>
                </div>
                <div className="flex justify-between text-[#8A7B70]">
                  <span>Total Amount Paid:</span>
                  <span className="text-[#4ADE80] font-bold text-sm">₹{tableBill.grandTotal}</span>
                </div>
                <div className="flex justify-between text-[#8A7B70]">
                  <span>Payment Mode:</span>
                  <span className="text-[#FFF8F0]">{tableBill.paymentMethod || 'UPI / Cash'}</span>
                </div>
                <div className="flex justify-between text-[#8A7B70]">
                  <span>Status:</span>
                  <span className="text-[#4ADE80] font-bold">PAID IN FULL ✓</span>
                </div>
              </div>

              <button
                onClick={() => startNewTableSession(activeTableId)}
                className="w-full h-10 bg-[#4ADE80] hover:bg-[#22c55e] text-black font-bold text-xs rounded-xl transition-colors active:translate-y-0.5 shadow-lg flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Start New Dining Session</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
