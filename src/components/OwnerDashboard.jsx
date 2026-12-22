import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  ToggleLeft, 
  ToggleRight, 
  Sparkles, 
  BarChart3, 
  AlertCircle,
  ShieldCheck,
  Zap,
  Users
} from 'lucide-react';

export default function OwnerDashboard() {
  const { 
    menu, 
    toggleItemAvailability, 
    orders, 
    tables, 
    restaurantInfo 
  } = useRestaurant();

  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' | 'metrics'

  // Metric calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0) + 14200; // include day baseline
  const totalOrdersCount = orders.length + 38;
  const avgPrepTime = '11.4 mins';
  const tableTurnaround = '31 mins (Was 48 mins)';
  const tripsSaved = totalOrdersCount * 3; // ~3 trips saved per order

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-white tracking-tight">Owner & General Manager Control Hub</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                ADMIN ACCESS
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Live revenue, 1-tap 86/out-of-stock menu toggles, and table turnover analytics
            </p>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'inventory' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            📋 Menu Availability (Out of Stock)
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'metrics' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            📈 Turnaround & ROI Impact
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-6 space-y-6 overflow-y-auto max-w-7xl mx-auto w-full">
        
        {/* Top 4 KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex justify-between items-start">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Today's Revenue</span>
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-white mt-2">₹{totalRevenue.toLocaleString('en-IN')}</div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-1 font-medium">
              <span>↑ +22% vs last Wednesday</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex justify-between items-start">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Avg Dining Turnaround</span>
              <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-orange-400 mt-2">31 Mins</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
              <span>⏱️ Saved 17 mins per table</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex justify-between items-start">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Kitchen Ticket Speed</span>
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Zap className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-amber-300 mt-2">{avgPrepTime}</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
              <span>0 second order transit delay</span>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg">
            <div className="flex justify-between items-start">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Waiter Footsteps Saved</span>
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-purple-300 mt-2">{tripsSaved}+ Trips</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
              <span>No back & forth for paper bills</span>
            </div>
          </div>
        </div>

        {/* TAB 1: MENU AVAILABILITY & 86 LIST */}
        {activeTab === 'inventory' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
              <div>
                <h3 className="font-extrabold text-base text-white">Live Menu Availability (Instant 86 List)</h3>
                <p className="text-xs text-slate-400">
                  Toggle any dish OFF when ingredients run out. It will instantly grey out on all customer QR menus with zero delay!
                </p>
              </div>
              <span className="text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full font-bold">
                {menu.filter(m => m.available).length} Active Dishes • {menu.filter(m => !m.available).length} Sold Out
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {menu.map(dish => (
                <div 
                  key={dish.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                    dish.available 
                      ? 'bg-slate-950/80 border-slate-800' 
                      : 'bg-red-950/20 border-red-500/30 opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={dish.image} 
                      alt={dish.name} 
                      className="w-12 h-12 rounded-lg object-cover border border-slate-800 flex-shrink-0" 
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <h4 className="font-bold text-xs text-white leading-tight line-clamp-1">{dish.name}</h4>
                      </div>
                      <span className="text-xs font-semibold text-orange-400 mt-0.5 block">₹{dish.price}</span>
                      <span className={`text-[10px] font-bold ${dish.available ? 'text-emerald-400' : 'text-red-400'}`}>
                        {dish.available ? '✓ In Stock' : '✕ Out of Stock'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleItemAvailability(dish.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                      dish.available
                        ? 'bg-slate-800 hover:bg-red-900/50 text-slate-300 hover:text-red-300 border border-slate-700'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow'
                    }`}
                  >
                    <span>{dish.available ? 'Mark Sold Out' : 'Restock Dish'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TURNAROUND & ROI IMPACT */}
        {activeTab === 'metrics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Speed Comparison */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <h3 className="font-extrabold text-base text-white mb-2">Dining Cycle Timeline: Before vs DineFlow</h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Why restaurant owners lose ₹30,000 to ₹70,000 every month due to paper menu bottlenecks.
              </p>

              <div className="space-y-4">
                {/* Traditional */}
                <div className="bg-slate-950 p-4 rounded-xl border border-red-500/20">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-red-400">Traditional Waiter Model:</span>
                    <span className="text-xs font-mono font-bold text-red-400">Total: ~52 Mins</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-400">
                    <div className="flex justify-between"><span>• Wait for waiter to bring paper menu</span><span className="text-slate-300">6 mins</span></div>
                    <div className="flex justify-between"><span>• Waving hand for waiter to take order</span><span className="text-slate-300">5 mins</span></div>
                    <div className="flex justify-between"><span>• Waiter walking to kitchen POS to punch</span><span className="text-slate-300">4 mins</span></div>
                    <div className="flex justify-between"><span>• Asking for water or extra cutlery</span><span className="text-slate-300">6 mins</span></div>
                    <div className="flex justify-between"><span>• Waiting for printed bill & card machine</span><span className="text-slate-300">9 mins</span></div>
                  </div>
                </div>

                {/* DineFlow System */}
                <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-emerald-400">With DineFlow QR & KDS:</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">Total: ~31 Mins (38% Faster!)</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex justify-between"><span>• Instant QR scan on table seating</span><span className="text-emerald-400 font-bold">0 mins</span></div>
                    <div className="flex justify-between"><span>• 1-Tap Send Order directly to Kitchen</span><span className="text-emerald-400 font-bold">Instant</span></div>
                    <div className="flex justify-between"><span>• 1-Tap Water / Cutlery request buzzer</span><span className="text-emerald-400 font-bold">Fast</span></div>
                    <div className="flex justify-between"><span>• 1-Tap Bill settlement</span><span className="text-emerald-400 font-bold">2 mins</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Monthly Profit Upsell */}
            <div className="bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Restaurant ROI Projection</span>
                <h3 className="font-extrabold text-base text-white mt-1">Extra Monthly Profit from Faster Turnover</h3>
                
                <div className="mt-4 space-y-3 text-xs text-slate-300">
                  <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span>Extra tables seated per peak dinner shift:</span>
                    <span className="font-bold text-white">+4 to 6 Tables</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span>Average spending per table:</span>
                    <span className="font-bold text-white">₹850</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <span>Extra Daily Revenue (Weekend peak):</span>
                    <span className="font-bold text-emerald-400">+₹3,400 to ₹5,100 / day</span>
                  </div>
                  <div className="flex justify-between items-center bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/40 text-emerald-300 font-bold text-sm">
                    <span>Estimated Monthly Revenue Boost:</span>
                    <span className="text-base text-emerald-400">₹45,000 - ₹75,000 / mo</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                💡 <span className="text-slate-300">No waiter replacements needed:</span> Your existing staff handles 2x more guests with zero stress and zero order mistakes.
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
