import React from 'react';
import GuestMenuExperience from '../guest/GuestMenuExperience';
import KitchenExpediterSystem from '../kds/KitchenExpediterSystem';
import { useRestaurant } from '../../context/RestaurantContext';
import { 
  Smartphone, 
  Flame, 
  RotateCcw, 
  Bell, 
  Utensils
} from 'lucide-react';

export default function StudioSplitSimulator() {
  const { 
    menu, 
    addToCart, 
    requestService, 
    resetSystemDemo, 
    activeTableId 
  } = useRestaurant();

  // Instant 1-tap pitch trigger for demonstration
  const handleQuickDemoCuratedFire = () => {
    const biryani = menu.find(d => d.id === 'dish_kurnool_roast_biryani') || menu[0];
    const starter = menu.find(d => d.id === 'dish_chicken_555') || menu[1];

    addToCart(biryani, {}, "Extra spicy with double salan");
    addToCart(starter, {}, "Extra crispy with toasted cashews");
  };

  return (
    <div className="flex-1 bg-[#18110D] text-[#FFF8F0] flex flex-col font-sans">
      
      {/* Studio Action & Guidance Bar */}
      <div className="timber-slats border-b border-[#3D2B21] px-6 h-12 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-pulse" />
          <span className="font-bold text-[#FFF8F0]">
            Madhu Family Restaurant · Live Cross-Device Demonstration
          </span>
          <span className="text-[#D4C5B8] hidden md:inline">
            Tap on guest mobile on the left → Watch the kitchen expediter chime live on the right
          </span>
        </div>

        {/* Demo Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleQuickDemoCuratedFire}
            className="h-8 px-3 bg-[#2E2018] hover:bg-[#DC2626] text-[#FFF8F0] border border-[#3D2B21] rounded-control text-xs font-semibold transition-colors press-scale flex items-center gap-1.5"
            title="Adds Kurnool Chicken Roast Biryani & Chicken 555 to order"
          >
            <Utensils className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Preload Kurnool Specials</span>
          </button>

          <button
            onClick={() => requestService('sambar_refill')}
            className="h-8 px-3 bg-[#2E2018] hover:bg-[#3D2B21] text-[#F59E0B] border border-[#3D2B21] rounded-control text-xs font-semibold transition-colors press-scale flex items-center gap-1.5"
            title="Trigger instant table attendant summon"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Test Waiter Call</span>
          </button>

          <button
            onClick={resetSystemDemo}
            className="w-8 h-8 bg-[#2E2018] hover:bg-[#3D2B21] text-[#D4C5B8] hover:text-white border border-[#3D2B21] rounded-control flex items-center justify-center transition-colors press-scale"
            title="Reset system demo state"
            aria-label="Reset state"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Split Columns */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Left Column: Guest Mobile Phone Device View (5 cols on lg) */}
        <div className="lg:col-span-5 bg-[#140E0A] p-4 lg:p-6 flex flex-col items-center justify-start border-r border-[#3D2B21] overflow-y-auto">
          <div className="mb-3 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#D4C5B8] font-mono">
              <Smartphone className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Customer Mobile View · Table 04 (Executive Dining)</span>
            </span>
          </div>

          {/* Architectural Device Container */}
          <div className="w-full max-w-[420px] rounded-panel border-2 border-[#3D2B21] bg-[#140E0A] shadow-2xl overflow-hidden flex flex-col">
            <div className="h-6 bg-[#1A120D] border-b border-[#3D2B21] px-4 flex items-center justify-between text-[10px] text-[#9E8C7F] font-mono">
              <span>1:30 PM</span>
              <div className="flex items-center gap-1.5">
                <span>5G</span>
                <span>100%</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto max-h-[820px]">
              <GuestMenuExperience isEmbedded={true} />
            </div>
          </div>
        </div>

        {/* Right Column: Kitchen Expediter System (7 cols on lg) */}
        <div className="lg:col-span-7 bg-[#18110D] flex flex-col overflow-y-auto">
          <KitchenExpediterSystem isEmbedded={true} />
        </div>

      </div>

    </div>
  );
}
