import React, { useState, useEffect, useMemo } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { 
  Flame, 
  Clock, 
  Volume2, 
  VolumeX, 
  Check, 
  AlertCircle, 
  CheckCircle2, 
  UtensilsCrossed,
  Edit3,
  Trash2,
  Plus,
  Minus,
  Ban,
  X,
  Search,
  CheckCheck
} from 'lucide-react';

export default function KitchenExpediterSystem({ isEmbedded = false }) {
  const { 
    chits, 
    advanceChitStage, 
    soundEnabled, 
    setSoundEnabled,
    establishment,
    menu,
    getTableBillDetails,
    confirmPaymentDone,
    updateChitOrder,
    removeChitItem,
    addDishToChit,
    markChitItemOutOfStock
  } = useRestaurant();

  const [activeStageFilter, setActiveStageFilter] = useState('active'); // 'active' | 'in_fire' | 'plated_pass' | 'all'
  const [clockTick, setClockTick] = useState(Date.now());

  // Edit Chit Modal State
  const [editingChit, setEditingChit] = useState(null);
  const [editItems, setEditItems] = useState([]);
  const [editNotes, setEditNotes] = useState('');
  const [addDishSearch, setAddDishSearch] = useState('');
  const [selectedDishToAdd, setSelectedDishToAdd] = useState(null);
  const [addDishQty, setAddDishQty] = useState(1);

  // 86 Out of Stock Confirmation State
  const [stockConfirmItem, setStockConfirmItem] = useState(null);

  // Live timer update every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => setClockTick(Date.now()), 2000);
    return () => clearInterval(timer);
  }, []);

  const filteredChits = chits.filter(c => {
    if (activeStageFilter === 'active') return ['received', 'in_fire', 'plated_pass'].includes(c.status);
    if (activeStageFilter === 'in_fire') return ['received', 'in_fire'].includes(c.status);
    if (activeStageFilter === 'plated_pass') return c.status === 'plated_pass';
    return true; // all
  });

  const getPacingTimer = (firedAt) => {
    const elapsedSeconds = Math.max(0, Math.floor((clockTick - firedAt) / 1000));
    const mins = Math.floor(elapsedSeconds / 60);
    const secs = elapsedSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const getTicketStatusInfo = (firedAt, status) => {
    if (status === 'plated_pass') {
      return {
        badgeText: 'Ready to Serve',
        badgeClass: 'bg-[#4ADE80] text-black font-bold',
        cardBorder: 'border-[#4ADE80]/60 shadow-[0_0_15px_rgba(74,222,128,0.15)]',
      };
    }
    const mins = (clockTick - firedAt) / (1000 * 60);
    if (mins > 10) {
      return {
        badgeText: 'Urgent (10m+)',
        badgeClass: 'bg-[#DC2626] text-white font-bold animate-pulse',
        cardBorder: 'border-[#DC2626]/80 shadow-[0_0_15px_rgba(220,38,38,0.2)]',
      };
    }
    if (status === 'in_fire') {
      return {
        badgeText: 'Cooking in Kitchen',
        badgeClass: 'bg-[#F59E0B] text-black font-bold',
        cardBorder: 'border-[#F59E0B]/50',
      };
    }
    return {
      badgeText: 'New Order',
      badgeClass: 'bg-[#DC2626] text-white font-bold',
      cardBorder: 'border-[#DC2626]/40',
    };
  };

  // Open Edit Modal for a Chit
  const openEditModal = (chit) => {
    setEditingChit(chit);
    setEditItems(chit.items ? chit.items.map(it => ({ ...it })) : []);
    setEditNotes(chit.specialInstructions || '');
    setAddDishSearch('');
    setSelectedDishToAdd(null);
    setAddDishQty(1);
  };

  // Handle Qty change in edit modal
  const handleEditItemQty = (index, delta) => {
    setEditItems(prev => {
      const copy = [...prev];
      const target = copy[index];
      const newQty = target.qty + delta;
      if (newQty <= 0) {
        return copy.filter((_, idx) => idx !== index);
      }
      copy[index] = { ...target, qty: newQty };
      return copy;
    });
  };

  // Remove item from edit list
  const handleRemoveEditItem = (index) => {
    setEditItems(prev => prev.filter((_, idx) => idx !== index));
  };

  // Add extra dish inside edit modal
  const handleAddDishToEditList = () => {
    if (!selectedDishToAdd) return;
    setEditItems(prev => {
      const existingIdx = prev.findIndex(it => it.id === selectedDishToAdd.id);
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].qty += addDishQty;
        return copy;
      }
      return [
        ...prev,
        {
          id: selectedDishToAdd.id,
          name: selectedDishToAdd.name,
          qty: addDishQty,
          price: selectedDishToAdd.price,
          notes: ''
        }
      ];
    });
    setSelectedDishToAdd(null);
    setAddDishQty(1);
    setAddDishSearch('');
  };

  // Save changes to chit & table session
  const handleSaveChitChanges = () => {
    if (!editingChit) return;
    updateChitOrder(editingChit.id, editItems, editNotes);
    setEditingChit(null);
  };

  // Candidate dishes for adding in edit modal
  const availableDishesToAdd = useMemo(() => {
    if (!addDishSearch.trim()) return [];
    return menu.filter(d => 
      d.available && 
      (d.name.toLowerCase().includes(addDishSearch.toLowerCase()) || 
       d.course.toLowerCase().includes(addDishSearch.toLowerCase()))
    ).slice(0, 6);
  }, [menu, addDishSearch]);

  // Compute live subtotal inside edit modal
  const editSubtotal = editItems.reduce((sum, it) => sum + (it.price * it.qty), 0);
  const editTax = Math.round(editSubtotal * ((establishment.taxRatePercent || 5) / 100));
  const editTotal = editSubtotal + editTax;

  // Execute Stock Over (86'd)
  const confirmStockOverAction = (removeFromTicket = true) => {
    if (!stockConfirmItem) return;
    const { chitId, dishId, dishName } = stockConfirmItem;

    if (removeFromTicket && chitId) {
      markChitItemOutOfStock(chitId, dishId, dishName);
    } else {
      markChitItemOutOfStock(null, dishId, dishName);
    }

    setStockConfirmItem(null);
    if (editingChit && editingChit.id === chitId) {
      setEditItems(prev => prev.filter(it => it.id !== dishId && it.name !== dishName));
    }
  };

  return (
    <div className={`bg-[#171513] text-[#EFE9DE] flex flex-col font-sans ${isEmbedded ? 'h-full' : 'min-h-[calc(100vh-56px)]'}`}>
      
      {/* Expediter Header */}
      <header className="bg-[#12110F] border-b border-white/[0.08] px-4 sm:px-6 py-2.5 min-h-[56px] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-control bg-[#1D1A17] border border-white/[0.08] flex items-center justify-center text-[#EFE9DE]">
            <Flame className="w-4 h-4 stroke-[1.5] text-[#DC2626]" />
          </div>
          <div className="flex items-baseline gap-2">
            <h1 className="font-serif text-sm font-medium text-[#EFE9DE]">
              Live Kitchen Display System (KDS)
            </h1>
            <span className="text-xs text-[#8A847A] hidden sm:inline">
              Real-time orders with cook timers, ticket editing & 1-tap stock over (86)
            </span>
          </div>
        </div>

        {/* Filter Controls (32px tall, 4px grid) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-[#1D1A17] p-1 rounded-control border border-white/[0.08] text-xs">
            <button
              onClick={() => setActiveStageFilter('active')}
              className={`h-7 px-3 rounded-[6px] font-medium transition-colors ${
                activeStageFilter === 'active' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
              }`}
            >
              Active ({chits.filter(c => ['received', 'in_fire', 'plated_pass'].includes(c.status)).length})
            </button>
            <button
              onClick={() => setActiveStageFilter('in_fire')}
              className={`h-7 px-3 rounded-[6px] font-medium transition-colors ${
                activeStageFilter === 'in_fire' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
              }`}
            >
              Cooking ({chits.filter(c => ['received', 'in_fire'].includes(c.status)).length})
            </button>
            <button
              onClick={() => setActiveStageFilter('plated_pass')}
              className={`h-7 px-3 rounded-[6px] font-medium transition-colors ${
                activeStageFilter === 'plated_pass' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
              }`}
            >
              Ready to Serve ({chits.filter(c => c.status === 'plated_pass').length})
            </button>
          </div>

          {!isEmbedded && (
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="w-8 h-8 rounded-control bg-[#1D1A17] hover:bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] border border-white/[0.08] flex items-center justify-center transition-colors"
              title={soundEnabled ? "Audio Bell Active" : "Audio Bell Muted"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#4ADE80]" /> : <VolumeX className="w-4 h-4 text-[#8A847A]" />}
            </button>
          )}
        </div>
      </header>

      {/* Main Ticket Workspace */}
      <main className="flex-1 p-6 overflow-y-auto">
        {filteredChits.length === 0 ? (
          <div className="h-80 flex flex-col items-center justify-center text-center text-[#8A847A]">
            <UtensilsCrossed className="w-8 h-8 text-[#342F29] mb-3 stroke-[1.5]" />
            <h3 className="font-serif text-sm font-medium text-[#EFE9DE]">All kitchen orders cleared</h3>
            <p className="text-xs max-w-sm mt-1 text-[#8A847A]">
              No pending orders. When customers at Tables 1 to 6 place food orders, tickets appear and chime here in real-time.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredChits.map(chit => {
              const statusInfo = getTicketStatusInfo(chit.firedAt, chit.status);
              const timerStr = getPacingTimer(chit.firedAt);
              const isReceived = chit.status === 'received';
              const isInFire = chit.status === 'in_fire';
              const isPlated = chit.status === 'plated_pass';

              return (
                <div
                  key={chit.id}
                  className={`bg-[#1D1A17] border rounded-card p-4 flex flex-col justify-between transition-colors ${statusInfo.cardBorder}`}
                >
                  {/* Chit Header */}
                  <div>
                    <div className="flex justify-between items-start border-b border-white/[0.08] pb-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-serif font-bold text-base text-[#FFF8F0]">{chit.tableName}</span>
                          <span className="font-mono text-xs text-[#8A847A] bg-[#171513] px-1.5 py-0.5 rounded border border-white/[0.06]">
                            {chit.id}
                          </span>
                        </div>
                        <span className="text-xs text-[#AAA398] block mt-0.5">
                          {chit.zone} · {chit.covers} Guests · {chit.coursePhase || 'Round 1'}
                        </span>
                      </div>

                      {/* Ticket Timer & Edit Order Trigger */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(chit)}
                          className="h-6 px-2 bg-[#27231E] hover:bg-[#342F29] text-[#F59E0B] border border-[#F59E0B]/30 hover:border-[#F59E0B] rounded text-[11px] font-mono flex items-center gap-1 transition-colors"
                          title="Edit items, change quantities or add dishes"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>

                        <div className="px-2 py-0.5 rounded bg-[#171513] border border-white/[0.08] text-xs font-mono tabular-nums text-[#EFE9DE] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#8A847A]" />
                          <span>{timerStr}</span>
                        </div>
                      </div>
                    </div>

                    {/* Dietary Warning Banner */}
                    {chit.allergens?.length > 0 && (
                      <div className="mb-3 px-3 py-1.5 rounded-control bg-[#171513] border border-[#DC2626]/30 text-[#EF4444] text-xs font-mono flex items-center gap-2">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Kitchen tags: {chit.allergens.join(', ')}</span>
                      </div>
                    )}

                    {/* Customer Cooking Note */}
                    {chit.specialInstructions && (
                      <div className="mb-3 px-3 py-1.5 rounded-control bg-[#171513] border border-[#F59E0B]/30 text-xs text-[#F59E0B] font-mono">
                        Guest Note: "{chit.specialInstructions}"
                      </div>
                    )}

                    {/* Table Bill Settlement Banner if Requested */}
                    {(() => {
                      const tableBill = getTableBillDetails(chit.tableId);
                      if (tableBill.status === 'bill_requested') {
                        return (
                          <div className="mb-3 px-3 py-2 rounded-control bg-[#F59E0B]/20 border border-[#F59E0B] text-xs font-mono flex items-center justify-between gap-2 shadow">
                            <span className="text-[#F59E0B] font-bold">Bill Requested: ₹{tableBill.grandTotal}</span>
                            <button
                              onClick={() => confirmPaymentDone(chit.tableId)}
                              className="px-2.5 py-1 bg-[#4ADE80] hover:bg-[#22c55e] text-black font-bold text-[11px] rounded shadow transition-colors"
                            >
                              Payment Done
                            </button>
                          </div>
                        );
                      }
                      return null;
                    })()}

                    {/* Dish Items with Quick Stock-Over (86) Button */}
                    <div className="space-y-2 my-2">
                      {chit.items.map((item, idx) => (
                        <div key={idx} className="bg-[#171513] p-2.5 rounded-control border border-white/[0.06] flex items-center justify-between gap-2 group">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="font-mono text-xs font-bold text-black bg-[#EFE9DE] px-2 py-0.5 rounded tabular-nums flex-shrink-0">
                              {item.qty}x
                            </span>
                            <div className="min-w-0">
                              <h4 className="font-serif text-xs font-bold text-[#FFF8F0] truncate">{item.name}</h4>
                              {item.notes && (
                                <p className="text-[11px] text-[#F59E0B] mt-0.5 font-sans truncate">
                                  {item.notes}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="font-mono text-xs text-[#8A847A] tabular-nums">
                              ₹{item.price * item.qty}
                            </span>
                            {/* Quick 86 Stock Over Button */}
                            <button
                              onClick={() => setStockConfirmItem({
                                chitId: chit.id,
                                dishId: item.id,
                                dishName: item.name,
                                price: item.price,
                                qty: item.qty,
                                tableName: chit.tableName
                              })}
                              className="px-1.5 py-0.5 rounded bg-red-950/60 hover:bg-red-800 text-red-300 text-[10px] font-mono border border-red-800/40 transition-colors"
                              title="Say Stock is Over (86) for this item"
                            >
                              86 Out
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Ticket Total Line */}
                    <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-white/[0.06] text-[#AAA398]">
                      <span>Ticket Total (incl. GST)</span>
                      <span className="text-[#F59E0B] font-bold tabular-nums">₹{chit.total}</span>
                    </div>
                  </div>

                  {/* Stage Action Footer */}
                  <div className="pt-3 border-t border-white/[0.08] mt-3">
                    {isReceived && (
                      <button
                        onClick={() => advanceChitStage(chit.id, 'in_fire')}
                        className="w-full h-10 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs rounded-control transition-colors press-scale flex items-center justify-center gap-2 shadow-md"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Start Cooking</span>
                      </button>
                    )}

                    {isInFire && (
                      <button
                        onClick={() => advanceChitStage(chit.id, 'plated_pass')}
                        className="w-full h-10 bg-[#4ADE80] hover:bg-[#22c55e] text-black font-bold text-xs rounded-control transition-colors press-scale flex items-center justify-center gap-2 shadow-md"
                      >
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Food Ready · Notify Waiter</span>
                      </button>
                    )}

                    {isPlated && (
                      <div className="flex gap-2">
                        <div className="flex-1 h-10 px-3 bg-[#171513] border border-[#4ADE80]/40 rounded-control text-xs font-medium text-[#4ADE80] flex items-center justify-center gap-1.5 font-mono">
                          <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                          <span>Ready for Table</span>
                        </div>
                        <button
                          onClick={() => advanceChitStage(chit.id, 'completed')}
                          className="h-10 px-4 bg-[#27231E] hover:bg-[#FFF8F0] hover:text-black text-[#EFE9DE] text-xs font-bold rounded-control transition-colors press-scale border border-white/[0.12]"
                          title="Click once waiter delivers food to the table"
                        >
                          Mark Delivered
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* MODAL 1: OWNER EDIT ORDER MODAL */}
      {editingChit && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1C1410] border border-[#3D2B21] rounded-2xl max-w-lg w-full p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-center border-b border-[#3D2B21] pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#F59E0B]">Proprietor / Kitchen Editor</span>
                <h3 className="font-serif text-base font-bold text-[#FFF8F0]">
                  Edit Order · {editingChit.tableName} ({editingChit.id})
                </h3>
              </div>
              <button
                onClick={() => setEditingChit(null)}
                className="w-7 h-7 rounded-lg bg-[#2E2018] text-[#8A7B70] hover:text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Existing Items List with Steppers & Delete */}
            <div className="space-y-2 mb-4">
              <label className="block text-xs font-bold text-[#D4C5B8] uppercase font-mono">Current Dishes:</label>
              {editItems.length === 0 ? (
                <p className="text-xs text-red-400 italic">No dishes in this ticket. Add items below or save to clear.</p>
              ) : (
                editItems.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#140E0A] border border-[#3D2B21] flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#FFF8F0] truncate">{item.name}</div>
                      <div className="text-[10px] text-[#8A7B70] font-mono">₹{item.price} each</div>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center gap-1 bg-[#1C1410] rounded-lg border border-[#3D2B21] p-0.5">
                      <button
                        onClick={() => handleEditItemQty(idx, -1)}
                        className="w-6 h-6 rounded bg-[#2E2018] text-white flex items-center justify-center active:scale-95"
                      >
                        <Minus className="w-3 h-3 text-[#F59E0B]" />
                      </button>
                      <span className="w-6 text-center font-mono font-bold text-xs text-white tabular-nums">{item.qty}</span>
                      <button
                        onClick={() => handleEditItemQty(idx, 1)}
                        className="w-6 h-6 rounded bg-[#DC2626] text-white flex items-center justify-center active:scale-95"
                      >
                        <Plus className="w-3 h-3 text-white" />
                      </button>
                    </div>

                    <div className="text-xs font-mono font-bold text-[#F59E0B] w-14 text-right tabular-nums">
                      ₹{item.price * item.qty}
                    </div>

                    {/* Delete item */}
                    <button
                      onClick={() => handleRemoveEditItem(idx)}
                      className="p-1 text-red-400 hover:text-red-300 ml-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Add Extra Dish Section */}
            <div className="p-3 bg-[#140E0A] rounded-xl border border-[#3D2B21] mb-4 space-y-2">
              <span className="text-[11px] font-bold text-[#F59E0B] uppercase font-mono block">Add Dish to this Order:</span>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#8A7B70] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search 141 dishes (e.g. Garlic Naan, Biryani)..."
                  value={addDishSearch}
                  onChange={(e) => setAddDishSearch(e.target.value)}
                  className="w-full bg-[#1C1410] border border-[#3D2B21] rounded-lg pl-8 pr-3 h-8 text-xs text-white placeholder-[#8A7B70] focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              {/* Suggestions */}
              {availableDishesToAdd.length > 0 && (
                <div className="max-h-36 overflow-y-auto space-y-1 bg-[#1C1410] p-1.5 rounded-lg border border-[#3D2B21]">
                  {availableDishesToAdd.map(d => (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDishToAdd(d)}
                      className={`w-full p-1.5 rounded text-left text-xs flex justify-between items-center ${
                        selectedDishToAdd?.id === d.id ? 'bg-[#DC2626] text-white font-bold' : 'text-[#D4C5B8] hover:bg-[#2E2018]'
                      }`}
                    >
                      <span>{d.name}</span>
                      <span className="font-mono">₹{d.price}</span>
                    </button>
                  ))}
                </div>
              )}

              {selectedDishToAdd && (
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-white font-bold">Selected: {selectedDishToAdd.name} (₹{selectedDishToAdd.price})</span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-[#1C1410] px-2 py-1 rounded border border-[#3D2B21]">
                      <span className="text-[10px] text-[#8A7B70]">Qty:</span>
                      <button onClick={() => setAddDishQty(Math.max(1, addDishQty - 1))} className="text-white px-1">-</button>
                      <span className="font-mono text-xs text-[#F59E0B] font-bold">{addDishQty}</span>
                      <button onClick={() => setAddDishQty(addDishQty + 1)} className="text-white px-1">+</button>
                    </div>
                    <button
                      onClick={handleAddDishToEditList}
                      className="h-7 px-3 bg-[#22C55E] hover:bg-[#16a34a] text-black font-bold text-xs rounded transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Special Instructions */}
            <div className="mb-4">
              <label className="block text-[11px] font-bold text-[#D4C5B8] mb-1 font-mono">Special Chef Instructions:</label>
              <input
                type="text"
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Notes for kitchen (e.g. less spicy, fast dispatch)..."
                className="w-full bg-[#140E0A] border border-[#3D2B21] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            {/* Recalculated Financials */}
            <div className="p-3 bg-[#120B07] rounded-xl border border-white/[0.08] space-y-1 text-xs font-mono mb-4">
              <div className="flex justify-between text-[#8A7B70]">
                <span>Updated Subtotal:</span>
                <span className="text-white">₹{editSubtotal}</span>
              </div>
              <div className="flex justify-between text-[#8A7B70]">
                <span>GST (5%):</span>
                <span className="text-white">₹{editTax}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#F59E0B] pt-1.5 border-t border-white/[0.08]">
                <span>New Ticket Total:</span>
                <span className="text-[#4ADE80] text-base">₹{editTotal}</span>
              </div>
            </div>

            {/* Save & Cancel */}
            <div className="flex gap-2">
              <button
                onClick={() => setEditingChit(null)}
                className="flex-1 h-10 bg-[#27231E] hover:bg-[#342F29] text-[#D4C5B8] text-xs font-medium rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveChitChanges}
                className="flex-1 h-10 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5"
              >
                <CheckCheck className="w-4 h-4" />
                <span>Save Order Changes</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: CONFIRM SAY "STOCK IS OVER (86)" MODAL */}
      {stockConfirmItem && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1C1410] border-2 border-[#DC2626] rounded-2xl max-w-sm w-full p-5 shadow-2xl relative text-center space-y-3">
            
            <div className="w-12 h-12 bg-red-950/80 border border-red-500 rounded-full mx-auto flex items-center justify-center text-red-400">
              <Ban className="w-6 h-6" />
            </div>

            <div>
              <span className="text-[10px] font-mono text-red-400 uppercase font-bold tracking-wider">Kitchen Stock Alert (86)</span>
              <h3 className="font-serif text-lg font-bold text-[#FFF8F0] mt-0.5">
                Say Stock is Over?
              </h3>
              <p className="text-xs text-[#D4C5B8] mt-1.5 leading-relaxed">
                Are you sure <strong className="text-[#F59E0B]">"{stockConfirmItem.dishName}"</strong> is out of stock in the kitchen?
              </p>
            </div>

            <div className="bg-[#120B07] p-3 rounded-xl border border-white/[0.08] text-xs font-mono text-left space-y-1.5 text-[#AAA398]">
              <div className="flex items-center gap-2 text-white">
                <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>Marks dish <strong>Sold Out</strong> on all customer phones</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>Removes from {stockConfirmItem.tableName}'s active ticket</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>Automatically deducts <strong>₹{stockConfirmItem.price * stockConfirmItem.qty}</strong> from table bill</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => confirmStockOverAction(true)}
                className="w-full h-10 bg-gradient-to-b from-[#DC2626] to-[#B91C1C] hover:from-[#EF4444] text-white font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-2"
              >
                <Ban className="w-4 h-4" />
                <span>Confirm Stock Over & Remove (₹{stockConfirmItem.price * stockConfirmItem.qty})</span>
              </button>

              <button
                onClick={() => confirmStockOverAction(false)}
                className="w-full h-8 bg-[#27231E] hover:bg-[#342F29] text-[#D4C5B8] text-xs rounded-xl transition-colors"
              >
                Mark Out of Stock for Future Orders Only
              </button>

              <button
                onClick={() => setStockConfirmItem(null)}
                className="w-full h-8 text-[#8A7B70] hover:text-white text-xs"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
