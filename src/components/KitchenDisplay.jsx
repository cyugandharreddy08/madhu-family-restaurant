import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { 
  Flame, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  AlertTriangle, 
  Volume2, 
  VolumeX, 
  ArrowRight,
  Filter,
  Check,
  RefreshCw
} from 'lucide-react';

export default function KitchenDisplay() {
  const { 
    orders, 
    updateOrderStatus, 
    soundEnabled, 
    setSoundEnabled,
    restaurantInfo 
  } = useRestaurant();

  const [activeFilter, setActiveFilter] = useState('active'); // 'active' | 'all' | 'cooking' | 'ready'
  const [now, setNow] = useState(Date.now());

  // Update timer every 10 seconds to keep prep times live
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(interval);
  }, []);

  // Filter kitchen tickets
  const filteredOrders = orders.filter(o => {
    if (activeFilter === 'active') return o.status === 'placed' || o.status === 'cooking' || o.status === 'ready';
    if (activeFilter === 'cooking') return o.status === 'placed' || o.status === 'cooking';
    if (activeFilter === 'ready') return o.status === 'ready';
    return true; // 'all'
  });

  const getElapsedTimeStr = (createdAt) => {
    const elapsedSeconds = Math.floor((now - createdAt) / 1000);
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    return `${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
  };

  const getUrgencyColor = (createdAt, status) => {
    if (status === 'ready') return 'border-emerald-500 bg-emerald-950/20';
    const elapsedMinutes = (now - createdAt) / (1000 * 60);
    if (elapsedMinutes > 15) return 'border-red-500 bg-red-950/30 animate-pulse';
    if (elapsedMinutes > 8) return 'border-amber-500 bg-amber-950/20';
    return 'border-slate-700 bg-slate-900';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* KDS Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-white tracking-tight">Kitchen Display System (KDS)</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/10 text-orange-400 border border-orange-500/20">
                LIVE KITCHEN FEED
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Orders appear directly from guest mobile phones with exact prep timers
            </p>
          </div>
        </div>

        {/* Filter buttons & Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveFilter('active')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeFilter === 'active' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Active ({orders.filter(o => ['placed', 'cooking', 'ready'].includes(o.status)).length})
            </button>
            <button
              onClick={() => setActiveFilter('cooking')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeFilter === 'cooking' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Cooking ({orders.filter(o => ['placed', 'cooking'].includes(o.status)).length})
            </button>
            <button
              onClick={() => setActiveFilter('ready')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeFilter === 'ready' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Ready ({orders.filter(o => o.status === 'ready').length})
            </button>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
            title={soundEnabled ? 'Kitchen Bell Enabled' : 'Kitchen Bell Muted'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-500" />}
          </button>
        </div>
      </header>

      {/* Main KDS Grid */}
      <main className="flex-1 p-6 overflow-y-auto">
        {filteredOrders.length === 0 ? (
          <div className="h-96 flex flex-col items-center justify-center text-center">
            <span className="text-6xl mb-3">👨‍🍳</span>
            <h3 className="text-lg font-bold text-white">All Kitchen Tickets Cleared!</h3>
            <p className="text-sm text-slate-500 max-w-sm mt-1">
              No pending orders. When guests order from their mobile phones, tickets will chime and appear here instantly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredOrders.map(order => {
              const cardBorder = getUrgencyColor(order.createdAt, order.status);
              const elapsedStr = getElapsedTimeStr(order.createdAt);
              const isCooking = order.status === 'cooking';
              const isReady = order.status === 'ready';
              const isPlaced = order.status === 'placed';

              return (
                <div 
                  key={order.id}
                  className={`rounded-2xl border-2 p-4 flex flex-col justify-between shadow-xl transition-all ${cardBorder}`}
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex items-start justify-between border-b border-slate-800 pb-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-white">{order.tableNumber}</span>
                          <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                            {order.id}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      {/* Timer Pill */}
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold ${
                        isReady 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                          : 'bg-slate-800 text-orange-400 border border-slate-700'
                      }`}>
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        <span>{elapsedStr}</span>
                      </div>
                    </div>

                    {/* Table / Order Notes */}
                    {order.notes && (
                      <div className="mb-3 px-3 py-1.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs font-semibold flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
                        <span>Chef Note: "{order.notes}"</span>
                      </div>
                    )}

                    {/* Dish Items List */}
                    <div className="space-y-2.5 my-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                          <div className="flex justify-between items-start">
                            <div className="flex items-start gap-2">
                              <span className="text-sm font-black text-orange-400 bg-orange-950/80 px-1.5 py-0.5 rounded border border-orange-500/30">
                                {item.quantity}x
                              </span>
                              <div>
                                <h4 className="text-sm font-bold text-white leading-tight">{item.name}</h4>
                                {item.options && (
                                  <div className="text-[11px] text-slate-400 mt-0.5">
                                    {item.options.spice && <span className="text-amber-400 font-medium">{item.options.spice} • </span>}
                                    {item.options.addon && <span className="text-slate-300">{item.options.addon}</span>}
                                  </div>
                                )}
                                {item.notes && (
                                  <div className="text-[11px] text-red-300 font-medium mt-0.5">
                                    ⚠️ {item.notes}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Kitchen Action Footer */}
                  <div className="pt-3 border-t border-slate-800 mt-3">
                    {isPlaced && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'cooking')}
                        className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-orange-600/30 flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Accept & Fire Order 🔥</span>
                      </button>
                    )}

                    {isCooking && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-1.5 transition-all animate-pulse"
                      >
                        <Check className="w-4 h-4" />
                        <span>Food Ready for Waiter! 🛎️</span>
                      </button>
                    )}

                    {isReady && (
                      <div className="flex gap-2">
                        <div className="flex-1 py-2 px-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-center text-xs font-bold text-emerald-300 flex items-center justify-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Food Ready at Pass</span>
                        </div>
                        <button
                          onClick={() => updateOrderStatus(order.id, 'served')}
                          className="py-2 px-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl transition-all"
                          title="Mark Served to Customer"
                        >
                          Mark Served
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
    </div>
  );
}
