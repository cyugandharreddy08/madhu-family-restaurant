import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { 
  ESTABLISHMENT, 
  MENU_ITEMS, 
  INITIAL_FLOOR_TABLES, 
  INITIAL_KITCHEN_CHITS, 
  INITIAL_DISPATCH_CALLS 
} from '../data/restaurantData';
import { acoustics } from '../utils/soundEffects';

const RestaurantContext = createContext(null);

const STORE_KEYS = {
  MENU: 'madhu_rayalaseema_v5_menu',
  TABLES: 'madhu_rayalaseema_v5_tables',
  CHITS: 'madhu_rayalaseema_v5_chits',
  DISPATCH: 'madhu_rayalaseema_v5_dispatch',
  ACTIVE_TABLE: 'madhu_rayalaseema_v5_active_table',
  SESSIONS: 'madhu_rayalaseema_v5_sessions'
};

const INITIAL_TABLE_SESSIONS = {
  T01: { tableId: 'T01', status: 'idle', orders: [], billRequestedAt: null, paidAt: null, paymentMethod: null },
  T02: {
    tableId: 'T02',
    status: 'ordered',
    orders: [
      {
        id: 'CHIT-2002',
        round: 1,
        firedAt: Date.now() - 14 * 60 * 1000,
        items: [
          { id: 'item_9_mla_pesarattu', name: 'MLA Pesarattu', qty: 2, price: 110, notes: 'Extra ginger allam chutney' },
          { id: 'item_137_filter_coffee', name: 'Filter Coffee', qty: 2, price: 40, notes: 'Frothy and hot' }
        ],
        subtotal: 300,
        tax: 15,
        total: 315
      }
    ],
    billRequestedAt: null,
    paidAt: null,
    paymentMethod: null
  },
  T03: {
    tableId: 'T03',
    status: 'ordered',
    orders: [
      {
        id: 'CHIT-2003',
        round: 1,
        firedAt: Date.now() - 8 * 60 * 1000,
        items: [
          { id: 'item_80_rayalaseema_chicken_dum_biryani', name: 'Rayalaseema Chicken Dum Biryani', qty: 2, price: 310, notes: 'Traditional Andhra Fiery Spice' },
          { id: 'item_29_rayalaseema_chicken_fry', name: 'Rayalaseema Chicken Fry', qty: 1, price: 260, notes: 'Extra crispy curry leaves' },
          { id: 'item_116_garlic_naan', name: 'Garlic Naan', qty: 3, price: 70, notes: 'Hot from tandoor' }
        ],
        subtotal: 1090,
        tax: 55,
        total: 1145
      }
    ],
    billRequestedAt: null,
    paidAt: null,
    paymentMethod: null
  },
  T04: { tableId: 'T04', status: 'idle', orders: [], billRequestedAt: null, paidAt: null, paymentMethod: null },
  T05: {
    tableId: 'T05',
    status: 'bill_requested',
    orders: [
      {
        id: 'CHIT-2005',
        round: 1,
        firedAt: Date.now() - 40 * 60 * 1000,
        items: [
          { id: 'item_86_mutton_dum_biryani', name: 'Mutton Dum Biryani', qty: 2, price: 420 },
          { id: 'item_56_rayalaseema_mutton_curry', name: 'Rayalaseema Mutton Curry', qty: 1, price: 390 },
          { id: 'item_117_butter_naan', name: 'Butter Naan', qty: 4, price: 60 },
          { id: 'item_119_qubani_ka_meetha', name: 'Qubani Ka Meetha', qty: 2, price: 140 }
        ],
        subtotal: 1750,
        tax: 88,
        total: 1838
      }
    ],
    billRequestedAt: Date.now() - 3 * 60 * 1000,
    paidAt: null,
    paymentMethod: null
  },
  T06: { tableId: 'T06', status: 'idle', orders: [], billRequestedAt: null, paidAt: null, paymentMethod: null }
};

export function RestaurantProvider({ children }) {
  // Active guest table (supports ?table=T01..T06 or ?table=1..6 from QR standees)
  const [activeTableId, setActiveTableId] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawTable = params.get('table');
      if (rawTable) {
        const upper = rawTable.trim().toUpperCase();
        const normalized = /^T0[1-6]$/.test(upper)
          ? upper
          : /^[1-6]$/.test(upper)
          ? `T0${upper}`
          : null;
        if (normalized) return normalized;
      }
    } catch {
      // ignore URL parse error
    }
    return localStorage.getItem(STORE_KEYS.ACTIVE_TABLE) || 'T01';
  });

  // Menu items with live 86ing / out of stock toggle
  const [menu, setMenu] = useState(() => {
    const saved = localStorage.getItem(STORE_KEYS.MENU);
    return saved ? JSON.parse(saved) : MENU_ITEMS;
  });

  // Real floor tables
  const [tables, setTables] = useState(() => {
    const saved = localStorage.getItem(STORE_KEYS.TABLES);
    return saved ? JSON.parse(saved) : INITIAL_FLOOR_TABLES;
  });

  // Kitchen chits / tickets
  const [chits, setChits] = useState(() => {
    const saved = localStorage.getItem(STORE_KEYS.CHITS);
    return saved ? JSON.parse(saved) : INITIAL_KITCHEN_CHITS;
  });

  // Attendant service dispatch queue
  const [serviceQueue, setServiceQueue] = useState(() => {
    const saved = localStorage.getItem(STORE_KEYS.DISPATCH);
    return saved ? JSON.parse(saved) : INITIAL_DISPATCH_CALLS;
  });

  // Cumulative table session billing state
  const [tableSessions, setTableSessions] = useState(() => {
    const saved = localStorage.getItem(STORE_KEYS.SESSIONS);
    return saved ? JSON.parse(saved) : INITIAL_TABLE_SESSIONS;
  });

  // Cart for current active table
  const [cart, setCart] = useState([]);
  
  // Audio state
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Pitch Deck Presentation Modal
  const [isExecutivePitchOpen, setIsExecutivePitchOpen] = useState(false);

  // Live kitchen alerts for customers (e.g. dish out of stock)
  const [kitchenAlerts, setKitchenAlerts] = useState([]);

  // Unique client ID per tab/device to avoid self-echoing SSE messages
  const [clientId] = useState(() => Math.random().toString(36).substring(2, 9) + Date.now().toString(36));
  const processedEventIdsRef = useRef(new Set());

  useEffect(() => {
    acoustics.enabled = soundEnabled;
  }, [soundEnabled]);

  // Central event reducer for incoming multi-device events
  const handleIncomingEvent = useCallback(({ action, payload, senderId, eventId }) => {
    if (senderId && senderId === clientId) return; // Don't duplicate self-action
    if (eventId) {
      if (processedEventIdsRef.current.has(eventId)) return; // Prevent BroadcastChannel + SSE double-delivery
      processedEventIdsRef.current.add(eventId);
      if (processedEventIdsRef.current.size > 200) {
        const firstKey = processedEventIdsRef.current.values().next().value;
        processedEventIdsRef.current.delete(firstKey);
      }
    }

    if (action === 'NEW_CHIT_FIRED') {
      setChits(prev => [payload.chit, ...prev.filter(c => c.id !== payload.chit.id)]);
      setTables(prev => prev.map(t => t.id === payload.chit.tableId ? { ...t, status: 'in_expediter' } : t));
      if (payload.session) {
        setTableSessions(prev => ({ ...prev, [payload.session.tableId]: payload.session }));
      }
      acoustics.playOrderFired();
    } else if (action === 'CHIT_STAGE_ADVANCED') {
      setChits(prev => prev.map(c => c.id === payload.chitId ? { ...c, status: payload.newStatus } : c));
      if (payload.newStatus === 'plated_pass') {
        acoustics.playCourseReady();
      }
    } else if (action === 'BILL_REQUESTED') {
      setTableSessions(prev => ({
        ...prev,
        [payload.tableId]: {
          ...(prev[payload.tableId] || {}),
          status: 'bill_requested',
          billRequestedAt: payload.requestedAt
        }
      }));
      setTables(prev => prev.map(t => t.id === payload.tableId ? { ...t, status: 'settlement_requested' } : t));
      acoustics.playStaffDispatch();
    } else if (action === 'PAYMENT_CONFIRMED') {
      setTableSessions(prev => ({
        ...prev,
        [payload.tableId]: {
          ...(prev[payload.tableId] || {}),
          status: 'paid',
          paidAt: payload.settledAt,
          paymentMethod: payload.method
        }
      }));
      setTables(prev => prev.map(t => t.id === payload.tableId ? { ...t, status: 'vacant', activeChitId: null } : t));
      setChits(prev => prev.map(c => c.tableId === payload.tableId ? { ...c, status: 'completed' } : c));
      setKitchenAlerts(prev => prev.filter(a => a.tableId !== payload.tableId));
      acoustics.playCourseReady();
    } else if (action === 'SESSION_RESET') {
      setTableSessions(prev => ({
        ...prev,
        [payload.tableId]: { tableId: payload.tableId, status: 'idle', orders: [], billRequestedAt: null, paidAt: null, paymentMethod: null }
      }));
      setTables(prev => prev.map(t => t.id === payload.tableId ? { ...t, status: 'vacant', activeChitId: null } : t));
      setChits(prev => prev.map(c => c.tableId === payload.tableId ? { ...c, status: 'completed' } : c));
      setKitchenAlerts(prev => prev.filter(a => a.tableId !== payload.tableId));
    } else if (action === 'SERVICE_DISPATCHED') {
      setServiceQueue(prev => [payload.call, ...prev.filter(c => c.id !== payload.call.id)]);
      acoustics.playStaffDispatch();
    } else if (action === 'SERVICE_RESOLVED') {
      setServiceQueue(prev => prev.filter(c => c.id !== payload.callId));
    } else if (action === 'STOCK_TOGGLED') {
      setMenu(prev => prev.map(m => m.id === payload.dishId ? { ...m, available: payload.available } : m));
    } else if (action === 'CHIT_MODIFIED') {
      const { chitId, tableId, items, subtotal, tax, total, specialInstructions, isEmpty } = payload;
      setChits(prev => prev.map(c => {
        if (c.id === chitId) {
          return {
            ...c,
            items,
            subtotal,
            tax,
            total,
            status: isEmpty ? 'completed' : c.status,
            specialInstructions: specialInstructions !== undefined ? specialInstructions : c.specialInstructions
          };
        }
        return c;
      }));
      setTableSessions(prev => {
        const session = prev[tableId];
        if (!session) return prev;
        const updatedOrders = isEmpty
          ? (session.orders || []).filter(ord => ord.id !== chitId)
          : (session.orders || []).map(ord => {
              if (ord.id === chitId) {
                return {
                  ...ord,
                  items,
                  subtotal,
                  tax,
                  total,
                  specialInstructions: specialInstructions !== undefined ? specialInstructions : ord.specialInstructions
                };
              }
              return ord;
            });
        return {
          ...prev,
          [tableId]: {
            ...session,
            status: updatedOrders.length === 0 ? 'idle' : session.status,
            orders: updatedOrders
          }
        };
      });
      acoustics.playServiceBell();
    } else if (action === 'STOCK_OUT_ALERT') {
      const { dishId, dishName, chitId, tableId } = payload;
      setMenu(prev => prev.map(m => (m.id === dishId || m.name === dishName) ? { ...m, available: false } : m));
      setKitchenAlerts(prev => [
        {
          id: `ALERT-${Date.now()}`,
          tableId,
          dishName,
          chitId,
          message: `Kitchen Alert: "${dishName}" has run out of stock and was removed from your order. Your table bill was updated.`
        },
        ...prev
      ]);
      acoustics.playStaffDispatch();
    } else if (action === 'RESET_DEMO') {
      setMenu(MENU_ITEMS);
      setTables(INITIAL_FLOOR_TABLES);
      setChits(INITIAL_KITCHEN_CHITS);
      setServiceQueue(INITIAL_DISPATCH_CALLS);
      setTableSessions(INITIAL_TABLE_SESSIONS);
      setCart([]);
    }
  }, [clientId]);

  // Broadcast sync across all open tabs AND across all WiFi devices via SSE backend
  const broadcastSync = useCallback((action, payload) => {
    const eventEnvelope = {
      action,
      payload,
      senderId: clientId,
      eventId: `${clientId}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ts: Date.now()
    };

    // 1. Same-browser broadcast channel
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        const bc = new BroadcastChannel('madhu_sync_bus');
        bc.postMessage(eventEnvelope);
        bc.close();
      } catch {
        // channel fallback
      }
    }

    // 2. Cross-device Wi-Fi network broadcast via server SSE
    try {
      fetch('/api/sync/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventEnvelope)
      }).catch(() => {
        // Offline / server unreachable fallback
      });
    } catch {
      // fetch error ignored
    }
  }, [clientId]);

  // Real-time listener: BroadcastChannel (local tabs) + Server-Sent Events (WiFi devices)
  useEffect(() => {
    // 1. BroadcastChannel for fast local same-device sync
    let bc = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      bc = new BroadcastChannel('madhu_sync_bus');
      bc.onmessage = (msg) => {
        if (msg.data) {
          handleIncomingEvent(msg.data);
        }
      };
    }

    // 2. Server-Sent Events for real-time Wi-Fi cross-device sync
    let eventSource = null;
    if (typeof window !== 'undefined' && 'EventSource' in window) {
      try {
        eventSource = new EventSource('/api/sync/events');
        eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data && data.action) {
              handleIncomingEvent(data);
            }
          } catch {
            // Non-JSON heartbeat or ping
          }
        };
        eventSource.onerror = () => {
          // Automatic reconnection handled by browser EventSource
        };
      } catch {
        // EventSource unsupported
      }
    }

    return () => {
      if (bc) bc.close();
      if (eventSource) eventSource.close();
    };
  }, [handleIncomingEvent]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORE_KEYS.MENU, JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem(STORE_KEYS.TABLES, JSON.stringify(tables));
  }, [tables]);

  useEffect(() => {
    localStorage.setItem(STORE_KEYS.CHITS, JSON.stringify(chits));
  }, [chits]);

  useEffect(() => {
    localStorage.setItem(STORE_KEYS.DISPATCH, JSON.stringify(serviceQueue));
  }, [serviceQueue]);

  useEffect(() => {
    localStorage.setItem(STORE_KEYS.SESSIONS, JSON.stringify(tableSessions));
  }, [tableSessions]);

  useEffect(() => {
    localStorage.setItem(STORE_KEYS.ACTIVE_TABLE, activeTableId);
  }, [activeTableId]);

  // Cart operations
  const addToCart = (dish, selectedModifiers = {}, specialNote = "", quantity = 1) => {
    if (!dish || dish.available === false) return;
    const safeQty = Math.max(1, Number(quantity) || 1);
    setCart(prev => {
      const modKey = JSON.stringify(selectedModifiers);
      const existingIdx = prev.findIndex(item => item.id === dish.id && item.modKey === modKey && item.specialNote === specialNote);

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = { ...next[existingIdx], qty: next[existingIdx].qty + safeQty };
        return next;
      }

      // Calculate unit price with modifiers
      let unitPrice = dish.price;
      Object.values(selectedModifiers).forEach(opt => {
        if (opt?.extraPrice) unitPrice += opt.extraPrice;
      });

      return [...prev, {
        ...dish,
        cartId: `${dish.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        modKey,
        selectedModifiers,
        specialNote,
        unitPrice,
        qty: safeQty
      }];
    });
  };

  const updateCartQty = (cartIdOrId, delta) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.cartId === cartIdOrId || item.id === cartIdOrId) {
          const newQty = item.qty + delta;
          return newQty > 0 ? { ...item, qty: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const clearCart = () => setCart([]);

  // Compute running cumulative totals for any table
  const getTableBillDetails = useCallback((tableId) => {
    const session = tableSessions[tableId] || { orders: [], status: 'idle' };
    const allOrderedItems = session.orders.flatMap(order => order.items || []);
    
    // Group all ordered items by id + notes for clean unified display
    const itemMap = new Map();
    allOrderedItems.forEach(it => {
      const key = `${it.id}_${it.notes || ''}`;
      if (itemMap.has(key)) {
        const existing = itemMap.get(key);
        existing.qty += it.qty;
      } else {
        itemMap.set(key, { ...it });
      }
    });

    const consolidatedItems = Array.from(itemMap.values());
    const subtotal = consolidatedItems.reduce((sum, it) => sum + (it.price * it.qty), 0);
    const tax = Math.round(subtotal * (ESTABLISHMENT.taxRatePercent / 100));
    const grandTotal = subtotal + tax;

    return {
      tableId,
      status: session.status,
      orders: session.orders,
      items: consolidatedItems,
      subtotal,
      tax,
      grandTotal,
      roundsCount: session.orders.length,
      billRequestedAt: session.billRequestedAt,
      paidAt: session.paidAt,
      paymentMethod: session.paymentMethod
    };
  }, [tableSessions]);

  // Fire Chit to Kitchen Expediter & Accumulate Table Running Bill
  const fireTableOrder = (specialInstructions = "") => {
    // Only fire dishes that are currently in stock
    const availableCartItems = cart.filter(item => {
      const liveDish = menu.find(m => m.id === item.id);
      return liveDish ? liveDish.available !== false : true;
    });
    if (availableCartItems.length === 0) return null;

    const currentTable = tables.find(t => t.id === activeTableId) || { name: `Table ${activeTableId}`, zone: "Dining Hall" };
    const itemsTotal = availableCartItems.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    const tax = Math.round(itemsTotal * (ESTABLISHMENT.taxRatePercent / 100));
    const totalAmount = itemsTotal + tax;

    const chitNumber = `CHIT-${Math.floor(1000 + Math.random() * 9000)}`;
    const currentSession = tableSessions[activeTableId] || { orders: [], status: 'idle' };
    const currentRound = (currentSession.orders?.length || 0) + 1;

    // Order items snapshot
    const orderedItems = availableCartItems.map(item => ({
      id: item.id,
      name: item.name,
      qty: item.qty,
      price: item.unitPrice,
      modifiers: item.selectedModifiers,
      notes: item.specialNote
    }));

    const orderRecord = {
      id: chitNumber,
      round: currentRound,
      firedAt: Date.now(),
      items: orderedItems,
      subtotal: itemsTotal,
      tax,
      total: totalAmount,
      specialInstructions
    };

    const updatedOrders = [...(currentSession.orders || []), orderRecord];
    const updatedSession = {
      ...currentSession,
      tableId: activeTableId,
      status: 'ordered',
      orders: updatedOrders,
      paidAt: null,
      paymentMethod: null
    };

    const newChit = {
      id: chitNumber,
      tableId: activeTableId,
      tableName: currentTable.name,
      zone: currentTable.zone,
      covers: currentTable.capacity || 4,
      status: "received", // 'received' -> 'in_fire' -> 'plated_pass' -> 'completed'
      coursePhase: `Round ${currentRound}`,
      firedAt: Date.now(),
      specialInstructions,
      allergens: Array.from(new Set(cart.flatMap(item => item.dietary || []))),
      items: orderedItems,
      subtotal: itemsTotal,
      tax,
      total: totalAmount
    };

    setChits(prev => [newChit, ...prev]);
    setTableSessions(prev => ({ ...prev, [activeTableId]: updatedSession }));
    setTables(prev => prev.map(t => t.id === activeTableId ? { ...t, status: 'in_expediter', activeChitId: chitNumber } : t));
    clearCart();

    acoustics.playOrderFired();
    broadcastSync('NEW_CHIT_FIRED', { chit: newChit, session: updatedSession });

    return newChit;
  };

  // Customer Requests Final Bill Settlement
  const requestTableBill = (tableId = activeTableId) => {
    const currentTable = tables.find(t => t.id === tableId) || { name: `Table ${tableId}`, zone: "Dining Hall" };
    const now = Date.now();

    setTableSessions(prev => ({
      ...prev,
      [tableId]: {
        ...(prev[tableId] || {}),
        tableId,
        status: 'bill_requested',
        billRequestedAt: now
      }
    }));

    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: 'settlement_requested' } : t));

    // Post to owner service queue
    const billCall = {
      id: `BILL-${Date.now()}`,
      tableId,
      tableName: currentTable.name,
      zone: currentTable.zone,
      callType: 'bill_settlement',
      title: `${currentTable.name} requested final bill payment`,
      timeAgo: 'Just now',
      createdAt: now,
      status: 'pending'
    };

    setServiceQueue(prev => [billCall, ...prev.filter(c => !(c.tableId === tableId && c.callType === 'bill_settlement'))]);
    acoustics.playStaffDispatch();
    broadcastSync('BILL_REQUESTED', { tableId, requestedAt: now });
  };

  // Owner Confirms Payment Done
  const confirmPaymentDone = (tableId, paymentMethod = 'UPI PhonePe / GPay') => {
    const settledAt = Date.now();
    const billDetails = getTableBillDetails(tableId);

    setTableSessions(prev => ({
      ...prev,
      [tableId]: {
        ...(prev[tableId] || {}),
        tableId,
        status: 'paid',
        paidAt: settledAt,
        paymentMethod
      }
    }));

    // Mark table as vacant / paid
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: 'vacant', activeChitId: null } : t));

    // Clear active chits for this table
    setChits(prev => prev.map(c => c.tableId === tableId ? { ...c, status: 'completed' } : c));

    // Remove pending bill requests from queue & clear alerts
    setServiceQueue(prev => prev.filter(c => c.tableId !== tableId || c.callType !== 'bill_settlement'));
    setKitchenAlerts(prev => prev.filter(a => a.tableId !== tableId));

    acoustics.playCourseReady();
    broadcastSync('PAYMENT_CONFIRMED', {
      tableId,
      method: paymentMethod,
      total: billDetails.grandTotal,
      settledAt
    });
  };

  // Start new dining session for this table (Customer or Staff)
  const startNewTableSession = (tableId = activeTableId) => {
    setTableSessions(prev => ({
      ...prev,
      [tableId]: {
        tableId,
        status: 'idle',
        orders: [],
        billRequestedAt: null,
        paidAt: null,
        paymentMethod: null
      }
    }));

    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: 'vacant', activeChitId: null } : t));
    setChits(prev => prev.map(c => c.tableId === tableId ? { ...c, status: 'completed' } : c));
    setKitchenAlerts(prev => prev.filter(a => a.tableId !== tableId));
    clearCart();
    broadcastSync('SESSION_RESET', { tableId });
  };

  // Advance Kitchen Chit Stage
  const advanceChitStage = (chitId, newStatus) => {
    setChits(prev => prev.map(chit => {
      if (chit.id === chitId) {
        return { ...chit, status: newStatus };
      }
      return chit;
    }));

    if (newStatus === 'plated_pass') {
      acoustics.playCourseReady();
    } else if (newStatus === 'in_fire') {
      acoustics.playServiceBell();
    }

    broadcastSync('CHIT_STAGE_ADVANCED', { chitId, newStatus });
  };

  // Dispatch Attendant Service Call
  const requestService = (callType, customTitle = "") => {
    const currentTable = tables.find(t => t.id === activeTableId) || { name: `Table ${activeTableId}`, zone: "Dining Hall" };

    const labels = {
      water_carafe: "Chilled Water Refill",
      sambar_refill: "Hot Sambar & Chutney Refill",
      filter_kaapi: "Fresh South Indian Filter Coffee",
      extra_cutlery: "Plates, Spoons & Napkins",
      bill_settlement: "Table Bill & UPI QR Payment"
    };

    const newCall = {
      id: `DISP-${Date.now()}`,
      tableId: activeTableId,
      tableName: currentTable.name,
      zone: currentTable.zone,
      callType,
      title: customTitle || labels[callType] || "Assistance Required",
      timeAgo: "Just now",
      createdAt: Date.now(),
      status: "pending"
    };

    setServiceQueue(prev => [newCall, ...prev.filter(c => !(c.tableId === activeTableId && c.callType === callType))]);
    acoustics.playStaffDispatch();
    broadcastSync('SERVICE_DISPATCHED', { call: newCall });
  };

  const dismissServiceCall = (callId) => {
    setServiceQueue(prev => prev.filter(c => c.id !== callId));
    broadcastSync('SERVICE_RESOLVED', { callId });
  };

  // 86 / Out of stock toggle
  const toggleItemStock = (dishId) => {
    setMenu(prev => prev.map(item => {
      if (item.id === dishId) {
        const nextAvail = !item.available;
        broadcastSync('STOCK_TOGGLED', { dishId, available: nextAvail });
        return { ...item, available: nextAvail };
      }
      return item;
    }));
  };

  // Owner Edits an Existing Active Kitchen Ticket (adjust quantities, add/remove items)
  const updateChitOrder = (chitId, newItems, newSpecialInstructions = undefined) => {
    const targetChit = chits.find(c => c.id === chitId);
    if (!targetChit) return;

    const tableId = targetChit.tableId;
    const isEmpty = newItems.length === 0;
    const subtotal = newItems.reduce((sum, it) => sum + (it.price * it.qty), 0);
    const tax = Math.round(subtotal * (ESTABLISHMENT.taxRatePercent / 100));
    const total = subtotal + tax;

    setChits(prev => prev.map(c => {
      if (c.id === chitId) {
        return {
          ...c,
          items: newItems,
          subtotal,
          tax,
          total,
          status: isEmpty ? 'completed' : c.status,
          specialInstructions: newSpecialInstructions !== undefined ? newSpecialInstructions : c.specialInstructions
        };
      }
      return c;
    }));

    setTableSessions(prev => {
      const session = prev[tableId] || { orders: [], status: 'ordered' };
      const updatedOrders = isEmpty
        ? (session.orders || []).filter(ord => ord.id !== chitId)
        : (session.orders || []).map(ord => {
            if (ord.id === chitId) {
              return {
                ...ord,
                items: newItems,
                subtotal,
                tax,
                total,
                specialInstructions: newSpecialInstructions !== undefined ? newSpecialInstructions : ord.specialInstructions
              };
            }
            return ord;
          });

      if (updatedOrders.length === 0) {
        setTables(tPrev => tPrev.map(t => t.id === tableId ? { ...t, status: 'vacant', activeChitId: null } : t));
      }

      return {
        ...prev,
        [tableId]: {
          ...session,
          status: updatedOrders.length === 0 ? 'idle' : session.status,
          orders: updatedOrders
        }
      };
    });

    acoustics.playServiceBell();
    broadcastSync('CHIT_MODIFIED', {
      chitId,
      tableId,
      items: newItems,
      subtotal,
      tax,
      total,
      isEmpty,
      specialInstructions: newSpecialInstructions
    });
  };

  // Add Dish to an Active Kitchen Chit on the fly
  const addDishToChit = (chitId, dish, qty = 1, notes = "") => {
    const targetChit = chits.find(c => c.id === chitId);
    if (!targetChit) return;

    const existingIdx = targetChit.items.findIndex(it => (it.id === dish.id || it.name === dish.name) && (it.notes || "") === notes);
    let updatedItems = [...targetChit.items];
    if (existingIdx > -1) {
      updatedItems[existingIdx] = {
        ...updatedItems[existingIdx],
        qty: updatedItems[existingIdx].qty + qty
      };
    } else {
      updatedItems.push({
        id: dish.id,
        name: dish.name,
        qty,
        price: dish.price,
        notes
      });
    }

    updateChitOrder(chitId, updatedItems);
  };

  // Remove Dish from an Active Kitchen Chit
  const removeChitItem = (chitId, itemIndexOrId) => {
    const targetChit = chits.find(c => c.id === chitId);
    if (!targetChit) return;

    let updatedItems;
    if (typeof itemIndexOrId === 'number') {
      updatedItems = targetChit.items.filter((_, idx) => idx !== itemIndexOrId);
    } else {
      updatedItems = targetChit.items.filter(it => it.id !== itemIndexOrId);
    }

    updateChitOrder(chitId, updatedItems);
  };

  // Owner Marks Dish Out of Stock ("Stock Over / 86") & Updates Running Bill
  const markChitItemOutOfStock = (chitId, dishId, dishName) => {
    // 1. Mark dish unavailable in restaurant menu
    setMenu(prev => prev.map(m => (m.id === dishId || m.name === dishName) ? { ...m, available: false } : m));

    // 2. Remove item from current ticket if chitId specified
    if (chitId) {
      const targetChit = chits.find(c => c.id === chitId);
      if (targetChit) {
        const itemToRemove = targetChit.items.find(it => it.id === dishId || it.name === dishName);
        const resolvedName = dishName || itemToRemove?.name || 'Dish';
        const updatedItems = targetChit.items.filter(it => it.id !== dishId && it.name !== dishName);
        
        updateChitOrder(chitId, updatedItems);

        setKitchenAlerts(prev => [
          {
            id: `ALERT-${Date.now()}`,
            tableId: targetChit.tableId,
            dishName: resolvedName,
            chitId,
            message: `Kitchen Alert: "${resolvedName}" has run out of stock and was removed from your order. Your table bill was updated.`
          },
          ...prev
        ]);

        broadcastSync('STOCK_OUT_ALERT', {
          dishId,
          dishName: resolvedName,
          chitId,
          tableId: targetChit.tableId
        });
      }
    } else {
      broadcastSync('STOCK_TOGGLED', { dishId, available: false });
    }

    acoustics.playStaffDispatch();
  };

  const dismissKitchenAlert = (alertId) => {
    setKitchenAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  // Reset entire simulation
  const resetSystemDemo = () => {
    setMenu(MENU_ITEMS);
    setTables(INITIAL_FLOOR_TABLES);
    setChits(INITIAL_KITCHEN_CHITS);
    setServiceQueue(INITIAL_DISPATCH_CALLS);
    setTableSessions(INITIAL_TABLE_SESSIONS);
    setKitchenAlerts([]);
    setCart([]);
    localStorage.removeItem(STORE_KEYS.MENU);
    localStorage.removeItem(STORE_KEYS.TABLES);
    localStorage.removeItem(STORE_KEYS.CHITS);
    localStorage.removeItem(STORE_KEYS.DISPATCH);
    localStorage.removeItem(STORE_KEYS.SESSIONS);
    broadcastSync('RESET_DEMO', {});
  };

  return (
    <RestaurantContext.Provider value={{
      establishment: ESTABLISHMENT,
      menu,
      tables,
      chits,
      serviceQueue,
      tableSessions,
      activeTableId,
      setActiveTableId,
      cart,
      addToCart,
      updateCartQty,
      clearCart,
      fireTableOrder,
      getTableBillDetails,
      requestTableBill,
      confirmPaymentDone,
      startNewTableSession,
      advanceChitStage,
      updateChitOrder,
      addDishToChit,
      removeChitItem,
      markChitItemOutOfStock,
      kitchenAlerts,
      dismissKitchenAlert,
      requestService,
      dismissServiceCall,
      toggleItemStock,
      soundEnabled,
      setSoundEnabled,
      isExecutivePitchOpen,
      setIsExecutivePitchOpen,
      resetSystemDemo
    }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) throw new Error("useRestaurant must be used inside RestaurantProvider");
  return context;
}
