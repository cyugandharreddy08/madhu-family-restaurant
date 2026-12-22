import React, { useState, useMemo } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { COURSES, ALLERGENS } from '../../data/restaurantData';
import { 
  Bell, 
  Coffee, 
  Wifi, 
  Search, 
  Clock, 
  ChevronRight, 
  X, 
  Plus, 
  Minus, 
  Check, 
  Copy, 
  Receipt, 
  Flame, 
  UtensilsCrossed,
  Info,
  CheckCircle2,
  Droplets,
  CreditCard,
  FileText,
  Sparkles
} from 'lucide-react';

export default function GuestMenuExperience({ isEmbedded = false }) {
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
    serviceQueue 
  } = useRestaurant();

  const [activeCourse, setActiveCourse] = useState('all');
  const [dietaryFilter, setDietaryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState('carte'); // 'carte' | 'live_chit' | 'concierge'

  // Dish Customizer Drawer
  const [activeDishModal, setActiveDishModal] = useState(null);
  const [selectedModifiers, setSelectedModifiers] = useState({});
  const [specialInstruction, setSpecialInstruction] = useState('');

  // Cart Drawer
  const [isChitBagOpen, setIsChitBagOpen] = useState(false);
  const [chitNote, setChitNote] = useState('');

  // Service Request Modal
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [serviceNotice, setServiceNotice] = useState(null);

  // WiFi Copied Feedback
  const [wifiCopied, setWifiCopied] = useState(false);

  // Bill split calculator
  const [splitCovers, setSplitCovers] = useState(4);

  const activeTable = tables.find(t => t.id === activeTableId) || { name: `Table ${activeTableId}`, zone: "Club Dining Hall" };
  const currentChit = chits.find(c => c.tableId === activeTableId && c.status !== 'completed');
  const activeTableServiceCall = serviceQueue.find(s => s.tableId === activeTableId);

  // Filtered dishes
  const filteredDishes = useMemo(() => {
    return menu.filter(dish => {
      const matchCourse = activeCourse === 'all' || dish.course === activeCourse;
      const matchDietary = dietaryFilter === 'ALL' || dish.dietary?.includes(dietaryFilter);
      const matchSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dish.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCourse && matchDietary && matchSearch;
    });
  }, [menu, activeCourse, dietaryFilter, searchQuery]);

  // Cart calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
  const tax = Math.round(subtotal * (establishment.taxRatePercent / 100));
  const serviceCharge = Math.round(subtotal * (establishment.serviceChargePercent / 100));
  const grandTotal = subtotal + tax + serviceCharge;
  const totalItemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const openModifierModal = (dish) => {
    setActiveDishModal(dish);
    const initialMods = {};
    dish.modifiers?.forEach(mod => {
      if (mod.options?.[0]) {
        initialMods[mod.id] = mod.options[0];
      }
    });
    setSelectedModifiers(initialMods);
    setSpecialInstruction('');
  };

  const handleConfirmAddToCart = () => {
    if (!activeDishModal) return;
    addToCart(activeDishModal, selectedModifiers, specialInstruction);
    setActiveDishModal(null);
  };

  const handleFireChit = () => {
    const chit = fireTableOrder(chitNote);
    if (chit) {
      setIsChitBagOpen(false);
      setActiveView('live_chit');
      triggerNotice("Order fired directly to the kitchen expediter");
    }
  };

  const handleServiceSelect = (callType, label) => {
    requestService(callType);
    setIsServiceModalOpen(false);
    triggerNotice(`${label} requested for ${activeTable.name}`);
  };

  const triggerNotice = (msg) => {
    setServiceNotice(msg);
    setTimeout(() => setServiceNotice(null), 3200);
  };

  const copyWifi = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(establishment.wifiSecret);
    }
    setWifiCopied(true);
    setTimeout(() => setWifiCopied(false), 2000);
  };

  return (
    <div className={`flex flex-col min-h-full bg-[#18110D] text-[#FFF8F0] relative ${isEmbedded ? 'w-full' : 'max-w-md mx-auto border-x border-[#3D2B21] shadow-2xl'}`}>
      
      {/* Toast Notification */}
      {serviceNotice && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#251A14] text-[#FFF8F0] border border-[#DC2626]/40 px-4 py-2.5 rounded-control shadow-xl flex items-center gap-2 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
          <span>{serviceNotice}</span>
        </div>
      )}

      {/* Header Bar */}
      <header className="sticky top-0 z-30 timber-slats border-b border-[#3D2B21] px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="font-telugu font-black text-xl text-[#DC2626] madhu-telugu-sign">
              మధు
            </span>
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="font-serif text-sm font-bold text-[#FFF8F0]">
                  {establishment.name}
                </h1>
              </div>
              <span className="text-[11px] text-[#D4C5B8] block">
                {activeTable.name} · {activeTable.zone}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Table Selector */}
            <select
              value={activeTableId}
              onChange={(e) => setActiveTableId(e.target.value)}
              className="bg-[#18110D] text-xs text-[#F59E0B] border border-[#3D2B21] rounded-control px-2 h-8 focus:outline-none focus:border-[#DC2626] font-mono"
              title="Switch demo table"
            >
              {tables.map(t => (
                <option key={t.id} value={t.id} className="bg-[#221812] text-white">{t.name}</option>
              ))}
            </select>

            {/* Attendant Call Trigger */}
            <button
              onClick={() => setIsServiceModalOpen(true)}
              className="w-8 h-8 rounded-control bg-[#2E2018] hover:bg-[#DC2626] text-[#FFF8F0] border border-[#3D2B21] flex items-center justify-center press-scale relative transition-colors"
              title="Call floor attendant"
              aria-label="Call floor attendant"
            >
              <Bell className="w-4 h-4 stroke-[1.5] text-[#AAA398]" />
              {activeTableServiceCall && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#E5484D] rounded-full" />
              )}
            </button>
          </div>
        </div>

        {/* Active Service Status Notice */}
        {activeTableServiceCall && (
          <div className="mt-2.5 px-3 py-1.5 bg-[#1D1A17] border border-white/[0.08] rounded-control flex items-center justify-between text-xs text-[#AAA398]">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A83B]" />
              <span className="text-[#EFE9DE]">{activeTableServiceCall.title}</span>
            </span>
            <span className="text-[11px] text-[#8A847A] font-mono">Attendant notified</span>
          </div>
        )}

        {/* 3 Experience Tabs (32px tall, 4px grid) */}
        <div className="flex items-center bg-[#1D1A17] p-1 rounded-control mt-3 border border-white/[0.08]">
          <button
            onClick={() => setActiveView('carte')}
            className={`flex-1 h-7 text-xs font-medium rounded-[6px] transition-colors ${
              activeView === 'carte' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
            }`}
          >
            Carte
          </button>
          <button
            onClick={() => setActiveView('live_chit')}
            className={`flex-1 h-7 text-xs font-medium rounded-[6px] transition-colors relative ${
              activeView === 'live_chit' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
            }`}
          >
            Active ticket
            {currentChit && (
              <span className="inline-block w-1.5 h-1.5 bg-[#4CC38A] rounded-full ml-1.5" />
            )}
          </button>
          <button
            onClick={() => setActiveView('concierge')}
            className={`flex-1 h-7 text-xs font-medium rounded-[6px] transition-colors ${
              activeView === 'concierge' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
            }`}
          >
            Concierge
          </button>
        </div>
      </header>

      {/* VIEW 1: CARTE */}
      {activeView === 'carte' && (
        <div className="flex-1 pb-28 px-4 pt-4 space-y-4">
          
          {/* Search Input */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-[#8A847A] absolute left-3 top-1/2 -translate-y-1/2 stroke-[1.5]" />
              <input
                type="text"
                placeholder="Search dosas, tiffins, curries or filter kaapi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1D1A17] border border-white/[0.08] rounded-control pl-9 pr-3 h-9 text-xs text-[#EFE9DE] placeholder-[#8A847A] focus:outline-none focus:border-[#C4823F]"
              />
            </div>

            {/* Dietary pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {[
                { code: 'ALL', label: 'All selections' },
                { code: 'VEG', label: 'Pure vegetarian' },
                { code: 'PURE_GHEE', label: 'Pure cow ghee' },
                { code: 'NON_VEG', label: 'Non-vegetarian' },
                { code: 'GLUTEN_FREE', label: 'Gluten-free' }
              ].map(opt => (
                <button
                  key={opt.code}
                  onClick={() => setDietaryFilter(opt.code)}
                  className={`h-7 px-2.5 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors ${
                    dietaryFilter === opt.code
                      ? 'bg-[#27231E] text-[#EFE9DE] border border-white/[0.12]'
                      : 'bg-[#1D1A17] text-[#8A847A] border border-white/[0.06] hover:text-[#EFE9DE]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Course Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-white/[0.08]">
            <button
              onClick={() => setActiveCourse('all')}
              className={`pb-2 text-xs font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeCourse === 'all'
                  ? 'border-[#C4823F] text-[#EFE9DE]'
                  : 'border-transparent text-[#8A847A] hover:text-[#EFE9DE]'
              }`}
            >
              Full carte ({menu.length})
            </button>
            {COURSES.map(course => (
              <button
                key={course.id}
                onClick={() => setActiveCourse(course.id)}
                className={`pb-2 text-xs font-medium border-b-2 whitespace-nowrap transition-colors ${
                  activeCourse === course.id
                    ? 'border-[#C4823F] text-[#EFE9DE]'
                    : 'border-transparent text-[#8A847A] hover:text-[#EFE9DE]'
                }`}
              >
                {course.short || course.label}
              </button>
            ))}
          </div>

          {/* Dishes List */}
          <div className="space-y-3">
            {filteredDishes.length === 0 ? (
              <div className="py-16 text-center text-[#8A847A]">
                <UtensilsCrossed className="w-6 h-6 mx-auto text-[#4D463D] mb-2 stroke-[1.5]" />
                <p className="text-xs">No culinary selections match your filter</p>
              </div>
            ) : (
              filteredDishes.map(dish => {
                const isOut = !dish.inStock;
                return (
                  <article
                    key={dish.id}
                    className={`bg-[#1D1A17] border border-white/[0.08] rounded-card p-4 transition-colors ${
                      isOut ? 'opacity-50' : 'hover:border-white/[0.14]'
                    }`}
                  >
                    <div className="flex gap-3.5">
                      {/* Dish Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          {/* Dietary indicator & Signature tag */}
                          <div className="flex items-center gap-2 mb-1.5">
                            {dish.dietary?.includes('VEG') ? (
                              <span className="w-2.5 h-2.5 rounded-full bg-[#4CC38A] inline-block" title="Vegetarian" />
                            ) : (
                              <span className="w-2.5 h-2.5 rounded-full bg-[#E5484D] inline-block" title="Non-vegetarian" />
                            )}

                            {dish.dietary?.includes('PURE_GHEE') && (
                              <span className="text-[10px] text-[#C4823F] font-medium border border-[#C4823F]/30 bg-[#C4823F]/10 px-1.5 py-0.2 rounded">
                                Pure Ghee
                              </span>
                            )}

                            {dish.isChefSignature && (
                              <span className="text-[11px] text-[#AAA398] font-medium border border-white/[0.08] px-1.5 py-0.2 rounded">
                                Madhu Heritage
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-sm font-medium text-[#EFE9DE] leading-snug">
                            {dish.name}
                          </h3>

                          <p className="text-xs text-[#AAA398] mt-1 leading-relaxed line-clamp-2 font-sans">
                            {dish.description}
                          </p>
                        </div>

                        {/* Pairing & Price */}
                        <div className="mt-3">
                          {dish.pairing && (
                            <p className="text-[11px] text-[#8A847A] flex items-center gap-1.5 mb-2 font-medium">
                              <Coffee className="w-3 h-3 text-[#C4823F] stroke-[1.5]" />
                              <span className="truncate">{dish.pairing}</span>
                            </p>
                          )}

                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-[#EFE9DE] tabular-nums font-mono">
                              ₹{dish.price}
                            </span>
                            <span className="text-xs text-[#8A847A] font-mono">
                              {dish.prepTimeMins}m griddle
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Image & Add Button */}
                      <div className="relative w-24 h-24 flex-shrink-0">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-cover rounded-control border border-white/[0.08]"
                          loading="lazy"
                        />

                        {isOut ? (
                          <div className="absolute inset-0 bg-[#12110F]/85 rounded-control flex items-center justify-center text-[10px] font-mono text-[#E5484D]">
                            86'd today
                          </div>
                        ) : (
                          <button
                            onClick={() => openModifierModal(dish)}
                            className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#27231E] hover:bg-[#C4823F] hover:text-[#12110F] text-[#EFE9DE] border border-white/[0.12] text-xs font-medium py-1 px-3 rounded-control shadow-sm flex items-center gap-1 transition-colors press-scale"
                          >
                            <span>Add</span>
                            <Plus className="w-3 h-3 stroke-[1.5]" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: ACTIVE TICKET (EXPEDITER STATUS) */}
      {activeView === 'live_chit' && (
        <div className="flex-1 pb-28 px-4 pt-4">
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-5">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
              <div>
                <span className="text-xs text-[#8A847A] font-mono">
                  Kitchen expediter ticket
                </span>
                <h3 className="font-serif text-base font-medium text-[#EFE9DE] mt-0.5">
                  {activeTable.name} order progression
                </h3>
              </div>

              {currentChit ? (
                <span className="px-2 py-1 rounded bg-[#27231E] border border-white/[0.08] text-[#EFE9DE] font-mono text-xs">
                  {currentChit.id}
                </span>
              ) : (
                <span className="text-xs text-[#8A847A] font-mono">No active ticket</span>
              )}
            </div>

            {currentChit ? (
              <div className="space-y-6">
                {/* 4 Linear Progression Steps */}
                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-white/[0.08]">
                  
                  {/* Step 1: Received */}
                  <div className="relative">
                    <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-[#4CC38A] text-black flex items-center justify-center text-[10px] font-bold">
                      <Check className="w-3 h-3 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-[#EFE9DE]">
                        Order received at tiffin counter
                      </h4>
                      <p className="text-xs text-[#8A847A] mt-0.5">Printed instantly at the dosa griddle and curry station</p>
                    </div>
                  </div>

                  {/* Step 2: In Fire */}
                  <div className="relative">
                    <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      ['in_fire', 'plated_pass', 'completed'].includes(currentChit.status)
                        ? 'bg-[#C4823F] text-[#12110F] font-bold'
                        : 'bg-[#27231E] text-[#8A847A]'
                    }`}>
                      <Flame className="w-3 h-3 stroke-[1.5]" />
                    </div>
                    <div>
                      <h4 className={`text-xs font-medium ${
                        currentChit.status === 'in_fire' ? 'text-[#C4823F]' : 'text-[#EFE9DE]'
                      }`}>
                        Cast-iron griddle & hearth fire
                      </h4>
                      <p className="text-xs text-[#8A847A] mt-0.5">Roasting in pure cow ghee · Curries simmering</p>
                      {currentChit.status === 'in_fire' && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-control bg-[#27231E] border border-white/[0.08] text-xs font-mono text-[#AAA398]">
                          <Clock className="w-3 h-3 stroke-[1.5]" />
                          <span>Estimated remaining: ~5-7 mins</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step 3: Plated on Pass */}
                  <div className="relative">
                    <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      ['plated_pass', 'completed'].includes(currentChit.status)
                        ? 'bg-[#EFE9DE] text-[#171513]'
                        : 'bg-[#27231E] text-[#8A847A]'
                    }`}>
                      <Bell className="w-3 h-3 stroke-[1.5]" />
                    </div>
                    <div>
                      <h4 className={`text-xs font-medium ${
                        currentChit.status === 'plated_pass' ? 'text-[#EFE9DE]' : 'text-[#8A847A]'
                      }`}>
                        Plated at pass station
                      </h4>
                      <p className="text-xs text-[#8A847A] mt-0.5">Hot sambar ladled · Floor attendant en route to {activeTable.name}</p>
                      {currentChit.status === 'plated_pass' && (
                        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-control bg-[#27231E] border border-white/[0.08] text-xs text-[#EFE9DE]">
                          <span>Serving at your table now</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Step 4: Served */}
                  <div className="relative">
                    <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      currentChit.status === 'completed'
                        ? 'bg-[#4CC38A] text-black'
                        : 'bg-[#27231E] text-[#8A847A]'
                    }`}>
                      <Check className="w-3 h-3 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className={`text-xs font-medium ${
                        currentChit.status === 'completed' ? 'text-[#4CC38A]' : 'text-[#8A847A]'
                      }`}>
                        Courses served
                      </h4>
                      <p className="text-xs text-[#8A847A] mt-0.5">Enjoy your meal · Summon attendant for refills anytime</p>
                    </div>
                  </div>

                </div>

                {/* Items in Active Ticket */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <h5 className="text-xs text-[#8A847A] font-mono mb-2">
                    Ticket items
                  </h5>
                  <div className="space-y-2 text-xs">
                    {currentChit.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-[#AAA398]">
                        <span>
                          <span className="font-mono text-[#EFE9DE]">{item.qty}x</span> {item.name}
                        </span>
                        <span className="font-mono tabular-nums">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                    <div className="flex justify-between items-center text-sm font-medium text-[#EFE9DE] pt-2 border-t border-white/[0.08] font-mono tabular-nums">
                      <span>Total ticket</span>
                      <span>₹{currentChit.total}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-[#8A847A]">
                <UtensilsCrossed className="w-6 h-6 mx-auto text-[#4D463D] mb-2 stroke-[1.5]" />
                <p className="text-xs">No active tiffin tickets fired yet</p>
                <button
                  onClick={() => setActiveView('carte')}
                  className="mt-3 px-4 h-8 bg-[#27231E] hover:bg-[#C4823F] hover:text-[#12110F] text-[#EFE9DE] text-xs font-medium rounded-control border border-white/[0.08] transition-colors press-scale"
                >
                  Explore carte
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 3: GUEST CONCIERGE & BILL SPLITTER */}
      {activeView === 'concierge' && (
        <div className="flex-1 pb-28 px-4 pt-4 space-y-4">
          
          {/* Guest High-Speed Fiber WiFi */}
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-control bg-[#27231E] border border-white/[0.08] flex items-center justify-center text-[#EFE9DE]">
                <Wifi className="w-4 h-4 stroke-[1.5]" />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-mono text-[#8A847A]">
                  Guest fiber network
                </span>
                <h4 className="font-medium text-xs text-[#EFE9DE]">{establishment.wifiSsid}</h4>
              </div>
              <button
                onClick={copyWifi}
                className="h-8 px-3 rounded-control bg-[#27231E] hover:bg-[#342F29] text-xs font-medium text-[#EFE9DE] border border-white/[0.08] flex items-center gap-1.5 press-scale transition-colors"
              >
                {wifiCopied ? <Check className="w-3.5 h-3.5 text-[#4CC38A]" /> : <Copy className="w-3.5 h-3.5 stroke-[1.5]" />}
                <span>{wifiCopied ? 'Copied' : 'Key'}</span>
              </button>
            </div>
            <div className="mt-2.5 pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#8A847A]">
              <span>Key: <code className="text-[#EFE9DE] font-mono bg-[#171513] px-1.5 py-0.5 rounded border border-white/[0.06]">{establishment.wifiSecret}</code></span>
              <span className="text-[#4CC38A] font-mono text-[11px]">Online</span>
            </div>
          </div>

          {/* Table Bill Splitter Tool */}
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-[#AAA398] stroke-[1.5]" />
                <h4 className="text-xs font-medium text-[#EFE9DE]">Family bill distribution</h4>
              </div>
              <span className="text-xs text-[#8A847A] font-mono">Even split</span>
            </div>

            <div className="bg-[#171513] p-3 rounded-control border border-white/[0.08] mb-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-[#AAA398]">Dining members:</span>
                <div className="flex items-center gap-2 bg-[#1D1A17] px-2 py-1 rounded-control border border-white/[0.08]">
                  <button
                    onClick={() => setSplitCovers(Math.max(1, splitCovers - 1))}
                    className="text-[#8A847A] hover:text-[#EFE9DE]"
                    aria-label="Decrease covers"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-xs font-medium text-[#EFE9DE] w-4 text-center tabular-nums">{splitCovers}</span>
                  <button
                    onClick={() => setSplitCovers(splitCovers + 1)}
                    className="text-[#8A847A] hover:text-[#EFE9DE]"
                    aria-label="Increase covers"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {currentChit ? (
                <div className="pt-2 border-t border-white/[0.06] flex justify-between items-center text-xs">
                  <span className="text-[#AAA398]">Share per person:</span>
                  <span className="font-mono text-xs font-medium text-[#EFE9DE] tabular-nums">
                    ₹{Math.ceil(currentChit.total / splitCovers)} <span className="text-[#8A847A] text-[10px]">incl. tax</span>
                  </span>
                </div>
              ) : (
                <p className="text-[11px] text-[#8A847A] pt-1">
                  Active bill will compute once order is fired
                </p>
              )}
            </div>
          </div>

          {/* Heritage Tea & Coffee Pairing Note */}
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4 text-xs text-[#AAA398]">
            <span className="text-[11px] font-mono text-[#8A847A]">
              Proprietor's heritage note
            </span>
            <p className="mt-1.5 text-[#EFE9DE] leading-relaxed font-serif text-xs">
              "We recommend beginning your meal with the Steamed Button Idlis in Gunpowder Ghee, savoring the Golden Ghee Paper Roast Dosa hot off the griddle, and concluding with a frothy brass tumbler of Kumbakonam Degree Filter Kaapi."
            </p>
            <span className="block mt-2 text-[11px] text-[#8A847A]">K. R. Madhusudhan · Second-Generation Proprietor</span>
          </div>

        </div>
      )}

      {/* Floating Bottom Chit Bag */}
      {cart.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-40">
          <div className="bg-[#1D1A17] text-[#EFE9DE] rounded-card p-3 border border-white/[0.12] shadow-2xl flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-[#EFE9DE] flex items-center gap-2">
                <span className="w-4 h-4 bg-[#C4823F] text-[#12110F] rounded-full flex items-center justify-center font-mono text-[10px] font-bold">
                  {totalItemCount}
                </span>
                <span>{totalItemCount === 1 ? 'Dish selected' : 'Dishes selected'}</span>
              </div>
              <div className="text-sm font-mono font-medium text-[#EFE9DE] tabular-nums mt-0.5">
                ₹{grandTotal} <span className="text-[11px] text-[#8A847A] font-normal">(incl. tax)</span>
              </div>
            </div>

            <button
              onClick={() => setIsChitBagOpen(true)}
              className="h-8 px-3.5 bg-[#EFE9DE] hover:bg-white text-[#171513] text-xs font-medium rounded-control flex items-center gap-1.5 transition-colors press-scale"
            >
              <span>Review order</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      )}

      {/* Dish Modifier Drawer Modal */}
      {activeDishModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#1D1A17] border-t sm:border border-white/[0.12] rounded-t-panel sm:rounded-panel w-full max-w-md p-5 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-start border-b border-white/[0.08] pb-3">
              <div>
                <span className="text-[11px] font-mono text-[#8A847A]">
                  Course customization
                </span>
                <h3 className="font-serif font-medium text-base text-[#EFE9DE] mt-0.5">
                  {activeDishModal.name}
                </h3>
                <span className="text-xs font-mono text-[#EFE9DE] tabular-nums">
                  ₹{activeDishModal.price}
                </span>
              </div>
              <button
                onClick={() => setActiveDishModal(null)}
                className="w-7 h-7 rounded-control bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modifiers List */}
            <div className="mt-4 space-y-4 text-xs">
              {activeDishModal.modifiers?.map(mod => (
                <div key={mod.id}>
                  <h4 className="font-medium text-[#EFE9DE] mb-2">{mod.name}</h4>
                  <div className="space-y-1.5">
                    {mod.options.map((opt, i) => {
                      const isSelected = selectedModifiers[mod.id]?.label === opt.label;
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedModifiers({ ...selectedModifiers, [mod.id]: opt })}
                          className={`w-full p-2.5 rounded-control border text-left flex justify-between items-center transition-colors ${
                            isSelected
                              ? 'bg-[#27231E] border-[#C4823F] text-[#EFE9DE]'
                              : 'bg-[#171513] border-white/[0.08] text-[#8A847A] hover:text-[#EFE9DE]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {opt.extraPrice > 0 && <span className="font-mono text-[#EFE9DE] tabular-nums">+₹{opt.extraPrice}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Culinary note */}
              <div>
                <label className="text-xs text-[#8A847A] font-medium block mb-1">
                  Preparation note for kitchen
                </label>
                <input
                  type="text"
                  placeholder="e.g. Extra crisp crust, mild spice, less ghee..."
                  value={specialInstruction}
                  onChange={(e) => setSpecialInstruction(e.target.value)}
                  className="w-full bg-[#171513] border border-white/[0.08] rounded-control px-3 h-9 text-xs text-[#EFE9DE] placeholder-[#8A847A] focus:outline-none focus:border-[#C4823F]"
                />
              </div>
            </div>

            <button
              onClick={handleConfirmAddToCart}
              className="mt-5 w-full h-10 bg-[#C4823F] hover:bg-[#D6934E] text-[#12110F] font-medium text-xs rounded-control transition-colors press-scale"
            >
              Add to table order
            </button>
          </div>
        </div>
      )}

      {/* Chit Bag Drawer Modal */}
      {isChitBagOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#1D1A17] border-t sm:border border-white/[0.12] rounded-t-panel sm:rounded-panel w-full max-w-md p-5 max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-white/[0.08] pb-3">
              <div>
                <span className="text-[11px] font-mono text-[#8A847A]">
                  Tiffin & kitchen expediter
                </span>
                <h3 className="font-serif font-medium text-base text-[#EFE9DE]">Review table order</h3>
              </div>
              <button
                onClick={() => setIsChitBagOpen(false)}
                className="w-7 h-7 rounded-control bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {cart.map(item => (
                <div key={item.cartId} className="bg-[#171513] p-3 rounded-control border border-white/[0.08] flex justify-between items-center">
                  <div className="flex-1 pr-2">
                    <h5 className="font-medium text-xs text-[#EFE9DE]">{item.name}</h5>
                    {item.specialNote && (
                      <p className="text-[11px] text-[#AAA398] mt-0.5">"{item.specialNote}"</p>
                    )}
                    <span className="font-mono text-xs text-[#8A847A] mt-0.5 block tabular-nums">
                      ₹{item.unitPrice * item.qty}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 bg-[#1D1A17] px-2 py-1 rounded-control border border-white/[0.08]">
                    <button
                      onClick={() => updateCartQty(item.cartId, -1)}
                      className="text-[#8A847A] hover:text-[#EFE9DE]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-medium text-[#EFE9DE] w-4 text-center tabular-nums">{item.qty}</span>
                    <button
                      onClick={() => updateCartQty(item.cartId, 1)}
                      className="text-[#8A847A] hover:text-[#EFE9DE]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Special instruction */}
              <div className="pt-2">
                <label className="text-xs text-[#8A847A] font-medium block mb-1">
                  Table timing note for expediter
                </label>
                <input
                  type="text"
                  placeholder="e.g. Serve filter kaapi after the meal, extra chutney..."
                  value={chitNote}
                  onChange={(e) => setChitNote(e.target.value)}
                  className="w-full bg-[#171513] border border-white/[0.08] rounded-control px-3 h-9 text-xs text-[#EFE9DE] placeholder-[#8A847A] focus:outline-none focus:border-[#C4823F]"
                />
              </div>

              {/* Breakdown */}
              <div className="bg-[#171513] p-3 rounded-control border border-white/[0.08] space-y-1.5 text-xs text-[#8A847A] font-mono tabular-nums">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST ({establishment.taxRatePercent}%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between">
                  <span>Staff welfare charge ({establishment.serviceChargePercent}%)</span>
                  <span>₹{serviceCharge}</span>
                </div>
                <div className="flex justify-between font-medium text-xs text-[#EFE9DE] pt-2 border-t border-white/[0.08]">
                  <span>Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleFireChit}
              className="mt-3 w-full h-10 bg-[#C4823F] hover:bg-[#D6934E] text-[#12110F] font-medium text-xs rounded-control flex items-center justify-center gap-2 press-scale transition-colors"
            >
              <Flame className="w-4 h-4 stroke-[1.5]" />
              <span>Fire order to kitchen</span>
            </button>
          </div>
        </div>
      )}

      {/* Attendant Summon Modal */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1D1A17] border border-white/[0.12] rounded-panel w-full max-w-sm p-5">
            <div className="flex justify-between items-center mb-3 border-b border-white/[0.08] pb-2.5">
              <div>
                <span className="text-[11px] font-mono text-[#8A847A]">
                  Floor service
                </span>
                <h3 className="font-serif text-sm font-medium text-[#EFE9DE]">
                  Call table attendant
                </h3>
              </div>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="w-7 h-7 rounded-control bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <button
                onClick={() => handleServiceSelect('sambar_refill', 'Sambar & chutney refill')}
                className="w-full p-2.5 bg-[#171513] hover:bg-[#27231E] border border-white/[0.08] rounded-control text-left text-[#EFE9DE] flex items-center gap-3 transition-colors press-scale"
              >
                <Flame className="w-4 h-4 text-[#C4823F] stroke-[1.5]" />
                <div className="flex-1">
                  <div className="font-medium">Steaming sambar & chutney refill</div>
                  <div className="text-[11px] text-[#8A847A]">Hot drumstick sambar & fresh coconut chutney</div>
                </div>
              </button>

              <button
                onClick={() => handleServiceSelect('filter_kaapi', 'Filter kaapi round')}
                className="w-full p-2.5 bg-[#171513] hover:bg-[#27231E] border border-white/[0.08] rounded-control text-left text-[#EFE9DE] flex items-center gap-3 transition-colors press-scale"
              >
                <Coffee className="w-4 h-4 text-[#C4823F] stroke-[1.5]" />
                <div className="flex-1">
                  <div className="font-medium">Degree filter kaapi round</div>
                  <div className="text-[11px] text-[#8A847A]">Frothy hot kaapi in traditional brass davarah</div>
                </div>
              </button>

              <button
                onClick={() => handleServiceSelect('extra_cutlery', 'Banana leaves & flatware')}
                className="w-full p-2.5 bg-[#171513] hover:bg-[#27231E] border border-white/[0.08] rounded-control text-left text-[#EFE9DE] flex items-center gap-3 transition-colors press-scale"
              >
                <UtensilsCrossed className="w-4 h-4 text-[#8A847A] stroke-[1.5]" />
                <div className="flex-1">
                  <div className="font-medium">Fresh banana leaves & flatware</div>
                  <div className="text-[11px] text-[#8A847A]">Extra plates, spoons and napkins for sharing</div>
                </div>
              </button>

              <button
                onClick={() => handleServiceSelect('water_carafe', 'Water carafe')}
                className="w-full p-2.5 bg-[#171513] hover:bg-[#27231E] border border-white/[0.08] rounded-control text-left text-[#EFE9DE] flex items-center gap-3 transition-colors press-scale"
              >
                <Droplets className="w-4 h-4 text-[#8A847A] stroke-[1.5]" />
                <div className="flex-1">
                  <div className="font-medium">Water carafe refill</div>
                  <div className="text-[11px] text-[#8A847A]">Chilled or room-temperature filtered water</div>
                </div>
              </button>

              <button
                onClick={() => handleServiceSelect('bill_settlement', 'Bill settlement')}
                className="w-full p-2.5 bg-[#171513] hover:bg-[#27231E] border border-white/[0.08] rounded-control text-left text-[#EFE9DE] flex items-center gap-3 transition-colors press-scale"
              >
                <CreditCard className="w-4 h-4 text-[#8A847A] stroke-[1.5]" />
                <div className="flex-1">
                  <div className="font-medium">Table check settlement</div>
                  <div className="text-[11px] text-[#8A847A]">UPI QR code check or card machine brought to table</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
