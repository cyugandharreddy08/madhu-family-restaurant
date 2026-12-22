import React, { useState, useMemo } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { COURSES } from '../../data/restaurantData';
import { 
  TrendingUp, 
  Clock, 
  BarChart2, 
  CheckCircle2, 
  XCircle,
  Search,
  Check,
  PackageCheck,
  AlertCircle
} from 'lucide-react';

export default function ExecutiveMenuControl() {
  const { menu, toggleItemStock, chits, establishment } = useRestaurant();
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' | 'menu_engineering'
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Financial calculations
  const totalShiftRevenue = chits.reduce((sum, c) => sum + c.total, 0) + 38450;
  const avgTurnaroundMins = 28;
  const historicalTurnaroundMins = 47;
  const timeSavedPerTable = historicalTurnaroundMins - avgTurnaroundMins;

  // Filtered menu items for owner
  const filteredItems = useMemo(() => {
    return menu.filter(dish => {
      const matchCourse = selectedCourse === 'all' || dish.course === selectedCourse;
      const matchSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          dish.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCourse && matchSearch;
    });
  }, [menu, selectedCourse, searchQuery]);

  const activeCount = menu.filter(m => m.available).length;
  const outOfStockCount = menu.filter(m => !m.available).length;

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#171513] text-[#EFE9DE] flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-[#12110F] border-b border-white/[0.08] px-6 h-14 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-control bg-[#1D1A17] border border-white/[0.08] flex items-center justify-center text-[#EFE9DE]">
            <BarChart2 className="w-4 h-4 stroke-[1.5] text-[#C4823F]" />
          </div>
          <div className="flex items-baseline gap-2">
            <h1 className="font-serif text-sm font-medium text-[#EFE9DE]">
              Menu & Stock Control
            </h1>
            <span className="text-xs text-[#8A847A] hidden sm:inline">
              141 Authentic Rayalaseema Dishes · Live Stock Switch & Margins
            </span>
          </div>
        </div>

        {/* View Switcher (32px tall, 4px grid) */}
        <div className="flex items-center bg-[#1D1A17] p-1 rounded-control border border-white/[0.08] text-xs">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`h-7 px-3 rounded-[6px] font-medium transition-colors ${
              activeTab === 'inventory' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
            }`}
          >
            Live Stock & Out of Stock ({outOfStockCount})
          </button>
          <button
            onClick={() => setActiveTab('menu_engineering')}
            className={`h-7 px-3 rounded-[6px] font-medium transition-colors ${
              activeTab === 'menu_engineering' ? 'bg-[#27231E] text-[#EFE9DE]' : 'text-[#8A847A] hover:text-[#EFE9DE]'
            }`}
          >
            Profit Margin Analysis
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-6 space-y-6 overflow-y-auto max-w-7xl mx-auto w-full">
        
        {/* 4 Stat Cards in a row, numbers-first */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4">
            <span className="text-xs text-[#8A847A] font-mono">
              Today's Revenue
            </span>
            <div className="text-2xl font-serif font-medium text-[#EFE9DE] mt-1 tabular-nums">
              ₹{totalShiftRevenue.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-[#4CC38A] mt-1 font-mono">
              +28.4% with digital ordering
            </div>
          </div>

          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4">
            <span className="text-xs text-[#8A847A] font-mono">
              Average Table Turnaround
            </span>
            <div className="text-2xl font-serif font-medium text-[#EFE9DE] mt-1 tabular-nums">
              {avgTurnaroundMins} minutes
            </div>
            <div className="text-[11px] text-[#AAA398] mt-1 font-mono">
              Saved {timeSavedPerTable} mins per table cycle
            </div>
          </div>

          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4">
            <span className="text-xs text-[#8A847A] font-mono">
              Total Menu Catalog
            </span>
            <div className="text-2xl font-serif font-medium text-[#EFE9DE] mt-1 tabular-nums">
              141 Dishes
            </div>
            <div className="text-[11px] text-[#4CC38A] mt-1 font-mono">
              {activeCount} in stock · {outOfStockCount} out of stock
            </div>
          </div>

          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-4">
            <span className="text-xs text-[#8A847A] font-mono">
              Floor Tables
            </span>
            <div className="text-2xl font-serif font-medium text-[#EFE9DE] mt-1 tabular-nums">
              Tables 1 to 6
            </div>
            <div className="text-[11px] text-[#AAA398] mt-1 font-mono">
              Dining Hall & AC Hall
            </div>
          </div>

        </div>

        {/* TAB 1: 86 LIST & ITEM STOCK MANAGEMENT */}
        {activeTab === 'inventory' && (
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="font-serif text-sm font-medium text-[#EFE9DE]">
                  Daily Stock Control (86 List)
                </h3>
                <p className="text-xs text-[#8A847A] mt-0.5">
                  When any dish or ingredient runs low, switch it off here. It will instantly show as "Sold Out" on all customer mobile screens.
                </p>
              </div>

              {/* Fast Search Input */}
              <div className="relative min-w-[260px]">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8A847A]" />
                <input
                  type="text"
                  placeholder="Search dish name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 bg-[#171513] border border-white/[0.12] rounded-control text-xs text-[#EFE9DE] placeholder-[#8A847A] focus:outline-none focus:border-[#C4823F]"
                />
              </div>
            </div>

            {/* Course Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 text-xs border-b border-white/[0.06]">
              {COURSES.map(course => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourse(course.id)}
                  className={`h-7 px-3 rounded-full whitespace-nowrap transition-colors ${
                    selectedCourse === course.id
                      ? 'bg-[#DC2626] text-white font-medium shadow-sm'
                      : 'bg-[#171513] text-[#8A847A] hover:text-[#EFE9DE] border border-white/[0.06]'
                  }`}
                >
                  {course.short || course.label} ({course.count})
                </button>
              ))}
            </div>

            {/* Dishes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredItems.map(dish => {
                const marginPercent = Math.round(((dish.price - dish.cost) / dish.price) * 100);
                const isInStock = dish.available;

                return (
                  <div
                    key={dish.id}
                    className={`p-3 rounded-control border transition-colors flex items-center justify-between gap-3 ${
                      isInStock
                        ? 'bg-[#171513] border-white/[0.08]'
                        : 'bg-[#171513] border-[#E5484D]/30 opacity-70'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-11 h-11 rounded-control object-cover border border-white/[0.08] flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-[#8A847A]">#{dish.itemNumber}</span>
                          <h4 className="font-serif text-xs font-medium text-[#EFE9DE] truncate">
                            {dish.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#8A847A] mt-0.5 tabular-nums">
                          <span className="text-[#EFE9DE] font-semibold">₹{dish.price}</span>
                          <span>· Margin {marginPercent}%</span>
                        </div>
                        <span className={`text-[10px] font-mono mt-0.5 block ${isInStock ? 'text-[#4CC38A]' : 'text-[#E5484D] font-bold'}`}>
                          {isInStock ? '● In Stock' : '✕ Sold Out (86)'}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleItemStock(dish.id)}
                      className={`h-7 px-3 rounded-control text-xs font-mono font-medium transition-colors press-scale flex-shrink-0 ${
                        isInStock
                          ? 'bg-[#27231E] hover:bg-[#E5484D] hover:text-white text-[#AAA398] border border-white/[0.08]'
                          : 'bg-[#4CC38A] hover:bg-[#3db078] text-black font-semibold'
                      }`}
                    >
                      {isInStock ? 'Mark 86' : 'Restock'}
                    </button>
                  </div>
                );
              })}
            </div>

            {filteredItems.length === 0 && (
              <div className="py-12 text-center text-[#8A847A] text-xs font-mono">
                No dishes matching "{searchQuery}" in this category.
              </div>
            )}

          </div>
        )}

        {/* TAB 2: MENU MARGIN ENGINEERING */}
        {activeTab === 'menu_engineering' && (
          <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-5">
            <div className="mb-4 pb-3 border-b border-white/[0.08]">
              <h3 className="font-serif text-sm font-medium text-[#EFE9DE]">
                Menu Profit Margins & High-Margin Favorites
              </h3>
              <p className="text-xs text-[#8A847A] mt-0.5">
                Strategic classification of Rayalaseema dishes by profitability and popularity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* High Margin Dishes */}
              <div className="bg-[#171513] border border-white/[0.08] rounded-control p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#EFE9DE]">
                    Highest Gross Margins (70% - 80%)
                  </span>
                  <span className="text-xs font-mono text-[#4CC38A]">Core Profit Drivers</span>
                </div>
                <p className="text-xs text-[#8A847A] leading-relaxed mb-3">
                  These dishes yield exceptional margin per order. Recommend them via specials or captain recommendations.
                </p>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Rayalaseema Chicken Dum Biryani</span>
                    <span className="text-[#4CC38A] tabular-nums">68% margin (₹211 profit)</span>
                  </div>
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Authentic South Indian Filter Coffee</span>
                    <span className="text-[#4CC38A] tabular-nums">75% margin (₹30 profit)</span>
                  </div>
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Rayalaseema Chicken Fry</span>
                    <span className="text-[#4CC38A] tabular-nums">68% margin (₹177 profit)</span>
                  </div>
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Qubani Ka Meetha with Fresh Cream</span>
                    <span className="text-[#4CC38A] tabular-nums">72% margin (₹101 profit)</span>
                  </div>
                </div>
              </div>

              {/* Staple Volume Dishes */}
              <div className="bg-[#171513] border border-white/[0.08] rounded-control p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#EFE9DE]">
                    High Volume Favorites & Tiffins
                  </span>
                  <span className="text-xs font-mono text-[#AAA398]">Repeat Drivers</span>
                </div>
                <p className="text-xs text-[#8A847A] leading-relaxed mb-3">
                  Guests order these constantly every morning and afternoon. Fast prep ensures high table turnaround.
                </p>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">MLA Pesarattu with Upma & Ghee</span>
                    <span className="text-[#AAA398] tabular-nums">68% margin (High Breakfast Volume)</span>
                  </div>
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Garlic Naan & Butter Roti</span>
                    <span className="text-[#AAA398] tabular-nums">70% margin (₹48 profit per order)</span>
                  </div>
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Rayalaseema Special Unlimited Meals</span>
                    <span className="text-[#AAA398] tabular-nums">68% margin (Lunch Rush Driver)</span>
                  </div>
                  <div className="flex justify-between bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                    <span className="text-[#EFE9DE]">Guntur Chilli Bajji & Cut Mirchi</span>
                    <span className="text-[#AAA398] tabular-nums">71% margin (Evening Snack Favorite)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

    </div>
  );
}
