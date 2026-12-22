export const RESTAURANT_INFO = {
  name: "The Royal Spice Bistro",
  tagline: "Authentic Charcoal Tandoor & Modern Indian Delights",
  rating: 4.8,
  reviewsCount: 1420,
  address: "Plot 42, Connaught Square, Central Avenue",
  wifiName: "RoyalSpice_Guest_5G",
  wifiPass: "SpicyBite@2026",
  currency: "₹",
  serviceChargePercent: 5,
  taxPercent: 5
};

export const MENU_CATEGORIES = [
  { id: "all", name: "🔥 All Items", icon: "Flame" },
  { id: "starters", name: "Starters & Chaat", icon: "Utensils" },
  { id: "tandoor", name: "Tandoori Kebabs", icon: "Sparkles" },
  { id: "mains", name: "Royal Mains", icon: "Soup" },
  { id: "biryani", name: "Dum Biryani", icon: "Bowl" },
  { id: "beverages", name: "Drinks & Shakes", icon: "GlassWater" },
  { id: "desserts", name: "Mithai & Desserts", icon: "IceCream" }
];

export const INITIAL_MENU_ITEMS = [
  {
    id: "dish-1",
    name: "Smoked Paneer Tikka Angara",
    category: "tandoor",
    price: 349,
    description: "Cottage cheese marinated in Kashmiri chili, hung curd, and roasted spices, charcoal grilled with bell peppers.",
    image: "https://images.unsplash.com/photo-1567184109191-37a6eb431d10?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
    prepTime: "12 mins",
    calories: "380 kcal",
    available: true,
    customizations: [
      {
        name: "Spice Level",
        options: ["Mild 🟢", "Regular 🟡", "Extra Spicy 🔴"]
      },
      {
        name: "Add-ons",
        options: ["Extra Mint Chutney (₹20)", "Extra Cheese Coating (₹49)", "Roomali Roti Roll (₹39)"]
      }
    ]
  },
  {
    id: "dish-2",
    name: "Butter Chicken Dum Handi",
    category: "mains",
    price: 449,
    description: "Tender chicken tikka cooked in slow-simmered silky tomato, cashew cream & butter gravy with dried fenugreek.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    isVeg: false,
    isBestseller: true,
    isChefSpecial: true,
    spiceLevel: "Mild",
    prepTime: "15 mins",
    calories: "520 kcal",
    available: true,
    customizations: [
      {
        name: "Portion Size",
        options: ["Regular (2 pcs)", "Full Handi (4 pcs - +₹190)"]
      },
      {
        name: "Garlic Butter Naan Add-on",
        options: ["Add 1 Garlic Naan (₹60)", "Add 2 Butter Naans (₹99)", "None"]
      }
    ]
  },
  {
    id: "dish-3",
    name: "Crispy Dahi Ke Kebab",
    category: "starters",
    price: 299,
    description: "Golden crisp patties made with hung Greek curd, fresh herbs, roasted cumin and pomegranate kernels.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    isBestseller: false,
    isChefSpecial: false,
    spiceLevel: "Mild",
    prepTime: "10 mins",
    calories: "310 kcal",
    available: true,
    customizations: [
      {
        name: "Dip Selection",
        options: ["Spicy Mango Chutney", "Classic Mint-Coriander", "Garlic Mayo"]
      }
    ]
  },
  {
    id: "dish-4",
    name: "Murgh Afghani Malai Tikka",
    category: "tandoor",
    price: 419,
    description: "Succulent boneless chicken soaked in cheese paste, green cardamom, cashews, and char-broiled to perfection.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
    isVeg: false,
    isBestseller: true,
    isChefSpecial: false,
    spiceLevel: "Mild",
    prepTime: "14 mins",
    calories: "460 kcal",
    available: true,
    customizations: [
      {
        name: "Spice Level",
        options: ["Classic Mild", "Peppercorn Kick (+₹20)"]
      }
    ]
  },
  {
    id: "dish-5",
    name: "Hyderabadi Shahi Dum Biryani",
    category: "biryani",
    price: 399,
    description: "Long-grain basmati layered with saffron, caramelized onions, kewra water, and authentic spices sealed with dough.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
    prepTime: "16 mins",
    calories: "580 kcal",
    available: true,
    customizations: [
      {
        name: "Variant",
        options: ["Royal Subz (Veg)", "Chicken Dum (Non-Veg +₹80)", "Mutton Gosht (+₹150)"]
      },
      {
        name: "Complimentary Raita",
        options: ["Burani Garlic Raita", "Boondi Raita", "Mix Veg Raita"]
      }
    ]
  },
  {
    id: "dish-6",
    name: "Dal Makhani 24-Hour Bukhara Style",
    category: "mains",
    price: 329,
    description: "Whole black lentils slow simmered overnight on slow charcoal coals with churned butter and hand-crushed tomatoes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: false,
    spiceLevel: "Mild",
    prepTime: "8 mins",
    calories: "410 kcal",
    available: true,
    customizations: [
      {
        name: "Butter Level",
        options: ["Normal Cream & Butter", "Diet Friendly (Low Butter)", "Extra Makhan (+₹30)"]
      }
    ]
  },
  {
    id: "dish-7",
    name: "Kesar Pista Gulab Jamun (2 pcs)",
    category: "desserts",
    price: 189,
    description: "Mawa dumplings fried in pure desi ghee, infused with saffron syrup and slivered California pistachios.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    isBestseller: true,
    isChefSpecial: false,
    spiceLevel: "None",
    prepTime: "5 mins",
    calories: "280 kcal",
    available: true,
    customizations: [
      {
        name: "Serving Temp",
        options: ["Steaming Hot 🔥", "Room Temp", "With Vanilla Ice-cream Scoop (+₹50)"]
      }
    ]
  },
  {
    id: "dish-8",
    name: "Kala Khatta Masala Soda Pop",
    category: "beverages",
    price: 149,
    description: "Street-style tangy blackberry and roasted cumin soda served chilled with crushed ice and mint sprigs.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    isBestseller: false,
    isChefSpecial: false,
    spiceLevel: "Mild",
    prepTime: "4 mins",
    calories: "90 kcal",
    available: true,
    customizations: [
      {
        name: "Ice Preference",
        options: ["Regular Crushed Ice", "No Ice", "Extra Fizzy"]
      }
    ]
  }
];

export const INITIAL_TABLES = [
  { id: "T1", number: "Table 1", capacity: 2, status: "available", location: "Window Side" },
  { id: "T2", number: "Table 2", capacity: 4, status: "occupied", location: "Central Floor" },
  { id: "T3", number: "Table 3", capacity: 4, status: "food_served", location: "Central Floor" },
  { id: "T4", number: "Table 4", capacity: 6, status: "ordering", location: "VIP Booth (Demo Table)" },
  { id: "T5", number: "Table 5", capacity: 2, status: "available", location: "Patio Terrace" },
  { id: "T6", number: "Table 6", capacity: 8, status: "bill_requested", location: "Family Lounge" }
];

export const INITIAL_ORDERS = [
  {
    id: "ORD-101",
    tableId: "T3",
    tableNumber: "Table 3",
    status: "ready", // placed -> cooking -> ready -> served
    createdAt: Date.now() - 14 * 60 * 1000,
    items: [
      { id: "dish-1", name: "Smoked Paneer Tikka Angara", quantity: 1, price: 349, notes: "Extra spicy please" },
      { id: "dish-6", name: "Dal Makhani 24-Hour Bukhara Style", quantity: 1, price: 329, notes: "" }
    ],
    total: 678,
    timerSeconds: 14 * 60
  },
  {
    id: "ORD-102",
    tableId: "T2",
    status: "cooking",
    createdAt: Date.now() - 7 * 60 * 1000,
    items: [
      { id: "dish-2", name: "Butter Chicken Dum Handi", quantity: 1, price: 449, notes: "Add 1 Garlic Naan" },
      { id: "dish-8", name: "Kala Khatta Masala Soda Pop", quantity: 2, price: 149, notes: "No ice" }
    ],
    total: 747,
    timerSeconds: 7 * 60
  }
];

export const INITIAL_SERVICE_CALLS = [
  {
    id: "CALL-1",
    tableId: "T6",
    tableNumber: "Table 6",
    type: "bill",
    title: "Bill Requested (Cash/UPI)",
    time: "2 mins ago",
    status: "pending"
  }
];

export const REWARDS_PRIZES = [
  { label: "10% OFF on Next Visit", icon: "🎟️", code: "ROYAL10" },
  { label: "Free Gulab Jamun Today!", icon: "🍮", code: "SWEETTREAT" },
  { label: "Free Masala Soda 🥤", icon: "🍹", code: "FREESIP" },
  { label: "15% OFF (Bill > ₹1000)", icon: "🔥", code: "FEAST15" },
  { label: "Free Garlic Butter Naan", icon: "🫓", code: "NAANLOVE" }
];

export const FOOD_TRIVIA_QUESTIONS = [
  {
    question: "Which Indian spice is known as the 'Queen of Spices'?",
    options: ["Black Pepper", "Green Cardamom", "Saffron", "Star Anise"],
    correctIndex: 1,
    fact: "Green Cardamom is the Queen of Spices, while Black Pepper is the King!"
  },
  {
    question: "Where did the world-famous Butter Chicken originate?",
    options: ["Moti Mahal, Delhi", "Karim's, Agra", "Bukhara, Mumbai", "Lucknow"],
    correctIndex: 0,
    fact: "Butter Chicken was invented by Kundan Lal Gujral at Moti Mahal, Delhi in the 1950s!"
  },
  {
    question: "How long is authentic Dal Makhani typically simmered?",
    options: ["1 hour", "4 hours", "12 to 24 hours", "30 minutes"],
    correctIndex: 2,
    fact: "Overnight coal simmering breaks down the black gram lentils to create that signature velvet texture!"
  }
];
