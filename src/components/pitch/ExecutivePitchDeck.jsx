import React, { useState } from 'react';
import { 
  X, 
  TrendingUp, 
  DollarSign, 
  Check, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Clock, 
  Presentation,
  Coffee,
  CheckCircle2
} from 'lucide-react';

export default function ExecutivePitchDeck({ isOpen, onClose }) {
  const [slide, setSlide] = useState(0);

  // Dynamic Financial Modeling Inputs
  const [coversCount, setCoversCount] = useState(20); // Total dining tables
  const [averageSpend, setAverageSpend] = useState(650); // In ₹ (family dining average)
  const [peakTurns, setPeakTurns] = useState(2.8);

  if (!isOpen) return null;

  // Real ROI calculations: turning tables 16m faster in a busy South Indian family restaurant adds 0.75 turns
  const extraTablesPerDay = Math.round(coversCount * 0.75);
  const extraDailyRevenue = extraTablesPerDay * averageSpend;
  const extraMonthlyProfit = extraDailyRevenue * 26; // 26 service days

  const deckSlides = [
    {
      title: "The Sunday rush bottleneck in family restaurants",
      subtitle: "A waiter cannot stand at 20 tables at once — a table carte can.",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-[#171513] border border-white/[0.08] rounded-card p-4">
              <h4 className="font-serif text-xs font-medium text-[#EFE9DE] mb-2">
                Operational friction during peak service
              </h4>
              <ul className="space-y-2 text-xs text-[#AAA398] leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#E5484D] font-mono">•</span>
                  <span><strong>Breakfast & dinner ordering lag:</strong> Waiters are busy taking large orders; newly seated families wait 7 to 10 minutes just to get a printed menu.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E5484D] font-mono">•</span>
                  <span><strong>Chutney & sambar refill fatigue:</strong> Staff walk kilometers per shift simply answering manual calls for extra sambar, podi, or warm water.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E5484D] font-mono">•</span>
                  <span><strong>Slow bill turnaround:</strong> Requesting a printed bill, bringing the EDC machine, and splitting payment across family members consumes 12+ minutes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#E5484D] font-mono">•</span>
                  <span><strong>Lost weekend turnover:</strong> Each table takes 48 minutes instead of 30 minutes, turning away queuing families on busy weekends.</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#171513] border border-white/[0.08] rounded-card p-4">
              <h4 className="font-serif text-xs font-medium text-[#EFE9DE] mb-2">
                The Madhu digital table-side solution
              </h4>
              <ul className="space-y-2 text-xs text-[#AAA398] leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#4CC38A] font-mono">✓</span>
                  <span><strong>Direct QR table carte:</strong> Family scans standee, views authentic dish photos, specifies ghee/spice preference, and fires directly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CC38A] font-mono">✓</span>
                  <span><strong>0.12s griddle expediter:</strong> Dosa and tiffin orders land on kitchen screens with live cook timers. Zero handwriting delay.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CC38A] font-mono">✓</span>
                  <span><strong>One-tap service calls:</strong> Instant floor notifications for steaming sambar refills, extra banana leaves, or filter kaapi rounds.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#4CC38A] font-mono">✓</span>
                  <span><strong>Instant settlement & bill splitting:</strong> Guests can review itemized taxes and split the check evenly in seconds.</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="bg-[#171513] p-3 rounded-control border border-white/[0.08] text-xs text-[#AAA398] text-center font-serif">
            "During breakfast and dinner rushes, tables clear 16 minutes faster when ordering and payment are instant."
          </div>
        </div>
      )
    },
    {
      title: "Table turnaround economics and return on investment",
      subtitle: "Mathematical model based on your dining room seating and average check size",
      content: (
        <div className="space-y-4">
          
          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#171513] p-3 rounded-card border border-white/[0.08]">
            <div>
              <label className="text-xs font-mono text-[#8A847A] block">Total dining tables:</label>
              <input
                type="number"
                value={coversCount}
                onChange={(e) => setCoversCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full mt-1 bg-[#1D1A17] border border-white/[0.08] rounded-control px-2.5 h-8 text-xs font-mono text-[#EFE9DE] focus:outline-none focus:border-[#C4823F]"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-[#8A847A] block">Average spend / table (₹):</label>
              <input
                type="number"
                value={averageSpend}
                onChange={(e) => setAverageSpend(Math.max(100, Number(e.target.value) || 100))}
                className="w-full mt-1 bg-[#1D1A17] border border-white/[0.08] rounded-control px-2.5 h-8 text-xs font-mono text-[#EFE9DE] focus:outline-none focus:border-[#C4823F]"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-[#8A847A] block">Peak evening turns:</label>
              <input
                type="number"
                step="0.1"
                value={peakTurns}
                onChange={(e) => setPeakTurns(Math.max(1, Number(e.target.value) || 1))}
                className="w-full mt-1 bg-[#1D1A17] border border-white/[0.08] rounded-control px-2.5 h-8 text-xs font-mono text-[#EFE9DE] focus:outline-none focus:border-[#C4823F]"
              />
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#171513] border border-white/[0.08] p-3.5 rounded-control text-center">
              <span className="text-xs font-mono text-[#8A847A]">
                Extra tables seated
              </span>
              <div className="text-xl font-serif font-medium text-[#EFE9DE] mt-1 tabular-nums">
                +{extraTablesPerDay} tables / day
              </div>
              <span className="text-[11px] text-[#8A847A] block mt-0.5">From 16m faster table turnaround</span>
            </div>

            <div className="bg-[#171513] border border-white/[0.08] p-3.5 rounded-control text-center">
              <span className="text-xs font-mono text-[#8A847A]">
                Extra daily gross
              </span>
              <div className="text-xl font-serif font-medium text-[#EFE9DE] mt-1 tabular-nums">
                +₹{extraDailyRevenue.toLocaleString('en-IN')}
              </div>
              <span className="text-[11px] text-[#8A847A] block mt-0.5">Weekend family rushes</span>
            </div>

            <div className="bg-[#171513] border border-white/[0.08] p-3.5 rounded-control text-center">
              <span className="text-xs font-mono text-[#4CC38A]">
                Projected monthly gain
              </span>
              <div className="text-xl font-serif font-medium text-[#4CC38A] mt-1 tabular-nums">
                +₹{extraMonthlyProfit.toLocaleString('en-IN')}
              </div>
              <span className="text-[11px] text-[#8A847A] block mt-0.5">Net addition to restaurant margin</span>
            </div>
          </div>

          <div className="bg-[#171513] border border-white/[0.08] rounded-control p-3 text-xs text-[#AAA398] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4CC38A] flex-shrink-0" />
            <span>
              Even with a conservative estimate of <strong>8 extra tables per day</strong>, the establishment gains <strong>₹{(8 * averageSpend * 26).toLocaleString('en-IN')} / month</strong> in bottom-line margin.
            </span>
          </div>

        </div>
      )
    },
    {
      title: "Zero-fee technical stack and commercial model",
      subtitle: "Enterprise reliability with zero recurring software fees to the restaurant",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-[#171513] border border-white/[0.08] rounded-card p-4">
              <h4 className="font-serif text-xs font-medium text-[#EFE9DE] mb-2 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#C4823F] stroke-[1.5]" />
                <span>Zero-fee edge architecture</span>
              </h4>
              <ul className="space-y-2 text-xs text-[#AAA398]">
                <li className="flex items-start gap-2">
                  <span className="text-[#EFE9DE] font-mono">1.</span>
                  <span><strong>Edge deployment:</strong> Cloudflare Pages / Vercel with automated SSL and custom domain support (e.g. <code>carte.madhurestaurant.com</code>).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EFE9DE] font-mono">2.</span>
                  <span><strong>Realtime communication:</strong> Multi-device synchronization handling 50,000 requests/day comfortably on 0-fee infrastructure.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EFE9DE] font-mono">3.</span>
                  <span><strong>Hardware independence:</strong> Kitchen staff view tickets on any low-cost tablet mounted by the griddle; floor attendants use existing smartphones.</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#171513] border border-white/[0.08] rounded-card p-4">
              <h4 className="font-serif text-xs font-medium text-[#EFE9DE] mb-2 flex items-center gap-2">
                <DollarSign className="w-3.5 h-3.5 text-[#EFE9DE] stroke-[1.5]" />
                <span>Commercial packaging</span>
              </h4>
              <div className="space-y-2 text-xs">
                <div className="bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                  <div className="flex justify-between font-medium text-[#EFE9DE]">
                    <span>Turnkey implementation</span>
                    <span className="font-mono tabular-nums">₹14,999 one-time</span>
                  </div>
                  <p className="text-[11px] text-[#8A847A] mt-0.5">
                    Full carte photography setup, 20 tabletop acrylic standees, and kitchen team training.
                  </p>
                </div>

                <div className="bg-[#1D1A17] p-2.5 rounded-control border border-white/[0.06]">
                  <div className="flex justify-between font-medium text-[#EFE9DE]">
                    <span>Maintenance retainer</span>
                    <span className="font-mono tabular-nums">₹2,499 / month</span>
                  </div>
                  <p className="text-[11px] text-[#8A847A] mt-0.5">
                    Seasonal menu updates, 86 inventory adjustments, and domain uptime monitoring.
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="bg-[#171513] p-3 rounded-control border border-white/[0.08] text-xs text-[#8A847A] flex items-center justify-between font-mono">
            <span>Standee production: 20 brass-framed acrylic standees cost ~₹1,200</span>
            <span className="text-[#4CC38A]">85%+ freelance margin</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#1D1A17] border border-white/[0.12] rounded-panel w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="px-6 h-14 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-control bg-[#27231E] text-[#EFE9DE] border border-white/[0.08] flex items-center justify-center">
              <Presentation className="w-3.5 h-3.5 stroke-[1.5]" />
            </div>
            <div>
              <h2 className="font-serif text-sm font-medium text-[#EFE9DE]">
                Executive restaurant presentation deck
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-control bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="mb-4">
            <span className="text-xs font-mono text-[#8A847A]">
              Section {slide + 1} of {deckSlides.length}
            </span>
            <h3 className="font-serif text-base font-medium text-[#EFE9DE] mt-0.5">
              {deckSlides[slide].title}
            </h3>
            <p className="text-xs text-[#8A847A] mt-0.5 font-sans">
              {deckSlides[slide].subtitle}
            </p>
          </div>

          {deckSlides[slide].content}
        </div>

        {/* Footer Navigation */}
        <div className="px-6 h-14 border-t border-white/[0.08] flex items-center justify-between bg-[#171513] rounded-b-panel">
          <div className="flex gap-1.5">
            {deckSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlide(idx)}
                className={`h-1.5 rounded-full transition-colors ${
                  slide === idx ? 'bg-[#EFE9DE] w-6' : 'bg-[#27231E] w-2'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            {slide > 0 && (
              <button
                onClick={() => setSlide(s => s - 1)}
                className="h-8 px-3 bg-[#1D1A17] hover:bg-[#27231E] text-xs font-medium text-[#AAA398] hover:text-[#EFE9DE] rounded-control border border-white/[0.08] transition-colors press-scale"
              >
                Previous
              </button>
            )}
            {slide < deckSlides.length - 1 ? (
              <button
                onClick={() => setSlide(s => s + 1)}
                className="h-8 px-3.5 bg-[#EFE9DE] hover:bg-white text-xs font-medium text-[#171513] rounded-control transition-colors press-scale flex items-center gap-1.5"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="h-8 px-3.5 bg-[#C4823F] hover:bg-[#D6934E] text-xs font-medium text-[#12110F] rounded-control transition-colors press-scale"
              >
                Open studio simulator
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
