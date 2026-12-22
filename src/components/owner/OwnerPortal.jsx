import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRestaurant } from '../../context/RestaurantContext';
import KitchenExpediterSystem from '../kds/KitchenExpediterSystem';
import FloorAttendantCanvas from '../floor/FloorAttendantCanvas';
import ExecutiveMenuControl from '../owner/ExecutiveMenuControl';
import ExecutivePitchDeck from '../pitch/ExecutivePitchDeck';
import { 
  Flame, 
  Users, 
  BarChart2, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  ExternalLink,
  Presentation,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

export default function OwnerPortal({ onSwitchToCustomer, onSwitchToStudio }) {
  const { 
    establishment, 
    chits, 
    serviceQueue, 
    soundEnabled, 
    setSoundEnabled, 
    resetSystemDemo 
  } = useRestaurant();

  const [activeSection, setActiveSection] = useState('kds'); // 'kds' | 'floor' | 'inventory'
  const [isPitchOpen, setIsPitchOpen] = useState(false);

  const activeChitsCount = chits.filter(c => ['received', 'in_fire', 'plated_pass'].includes(c.status)).length;
  const activeDispatchCount = serviceQueue.length;

  return (
    <div className="min-h-screen bg-[#18110D] text-[#FFF8F0] flex flex-col font-sans">
      
      {/* OWNER TOP BAR (TIMBER SLAT STOREFRONT THEME) */}
      <header className="timber-slats border-b border-[#3D2B21] px-4 lg:px-6 py-2.5 min-h-[64px] flex items-center justify-between gap-3 shadow-xl relative z-40">
        
        {/* Brand & Monogram */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#1A120D] border-2 border-[#DC2626] flex items-center justify-center text-center shadow-madhu-sign flex-shrink-0">
            <span className="font-telugu font-black text-lg text-[#DC2626]">మధు</span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-sm lg:text-base text-[#FFF8F0] whitespace-nowrap">
                {establishment.name}
              </span>
              <span className="hidden xl:inline-block text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-[#DC2626]/20 text-[#EF4444] border border-[#DC2626]/40 whitespace-nowrap">
                PROPRIETOR CONSOLE
              </span>
            </div>
            <span className="text-[11px] text-[#D4C5B8] block font-sans truncate">
              Kitchen Expediter & Hall Dispatch • Kurnool
            </span>
          </div>
        </div>

        {/* Section Navigation Tabs (4px grid, 32px height) */}
        <div className="hidden md:flex items-center bg-[#1A120D] p-1 rounded-control border border-[#3D2B21] text-xs flex-shrink-0">
          
          <button
            onClick={() => setActiveSection('kds')}
            className={`flex items-center gap-1.5 h-8 px-3 rounded-[6px] font-medium transition-colors whitespace-nowrap ${
              activeSection === 'kds'
                ? 'bg-[#DC2626] text-white shadow'
                : 'text-[#D4C5B8] hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Kitchen Orders</span>
            {activeChitsCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-black/40 text-white font-mono text-[10px] tabular-nums">
                {activeChitsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveSection('floor')}
            className={`flex items-center gap-1.5 h-8 px-3 rounded-[6px] font-medium transition-colors whitespace-nowrap ${
              activeSection === 'floor'
                ? 'bg-[#DC2626] text-white shadow'
                : 'text-[#D4C5B8] hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Tables (1 to 6)</span>
            {activeDispatchCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#EF4444] text-white font-mono text-[10px] tabular-nums animate-pulse">
                {activeDispatchCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveSection('inventory')}
            className={`flex items-center gap-1.5 h-8 px-3 rounded-[6px] font-medium transition-colors whitespace-nowrap ${
              activeSection === 'inventory'
                ? 'bg-[#DC2626] text-white shadow'
                : 'text-[#D4C5B8] hover:text-white'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Stock (141)</span>
          </button>

        </div>

        {/* Actions & Customer Portal Switcher */}
        <div className="flex items-center gap-2 flex-shrink-0">
          
          {/* Direct Launch to Customer Site */}
          <button
            onClick={onSwitchToCustomer}
            className="h-8 px-2.5 bg-[#2E2018] hover:bg-[#3D2B21] text-[#F59E0B] border border-[#F59E0B]/30 rounded-control text-xs font-semibold flex items-center gap-1.5 transition-colors press-scale whitespace-nowrap"
            title="Open the Customer Facing Website"
          >
            <Smartphone className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Customer Site</span>
          </button>

          {/* Studio Split Link */}
          <button
            onClick={onSwitchToStudio}
            className="h-8 px-2.5 bg-[#1A120D] hover:bg-[#2E2018] text-[#D4C5B8] rounded-control border border-[#3D2B21] text-xs font-medium hidden sm:flex items-center gap-1.5 transition-colors press-scale whitespace-nowrap"
            title="Open side-by-side split simulator"
          >
            <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Split</span>
          </button>

          {/* Presentation Pitch Deck */}
          <button
            onClick={() => setIsPitchOpen(true)}
            className="h-8 px-2.5 rounded-control bg-[#FFF8F0] text-[#18110D] hover:bg-white text-xs font-bold flex items-center gap-1.5 transition-colors press-scale whitespace-nowrap"
          >
            <Presentation className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="hidden lg:inline">Pitch Deck</span>
          </button>

          {/* Sound Bell Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="w-8 h-8 rounded-control bg-[#221812] hover:bg-[#2E2018] text-[#D4C5B8] border border-[#3D2B21] flex items-center justify-center transition-colors"
            title={soundEnabled ? "Audio Bell Active" : "Audio Bell Muted"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#22C55E]" /> : <VolumeX className="w-4 h-4 text-[#9E8C7F]" />}
          </button>

          {/* Demo Reset */}
          <button
            onClick={resetSystemDemo}
            className="w-8 h-8 rounded-control bg-[#221812] hover:bg-[#2E2018] text-[#D4C5B8] hover:text-white border border-[#3D2B21] flex items-center justify-center transition-colors press-scale"
            title="Reset simulation data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

        </div>

      </header>

      {/* MOBILE SECTION TABS */}
      <div className="flex md:hidden items-center bg-[#18110D] p-2 border-b border-[#3D2B21] text-xs gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveSection('kds')}
          className={`flex-1 py-1.5 px-3 rounded-[6px] font-medium text-center whitespace-nowrap ${
            activeSection === 'kds' ? 'bg-[#DC2626] text-white' : 'text-[#D4C5B8]'
          }`}
        >
          Kitchen Orders ({activeChitsCount})
        </button>
        <button
          onClick={() => setActiveSection('floor')}
          className={`flex-1 py-1.5 px-3 rounded-[6px] font-medium text-center whitespace-nowrap ${
            activeSection === 'floor' ? 'bg-[#DC2626] text-white' : 'text-[#D4C5B8]'
          }`}
        >
          Tables (1 to 6)
        </button>
        <button
          onClick={() => setActiveSection('inventory')}
          className={`flex-1 py-1.5 px-3 rounded-[6px] font-medium text-center whitespace-nowrap ${
            activeSection === 'inventory' ? 'bg-[#DC2626] text-white' : 'text-[#D4C5B8]'
          }`}
        >
          Stock (141 Dishes)
        </button>
      </div>

      {/* MAIN OWNER WORKSPACE */}
      <div className="flex-1 overflow-y-auto">
        {activeSection === 'kds' && <KitchenExpediterSystem />}
        {activeSection === 'floor' && <FloorAttendantCanvas />}
        {activeSection === 'inventory' && <ExecutiveMenuControl />}
      </div>

      {/* PITCH DECK MODAL */}
      <ExecutivePitchDeck
        isOpen={isPitchOpen}
        onClose={() => setIsPitchOpen(false)}
      />

    </div>
  );
}
