import React, { useState, useEffect, useRef } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import QRCode from 'qrcode';
import { 
  Users, 
  BellRing, 
  CheckCircle2, 
  QrCode, 
  Printer, 
  Clock, 
  Receipt, 
  X, 
  ArrowUpRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';

export default function CaptainFloorView() {
  const { 
    tables, 
    orders, 
    serviceCalls, 
    resolveServiceCall, 
    updateOrderStatus,
    restaurantInfo,
    setActiveTableId
  } = useRestaurant();

  const [selectedTable, setSelectedTable] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrTableTarget, setQrTableTarget] = useState('T4');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const qrCanvasRef = useRef(null);

  // Generate QR Code dynamically for selected table
  useEffect(() => {
    if (showQrModal) {
      const demoUrl = `${window.location.origin}/?table=${qrTableTarget}`;
      QRCode.toDataURL(demoUrl, {
        width: 280,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff'
        }
      }).then(url => {
        setQrDataUrl(url);
      }).catch(err => {
        console.error('QR code generation error:', err);
      });
    }
  }, [showQrModal, qrTableTarget]);

  const getTableStatusDetails = (table) => {
    // Check if table has active service call
    const call = serviceCalls.find(c => c.tableId === table.id);
    if (call) {
      return {
        label: 'NEEDS ATTENTION 🚨',
        color: 'border-red-500 bg-red-950/40 text-red-400 ring-2 ring-red-500/50 animate-pulse',
        badge: 'bg-red-500 text-white font-bold',
        call
      };
    }

    // Check order status
    const activeOrder = orders.find(o => o.tableId === table.id && !['served', 'paid'].includes(o.status));
    if (activeOrder) {
      if (activeOrder.status === 'ready') {
        return {
          label: 'FOOD READY TO SERVE 🛎️',
          color: 'border-emerald-500 bg-emerald-950/30 text-emerald-300 ring-2 ring-emerald-500/40 animate-bounce-short',
          badge: 'bg-emerald-500 text-slate-950 font-bold',
          order: activeOrder
        };
      }
      if (activeOrder.status === 'cooking' || activeOrder.status === 'placed') {
        return {
          label: 'COOKING IN KITCHEN 🔥',
          color: 'border-orange-500 bg-orange-950/20 text-orange-300',
          badge: 'bg-orange-500/20 text-orange-300 border border-orange-500/30 font-semibold',
          order: activeOrder
        };
      }
    }

    if (table.status === 'food_served') {
      return {
        label: 'DINING & ENJOYING 🍽️',
        color: 'border-purple-500/50 bg-purple-950/20 text-purple-300',
        badge: 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
      };
    }

    if (table.status === 'bill_requested') {
      return {
        label: 'BILL REQUESTED 🧾',
        color: 'border-amber-500 bg-amber-950/30 text-amber-300 animate-pulse',
        badge: 'bg-amber-500 text-slate-950 font-bold'
      };
    }

    return {
      label: 'AVAILABLE',
      color: 'border-slate-800 bg-slate-900/60 text-slate-400',
      badge: 'bg-slate-800 text-slate-400'
    };
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-white tracking-tight">Floor Captain & Waiter Dispatch</h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                FLOOR OVERVIEW
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Live floor map with 1-tap table call alerts, food pickup notifications, and QR standee generator
            </p>
          </div>
        </div>

        {/* Generate QR Standee Button */}
        <button
          onClick={() => setShowQrModal(true)}
          className="px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-orange-600/20 flex items-center gap-2 transition-transform active:scale-95"
        >
          <QrCode className="w-4 h-4" />
          <span>Print / Preview Table QR Standee</span>
        </button>
      </header>

      {/* Main Floor Container */}
      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        
        {/* Urgent Service Call Banner (if any table requested assistance) */}
        {serviceCalls.length > 0 && (
          <div className="bg-gradient-to-r from-red-950/80 via-red-900/60 to-slate-900 border-2 border-red-500/80 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-red-200 font-bold text-sm">
                <BellRing className="w-5 h-5 text-red-400 animate-bounce" />
                <span>Active Guest Service Calls ({serviceCalls.length} tables waiting)</span>
              </div>
              <span className="text-[11px] text-red-300 font-semibold uppercase tracking-wider">
                Immediate Action Required
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {serviceCalls.map(call => (
                <div 
                  key={call.id}
                  className="bg-slate-950/90 border border-red-500/50 rounded-xl p-3 flex items-center justify-between gap-3 shadow-lg"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-white">{call.tableNumber}</span>
                      <span className="text-[10px] text-red-400 font-medium">({call.time})</span>
                    </div>
                    <p className="text-xs text-red-200 font-semibold mt-0.5">{call.title}</p>
                  </div>

                  <button
                    onClick={() => resolveServiceCall(call.id)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow transition-all active:scale-95 flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Attended</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Visual Table Grid */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-extrabold text-base text-white">Live Dining Floor (Tables 1 - 6)</h3>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> Available</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> In Kitchen</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span> Food Ready</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span> Waiter Called</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {tables.map(table => {
              const details = getTableStatusDetails(table);
              const tableOrders = orders.filter(o => o.tableId === table.id);
              const latestOrder = tableOrders[0];

              return (
                <div
                  key={table.id}
                  onClick={() => setSelectedTable(table)}
                  className={`rounded-2xl border-2 p-4 cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between h-52 shadow-xl ${details.color}`}
                >
                  {/* Top: Table info */}
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-black text-lg text-white">{table.number}</h4>
                        <span className="text-[11px] text-slate-400">{table.location}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full">
                        👥 {table.capacity}
                      </span>
                    </div>

                    <div className="mt-2.5">
                      <span className={`inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md font-bold ${details.badge}`}>
                        {details.label}
                      </span>
                    </div>
                  </div>

                  {/* Middle / Bottom details */}
                  <div className="border-t border-slate-800/80 pt-2 text-xs">
                    {latestOrder ? (
                      <div>
                        <div className="flex justify-between text-slate-300">
                          <span>{latestOrder.items.length} items</span>
                          <span className="font-extrabold text-white">₹{latestOrder.total}</span>
                        </div>
                        {latestOrder.status === 'ready' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              updateOrderStatus(latestOrder.id, 'served');
                            }}
                            className="mt-2 w-full py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-lg shadow animate-bounce-short"
                          >
                            Mark Served 🍽️
                          </button>
                        )}
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-500">Ready for guests</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </main>

      {/* QR Code Standee Preview Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-orange-400 tracking-wider">
                  Pitch Demo Asset
                </span>
                <h3 className="font-bold text-lg text-white">Printable Table Standee Preview</h3>
              </div>
              <button
                onClick={() => setShowQrModal(false)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Select Table to Generate QR */}
            <div className="mb-4 flex items-center gap-2">
              <label className="text-xs text-slate-400 font-medium">Select Standee Table:</label>
              <select
                value={qrTableTarget}
                onChange={(e) => setQrTableTarget(e.target.value)}
                className="bg-slate-800 text-xs text-white border border-slate-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-orange-500 font-bold"
              >
                {tables.map(t => (
                  <option key={t.id} value={t.id}>{t.number} ({t.location})</option>
                ))}
              </select>
            </div>

            {/* Realistic Acrylic Standee Card Mockup */}
            <div className="bg-gradient-to-b from-slate-950 to-slate-900 border-4 border-amber-500/30 rounded-2xl p-5 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />
              
              <div className="text-xl mb-1">🍽️</div>
              <h4 className="font-extrabold text-base text-white tracking-tight">{restaurantInfo.name}</h4>
              <p className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold mt-0.5">
                • {tables.find(t => t.id === qrTableTarget)?.number || qrTableTarget} •
              </p>

              {/* QR Code Container */}
              <div className="my-3 flex justify-center">
                <div className="p-3 bg-white rounded-2xl shadow-xl inline-block">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt="Table QR Code" className="w-44 h-44 rounded-lg" />
                  ) : (
                    <div className="w-44 h-44 bg-slate-200 animate-pulse rounded-lg flex items-center justify-center text-xs text-slate-500">
                      Generating QR...
                    </div>
                  )}
                </div>
              </div>

              {/* Pitch bullet points on standee */}
              <div className="space-y-1 text-slate-300 text-xs font-medium">
                <p className="font-bold text-white">📱 Scan with your phone camera</p>
                <p className="text-[11px] text-slate-400">View Full Menu • Order Directly • Call Waiter</p>
                <div className="pt-2 flex items-center justify-center gap-2 text-[10px] text-emerald-400 font-bold">
                  <span>📶 Free WiFi Inside</span>
                  <span>•</span>
                  <span>⚡ 0 Wait Time</span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-5 flex gap-2">
              <button
                onClick={() => {
                  setActiveTableId(qrTableTarget);
                  setShowQrModal(false);
                }}
                className="flex-1 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-1.5"
              >
                <span>Simulate Guest Scan on this Table 🚀</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
