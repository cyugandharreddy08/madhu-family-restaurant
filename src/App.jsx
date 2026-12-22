import React, { useState, useEffect } from 'react';
import { RestaurantProvider } from './context/RestaurantContext';
import CustomerWebsite from './components/customer/CustomerWebsite';
import OwnerPortal from './components/owner/OwnerPortal';
import StudioSplitSimulator from './components/simulator/StudioSplitSimulator';
import { Smartphone, Flame, Columns, ExternalLink, Wifi, X, Copy, Check } from 'lucide-react';
import QRCode from 'qrcode';

function MasterAppController() {
  // Check URL search params for ?view=customer | ?view=owner | ?view=studio
  const [viewMode, setViewMode] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('view') || params.get('mode');
    if (mode === 'owner') return 'owner';
    if (mode === 'studio') return 'studio';
    return 'customer'; // Default is the Customer Website
  });

  const [wifiInfo, setWifiInfo] = useState(null);
  const [isWifiModalOpen, setIsWifiModalOpen] = useState(false);
  const [wifiQrUrl, setWifiQrUrl] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Fetch local Wi-Fi info from server
  useEffect(() => {
    fetch('/api/network-info')
      .then(res => res.json())
      .then(data => {
        setWifiInfo(data);
        if (data.customerUrl) {
          QRCode.toDataURL(data.customerUrl, { width: 220, margin: 1, color: { dark: '#140E0A', light: '#FFFFFF' } })
            .then(url => setWifiQrUrl(url))
            .catch(() => {});
        }
      })
      .catch(() => {});
  }, []);

  // Keep URL in sync without full reload
  const navigateView = (newMode) => {
    setViewMode(newMode);
    const url = new URL(window.location.href);
    url.searchParams.set('view', newMode);
    window.history.pushState({}, '', url.toString());
  };

  // Open the opposite portal in a new tab for real-time testing
  const openInNewTab = (mode) => {
    const url = new URL(window.location.origin);
    url.searchParams.set('view', mode);
    window.open(url.toString(), '_blank');
  };

  return (
    <div className="relative min-h-screen bg-[#18110D]">
      
      {/* 1. SEPARATE CUSTOMER WEBSITE */}
      {viewMode === 'customer' && (
        <CustomerWebsite
          onSwitchToOwner={() => navigateView('owner')}
          onSwitchToStudio={() => navigateView('studio')}
        />
      )}

      {/* 2. SEPARATE OWNER & KITCHEN PORTAL */}
      {viewMode === 'owner' && (
        <OwnerPortal
          onSwitchToCustomer={() => navigateView('customer')}
          onSwitchToStudio={() => navigateView('studio')}
        />
      )}

      {/* 3. STUDIO SPLIT SIMULATOR (SHOWS BOTH SIDE BY SIDE) */}
      {viewMode === 'studio' && (
        <div className="min-h-screen flex flex-col bg-[#140E0A]">
          <div className="timber-slats border-b border-[#3D2B21] px-4 py-2 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-telugu font-bold text-white text-sm">మధు ఫ్యామిలీ రెస్టారెంట్</span>
              <span className="text-[#F59E0B] font-mono text-[11px]">• Real-Time Studio Split Simulator</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateView('customer')}
                className="px-3 py-1 bg-[#2E2018] hover:bg-[#DC2626] text-white rounded text-xs font-medium"
              >
                Go to Customer Site
              </button>
              <button
                onClick={() => navigateView('owner')}
                className="px-3 py-1 bg-[#2E2018] hover:bg-[#DC2626] text-white rounded text-xs font-medium"
              >
                Go to Owner Portal
              </button>
            </div>
          </div>
          <StudioSplitSimulator />
        </div>
      )}

      {/* FLOATING PORTAL SWITCHER & WI-FI MODAL - ONLY SHOWN IN OWNER OR STUDIO VIEWS (NEVER ON PRODUCTION CUSTOMER SITE) */}
      {viewMode !== 'customer' && (
        <>
          <aside aria-label="Portal Navigation" className="fixed bottom-3 right-3 z-50 bg-[#1A120D]/95 backdrop-blur-md border border-[#3D2B21] rounded-full p-1 shadow-2xl flex items-center gap-1 text-[11px] font-sans">
            
            <button
              onClick={() => navigateView('customer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                viewMode === 'customer'
                  ? 'bg-[#DC2626] text-white font-bold shadow'
                  : 'text-[#D4C5B8] hover:text-white'
              }`}
              title="Customer Ordering Website"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Customer</span>
            </button>

            <button
              onClick={() => navigateView('owner')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                viewMode === 'owner'
                  ? 'bg-[#DC2626] text-white font-bold shadow'
                  : 'text-[#D4C5B8] hover:text-white'
              }`}
              title="Owner & Kitchen Expediter Portal"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Owner Portal</span>
            </button>

            <button
              onClick={() => navigateView('studio')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
                viewMode === 'studio'
                  ? 'bg-[#DC2626] text-white font-bold shadow'
                  : 'text-[#D4C5B8] hover:text-white'
              }`}
              title="Studio Split View"
            >
              <Columns className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Split</span>
            </button>

            <button
              onClick={() => openInNewTab(viewMode === 'customer' ? 'owner' : 'customer')}
              className="p-1.5 rounded-full bg-[#2E2018] hover:bg-[#3D2B21] text-[#F59E0B] transition-colors"
              title={`Open ${viewMode === 'customer' ? 'Owner Portal' : 'Customer Site'} in New Tab to test real-time sync`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            {/* Wi-Fi Cross Device Button */}
            <button
              onClick={() => setIsWifiModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#1F3D24] text-[#4ADE80] hover:bg-[#165B27] border border-[#4ADE80]/30 transition-all font-mono text-[11px]"
              title="Connect Any Smartphone or Device on same Wi-Fi"
            >
              <Wifi className="w-3.5 h-3.5 animate-pulse" />
              <span className="hidden sm:inline">Wi-Fi Connect</span>
            </button>

          </aside>

          {/* WI-FI MULTI-DEVICE CONNECTION MODAL (OWNER / STUDIO CONSOLE ONLY) */}
          {isWifiModalOpen && (
            <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-[#1A120D] text-[#EFE9DE] border border-[#3D2B21] rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fade-in relative">
                <button
                  onClick={() => setIsWifiModalOpen(false)}
                  className="absolute top-4 right-4 text-[#8A847A] hover:text-white p-1 rounded-full bg-[#2E2018]"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 mb-2 text-[#4ADE80]">
                  <Wifi className="w-5 h-5 animate-pulse" />
                  <h3 className="font-serif text-base font-bold text-white">Same Wi-Fi Real-Time Sync</h3>
                </div>
                
                <p className="text-xs text-[#D4C5B8] mb-4 leading-relaxed">
                  Open the Customer website on your mobile phone while keeping the Owner Portal open on your laptop/tablet. Both stay 100% in sync in real-time over your local Wi-Fi network!
                </p>

                {/* QR Code for Mobile */}
                <div className="bg-white p-4 rounded-xl flex flex-col items-center justify-center mb-4">
                  {wifiQrUrl ? (
                    <img src={wifiQrUrl} alt="Wi-Fi Mobile URL QR" className="w-44 h-44 rounded" />
                  ) : (
                    <div className="w-44 h-44 flex items-center justify-center text-xs text-gray-500 font-mono">
                      Loading QR...
                    </div>
                  )}
                  <span className="text-[11px] font-bold text-gray-800 mt-2 text-center">
                    Scan with your phone camera
                  </span>
                </div>

                {/* Direct URLs */}
                <div className="space-y-2 text-xs">
                  <div className="bg-[#120B07] border border-[#3D2B21] rounded-xl p-2.5">
                    <div className="text-[10px] text-[#F59E0B] font-mono uppercase mb-0.5 font-bold">Customer Website URL:</div>
                    <div className="font-mono text-[11px] text-[#4ADE80] break-all select-all">
                      {wifiInfo?.customerUrl || 'http://10.193.61.39:3000/?view=customer'}
                    </div>
                  </div>

                  <div className="bg-[#120B07] border border-[#3D2B21] rounded-xl p-2.5">
                    <div className="text-[10px] text-[#8A847A] font-mono uppercase mb-0.5 font-bold">Owner Portal URL:</div>
                    <div className="font-mono text-[11px] text-[#EFE9DE] break-all select-all">
                      {wifiInfo?.ownerUrl || 'http://10.193.61.39:3000/?view=owner'}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => {
                      const targetUrl = wifiInfo?.customerUrl || 'http://10.193.61.39:3000/?view=customer';
                      navigator.clipboard?.writeText(targetUrl);
                      setCopiedLink(true);
                      setTimeout(() => setCopiedLink(false), 2000);
                    }}
                    className="flex-1 h-9 bg-[#2E2018] hover:bg-[#3D2B21] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Copied!' : 'Copy Mobile Link'}</span>
                  </button>

                  <button
                    onClick={() => setIsWifiModalOpen(false)}
                    className="px-4 h-9 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

    </div>
  );
}

export default function App() {
  return (
    <RestaurantProvider>
      <MasterAppController />
    </RestaurantProvider>
  );
}
