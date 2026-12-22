import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import QRCode from 'qrcode';
import { 
  Users, 
  Bell, 
  CheckCircle2, 
  QrCode, 
  Clock, 
  Receipt, 
  X, 
  Check, 
  ArrowRight,
  CreditCard,
  DollarSign,
  Sparkles,
  Ban,
  AlertTriangle
} from 'lucide-react';

export default function FloorAttendantCanvas() {
  const { 
    tables, 
    chits, 
    serviceQueue, 
    dismissServiceCall, 
    advanceChitStage, 
    establishment, 
    setActiveTableId,
    getTableBillDetails,
    confirmPaymentDone,
    startNewTableSession,
    markChitItemOutOfStock
  } = useRestaurant();

  const [selectedTable, setSelectedTable] = useState(null);
  const [standeeTableTarget, setStandeeTableTarget] = useState('T01');
  const [isStandeeModalOpen, setIsStandeeModalOpen] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  const [paymentNotice, setPaymentNotice] = useState(null);
  const [wifiNetworkInfo, setWifiNetworkInfo] = useState(null);
  const [stockConfirmTarget, setStockConfirmTarget] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI PhonePe / GPay');

  // Fetch local Wi-Fi IP so QR codes point to real smartphone-accessible URL
  useEffect(() => {
    fetch('/api/network-info')
      .then(res => res.json())
      .then(data => setWifiNetworkInfo(data))
      .catch(() => {});
  }, []);

  // Generate QR code for standee using Wi-Fi IP
  useEffect(() => {
    if (isStandeeModalOpen) {
      const host = wifiNetworkInfo?.wifiIp ? `${wifiNetworkInfo.wifiIp}:3000` : window.location.host;
      const protocol = window.location.protocol;
      const url = `${protocol}//${host}/?table=${standeeTableTarget}`;
      QRCode.toDataURL(url, {
        width: 240,
        margin: 1,
        color: {
          dark: '#171513',
          light: '#FDFCFA'
        }
      }).then(dataUrl => {
        setQrCodeDataUrl(dataUrl);
      }).catch(err => {
        console.error('QR code error:', err);
      });
    }
  }, [isStandeeModalOpen, standeeTableTarget, wifiNetworkInfo]);

  const handlePaymentDone = (tableId, e) => {
    if (e) e.stopPropagation();
    const bill = getTableBillDetails(tableId);
    confirmPaymentDone(tableId, paymentMethod);
    setSelectedTable(null);
    setPaymentNotice(`Payment of ₹${bill.grandTotal} (${paymentMethod}) confirmed for Table ${tableId.replace('T0', '')}! Customer receipt sent.`);
    setTimeout(() => setPaymentNotice(null), 4000);
  };

  const handleConfirmStockOut = () => {
    if (!stockConfirmTarget) return;
    const { chitId, dishId, dishName } = stockConfirmTarget;
    markChitItemOutOfStock(chitId, dishId, dishName);
    setPaymentNotice(`"${dishName}" marked OUT OF STOCK (86) and removed from order.`);
    setStockConfirmTarget(null);
    setTimeout(() => setPaymentNotice(null), 4000);
  };

  const getTableColorState = (table) => {
    const bill = getTableBillDetails(table.id);

    // Check urgent service call
    const call = serviceQueue.find(s => s.tableId === table.id);
    if (call) {
      return {
        stateLabel: call.callType === 'bill_settlement' ? 'Bill requested' : 'Waiter called',
        badgeClass: 'bg-[#DC2626] text-white font-bold animate-pulse',
        cardBorder: 'border-[#DC2626]/80 shadow-[0_0_12px_rgba(220,38,38,0.25)]',
        call,
        bill
      };
    }

    if (bill.status === 'bill_requested' || table.status === 'settlement_requested') {
      return {
        stateLabel: 'Bill requested',
        badgeClass: 'bg-[#F59E0B] text-black font-bold animate-pulse',
        cardBorder: 'border-[#F59E0B]/80 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
        bill
      };
    }

    // Check chit status
    const activeChit = chits.find(c => c.tableId === table.id && c.status !== 'completed');
    if (activeChit) {
      if (activeChit.status === 'plated_pass') {
        return {
          stateLabel: 'Food ready to serve',
          badgeClass: 'bg-[#4CC38A] text-black font-bold',
          cardBorder: 'border-[#4CC38A]/60 shadow-[0_0_12px_rgba(76,195,138,0.15)]',
          chit: activeChit,
          bill
        };
      }
      if (activeChit.status === 'in_fire' || activeChit.status === 'received') {
        return {
          stateLabel: 'Cooking in kitchen',
          badgeClass: 'bg-[#F59E0B] text-black font-bold',
          cardBorder: 'border-[#F59E0B]/50',
          chit: activeChit,
          bill
        };
      }
    }

    if (bill.items.length > 0) {
      return {
        stateLabel: 'Dining in progress',
        badgeClass: 'bg-[#27231E] text-[#AAA398]',
        cardBorder: 'border-white/[0.12]',
        bill
      };
    }

    return {
      stateLabel: 'Table available',
      badgeClass: 'bg-[#1D1A17] text-[#8A847A] border border-white/[0.06]',
      cardBorder: 'border-white/[0.08]',
      bill
    };
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#171513] text-[#EFE9DE] flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-[#12110F] border-b border-white/[0.08] px-6 h-14 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-control bg-[#1D1A17] border border-white/[0.08] flex items-center justify-center text-[#EFE9DE]">
            <Users className="w-4 h-4 stroke-[1.5] text-[#C4823F]" />
          </div>
          <div className="flex items-baseline gap-2">
            <h1 className="font-serif text-sm font-medium text-[#EFE9DE]">
              Dining Room & Tables Overview
            </h1>
            <span className="text-xs text-[#8A847A] hidden sm:inline">
              Live status for Tables 1 to 6 · Running Bills & 1-Tap Payment Confirmation
            </span>
          </div>
        </div>

        {/* Wi-Fi & Generate Standee Buttons */}
        <div className="flex items-center gap-3">
          {wifiNetworkInfo?.wifiIp && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-[#1A1613] border border-[#22C55E]/30 rounded-control text-[11px] text-[#22C55E]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></span>
              <span className="font-mono text-white/90">Wi-Fi: {wifiNetworkInfo.wifiIp}:3000</span>
            </div>
          )}

          <button
            onClick={() => setIsStandeeModalOpen(true)}
            className="h-8 px-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-[#DC2626] text-xs font-semibold rounded-control flex items-center gap-2 transition-colors press-scale shadow"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Print Table QR Standee</span>
          </button>
        </div>
      </header>

      {/* Main Floor Content */}
      <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto max-w-7xl mx-auto w-full">
        
        {/* Executive Hall KPI Strip */}
        {(() => {
          const tableBills = tables.map(t => getTableBillDetails(t.id));
          const occupiedCount = tableBills.filter(b => b.grandTotal > 0 && b.status !== 'paid').length;
          const runningHallTotal = tableBills.reduce((sum, b) => sum + (b.status !== 'paid' ? b.grandTotal : 0), 0);
          const activeTicketsCount = chits.filter(c => ['received', 'in_fire', 'plated_pass'].includes(c.status)).length;
          return (
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-3.5">
                <span className="text-[11px] font-mono text-[#8A847A] uppercase tracking-wider block">Active Tables</span>
                <div className="text-xl font-serif font-bold text-[#FFF8F0] mt-1 tabular-nums">
                  {occupiedCount} <span className="text-xs font-mono text-[#8A847A] font-normal">/ {tables.length}</span>
                </div>
              </div>
              <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-3.5">
                <span className="text-[11px] font-mono text-[#8A847A] uppercase tracking-wider block">Kitchen Tickets</span>
                <div className="text-xl font-serif font-bold text-[#F59E0B] mt-1 tabular-nums">
                  {activeTicketsCount} <span className="text-xs font-mono text-[#8A847A] font-normal">in progress</span>
                </div>
              </div>
              <div className="bg-[#1D1A17] border border-white/[0.08] rounded-card p-3.5">
                <span className="text-[11px] font-mono text-[#8A847A] uppercase tracking-wider block">Waiter / Bill Calls</span>
                <div className={`text-xl font-serif font-bold mt-1 tabular-nums ${serviceQueue.length > 0 ? 'text-[#EF4444]' : 'text-[#4CC38A]'}`}>
                  {serviceQueue.length} <span className="text-xs font-mono text-[#8A847A] font-normal">{serviceQueue.length === 1 ? 'pending' : 'pending'}</span>
                </div>
              </div>
              <div className="bg-[#1D1A17] border border-[#4CC38A]/30 rounded-card p-3.5">
                <span className="text-[11px] font-mono text-[#8A847A] uppercase tracking-wider block">Running Hall Total</span>
                <div className="text-xl font-serif font-bold text-[#4CC38A] mt-1 tabular-nums">
                  ₹{runningHallTotal.toLocaleString('en-IN')}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Payment Confirmation Toast Notification */}
        {paymentNotice && (
          <div className="p-3 bg-[#4CC38A]/15 border border-[#4CC38A]/70 rounded-card text-xs text-[#4CC38A] font-semibold flex items-center justify-between shadow-lg">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{paymentNotice}</span>
            </span>
            <button onClick={() => setPaymentNotice(null)} className="text-xs underline text-white ml-3 flex-shrink-0">Dismiss</button>
          </div>
        )}

        {/* Urgent Service Calls Dispatch Row */}
        {serviceQueue.length > 0 && (
          <div className="bg-[#1D1A17] border border-[#DC2626]/40 rounded-card p-4">
            <div className="flex items-center justify-between mb-3 border-b border-white/[0.08] pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#EF4444]">
                <Bell className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Active Waiter Calls & Bill Requests ({serviceQueue.length})</span>
              </div>
              <span className="text-xs text-[#8A847A] font-mono">Immediate Table Action</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {serviceQueue.map(call => {
                const bill = getTableBillDetails(call.tableId);
                const isBillRequest = call.callType === 'bill_settlement';

                return (
                  <div
                    key={call.id}
                    className="bg-[#171513] border border-[#DC2626]/30 rounded-control p-3 flex justify-between items-center gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#FFF8F0]">{call.tableName}</span>
                        <span className="text-[11px] font-mono text-[#F59E0B]">({call.timeAgo})</span>
                      </div>
                      <p className="text-xs text-[#AAA398] mt-0.5">{call.title}</p>
                      {bill.grandTotal > 0 && (
                        <span className="text-[11px] font-mono font-bold text-[#4CC38A] block mt-1">
                          Total Bill: ₹{bill.grandTotal}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 flex-shrink-0">
                      {isBillRequest && bill.grandTotal > 0 && (
                        <button
                          onClick={(e) => handlePaymentDone(call.tableId, e)}
                          className="h-7 px-3 bg-[#4CC38A] hover:bg-[#3db078] text-black rounded-control text-xs font-mono font-bold flex items-center gap-1 transition-colors press-scale shadow"
                        >
                          <Check className="w-3 h-3 stroke-[2.5]" />
                          <span>Payment Done</span>
                        </button>
                      )}
                      <button
                        onClick={() => dismissServiceCall(call.id)}
                        className="h-6 px-2.5 bg-[#27231E] hover:bg-white hover:text-black text-[#AAA398] rounded-control text-[11px] font-mono flex items-center justify-center transition-colors"
                        title="Dismiss notification"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tables Matrix */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-serif text-sm font-medium text-[#EFE9DE]">
                Dining Hall & AC Hall (Tables 1 to 6)
              </h3>
              <p className="text-xs text-[#8A847A] mt-0.5">
                Bills keep accumulating until owner clicks "Payment Done".
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#8A847A]">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#1D1A17] border border-white/20"></span> Available</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span> Cooking</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#4CC38A]"></span> Food Ready</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]"></span> Bill Requested</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4">
            {tables.map(table => {
              const state = getTableColorState(table);
              const bill = state.bill;
              const hasRunningBill = bill.grandTotal > 0;
              const isSettlementRequested = table.status === 'settlement_requested' || bill.status === 'bill_requested';

              return (
                <div
                  key={table.id}
                  onClick={() => setSelectedTable(table)}
                  className={`bg-[#1D1A17] border rounded-card p-4 transition-all cursor-pointer hover:bg-[#221E19] flex flex-col justify-between min-h-[190px] ${state.cardBorder}`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-serif text-base font-bold text-[#FFF8F0]">{table.name}</h4>
                        <span className="text-xs text-[#8A847A] block font-mono">
                          {table.zone} · {table.capacity} Seats
                        </span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-medium ${state.badgeClass}`}>
                        {state.stateLabel}
                      </span>
                    </div>

                    {/* Running Bill Summary */}
                    {hasRunningBill ? (
                      <div className="mt-2.5 p-2.5 rounded-control bg-[#171513] border border-white/[0.08] text-xs">
                        <div className="flex justify-between items-center text-[#AAA398] font-mono text-[11px] mb-1">
                          <span>Cumulative Bill ({bill.roundsCount} {bill.roundsCount === 1 ? 'Round' : 'Rounds'})</span>
                          <span className="text-[#4CC38A] font-bold text-sm">₹{bill.grandTotal}</span>
                        </div>
                        <p className="text-[#EFE9DE] font-serif truncate text-xs">
                          {bill.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                        </p>
                      </div>
                    ) : (
                      <p className="text-[#8A847A] text-xs italic mt-3 font-mono">
                        No active orders on this table.
                      </p>
                    )}
                  </div>

                  {/* Card Actions Footer */}
                  <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    {hasRunningBill ? (
                      <button
                        onClick={(e) => handlePaymentDone(table.id, e)}
                        className={`h-8 px-3 rounded-control text-xs font-mono font-bold flex items-center gap-1.5 transition-colors press-scale ${
                          isSettlementRequested
                            ? 'bg-[#4CC38A] hover:bg-[#3db078] text-black shadow-md w-full justify-center'
                            : 'bg-[#27231E] hover:bg-[#4CC38A] hover:text-black text-[#EFE9DE] border border-white/[0.1]'
                        }`}
                        title="Click when guest pays via UPI or Cash"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Payment Done (₹{bill.grandTotal})</span>
                      </button>
                    ) : (
                      <span className="text-xs font-mono text-[#8A847A]">Click to inspect table</span>
                    )}

                    <div className="flex items-center gap-1 text-xs font-mono text-[#8A847A] flex-shrink-0">
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8A847A]" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </main>

      {/* Selected Table Inspection Drawer / Modal */}
      {selectedTable && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1D1A17] border border-white/[0.12] rounded-card max-w-lg w-full p-5 shadow-2xl">
            <div className="flex justify-between items-center mb-4 border-b border-white/[0.08] pb-3">
              <div>
                <h3 className="font-serif text-base font-bold text-[#FFF8F0]">
                  {selectedTable.name} Cumulative Bill & Status
                </h3>
                <span className="text-xs text-[#8A847A] font-mono">
                  {selectedTable.zone} · Capacity {selectedTable.capacity} guests
                </span>
              </div>
              <button
                onClick={() => setSelectedTable(null)}
                className="w-8 h-8 rounded-control bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            {(() => {
              const bill = getTableBillDetails(selectedTable.id);
              return (
                <div className="space-y-4 text-xs font-mono">
                  <div className="bg-[#171513] p-3 rounded-control border border-white/[0.06] flex justify-between items-center">
                    <div>
                      <span className="text-[#8A847A] block">Table State</span>
                      <span className="text-[#EFE9DE] font-semibold text-sm">{getTableColorState(selectedTable).stateLabel}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#8A847A] block">Total Orders Fired</span>
                      <span className="text-[#F59E0B] font-bold text-sm">{bill.roundsCount} Rounds</span>
                    </div>
                  </div>

                  {/* Cumulative Items Breakdown */}
                  {bill.items.length > 0 ? (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-[#8A847A] border-b border-white/[0.06] pb-1">
                        <span>All Items Added Until Now</span>
                        <span>Amount</span>
                      </div>
                      <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                        {bill.items.map((it, i) => (
                          <div key={i} className="flex justify-between items-center bg-[#171513] p-2 rounded border border-white/[0.04]">
                            <span className="text-[#FFF8F0] font-sans min-w-0 pr-2 truncate">
                              <span className="font-bold text-[#F59E0B] font-mono mr-2">{it.qty}x</span>
                              {it.name}
                            </span>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="text-[#AAA398] font-mono">₹{it.price * it.qty}</span>
                              <button
                                onClick={() => {
                                  const matchingChit = chits.find(c => c.tableId === selectedTable.id && c.items?.some(ci => (ci.id === it.id || ci.name === it.name) && c.status !== 'completed'));
                                  setStockConfirmTarget({
                                    tableId: selectedTable.id,
                                    chitId: matchingChit?.id || null,
                                    dishId: it.id,
                                    dishName: it.name
                                  });
                                }}
                                className="h-6 px-1.5 rounded bg-red-950/60 hover:bg-red-800 border border-red-800/50 text-red-300 hover:text-white text-[10px] font-mono font-bold flex items-center gap-1 transition-colors"
                                title="Declare Stock Over for this dish"
                              >
                                <Ban className="w-3 h-3 text-red-400" />
                                <span>86 Out</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Financial Math */}
                      <div className="bg-[#171513] p-3 rounded-control border border-white/[0.08] space-y-1 pt-2">
                        <div className="flex justify-between text-[#8A847A]">
                          <span>Subtotal:</span>
                          <span>₹{bill.subtotal}</span>
                        </div>
                        <div className="flex justify-between text-[#8A847A]">
                          <span>GST (5%):</span>
                          <span>₹{bill.tax}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-[#FFF8F0] pt-1.5 border-t border-white/[0.08]">
                          <span>Total Amount to Collect:</span>
                          <span className="text-[#4CC38A] text-base">₹{bill.grandTotal}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[#8A847A] italic text-center py-4">
                      No dishes ordered yet for this table.
                    </p>
                  )}

                  {/* Payment Mode Selector */}
                  {bill.grandTotal > 0 && bill.status !== 'paid' && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] text-[#8A847A] block">Payment Method Received:</span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {['UPI PhonePe / GPay', 'Cash', 'Card'].map(mode => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setPaymentMethod(mode)}
                            className={`h-8 px-2 rounded-control text-[11px] font-medium border transition-colors ${
                              paymentMethod === mode
                                ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#F59E0B] font-bold'
                                : 'bg-[#171513] border-white/[0.08] text-[#AAA398] hover:text-white'
                            }`}
                          >
                            {mode === 'UPI PhonePe / GPay' ? 'UPI / QR' : mode}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-5 pt-3 border-t border-white/[0.08] flex flex-wrap gap-2">
                    {bill.grandTotal > 0 && bill.status !== 'paid' && (
                      <button
                        onClick={(e) => handlePaymentDone(selectedTable.id, e)}
                        className="flex-1 min-w-[180px] h-10 bg-[#4CC38A] hover:bg-[#3db078] text-black font-bold text-xs rounded-control transition-colors press-scale flex items-center justify-center gap-2 shadow-lg"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Confirm Payment Done (₹{bill.grandTotal})</span>
                      </button>
                    )}
                    {(bill.grandTotal > 0 || bill.status === 'paid') && (
                      <button
                        onClick={() => {
                          startNewTableSession(selectedTable.id);
                          setSelectedTable(null);
                          setPaymentNotice(`${selectedTable.name} cleared and ready for new guests.`);
                          setTimeout(() => setPaymentNotice(null), 3500);
                        }}
                        className="h-10 px-3 bg-[#27231E] hover:bg-red-950 text-[#AAA398] hover:text-red-300 border border-white/[0.08] text-xs font-medium rounded-control transition-colors"
                      >
                        Clear Table
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setStandeeTableTarget(selectedTable.id);
                        setIsStandeeModalOpen(true);
                        setSelectedTable(null);
                      }}
                      className="h-10 px-3 bg-[#27231E] hover:bg-[#342F29] text-[#EFE9DE] text-xs font-medium rounded-control transition-colors"
                    >
                      QR Standee
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TABLETOP STANDEE PREVIEW MODAL */}
      {isStandeeModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1D1A17] border border-white/[0.12] rounded-card max-w-sm w-full p-5 shadow-2xl">
            
            <div className="flex justify-between items-center mb-3 border-b border-white/[0.08] pb-2.5">
              <div>
                <span className="text-[11px] font-mono text-[#8A847A]">
                  Print Collateral
                </span>
                <h3 className="font-serif text-sm font-medium text-[#EFE9DE]">
                  Table QR Code Standee
                </h3>
              </div>
              <button
                onClick={() => setIsStandeeModalOpen(false)}
                className="w-7 h-7 rounded-control bg-[#27231E] text-[#8A847A] hover:text-[#EFE9DE] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Target table selector */}
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="text-[#8A847A]">Select Table (1 - 6):</span>
              <select
                value={standeeTableTarget}
                onChange={(e) => setStandeeTableTarget(e.target.value)}
                className="bg-[#171513] text-[#EFE9DE] border border-white/[0.12] rounded-control px-2.5 h-8 focus:outline-none focus:border-[#C4823F] font-mono text-xs cursor-pointer"
              >
                {tables.map(t => (
                  <option key={t.id} value={t.id}>{t.name} ({t.zone})</option>
                ))}
              </select>
            </div>

            {/* Clean Standee Mockup */}
            <div className="bg-[#FAF7F2] text-[#171513] border-2 border-[#DC2626]/40 rounded-control p-5 text-center shadow-lg">
              <div className="w-10 h-10 mx-auto rounded-xl border-2 border-[#DC2626] bg-[#18110D] flex items-center justify-center text-center shadow-madhu-sign mb-2">
                <span className="font-telugu font-black text-sm text-[#DC2626]">మధు</span>
              </div>
              <h4 className="font-telugu text-base font-black tracking-wide text-[#DC2626]">
                మధు ఫ్యామిలీ రెస్టారెంట్
              </h4>
              <p className="font-serif text-xs font-bold text-[#171513]">
                {establishment.name} · Kurnool
              </p>
              <p className="text-[10px] font-mono text-[#8A847A] mt-0.5">
                {tables.find(t => t.id === standeeTableTarget)?.name || standeeTableTarget} · {tables.find(t => t.id === standeeTableTarget)?.zone || 'Dining Hall'}
              </p>

              {/* QR Image */}
              <div className="my-3 flex justify-center">
                <div className="p-2 bg-white border border-black/10 rounded-control shadow-sm inline-block">
                  {qrCodeDataUrl ? (
                    <img src={qrCodeDataUrl} alt="Table QR Code" className="w-36 h-36 rounded" />
                  ) : (
                    <div className="w-36 h-36 bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                      Generating QR...
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-0.5">
                <p className="font-serif text-xs font-bold text-[#171513]">
                  Scan to order from your phone
                </p>
                <p className="text-[10px] text-[#8A847A] font-mono">
                  Direct Kitchen Order · Instant Waiter Call
                </p>
                {wifiNetworkInfo?.wifiIp && (
                  <p className="text-[10px] text-[#DC2626] font-mono mt-1 pt-1 border-t border-black/10">
                    Same Wi-Fi URL: http://{wifiNetworkInfo.wifiIp}:3000/?table={standeeTableTarget}
                  </p>
                )}
              </div>
            </div>

            {/* Action */}
            <div className="mt-4 flex flex-col gap-2">
              {wifiNetworkInfo?.wifiIp && (
                <button
                  onClick={() => {
                    const fullUrl = `http://${wifiNetworkInfo.wifiIp}:3000/?table=${standeeTableTarget}`;
                    navigator.clipboard?.writeText(fullUrl);
                    alert(`Copied link for Table ${standeeTableTarget.replace('T0','')}:\n${fullUrl}\n\nOpen this on any mobile browser connected to the same Wi-Fi!`);
                  }}
                  className="w-full h-8 bg-[#27231E] hover:bg-[#332D27] text-[#EFE9DE] border border-white/[0.12] text-xs font-medium rounded-control transition-colors"
                >
                  Copy Smartphone Wi-Fi Link
                </button>
              )}
              <button
                onClick={() => {
                  setActiveTableId(standeeTableTarget);
                  setIsStandeeModalOpen(false);
                }}
                className="w-full h-9 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-xs rounded-control transition-colors press-scale"
              >
                Switch Customer Screen to this Table
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 86 OUT OF STOCK CONFIRMATION DIALOG */}
      {stockConfirmTarget && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-[#1C1410] border border-red-500/50 rounded-2xl max-w-sm w-full p-5 shadow-2xl text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-red-900/40 border border-red-500/50 flex items-center justify-center mx-auto text-red-400">
              <Ban className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white">Declare Stock Over?</h3>
              <p className="text-xs text-[#AAA398] mt-1">
                Are you sure <strong className="text-white">"{stockConfirmTarget.dishName}"</strong> is out of stock?
              </p>
            </div>
            <p className="text-[11px] text-[#F59E0B] bg-[#2E2018] p-2.5 rounded-xl border border-[#3D2B21] text-left">
              • Marks dish <strong>SOLD OUT</strong> across all menus.<br/>
              • Removes it from Table {stockConfirmTarget.tableId?.replace('T0', '')}'s order and reduces their bill.<br/>
              • Sends an immediate alert to the customer's mobile screen.
            </p>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setStockConfirmTarget(null)}
                className="flex-1 h-9 bg-[#27231E] hover:bg-[#342F29] text-[#AAA398] text-xs font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmStockOut}
                className="flex-1 h-9 bg-red-700 hover:bg-red-600 text-white text-xs font-bold rounded-xl transition-colors shadow"
              >
                Confirm 86 Out
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
