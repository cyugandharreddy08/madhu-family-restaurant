export const ESTABLISHMENT = {
  id: "madhu-family-restaurant-kurnool",
  name: "Madhu Family Restaurant",
  teluguName: "మధు ఫ్యామిలీ రెస్టారెంట్",
  brandSubtitle: "Rayalaseema Ruchulu · Authentic Andhra Cuisine",
  cuisine: "Authentic Andhra & Rayalaseema Cuisine",
  address: "Opp. Vidyut Bhavan, Bellary Road, Near RTC Bus Stand Chowrasta, Kurnool, Andhra Pradesh - 518003",
  phone: "+91 8518 224488",
  altPhone: "+91 94402 98456",
  fssaiLicense: "10121019000342",
  timings: "7:00 AM – 11:00 PM (Daily)",
  taxRatePercent: 5.0,
  serviceChargePercent: 0.0,
  currency: "₹",
  wifiSsid: "MADHU_FAMILY_GUEST_WIFI",
  wifiSecret: "Rayalaseema1998",
  rating: 4.86,
  reviewsCount: 4120,
  establishedYear: 1998,
  storefrontImage: "/madhu-storefront.jpg"
};

export const COURSES = [
  {
    "id": "all",
    "label": "Full Menu",
    "short": "All",
    "count": 141
  },
  {
    "id": "tiffins_breakfast",
    "label": "Tiffins & Breakfast",
    "short": "Tiffins",
    "count": 18
  },
  {
    "id": "veg_starters",
    "label": "Rayalaseema Veg Starters",
    "short": "Veg Starters",
    "count": 10
  },
  {
    "id": "nonveg_starters",
    "label": "Rayalaseema Non-Veg Starters",
    "short": "Non-Veg Starters",
    "count": 20
  },
  {
    "id": "special_curries",
    "label": "Rayalaseema Special Curries",
    "short": "Special Curries",
    "count": 17
  },
  {
    "id": "veg_curries",
    "label": "Vegetarian Curries",
    "short": "Veg Curries",
    "count": 14
  },
  {
    "id": "biryani_pulao",
    "label": "Biryani & Pulao",
    "short": "Biryani",
    "count": 16
  },
  {
    "id": "rice_meals",
    "label": "Rice & Meals",
    "short": "Rice & Meals",
    "count": 15
  },
  {
    "id": "breads_rotis",
    "label": "Breads & Rotis",
    "short": "Rotis & Naans",
    "count": 8
  },
  {
    "id": "desserts_sweets",
    "label": "Desserts & Sweets",
    "short": "Desserts",
    "count": 11
  },
  {
    "id": "beverages",
    "label": "Beverages",
    "short": "Drinks",
    "count": 12
  }
];

export const ALLERGENS = {
  VEG: { code: "V", label: "Pure Veg", color: "text-[#4CC38A] border-[#4CC38A]/30 bg-[#4CC38A]/10" },
  NON_VEG: { code: "NV", label: "Non-Veg", color: "text-[#E5484D] border-[#E5484D]/30 bg-[#E5484D]/10" },
  RAYALASEEMA_SPICY: { code: "R", label: "Rayalaseema Spice", color: "text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10" },
  CHEF_SPECIAL: { code: "★", label: "Chef Signature", color: "text-[#DC2626] border-[#DC2626]/30 bg-[#DC2626]/10" }
};

export const MENU_ITEMS = [
  {
    "id": "item_1_idli",
    "itemNumber": 1,
    "name": "Idli",
    "course": "tiffins_breakfast",
    "price": 50,
    "cost": 16,
    "description": "Soft, steamed round rice cakes served with homemade lentil sambar and fresh coconut chutney.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "VEG",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 5,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_2_sambar_idli",
    "itemNumber": 2,
    "name": "Sambar Idli",
    "course": "tiffins_breakfast",
    "price": 65,
    "cost": 21,
    "description": "Steamed fluffy idlis immersed in a bowl of hot, aromatic spiced drumstick sambar, finished with pure ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Sambar-Popular_south-Indian_food.jpg/960px-Sambar-Popular_south-Indian_food.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_3_ghee_karam_idli",
    "itemNumber": 3,
    "name": "Ghee Karam Idli",
    "course": "tiffins_breakfast",
    "price": 80,
    "cost": 26,
    "description": "Steamed mini idlis tossed generously in melted village ghee and spicy Andhra gun powder (karam podi).",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Thatte_Idli.jpg/960px-Thatte_Idli.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_4_thatte_idli",
    "itemNumber": 4,
    "name": "Thatte Idli",
    "course": "tiffins_breakfast",
    "price": 70,
    "cost": 22,
    "description": "Classic plate-sized fluffy steamed idli topped with a dollop of fresh churned white butter and spiced chutney.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Thatte_Idli.jpg/960px-Thatte_Idli.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_5_plain_dosa",
    "itemNumber": 5,
    "name": "Plain Dosa",
    "course": "tiffins_breakfast",
    "price": 60,
    "cost": 19,
    "description": "Thin, golden crispy crepe made from fermented rice and lentil batter, roasted with fragrant ghee on a cast iron tawa.",
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_6_masala_dosa",
    "itemNumber": 6,
    "name": "Masala Dosa",
    "course": "tiffins_breakfast",
    "price": 85,
    "cost": 27,
    "description": "Crispy golden crepe stuffed with traditional spiced turmeric potato mash, mustard tempering, and curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg",
    "dietary": [
      "VEG",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 8,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_7_ghee_karam_dosa",
    "itemNumber": 7,
    "name": "Ghee Karam Dosa",
    "course": "tiffins_breakfast",
    "price": 95,
    "cost": 30,
    "description": "Crispy dosa smeared with Rayalaseema garlic-red chilli chutney paste and roasted with liberal country ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Masala_dosa_2.jpg/960px-Masala_dosa_2.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_8_pesarattu",
    "itemNumber": 8,
    "name": "Pesarattu",
    "course": "tiffins_breakfast",
    "price": 75,
    "cost": 24,
    "description": "Traditional Andhra crepe crafted from whole green gram lentils, garnished with ginger, green chillies, and cumin.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Pesarattu.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_9_mla_pesarattu",
    "itemNumber": 9,
    "name": "MLA Pesarattu",
    "course": "tiffins_breakfast",
    "price": 110,
    "cost": 35,
    "description": "The iconic Andhra preparation: Crisp whole moong dal crepe filled with hot semolina upma and roasted in pure ghee.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Pesarattu.jpg",
    "dietary": [
      "VEG",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 9,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_10_upma_pesarattu",
    "itemNumber": 10,
    "name": "Upma Pesarattu",
    "course": "tiffins_breakfast",
    "price": 100,
    "cost": 32,
    "description": "Golden green gram crepe folded over savoury tempered upma, served with tangy ginger chutney (Allam pachadi).",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Upma-_Breakfast_meal.jpg/960px-Upma-_Breakfast_meal.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 9,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_11_onion_dosa",
    "itemNumber": 11,
    "name": "Onion Dosa",
    "course": "tiffins_breakfast",
    "price": 80,
    "cost": 26,
    "description": "Crispy tawa dosa studded with finely chopped caramelized red onions, crushed cumin, and fresh green chillies.",
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_12_set_dosa",
    "itemNumber": 12,
    "name": "Set Dosa",
    "course": "tiffins_breakfast",
    "price": 85,
    "cost": 27,
    "description": "A set of three soft, spongy, pancake-style dosas cooked on low heat, served with coconut chutney and vegetable saagu.",
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_13_mysore_masala_dosa",
    "itemNumber": 13,
    "name": "Mysore Masala Dosa",
    "course": "tiffins_breakfast",
    "price": 95,
    "cost": 30,
    "description": "Crispy tawa crepe lined with spicy red garlic-chilli chutney and packed with wholesome spiced potato bhaji.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_14_poori_with_potato_curry",
    "itemNumber": 14,
    "name": "Poori with Potato Curry",
    "course": "tiffins_breakfast",
    "price": 80,
    "cost": 26,
    "description": "Two puffed, golden whole wheat flatbreads served with mild spiced onion-potato curry (Bombay saagu).",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Poori_bhaji.jpg/960px-Poori_bhaji.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_15_andhra_upma",
    "itemNumber": 15,
    "name": "Andhra Upma",
    "course": "tiffins_breakfast",
    "price": 60,
    "cost": 19,
    "description": "Roasted semolina cooked with mustard seeds, crunchy cashews, curry leaves, and ginger, finished with country ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Upma-_Breakfast_meal.jpg/960px-Upma-_Breakfast_meal.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_16_punugulu",
    "itemNumber": 16,
    "name": "Punugulu",
    "course": "tiffins_breakfast",
    "price": 60,
    "cost": 19,
    "description": "Crisp outside and soft inside fried street-style fritters made from fermented batter, served with spicy peanut chutney.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/86/Mysore_Bajji.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_17_minapa_vada",
    "itemNumber": 17,
    "name": "Minapa Vada",
    "course": "tiffins_breakfast",
    "price": 70,
    "cost": 22,
    "description": "Two classic golden-brown urad dal fritters with crispy crust and fluffy center, infused with black pepper and curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/%E0%B4%89%E0%B4%B4%E0%B5%81%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B5%81%E0%B4%B5%E0%B4%9F%E0%B4%95%E0%B5%BE.JPG/960px-%E0%B4%89%E0%B4%B4%E0%B5%81%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B5%81%E0%B4%B5%E0%B4%9F%E0%B4%95%E0%B5%BE.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_18_mysore_bonda",
    "itemNumber": 18,
    "name": "Mysore Bonda",
    "course": "tiffins_breakfast",
    "price": 65,
    "cost": 21,
    "description": "Traditional crisp and airy golden fritters prepared with seasoned flour, crushed peppercorns, and coconut bits.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/86/Mysore_Bajji.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_19_guntur_chilli_bajji",
    "itemNumber": 19,
    "name": "Guntur Chilli Bajji",
    "course": "veg_starters",
    "price": 90,
    "cost": 29,
    "description": "Long Guntur green chillies batter-fried crisp, slit open and stuffed with seasoned lemon-onion masala and roasted peanuts.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG/960px-Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_20_mirchi_bajji",
    "itemNumber": 20,
    "name": "Mirchi Bajji",
    "course": "veg_starters",
    "price": 80,
    "cost": 26,
    "description": "Plump green peppers dipped in spiced gram flour batter and deep-fried to golden perfection, served with tangy chutney.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG/960px-Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_21_cut_mirchi",
    "itemNumber": 21,
    "name": "Cut Mirchi",
    "course": "veg_starters",
    "price": 85,
    "cost": 27,
    "description": "Batter-fried chilli bajjis sliced into bite-sized coins, re-fried for extreme crunch, and tossed with roasted onions and chaat spices.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG/960px-Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 8,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_22_onion_pakoda",
    "itemNumber": 22,
    "name": "Onion Pakoda",
    "course": "veg_starters",
    "price": 80,
    "cost": 26,
    "description": "Shredded country onions tossed in seasoned gram flour with fennel, curry leaves, and green chillies, fried extra crisp.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Onion_pakoda.JPG/960px-Onion_pakoda.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_23_crispy_corn",
    "itemNumber": 23,
    "name": "Crispy Corn",
    "course": "veg_starters",
    "price": 140,
    "cost": 45,
    "description": "Tender American sweet corn kernels dusted with seasoned flour, wok-fried crisp and tossed with crushed pepper and spring onions.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Food-Crispy-Baby-Corn.jpg/960px-Food-Crispy-Baby-Corn.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 9,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_24_gobi_65",
    "itemNumber": 24,
    "name": "Gobi 65",
    "course": "veg_starters",
    "price": 160,
    "cost": 51,
    "description": "Fresh cauliflower florets marinated in crushed garlic, curd, and Andhra red chilli paste, fried crisp and garnished with curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Gobi_65_%28cauliflower_fry%29.jpg/960px-Gobi_65_%28cauliflower_fry%29.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_25_paneer_65",
    "itemNumber": 25,
    "name": "Paneer 65",
    "course": "veg_starters",
    "price": 210,
    "cost": 67,
    "description": "Succulent cubes of fresh dairy paneer tossed with aromatic spices, curry leaves, and slit green chillies.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Paneer_dish_at_Indian_restaurant_in_Nuwara_Eliya.jpg/960px-Paneer_dish_at_Indian_restaurant_in_Nuwara_Eliya.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_26_chilli_paneer",
    "itemNumber": 26,
    "name": "Chilli Paneer",
    "course": "veg_starters",
    "price": 220,
    "cost": 70,
    "description": "Cottage cheese cubes wok-tossed with crunchy bell peppers, diced onions, green chillies, and savoury garlic soy reduction.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Panner_Chilli.jpg/960px-Panner_Chilli.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 11,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_27_baby_corn_manchurian",
    "itemNumber": 27,
    "name": "Baby Corn Manchurian",
    "course": "veg_starters",
    "price": 180,
    "cost": 58,
    "description": "Crisp baby corn batons stir-fried with ginger, minced garlic, spring onions, and tangy oriental spices in a dry finish.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/88/Baby_Corn_Manchurian.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_28_mushroom_65",
    "itemNumber": 28,
    "name": "Mushroom 65",
    "course": "veg_starters",
    "price": 190,
    "cost": 61,
    "description": "Fresh button mushrooms coated in rustic Andhra spice blend and crisp-fried with roasted curry leaves and green chillies.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Gobi_65_%28cauliflower_fry%29.jpg/960px-Gobi_65_%28cauliflower_fry%29.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_29_rayalaseema_chicken_fry",
    "itemNumber": 29,
    "name": "Rayalaseema Chicken Fry",
    "course": "nonveg_starters",
    "price": 260,
    "cost": 83,
    "description": "Signature dish: Tender farm chicken pieces slow-roasted on an iron skillet with dry coconut, coriander seeds, and fiery Guntur chillies.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Tandoori_Chicken_Fry.jpg/960px-Tandoori_Chicken_Fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 12,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_30_kodi_vepudu",
    "itemNumber": 30,
    "name": "Kodi Vepudu",
    "course": "nonveg_starters",
    "price": 260,
    "cost": 83,
    "description": "Classic Andhra country-style chicken fry loaded with caramelized shallots, curry leaves, and freshly hand-pounded garam masala.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/960px-Chicken_65_%28Dish%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_31_guntur_chicken_fry",
    "itemNumber": 31,
    "name": "Guntur Chicken Fry",
    "course": "nonveg_starters",
    "price": 270,
    "cost": 86,
    "description": "Intensely spicy dry preparation featuring tender chicken coated with roasted Guntur red chilli flakes and crushed black pepper.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Tandoori_Chicken_Fry.jpg/960px-Tandoori_Chicken_Fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_32_chicken_65",
    "itemNumber": 32,
    "name": "Chicken 65",
    "course": "nonveg_starters",
    "price": 240,
    "cost": 77,
    "description": "The time-honoured South Indian appetizer: boneless chicken morsels marinated in spiced yogurt and fried with crackling curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/960px-Chicken_65_%28Dish%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 11,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_33_chicken_majestic",
    "itemNumber": 33,
    "name": "Chicken Majestic",
    "course": "nonveg_starters",
    "price": 280,
    "cost": 90,
    "description": "Thin boneless chicken strips fried crisp and wok-tossed with fresh mint, creamy curd, and fine garlic slivers.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Lemon_rice_and_Chicken_65.jpg/960px-Lemon_rice_and_Chicken_65.jpg",
    "dietary": [
      "NON_VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_34_chicken_lollipop",
    "itemNumber": 34,
    "name": "Chicken Lollipop",
    "course": "nonveg_starters",
    "price": 280,
    "cost": 90,
    "description": "Crispy frenched chicken winglets marinated in ginger-garlic paste and spices, served with tangy house dipping sauce.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Chicken_lollipop_in_Goa.jpg/960px-Chicken_lollipop_in_Goa.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_35_pepper_chicken",
    "itemNumber": 35,
    "name": "Pepper Chicken",
    "course": "nonveg_starters",
    "price": 260,
    "cost": 83,
    "description": "Dry roasted chicken tossed in freshly crushed Tellicherry black peppercorns, curry leaves, and caramelized sliced onions.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 11,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_36_chicken_pakoda",
    "itemNumber": 36,
    "name": "Chicken Pakoda",
    "course": "nonveg_starters",
    "price": 230,
    "cost": 74,
    "description": "Bite-sized chicken chunks dipped in spiced gram flour and cornmeal batter, deep-fried until crunchy and golden.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/960px-Chicken_65_%28Dish%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_37_natu_kodi_fry",
    "itemNumber": 37,
    "name": "Natu Kodi Fry",
    "course": "nonveg_starters",
    "price": 340,
    "cost": 109,
    "description": "Authentic free-range country chicken pan-fried on high heat with rustic spices, garlic cloves, and toasted dry coconut.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Tandoori_Chicken_Fry.jpg/960px-Tandoori_Chicken_Fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_38_gongura_chicken_fry",
    "itemNumber": 38,
    "name": "Gongura Chicken Fry",
    "course": "nonveg_starters",
    "price": 280,
    "cost": 90,
    "description": "Tender chicken roasted with sour and tangy fresh red sorrel (Gongura) leaves, green chillies, and country spices.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/36/Indian_food_%28Thali%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_39_mutton_fry",
    "itemNumber": 39,
    "name": "Mutton Fry",
    "course": "nonveg_starters",
    "price": 380,
    "cost": 122,
    "description": "Tender grass-fed mutton pieces pan-roasted until dark and aromatic with whole spices, black pepper, and curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_40_rayalaseema_mutton_roast",
    "itemNumber": 40,
    "name": "Rayalaseema Mutton Roast",
    "course": "nonveg_starters",
    "price": 400,
    "cost": 128,
    "description": "Dry roasted bone-in mutton cooked slowly with roasted coriander, dry red chillies, and crushed garlic in rich sesame oil.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 16,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_41_mutton_pepper_fry",
    "itemNumber": 41,
    "name": "Mutton Pepper Fry",
    "course": "nonveg_starters",
    "price": 390,
    "cost": 125,
    "description": "Succulent mutton pieces tossed with cracked black pepper, slivered ginger, and crisp curry leaves in a hot pan.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_42_mutton_keema_fry",
    "itemNumber": 42,
    "name": "Mutton Keema Fry",
    "course": "nonveg_starters",
    "price": 390,
    "cost": 125,
    "description": "Hand-minced fresh mutton cooked dry with green peas, toasted cumin seeds, red chillies, and aromatic spices.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_43_fish_fry",
    "itemNumber": 43,
    "name": "Fish Fry",
    "course": "nonveg_starters",
    "price": 310,
    "cost": 99,
    "description": "Fresh freshwater fish fillets marinated with Andhra chilli paste, lemon, and spices, tawa-fried to a golden crust.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Fish_fry_%2855761%29.jpg/960px-Fish_fry_%2855761%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_44_apollo_fish",
    "itemNumber": 44,
    "name": "Apollo Fish",
    "course": "nonveg_starters",
    "price": 320,
    "cost": 102,
    "description": "Crisp boneless fish cubes tossed with tangy curd, green chillies, fresh coriander, and ginger-garlic reduction.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Apollo_fish.jpg/960px-Apollo_fish.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_45_chilli_fish",
    "itemNumber": 45,
    "name": "Chilli Fish",
    "course": "nonveg_starters",
    "price": 310,
    "cost": 99,
    "description": "Battered fish fillets tossed in a fiery wok with slit green chillies, capsicum, and garlic soy sauce.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Apollo_fish.jpg/960px-Apollo_fish.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_46_royyala_vepudu",
    "itemNumber": 46,
    "name": "Royyala Vepudu",
    "course": "nonveg_starters",
    "price": 360,
    "cost": 115,
    "description": "Juicy coastal prawns pan-fried dry with sliced shallots, green chillies, aromatic Andhra masala, and curry leaves.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_47_prawns_65",
    "itemNumber": 47,
    "name": "Prawns 65",
    "course": "nonveg_starters",
    "price": 350,
    "cost": 112,
    "description": "Marinated plump prawns coated in seasoned cornstarch batter, deep-fried crisp and finished with tempered spices.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_48_prawns_pepper_fry",
    "itemNumber": 48,
    "name": "Prawns Pepper Fry",
    "course": "nonveg_starters",
    "price": 360,
    "cost": 115,
    "description": "Fresh prawns skillet-roasted with crushed Malabar black pepper, garlic flakes, and crispy curry leaves.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_49_natu_kodi_pulusu",
    "itemNumber": 49,
    "name": "Natu Kodi Pulusu",
    "course": "special_curries",
    "price": 350,
    "cost": 112,
    "description": "Signature Andhra country fowl stew simmered in a spicy, tangy tamarind, poppy seed, and red chilli gravy. Perfect with Ragi Sangati.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 16,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_50_rayalaseema_chicken_curry",
    "itemNumber": 50,
    "name": "Rayalaseema Chicken Curry",
    "course": "special_curries",
    "price": 270,
    "cost": 86,
    "description": "Hearty chicken simmered in a rustic Rayalaseema gravy of roasted coriander, dry coconut, and stone-ground spices.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_51_gongura_chicken_curry",
    "itemNumber": 51,
    "name": "Gongura Chicken Curry",
    "course": "special_curries",
    "price": 280,
    "cost": 90,
    "description": "Farm-fresh chicken cooked in a rich, tangy gravy made of sour Gongura leaves and fiery Andhra chillies.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/36/Indian_food_%28Thali%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_52_kodi_kura",
    "itemNumber": 52,
    "name": "Kodi Kura",
    "course": "special_curries",
    "price": 260,
    "cost": 83,
    "description": "Traditional home-style chicken curry with sliced onions, ripe tomatoes, ginger, garlic, and fresh ground spices.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_53_chicken_kheema_curry",
    "itemNumber": 53,
    "name": "Chicken Kheema Curry",
    "course": "special_curries",
    "price": 290,
    "cost": 93,
    "description": "Delicately minced chicken cooked in an onion-tomato reduction flavoured with cinnamon, cloves, and green cardamom.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_54_andhra_chicken_masala",
    "itemNumber": 54,
    "name": "Andhra Chicken Masala",
    "course": "special_curries",
    "price": 270,
    "cost": 86,
    "description": "Tender chicken cooked in a thick, semi-dry gravy packed with roasted spices, poppy seeds, and fried shallots.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_55_ulavacharu_chicken_curry",
    "itemNumber": 55,
    "name": "Ulavacharu Chicken Curry",
    "course": "special_curries",
    "price": 310,
    "cost": 99,
    "description": "Chicken simmered slowly in traditional thick horse gram broth (Ulavacharu) enriched with country butter and roasted cumin.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_56_rayalaseema_mutton_curry",
    "itemNumber": 56,
    "name": "Rayalaseema Mutton Curry",
    "course": "special_curries",
    "price": 390,
    "cost": 125,
    "description": "Prime bone-in mutton slow-cooked in a fiery rustic red gravy made with roasted dried spices and poppy seeds.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 18,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_57_natu_kodi_curry",
    "itemNumber": 57,
    "name": "Natu Kodi Curry",
    "course": "special_curries",
    "price": 350,
    "cost": 112,
    "description": "Rich and robust country chicken cooked in a savoury onion-ginger base with roasted whole spices.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 16,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_58_gongura_mutton_curry",
    "itemNumber": 58,
    "name": "Gongura Mutton Curry",
    "course": "special_curries",
    "price": 400,
    "cost": 128,
    "description": "Tender mutton pieces braised in a tangy sorrel leaf gravy tempered with mustard, cumin, and dried red chillies.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Mutton_biryani_-_Avakai_gongura_ruchulu%2C_ND_6%2C_First_Floor%2C_beside_BVRIT_Outgate%2C_Jaya_Deepika_Estates_Colony%2C_Whisper_Valley_-_Hyderabad_-_DSC_0026.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 18,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_59_mutton_kheema_curry",
    "itemNumber": 59,
    "name": "Mutton Kheema Curry",
    "course": "special_curries",
    "price": 410,
    "cost": 131,
    "description": "Spiced minced mutton simmered gently with tender green peas, roasted cloves, and fresh coriander.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 16,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_60_mutton_bone_marrow_curry",
    "itemNumber": 60,
    "name": "Mutton Bone Marrow Curry",
    "course": "special_curries",
    "price": 430,
    "cost": 138,
    "description": "Tender mutton shanks with rich bone marrow simmered in an aromatic, gelatinous spiced broth.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 20,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_61_talakaya_kura",
    "itemNumber": 61,
    "name": "Talakaya Kura",
    "course": "special_curries",
    "price": 370,
    "cost": 118,
    "description": "Authentic Rayalaseema delicacy: spiced goat meat cooked slow in a robust rustic broth of crushed pepper and garlic.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 18,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_62_royyala_iguru",
    "itemNumber": 62,
    "name": "Royyala Iguru",
    "course": "special_curries",
    "price": 360,
    "cost": 115,
    "description": "Fresh coastal prawns cooked in a semi-dry onion-tomato gravy with slit green chillies and fragrant curry leaves.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_63_andhra_fish_pulusu",
    "itemNumber": 63,
    "name": "Andhra Fish Pulusu",
    "course": "special_curries",
    "price": 320,
    "cost": 102,
    "description": "Fresh fish fillets simmered in a tangy tamarind stew with fenugreek seeds, mustard, and green chillies.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/59/Andhra-style_fish_curry_meal.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_64_chepala_pulusu",
    "itemNumber": 64,
    "name": "Chepala Pulusu",
    "course": "special_curries",
    "price": 320,
    "cost": 102,
    "description": "Traditional earthen pot fish curry with tamarind pulp, shallots, garlic, and freshly grounded spices.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/59/Andhra-style_fish_curry_meal.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_65_gongura_prawns_curry",
    "itemNumber": 65,
    "name": "Gongura Prawns Curry",
    "course": "special_curries",
    "price": 370,
    "cost": 118,
    "description": "Juicy prawns cooked in sour Gongura leaves and fiery Andhra spices, creating a tangy and spicy gravy.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_66_gutti_vankaya_kura",
    "itemNumber": 66,
    "name": "Gutti Vankaya Kura",
    "course": "veg_curries",
    "price": 190,
    "cost": 61,
    "description": "Tender purple baby brinjals stuffed with a roasted peanut, sesame, dry coconut, and coriander spice paste, simmered to perfection.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/12/Gutti-vankaya_kura.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_67_bendakaya_fry",
    "itemNumber": 67,
    "name": "Bendakaya Fry",
    "course": "veg_curries",
    "price": 170,
    "cost": 54,
    "description": "Crisp-fried fresh ladyfingers tossed with roasted garlic cloves, crunchy peanuts, and mildly spiced red chilli powder.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg/960px-Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_68_tomato_pappu",
    "itemNumber": 68,
    "name": "Tomato Pappu",
    "course": "veg_curries",
    "price": 150,
    "cost": 48,
    "description": "Yellow toor dal slow-cooked with juicy country tomatoes, tempered in pure ghee with mustard, garlic, and curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/The_best_Indian_food.jpg/960px-The_best_Indian_food.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_69_palakura_pappu",
    "itemNumber": 69,
    "name": "Palakura Pappu",
    "course": "veg_curries",
    "price": 150,
    "cost": 48,
    "description": "Wholesome toor lentil stew cooked with fresh green spinach, green chillies, and fragrant cumin-garlic tempering.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Palak_Dal_Bhaji_from_Nagpur.JPG/960px-Palak_Dal_Bhaji_from_Nagpur.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_70_gongura_pappu",
    "itemNumber": 70,
    "name": "Gongura Pappu",
    "course": "veg_curries",
    "price": 160,
    "cost": 51,
    "description": "The soul of Andhra dining: yellow lentils simmered with tangy red sorrel leaves and finished with garlic-ghee tadka.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Gongura_Pickle.jpg/960px-Gongura_Pickle.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 11,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_71_dosakaya_pappu",
    "itemNumber": 71,
    "name": "Dosakaya Pappu",
    "course": "veg_curries",
    "price": 150,
    "cost": 48,
    "description": "Yellow toor dal gently cooked with crisp yellow cucumber chunks and finished with aromatic mustard tempering.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Tadka_Dal.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_72_mango_pappu",
    "itemNumber": 72,
    "name": "Mango Pappu",
    "course": "veg_curries",
    "price": 160,
    "cost": 51,
    "description": "Seasonal special: toor dal simmered with raw tangy green mango slices, green chillies, and rich ghee tempering.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Tadka_Dal.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 11,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_73_beerakaya_curry",
    "itemNumber": 73,
    "name": "Beerakaya Curry",
    "course": "veg_curries",
    "price": 170,
    "cost": 54,
    "description": "Tender ridge gourd cooked with milk or moong dal in a mild homestyle gravy with curry leaves and mustard.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/The_best_Indian_food.jpg/960px-The_best_Indian_food.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_74_potato_fry",
    "itemNumber": 74,
    "name": "Potato Fry",
    "course": "veg_curries",
    "price": 160,
    "cost": 51,
    "description": "Diced potatoes pan-fried golden crisp with cumin, crushed red chilli flakes, and fresh curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Poori_bhaji.jpg/960px-Poori_bhaji.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 11,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_75_dondakaya_fry",
    "itemNumber": 75,
    "name": "Dondakaya Fry",
    "course": "veg_curries",
    "price": 170,
    "cost": 54,
    "description": "Crispy ivy gourd roundels skillet-fried with garlic cloves, crushed peanuts, and dry roasted spices.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg/960px-Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_76_cabbage_poriyal",
    "itemNumber": 76,
    "name": "Cabbage Poriyal",
    "course": "veg_curries",
    "price": 150,
    "cost": 48,
    "description": "Finely shredded cabbage steamed with mild green chillies, mustard tempering, and finished with fresh grated coconut.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_77_paneer_butter_masala",
    "itemNumber": 77,
    "name": "Paneer Butter Masala",
    "course": "veg_curries",
    "price": 230,
    "cost": 74,
    "description": "Fresh cottage cheese cubes simmered in a velvety smooth tomato, butter, and cashew nut cream gravy.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Paneer_butter_masala_2.jpg/960px-Paneer_butter_masala_2.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_78_mushroom_masala",
    "itemNumber": 78,
    "name": "Mushroom Masala",
    "course": "veg_curries",
    "price": 210,
    "cost": 67,
    "description": "Fresh button mushrooms tossed in an onion-tomato gravy infused with roasted cumin, coriander, and kasuri methi.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Paneer_butter_masala_2.jpg/960px-Paneer_butter_masala_2.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_79_kaju_curry",
    "itemNumber": 79,
    "name": "Kaju Curry",
    "course": "veg_curries",
    "price": 270,
    "cost": 86,
    "description": "Golden fried whole cashew nuts simmered in a luxurious rich onion-tomato and aromatic cream gravy.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Cashew_Curry.JPG/960px-Cashew_Curry.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_80_rayalaseema_chicken_dum_biryani",
    "itemNumber": 80,
    "name": "Rayalaseema Chicken Dum Biryani",
    "course": "biryani_pulao",
    "price": 310,
    "cost": 99,
    "description": "Our house masterwork: Long-grain aged basmati rice cooked on slow dum with marinated chicken, saffron milk, and Rayalaseema spices.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 12,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_81_natu_kodi_biryani",
    "itemNumber": 81,
    "name": "Natu Kodi Biryani",
    "course": "biryani_pulao",
    "price": 380,
    "cost": 122,
    "description": "Country chicken cooked with fragrant seeraga samba / basmati rice, mint, fresh spices, and rich ghee.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_82_gongura_chicken_biryani",
    "itemNumber": 82,
    "name": "Gongura Chicken Biryani",
    "course": "biryani_pulao",
    "price": 330,
    "cost": 106,
    "description": "Aromatic basmati biryani infused with tangy Andhra gongura paste and tender spiced chicken pieces.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Mutton_biryani_-_Avakai_gongura_ruchulu%2C_ND_6%2C_First_Floor%2C_beside_BVRIT_Outgate%2C_Jaya_Deepika_Estates_Colony%2C_Whisper_Valley_-_Hyderabad_-_DSC_0026.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_83_guntur_chicken_biryani",
    "itemNumber": 83,
    "name": "Guntur Chicken Biryani",
    "course": "biryani_pulao",
    "price": 320,
    "cost": 102,
    "description": "Spicy biryani layered with chicken tossed in hot Guntur red chilli masala and saffron rice.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 13,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_84_chicken_fry_piece_biryani",
    "itemNumber": 84,
    "name": "Chicken Fry Piece Biryani",
    "course": "biryani_pulao",
    "price": 320,
    "cost": 102,
    "description": "Fragrant seasoned biryani rice topped with spicy, crisp pan-roasted Andhra bone-in chicken fry pieces.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Lemon_rice_and_Chicken_65.jpg/960px-Lemon_rice_and_Chicken_65.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 12,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_85_chicken_boneless_biryani",
    "itemNumber": 85,
    "name": "Chicken Boneless Biryani",
    "course": "biryani_pulao",
    "price": 340,
    "cost": 109,
    "description": "Tender boneless chicken morsels cooked in aromatic spice masala layered with fluffy long-grain basmati rice.",
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_86_mutton_dum_biryani",
    "itemNumber": 86,
    "name": "Mutton Dum Biryani",
    "course": "biryani_pulao",
    "price": 420,
    "cost": 134,
    "description": "Prime cuts of fresh mutton marinated in yogurt and spices, slow-cooked with basmati rice under dough seal.",
    "image": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 15,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_87_rayalaseema_mutton_biryani",
    "itemNumber": 87,
    "name": "Rayalaseema Mutton Biryani",
    "course": "biryani_pulao",
    "price": 430,
    "cost": 138,
    "description": "Fiery Rayalaseema style mutton biryani enriched with roasted whole spices, mint, and pure country ghee.",
    "image": "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 16,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_88_gongura_mutton_biryani",
    "itemNumber": 88,
    "name": "Gongura Mutton Biryani",
    "course": "biryani_pulao",
    "price": 440,
    "cost": 141,
    "description": "Tender mutton braised in tangy red sorrel leaves, layered over fragrant ghee-infused basmati rice.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Mutton_biryani_-_Avakai_gongura_ruchulu%2C_ND_6%2C_First_Floor%2C_beside_BVRIT_Outgate%2C_Jaya_Deepika_Estates_Colony%2C_Whisper_Valley_-_Hyderabad_-_DSC_0026.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 16,
    "spiceLevel": 5,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_89_prawns_biryani",
    "itemNumber": 89,
    "name": "Prawns Biryani",
    "course": "biryani_pulao",
    "price": 390,
    "cost": 125,
    "description": "Fresh coastal prawns cooked in mild spices, layered with fragrant basmati rice and fresh mint.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Prawn_Biryani_by_Sukla_Dhar.jpg/960px-Prawn_Biryani_by_Sukla_Dhar.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_90_fish_biryani",
    "itemNumber": 90,
    "name": "Fish Biryani",
    "course": "biryani_pulao",
    "price": 350,
    "cost": 112,
    "description": "Delicate fish fillets marinated in mild spices, layered with saffron basmati rice and fried onions.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Shrimp_Biriyani.JPG/960px-Shrimp_Biriyani.JPG",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 14,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_91_egg_biryani",
    "itemNumber": 91,
    "name": "Egg Biryani",
    "course": "biryani_pulao",
    "price": 240,
    "cost": 77,
    "description": "Two roasted hard-boiled eggs tossed in spicy masala, served over rich dum-cooked basmati rice.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Egg_biriyani_kerala_style.jpg/960px-Egg_biriyani_kerala_style.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 10,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_92_veg_dum_biryani",
    "itemNumber": 92,
    "name": "Veg Dum Biryani",
    "course": "biryani_pulao",
    "price": 220,
    "cost": 70,
    "description": "Fresh carrots, beans, peas, and potatoes dum-cooked with fragrant spices and saffron basmati rice.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biriyani_vegetable.jpg/960px-Biriyani_vegetable.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_93_paneer_biryani",
    "itemNumber": 93,
    "name": "Paneer Biryani",
    "course": "biryani_pulao",
    "price": 260,
    "cost": 83,
    "description": "Marinated soft cottage cheese cubes layered with spiced basmati rice, mint, and crisp brown onions.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biriyani_vegetable.jpg/960px-Biriyani_vegetable.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_94_mushroom_biryani",
    "itemNumber": 94,
    "name": "Mushroom Biryani",
    "course": "biryani_pulao",
    "price": 250,
    "cost": 80,
    "description": "Fresh button mushrooms tossed with herbs and roasted spices, layered with fluffy basmati rice.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biriyani_vegetable.jpg/960px-Biriyani_vegetable.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_95_kaju_pulao",
    "itemNumber": 95,
    "name": "Kaju Pulao",
    "course": "biryani_pulao",
    "price": 290,
    "cost": 93,
    "description": "Mild, fragrant basmati rice cooked with whole spices, crunchy roasted cashews, and pure ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Chicken_Pulav.jpg/960px-Chicken_Pulav.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 12,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_96_rayalaseema_special_meals",
    "itemNumber": 96,
    "name": "Rayalaseema Special Meals",
    "course": "rice_meals",
    "price": 220,
    "cost": 70,
    "description": "Complete traditional thali: Plain rice, pappu, sambar, rasam, 2 veg curries, curd, sweet, papad, and podi with ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 5,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_97_andhra_veg_meals",
    "itemNumber": 97,
    "name": "Andhra Veg Meals",
    "course": "rice_meals",
    "price": 180,
    "cost": 58,
    "description": "Unlimited homestyle meal with steamed rice, dal, rasam, curd, seasonal vegetable curry, pickle, and crunchy papad.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_98_chicken_meals",
    "itemNumber": 98,
    "name": "Chicken Meals",
    "course": "rice_meals",
    "price": 290,
    "cost": 93,
    "description": "Full thali served with spicy Rayalaseema chicken curry, steamed rice, rasam, curd, and papad.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_99_mutton_meals",
    "itemNumber": 99,
    "name": "Mutton Meals",
    "course": "rice_meals",
    "price": 390,
    "cost": 125,
    "description": "Hearty non-veg meal featuring slow-cooked tender mutton curry, plain rice, rasam, curd, and accompaniment.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_100_natu_kodi_meals",
    "itemNumber": 100,
    "name": "Natu Kodi Meals",
    "course": "rice_meals",
    "price": 370,
    "cost": 118,
    "description": "Country chicken curry served with steamed hot rice, flavorful rasam, pachadi, curd, and papad.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg",
    "dietary": [
      "NON_VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 4,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_101_curd_rice",
    "itemNumber": 101,
    "name": "Curd Rice",
    "course": "rice_meals",
    "price": 110,
    "cost": 35,
    "description": "Cooling steamed rice blended with fresh curd and tempered with mustard seeds, ginger, curry leaves, and pomegranate.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/South_Indian_Curd_Rice.jpg/960px-South_Indian_Curd_Rice.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 4,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_102_lemon_rice",
    "itemNumber": 102,
    "name": "Lemon Rice",
    "course": "rice_meals",
    "price": 120,
    "cost": 38,
    "description": "Tangy rice tossed with fresh lemon juice, turmeric, crunchy roasted peanuts, mustard seeds, and green chillies.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Lemon_Rice_in_Kerala.jpg/960px-Lemon_Rice_in_Kerala.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_103_tamarind_rice",
    "itemNumber": 103,
    "name": "Tamarind Rice",
    "course": "rice_meals",
    "price": 130,
    "cost": 42,
    "description": "Authentic temple-style Pulihora made with thick tamarind pulp, roasted sesame, groundnuts, and curry leaves.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Tamarind_rice%2C.jpg/960px-Tamarind_rice%2C.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_104_tomato_rice",
    "itemNumber": 104,
    "name": "Tomato Rice",
    "course": "rice_meals",
    "price": 120,
    "cost": 38,
    "description": "Fragrant rice tossed in an aromatic paste of ripe tomatoes, whole cloves, cinnamon, and mint.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Tomato_Rice_Recipe%2C_South_Indian_Style.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_105_ghee_rice",
    "itemNumber": 105,
    "name": "Ghee Rice",
    "course": "rice_meals",
    "price": 160,
    "cost": 51,
    "description": "Aromatic basmati rice cooked gently with pure village ghee, whole mild spices, and golden roasted cashews.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg/960px-Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_106_plain_rice",
    "itemNumber": 106,
    "name": "Plain Rice",
    "course": "rice_meals",
    "price": 80,
    "cost": 26,
    "description": "Steamed fluffy high-grade Sona Masoori rice served hot.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A_bowl_of_rice.jpg/960px-A_bowl_of_rice.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_107_sambar_rice",
    "itemNumber": 107,
    "name": "Sambar Rice",
    "course": "rice_meals",
    "price": 130,
    "cost": 42,
    "description": "Rice cooked together with flavorful lentil sambar, vegetables, and finished with a dollop of fresh ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Sambar_4.jpg/960px-Sambar_4.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_108_pappu_annam",
    "itemNumber": 108,
    "name": "Pappu Annam",
    "course": "rice_meals",
    "price": 140,
    "cost": 45,
    "description": "Hot steamed rice mixed with freshly tempered toor dal, ghee, and traditional Andhra podi.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg/960px-Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_109_gongura_annam",
    "itemNumber": 109,
    "name": "Gongura Annam",
    "course": "rice_meals",
    "price": 150,
    "cost": 48,
    "description": "Steamed rice blended with spicy Gongura pickle paste and finished with ghee and fried red chillies.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Gongura_Pickle.jpg/960px-Gongura_Pickle.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_110_ulavacharu_annam",
    "itemNumber": 110,
    "name": "Ulavacharu Annam",
    "course": "rice_meals",
    "price": 180,
    "cost": 58,
    "description": "Steamed rice mixed with thick horse gram soup (Ulavacharu) and served with rich fresh cream.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg/960px-Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg",
    "dietary": [
      "VEG",
      "RAYALASEEMA_SPICY"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 3,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_111_chapati",
    "itemNumber": 111,
    "name": "Chapati",
    "course": "breads_rotis",
    "price": 30,
    "cost": 10,
    "description": "Soft, hand-rolled whole wheat tawa flatbread.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2012_%27Z%C3%BCrcher_Theater_Spektakel%27_-_Chapati_2012-08-25_17-46-31_%28P7000%29.JPG/960px-2012_%27Z%C3%BCrcher_Theater_Spektakel%27_-_Chapati_2012-08-25_17-46-31_%28P7000%29.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_112_plain_paratha",
    "itemNumber": 112,
    "name": "Plain Paratha",
    "course": "breads_rotis",
    "price": 45,
    "cost": 14,
    "description": "Layered and flaky whole wheat flatbread roasted on a hot iron griddle.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Paratha_Sabji_MA01.jpg/960px-Paratha_Sabji_MA01.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_113_butter_paratha",
    "itemNumber": 113,
    "name": "Butter Paratha",
    "course": "breads_rotis",
    "price": 55,
    "cost": 18,
    "description": "Flaky, crisp-layered flatbread generously brushed with melted dairy butter.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Paratha_Sabji_MA01.jpg/960px-Paratha_Sabji_MA01.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_114_tandoori_roti",
    "itemNumber": 114,
    "name": "Tandoori Roti",
    "course": "breads_rotis",
    "price": 35,
    "cost": 11,
    "description": "Traditional whole wheat bread baked against the clay walls of a flaming tandoor.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Tandoori_Roti_in_clay_oven.JPG/960px-Tandoori_Roti_in_clay_oven.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_115_butter_roti",
    "itemNumber": 115,
    "name": "Butter Roti",
    "course": "breads_rotis",
    "price": 45,
    "cost": 14,
    "description": "Clay-oven baked tandoori roti generously topped with melted butter.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Tandoori_Roti_in_clay_oven.JPG/960px-Tandoori_Roti_in_clay_oven.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_116_garlic_naan",
    "itemNumber": 116,
    "name": "Garlic Naan",
    "course": "breads_rotis",
    "price": 70,
    "cost": 22,
    "description": "Soft leavened tandoor flatbread infused with minced roasted garlic and fresh coriander.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Garlic_Butter_Naan_Food_by_Ms_Ujwala_Kasambe_DSCN1136_%283%29.jpg/960px-Garlic_Butter_Naan_Food_by_Ms_Ujwala_Kasambe_DSCN1136_%283%29.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_117_butter_naan",
    "itemNumber": 117,
    "name": "Butter Naan",
    "course": "breads_rotis",
    "price": 60,
    "cost": 19,
    "description": "Tear-drop shaped leavened white flour bread baked in a clay oven, glazed with butter.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/New_Punjab_Club_food_spread.jpg/960px-New_Punjab_Club_food_spread.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 7,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_118_plain_naan",
    "itemNumber": 118,
    "name": "Plain Naan",
    "course": "breads_rotis",
    "price": 50,
    "cost": 16,
    "description": "Classic soft and pillowy leavened flatbread freshly baked in the tandoor.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tandoori_Mix_at_restaurant_Yeti_Nepal_in_Ruoholahti%2C_Helsinki%2C_Finland.jpg/960px-Tandoori_Mix_at_restaurant_Yeti_Nepal_in_Ruoholahti%2C_Helsinki%2C_Finland.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_119_qubani_ka_meetha",
    "itemNumber": 119,
    "name": "Qubani Ka Meetha",
    "course": "desserts_sweets",
    "price": 140,
    "cost": 45,
    "description": "Decadent Hyderabadi stewed apricot compote garnished with apricot kernel nuts and fresh dairy cream.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Khobani_Ka_Meetha.JPG/960px-Khobani_Ka_Meetha.JPG",
    "dietary": [
      "VEG",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 4,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_120_double_ka_meetha",
    "itemNumber": 120,
    "name": "Double Ka Meetha",
    "course": "desserts_sweets",
    "price": 130,
    "cost": 42,
    "description": "Crisp fried bread slices soaked in saffron-cardamom flavoured condensed milk, topped with sliced pistachios.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Shahi_Tukra.jpg/960px-Shahi_Tukra.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 4,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_121_bobbatlu",
    "itemNumber": 121,
    "name": "Bobbatlu",
    "course": "desserts_sweets",
    "price": 80,
    "cost": 26,
    "description": "Two traditional sweet flatbreads stuffed with sweetened chana dal and jaggery, served warm with melted ghee.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Puran_Poli_image.jpg/960px-Puran_Poli_image.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_122_poornam_boorelu",
    "itemNumber": 122,
    "name": "Poornam Boorelu",
    "course": "desserts_sweets",
    "price": 80,
    "cost": 26,
    "description": "Crispy golden fried dumplings stuffed with sweet jaggery-dal filling, an Andhra festive classic.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Poornalu.JPG/960px-Poornalu.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 6,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_123_sunnundalu",
    "itemNumber": 123,
    "name": "Sunnundalu",
    "course": "desserts_sweets",
    "price": 70,
    "cost": 22,
    "description": "Traditional sweet ladoos made with roasted urad dal flour, pure ghee, and powdered sugar or jaggery.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Laddu_preparation_for_Punjabi_wedding_06.jpg/960px-Laddu_preparation_for_Punjabi_wedding_06.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_124_rava_kesari",
    "itemNumber": 124,
    "name": "Rava Kesari",
    "course": "desserts_sweets",
    "price": 80,
    "cost": 26,
    "description": "Melt-in-mouth semolina pudding cooked with ghee, sugar, saffron, and golden fried cashew nuts.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Easy_Rava_Kesari.JPG/960px-Easy_Rava_Kesari.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_125_gulab_jamun",
    "itemNumber": 125,
    "name": "Gulab Jamun",
    "course": "desserts_sweets",
    "price": 70,
    "cost": 22,
    "description": "Two soft khoya dumplings fried golden and soaked in warm rose-scented cardamom sugar syrup.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/KalaJamoon.JPG/960px-KalaJamoon.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_126_rasmalai",
    "itemNumber": 126,
    "name": "Rasmalai",
    "course": "desserts_sweets",
    "price": 90,
    "cost": 29,
    "description": "Two tender flattened paneer discs soaked in chilled thickened saffron milk with sliced almonds.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Rasmalai_with_carrot.jpg/960px-Rasmalai_with_carrot.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_127_payasam",
    "itemNumber": 127,
    "name": "Payasam",
    "course": "desserts_sweets",
    "price": 80,
    "cost": 26,
    "description": "Traditional South Indian dessert made with vermicelli, milk, cardamom, and ghee-roasted cashews.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Raisin_Sprinkled_Noodle_Kheer.jpg/960px-Raisin_Sprinkled_Noodle_Kheer.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 4,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_128_junnu",
    "itemNumber": 128,
    "name": "Junnu",
    "course": "desserts_sweets",
    "price": 90,
    "cost": 29,
    "description": "Delicious steamed pudding made from fresh colostrum milk, flavoured with black pepper and cardamom.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Basundi_Indian_Dessert_Mithai_Sweets.jpg/960px-Basundi_Indian_Dessert_Mithai_Sweets.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_129_bellam_paramannam",
    "itemNumber": 129,
    "name": "Bellam Paramannam",
    "course": "desserts_sweets",
    "price": 85,
    "cost": 27,
    "description": "Temple-style sweet rice pudding cooked in rich milk, pure country jaggery, cardamom, and cashew nuts.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Raisin_Sprinkled_Noodle_Kheer.jpg/960px-Raisin_Sprinkled_Noodle_Kheer.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 5,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_130_buttermilk",
    "itemNumber": 130,
    "name": "Buttermilk",
    "course": "beverages",
    "price": 40,
    "cost": 13,
    "description": "Traditional churned fresh yogurt drink lightly salted and served chilled.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Chaas_%28Buttermilk%29.jpg/960px-Chaas_%28Buttermilk%29.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 2,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_131_masala_buttermilk",
    "itemNumber": 131,
    "name": "Masala Buttermilk",
    "course": "beverages",
    "price": 50,
    "cost": 16,
    "description": "Refreshing spiced buttermilk infused with crushed ginger, green chillies, curry leaves, and cumin.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Masala_Buttermilk.JPG/960px-Masala_Buttermilk.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 2,
    "spiceLevel": 2,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_132_fresh_lime_soda",
    "itemNumber": 132,
    "name": "Fresh Lime Soda",
    "course": "beverages",
    "price": 50,
    "cost": 16,
    "description": "Freshly squeezed lime juice with bubbly soda, served sweet, salted, or mixed.",
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_133_sweet_lassi",
    "itemNumber": 133,
    "name": "Sweet Lassi",
    "course": "beverages",
    "price": 70,
    "cost": 22,
    "description": "Thick creamy churned yogurt sweetened with sugar and scented with fragrant cardamom.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Lassi_%28Sweet%29.JPG/960px-Lassi_%28Sweet%29.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_134_salt_lassi",
    "itemNumber": 134,
    "name": "Salt Lassi",
    "course": "beverages",
    "price": 65,
    "cost": 21,
    "description": "Smooth creamy churned yogurt whisked with rock salt, roasted cumin powder, and fresh mint.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Lassi%28sweet%29.JPG/960px-Lassi%28sweet%29.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 1,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_135_mango_lassi",
    "itemNumber": 135,
    "name": "Mango Lassi",
    "course": "beverages",
    "price": 85,
    "cost": 27,
    "description": "Rich and luscious blend of Alphonso mango pulp and fresh whole-milk yogurt, served chilled.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Mango_Lassi_.jpg/960px-Mango_Lassi_.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 4,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_136_badam_milk",
    "itemNumber": 136,
    "name": "Badam Milk",
    "course": "beverages",
    "price": 75,
    "cost": 24,
    "description": "Traditional warm or chilled milk infused with ground almonds, saffron strands, and cardamom.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Thandai.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_137_filter_coffee",
    "itemNumber": 137,
    "name": "Filter Coffee",
    "course": "beverages",
    "price": 40,
    "cost": 13,
    "description": "Authentic South Indian chicory-blend decoction frothed high with hot creamy milk in a brass tumbler.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/84/Indian_filter_coffee_in_Dabarah.jpg",
    "dietary": [
      "VEG",
      "CHEF_SPECIAL"
    ],
    "isChefSignature": true,
    "prepTimeMins": 4,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_138_tea",
    "itemNumber": 138,
    "name": "Tea",
    "course": "beverages",
    "price": 30,
    "cost": 10,
    "description": "Hot brewed homestyle ginger and cardamom tea boiled with fresh milk.",
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/87/South_Indian_tea_%285399611578%29.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_139_irani_chai",
    "itemNumber": 139,
    "name": "Irani Chai",
    "course": "beverages",
    "price": 35,
    "cost": 11,
    "description": "Slow-simmered rich tea decoction mixed with sweet creamy condensed milk, Hyderabad style.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Irani_chai%2C_osmania_biscuit.jpg/960px-Irani_chai%2C_osmania_biscuit.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 3,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_140_soft_drinks",
    "itemNumber": 140,
    "name": "Soft Drinks",
    "course": "beverages",
    "price": 40,
    "cost": 13,
    "description": "Chilled bottle of Thums Up, Sprite, or Coca-Cola (300ml).",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/15-09-26-RalfR-WLC-0098_-_Coca-Cola_glass_bottle_%28Germany%29.jpg/960px-15-09-26-RalfR-WLC-0098_-_Coca-Cola_glass_bottle_%28Germany%29.jpg",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 1,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  },
  {
    "id": "item_141_mineral_water",
    "itemNumber": 141,
    "name": "Mineral Water",
    "course": "beverages",
    "price": 25,
    "cost": 8,
    "description": "Sealed 1 Litre packaged drinking water bottle.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Watsons_Water_minerals_800mL.JPG/960px-Watsons_Water_minerals_800mL.JPG",
    "dietary": [
      "VEG"
    ],
    "isChefSignature": false,
    "prepTimeMins": 1,
    "spiceLevel": 0,
    "available": true,
    "modifiers": [
      {
        "id": "spice_pref",
        "name": "Spice Level",
        "required": false,
        "options": [
          {
            "label": "Medium Spice",
            "extraPrice": 0
          },
          {
            "label": "Traditional Andhra Fiery Spice",
            "extraPrice": 0
          },
          {
            "label": "Mild Spice",
            "extraPrice": 0
          }
        ]
      }
    ]
  }
];

export const INITIAL_FLOOR_TABLES = [
  { id: "T01", name: "Table 1", shortName: "Table 1", zone: "Dining Hall", capacity: 4, status: "vacant", seatedAt: null, activeChitId: null },
  { id: "T02", name: "Table 2", shortName: "Table 2", zone: "Dining Hall", capacity: 4, status: "courses_served", seatedAt: Date.now() - 32 * 60 * 1000, activeChitId: "CHIT-2002" },
  { id: "T03", name: "Table 3", shortName: "Table 3", zone: "Dining Hall", capacity: 6, status: "in_expediter", seatedAt: Date.now() - 10 * 60 * 1000, activeChitId: "CHIT-2003" },
  { id: "T04", name: "Table 4", shortName: "Table 4", zone: "AC Hall", capacity: 4, status: "browsing_menu", seatedAt: Date.now() - 2 * 60 * 1000, activeChitId: null },
  { id: "T05", name: "Table 5", shortName: "Table 5", zone: "AC Hall", capacity: 6, status: "settlement_requested", seatedAt: Date.now() - 45 * 60 * 1000, activeChitId: "CHIT-2005" },
  { id: "T06", name: "Table 6", shortName: "Table 6", zone: "AC Hall", capacity: 8, status: "vacant", seatedAt: null, activeChitId: null }
];

export const INITIAL_KITCHEN_CHITS = [
  {
    id: "CHIT-2003",
    tableId: "T03",
    tableName: "Table 3",
    zone: "Dining Hall",
    covers: 4,
    status: "in_fire",
    coursePhase: "Main Course",
    firedAt: Date.now() - 8 * 60 * 1000,
    items: [
      { id: "item_80_rayalaseema_chicken_dum_biryani", name: "Rayalaseema Chicken Dum Biryani", qty: 2, price: 310, notes: "Traditional Andhra Fiery Spice" },
      { id: "item_29_rayalaseema_chicken_fry", name: "Rayalaseema Chicken Fry", qty: 1, price: 260, notes: "Extra crispy curry leaves" },
      { id: "item_116_garlic_naan", name: "Garlic Naan", qty: 3, price: 70, notes: "Hot from tandoor" }
    ],
    allergens: ["NON_VEG", "RAYALASEEMA_SPICY"],
    total: 1090
  },
  {
    id: "CHIT-2002",
    tableId: "T02",
    tableName: "Table 2",
    zone: "Dining Hall",
    covers: 2,
    status: "plated_pass",
    coursePhase: "Breakfast & Tiffins",
    firedAt: Date.now() - 14 * 60 * 1000,
    items: [
      { id: "item_9_mla_pesarattu", name: "MLA Pesarattu", qty: 2, price: 110, notes: "Extra ginger allam chutney" },
      { id: "item_137_filter_coffee", name: "Filter Coffee", qty: 2, price: 40, notes: "Frothy and hot" }
    ],
    allergens: ["VEG"],
    total: 300
  }
];

export const INITIAL_DISPATCH_CALLS = [
  {
    id: "DISP-1",
    tableId: "T05",
    tableName: "Table 5",
    zone: "AC Hall",
    callType: "bill_settlement",
    title: "Bill Settlement · UPI / Cash Request",
    timeAgo: "2m ago",
    status: "pending"
  }
];
