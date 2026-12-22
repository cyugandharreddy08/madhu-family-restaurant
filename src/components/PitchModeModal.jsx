import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  Smartphone, 
  ChefHat, 
  Wifi, 
  BellRing, 
  Calculator,
  ArrowRight,
  Shield,
  Layers,
  Zap
} from 'lucide-react';

export default function PitchModeModal({ isOpen, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);

  // Interactive ROI Calculator inputs
  const [tablesCount, setTablesCount] = useState(12);
  const [avgBill, setAvgBill] = useState(750);
  const [dailyTurns, setDailyTurns] = useState(3);

  if (!isOpen) return null;

  // ROI calculations
  // Traditional table turnaround ~ 50 mins. With DineFlow ~ 32 mins.
  // That gives at least 0.8 to 1.2 extra turns per table during lunch & dinner peak rush.
  const extraTablesPerDay = Math.round(tablesCount * 0.7);
  const extraDailyRevenue = extraTablesPerDay * avgBill;
  const extraMonthlyRevenue = extraDailyRevenue * 26; // 26 working days
  const waiterTripsSaved = tablesCount * dailyTurns * 4;

  const slides = [
    {
      title: "The Pitch: Why Restaurants Lose Money Every Single Night",
      subtitle: "Aapka waiter har table pe ek saath nahi ho sakta... par aapki website ho sakti hai! 🍽️",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-950/30 border border-red-500/30 rounded-2xl p-4">
              <h4 className="text-red-400 font-bold text-sm flex items-center gap-1.5 mb-2">
                <span>❌ The 4 Big Pain Points Every Owner Suffers:</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>Waiter Bottleneck (8-10 PM Rush):</strong> Customers waving hands for 8-10 minutes just to get a menu or order.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>Slow Table Turnaround:</strong> Each table takes 55+ mins when it could take 35 mins. You lose 20-30% potential tables on weekends!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>Order Mistakes & Wastage:</strong> Verbal orders to busy waiters cause wrong dishes, cold food, and angry customer reviews.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>High Staff Salary / Attrition:</strong> Hiring extra captains costs ₹18,000 - ₹25,000/month each, and they quit without notice.</span>
                </li>
              </ul>
            </div>

            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-4">
              <h4 className="text-emerald-400 font-bold text-sm flex items-center gap-1.5 mb-2">
                <span>✨ What You Offer Them (The Solution):</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Table QR Code:</strong> Guest sits, scans, browses full vibrant menu with photos & customizations on their own phone.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Instant Kitchen KDS Ticket:</strong> Order reaches kitchen screen in 0.1s with live prep timers. No paper handwriting.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>1-Tap Waiter/Water/Bill:</strong> Guest taps "Water" or "Bill" → Captain tablet beeps with exact table number!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Lounge & Rewards:</strong> Free WiFi auto-connect + Spin-the-wheel discount keeping diners happy while food cooks!</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-400 text-center">
            🗣️ <strong>Pitch Opening Line:</strong> <span className="text-orange-400 italic font-medium">"Sir, peak hours mein aapke 30% customers waiter ka wait karte-karte irritate hote hain aur tables der se khali hoti hain. Agar har table pe aapka smart digital waiter ho jo 0 salary le... kaisa rahega?"</span>
          </div>
        </div>
      )
    },
    {
      title: "Interactive ROI Calculator: Show Them Real Numbers",
      subtitle: "Customize for the restaurant in front of them to prove instant profitability",
      content: (
        <div className="space-y-4">
          {/* Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <div>
              <label className="text-[11px] font-bold text-slate-400">Total Dine-in Tables:</label>
              <input 
                type="number"
                value={tablesCount}
                onChange={(e) => setTablesCount(Number(e.target.value) || 1)}
                className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400">Average Bill / Table (₹):</label>
              <input 
                type="number"
                value={avgBill}
                onChange={(e) => setAvgBill(Number(e.target.value) || 100)}
                className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400">Current Daily Table Turns:</label>
              <input 
                type="number"
                value={dailyTurns}
                onChange={(e) => setDailyTurns(Number(e.target.value) || 1)}
                className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-sm font-bold text-white focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          {/* Results Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-medium">Extra Seated Tables</span>
              <div className="text-2xl font-black text-orange-400 mt-1">+{extraTablesPerDay} / day</div>
              <span className="text-[10px] text-slate-500 mt-0.5 block">From 18 mins faster turnover</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-medium">Waiter Legwork Saved</span>
              <div className="text-2xl font-black text-purple-400 mt-1">{waiterTripsSaved}+ trips</div>
              <span className="text-[10px] text-slate-500 mt-0.5 block">Zero order punching delay</span>
            </div>

            <div className="bg-gradient-to-br from-emerald-950/80 to-slate-950 p-3.5 rounded-xl border border-emerald-500/50 text-center">
              <span className="text-xs text-emerald-300 font-bold">Estimated Extra Monthly Profit</span>
              <div className="text-2xl font-black text-emerald-400 mt-1">
                +₹{extraMonthlyRevenue.toLocaleString('en-IN')}
              </div>
              <span className="text-[10px] text-emerald-400/80 mt-0.5 block">Every single month!</span>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-300 flex items-center gap-2">
            <DollarSign className="w-5 h-5 flex-shrink-0 text-amber-400" />
            <span>
              Even if they gain just <strong>3 extra tables per day</strong>, they make an extra <strong>₹{((3 * avgBill) * 26).toLocaleString('en-IN')} / month</strong>! Your service pays for itself within the first 4 days!
            </span>
          </div>
        </div>
      )
    },
    {
      title: "Your 0-Fee Tech Architecture & Pricing Model",
      subtitle: "How you can build and host this for ₹0 cost, while charging ₹10,000 - ₹25,000 per restaurant",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tech Stack (0 Fees) */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <h4 className="font-bold text-sm text-white mb-2 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-orange-400" />
                <span>100% 0-Fee Stack (No recurring cost to you):</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-1.5">
                  <span className="text-orange-400 font-bold">1.</span>
                  <span><strong>Hosting:</strong> Vercel or Cloudflare Pages (Free Forever tier, supports custom domains e.g. <code>order.royalspice.in</code>).</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-orange-400 font-bold">2.</span>
                  <span><strong>Realtime Database:</strong> Supabase or Firebase Realtime DB (Free Spark plan gives 1GB data & 50,000 daily syncs - easily handles 5 restaurants free!).</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-orange-400 font-bold">3.</span>
                  <span><strong>QR Codes:</strong> Client-side dynamic QR generator (0 API cost, works offline).</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-orange-400 font-bold">4.</span>
                  <span><strong>Hardware:</strong> Uses restaurant's existing devices! (Chefs look at an inexpensive tablet/phone mounted in kitchen; Captain uses their own phone/counter tablet).</span>
                </li>
              </ul>
            </div>

            {/* How to Price Your Freelance Package */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <h4 className="font-bold text-sm text-white mb-2 flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>How to Charge the Restaurant:</span>
              </h4>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <div className="flex justify-between font-bold text-white">
                    <span>Option A: One-Time Setup + Small AMC</span>
                    <span className="text-emerald-400">₹9,999 - ₹14,999</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Setup their menu, upload high-res food photos, print 20 laminated acrylic QR table standees, and charge ₹1,500/month for menu updates and hosting maintenance.
                  </p>
                </div>

                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <div className="flex justify-between font-bold text-white">
                    <span>Option B: 0 Setup Fee + Monthly SaaS</span>
                    <span className="text-orange-400">₹2,499 / month</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Zero risk to restaurant! Give them 7-day free trial. Once they see kitchen speed and customer joy, they never want to give it back. Recurring passive income!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Standee printing cost */}
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>🖨️ <strong>Physical Standee Cost:</strong> Acrylic T-standees cost only ₹60-₹100 each on IndiaMART/Amazon. Printing 15 QR cards costs ~₹1,200 total!</span>
            <span className="text-emerald-400 font-bold">Massive 80%+ profit margin for you</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl animate-in zoom-in-95">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-orange-600/20 text-orange-400 border border-orange-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Restaurant Pitch Deck & Freelancer Guide</h2>
              <p className="text-xs text-slate-400">Your secret weapon when presenting to restaurant owners</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="mb-4">
            <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">
              Slide {slideIndex + 1} of {slides.length}
            </span>
            <h3 className="text-xl font-black text-white mt-0.5">{slides[slideIndex].title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{slides[slideIndex].subtitle}</p>
          </div>

          {slides[slideIndex].content}
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between bg-slate-950/60 rounded-b-3xl">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIndex(i)}
                className={`w-3 h-1.5 rounded-full transition-all ${
                  slideIndex === i ? 'bg-orange-500 w-6' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            {slideIndex > 0 && (
              <button
                onClick={() => setSlideIndex(s => s - 1)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 rounded-xl transition-all"
              >
                ← Previous
              </button>
            )}
            {slideIndex < slides.length - 1 ? (
              <button
                onClick={() => setSlideIndex(s => s + 1)}
                className="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-xs font-bold text-white rounded-xl shadow-lg shadow-orange-600/30 flex items-center gap-1.5 transition-all"
              >
                <span>Next Slide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white rounded-xl shadow-lg transition-all"
              >
                Close & Show Live Demo! 🚀
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
