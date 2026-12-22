import React from 'react';
import CustomerView from './CustomerView';
import KitchenDisplay from './KitchenDisplay';
import { useRestaurant } from '../context/RestaurantContext';
import { 
  Sparkles, 
  Smartphone, 
  ChefHat, 
  Zap, 
  RotateCcw,
  BellRing
} from 'lucide-react';

export default function DemoSplitView() {
  const { 
    placeOrder, 
    callWaiter, 
    resetDemo, 
    addToCart, 
    menu, 
    activeTableId 
  } = useRestaurant();

  // 1-Click Fast Pitch Demo Trigger
  const handleFastDemoOrder = () => {
    // Add 2 dishes to cart and fire order immediately
    const paneer = menu.find(d => d.id === 'dish-1') || menu[0];
    const butterChicken = menu.find(d => d.id === 'dish-2') || menu[1];
    
    addToCart(paneer, { spice: 'Medium 🟡', notes: 'Extra crispy' });
    addToCart(butterChicken, { addon: 'Add 1 Garlic Naan (₹60)' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Demo Bar */}
      <div className="bg-gradient-to-r from-orange-950/80 via-slate-900 to-amber-950/60 border-b border-orange-500/20 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
          </span>
          <span className="font-extrabold text-white text-sm">Interactive Live Pitch Demo Mode</span>
          <span className="text-slate-400 hidden sm:inline">
            (Tap order or call waiter on the Phone on the left → Watch the Kitchen on the right react live!)
          </span>
        </div>

        {/* Quick Demo Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => callWaiter('waiter', 'Waiter Called via Demo')}
            className="px-3 py-1 bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 rounded-lg font-bold transition-all flex items-center gap-1 active:scale-95"
            title="Trigger instant waiter call alert"
          >
            <BellRing className="w-3.5 h-3.5 animate-bounce" />
            <span>Test Waiter Alert</span>
          </button>

          <button
            onClick={resetDemo}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-bold border border-slate-700 transition-all flex items-center gap-1 active:scale-95"
            title="Reset data for next restaurant pitch"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Split Columns */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
        
        {/* Left Column: Simulated Phone Frame (5 cols on lg) */}
        <div className="lg:col-span-5 bg-slate-950 p-4 lg:p-6 flex flex-col items-center justify-start border-r border-slate-800 overflow-y-auto">
          <div className="mb-2 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Guest Phone Experience (Table 4)</span>
            </span>
          </div>

          {/* Smartphone Bezel Wrapper */}
          <div className="w-full max-w-[420px] rounded-[42px] border-4 border-slate-700/80 bg-slate-900 shadow-2xl p-2 relative overflow-hidden ring-4 ring-slate-800/50">
            {/* Speaker & Camera Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-950 rounded-full z-40 border border-slate-800/80 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-900 border border-slate-800 mr-2" />
              <div className="w-10 h-1 bg-slate-800 rounded-full" />
            </div>

            {/* Phone Screen Container */}
            <div className="rounded-[34px] overflow-hidden bg-slate-950 pt-3 h-[780px] overflow-y-auto border border-slate-800/60">
              <CustomerView />
            </div>

            {/* Home indicator bar */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-600 rounded-full z-40" />
          </div>
        </div>

        {/* Right Column: Kitchen Display & Live Reaction (7 cols on lg) */}
        <div className="lg:col-span-7 bg-slate-950 flex flex-col overflow-y-auto">
          <div className="bg-slate-900/60 px-6 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
              <ChefHat className="w-4 h-4" />
              <span>Kitchen / Staff View (Live Reception Station)</span>
            </span>
            <span className="text-[11px] text-slate-400">Real-time sync via BroadcastChannel & Web Audio</span>
          </div>

          <div className="flex-1">
            <KitchenDisplay />
          </div>
        </div>

      </div>
    </div>
  );
}
