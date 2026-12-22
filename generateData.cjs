const fs = require('fs');
const path = require('path');
const { dishImages } = require('./dishImages.cjs');

const menuRaw = [
  // 1. TIFFINS & BREAKFAST (1-18)
  { num: 1, name: "Idli", cat: "tiffins_breakfast", price: 50, veg: true, spice: 1, time: 5, desc: "Soft, steamed round rice cakes served with homemade lentil sambar and fresh coconut chutney." },
  { num: 2, name: "Sambar Idli", cat: "tiffins_breakfast", price: 65, veg: true, spice: 2, time: 5, desc: "Steamed fluffy idlis immersed in a bowl of hot, aromatic spiced drumstick sambar, finished with pure ghee." },
  { num: 3, name: "Ghee Karam Idli", cat: "tiffins_breakfast", price: 80, veg: true, spice: 3, time: 6, desc: "Steamed mini idlis tossed generously in melted village ghee and spicy Andhra gun powder (karam podi)." },
  { num: 4, name: "Thatte Idli", cat: "tiffins_breakfast", price: 70, veg: true, spice: 1, time: 6, desc: "Classic plate-sized fluffy steamed idli topped with a dollop of fresh churned white butter and spiced chutney." },
  { num: 5, name: "Plain Dosa", cat: "tiffins_breakfast", price: 60, veg: true, spice: 1, time: 7, desc: "Thin, golden crispy crepe made from fermented rice and lentil batter, roasted with fragrant ghee on a cast iron tawa." },
  { num: 6, name: "Masala Dosa", cat: "tiffins_breakfast", price: 85, veg: true, spice: 2, time: 8, desc: "Crispy golden crepe stuffed with traditional spiced turmeric potato mash, mustard tempering, and curry leaves." },
  { num: 7, name: "Ghee Karam Dosa", cat: "tiffins_breakfast", price: 95, veg: true, spice: 3, time: 8, desc: "Crispy dosa smeared with Rayalaseema garlic-red chilli chutney paste and roasted with liberal country ghee." },
  { num: 8, name: "Pesarattu", cat: "tiffins_breakfast", price: 75, veg: true, spice: 2, time: 8, desc: "Traditional Andhra crepe crafted from whole green gram lentils, garnished with ginger, green chillies, and cumin." },
  { num: 9, name: "MLA Pesarattu", cat: "tiffins_breakfast", price: 110, veg: true, spice: 2, time: 9, desc: "The iconic Andhra preparation: Crisp whole moong dal crepe filled with hot semolina upma and roasted in pure ghee." },
  { num: 10, name: "Upma Pesarattu", cat: "tiffins_breakfast", price: 100, veg: true, spice: 2, time: 9, desc: "Golden green gram crepe folded over savoury tempered upma, served with tangy ginger chutney (Allam pachadi)." },
  { num: 11, name: "Onion Dosa", cat: "tiffins_breakfast", price: 80, veg: true, spice: 2, time: 8, desc: "Crispy tawa dosa studded with finely chopped caramelized red onions, crushed cumin, and fresh green chillies." },
  { num: 12, name: "Set Dosa", cat: "tiffins_breakfast", price: 85, veg: true, spice: 1, time: 7, desc: "A set of three soft, spongy, pancake-style dosas cooked on low heat, served with coconut chutney and vegetable saagu." },
  { num: 13, name: "Mysore Masala Dosa", cat: "tiffins_breakfast", price: 95, veg: true, spice: 2, time: 8, desc: "Crispy tawa crepe lined with spicy red garlic-chilli chutney and packed with wholesome spiced potato bhaji." },
  { num: 14, name: "Poori with Potato Curry", cat: "tiffins_breakfast", price: 80, veg: true, spice: 2, time: 8, desc: "Two puffed, golden whole wheat flatbreads served with mild spiced onion-potato curry (Bombay saagu)." },
  { num: 15, name: "Andhra Upma", cat: "tiffins_breakfast", price: 60, veg: true, spice: 2, time: 6, desc: "Roasted semolina cooked with mustard seeds, crunchy cashews, curry leaves, and ginger, finished with country ghee." },
  { num: 16, name: "Punugulu", cat: "tiffins_breakfast", price: 60, veg: true, spice: 2, time: 7, desc: "Crisp outside and soft inside fried street-style fritters made from fermented batter, served with spicy peanut chutney." },
  { num: 17, name: "Minapa Vada", cat: "tiffins_breakfast", price: 70, veg: true, spice: 1, time: 6, desc: "Two classic golden-brown urad dal fritters with crispy crust and fluffy center, infused with black pepper and curry leaves." },
  { num: 18, name: "Mysore Bonda", cat: "tiffins_breakfast", price: 65, veg: true, spice: 1, time: 7, desc: "Traditional crisp and airy golden fritters prepared with seasoned flour, crushed peppercorns, and coconut bits." },

  // 2. RAYALASEEMA SPECIAL VEG STARTERS (19-28)
  { num: 19, name: "Guntur Chilli Bajji", cat: "veg_starters", price: 90, veg: true, spice: 4, time: 8, desc: "Long Guntur green chillies batter-fried crisp, slit open and stuffed with seasoned lemon-onion masala and roasted peanuts." },
  { num: 20, name: "Mirchi Bajji", cat: "veg_starters", price: 80, veg: true, spice: 3, time: 7, desc: "Plump green peppers dipped in spiced gram flour batter and deep-fried to golden perfection, served with tangy chutney." },
  { num: 21, name: "Cut Mirchi", cat: "veg_starters", price: 85, veg: true, spice: 4, time: 8, desc: "Batter-fried chilli bajjis sliced into bite-sized coins, re-fried for extreme crunch, and tossed with roasted onions and chaat spices." },
  { num: 22, name: "Onion Pakoda", cat: "veg_starters", price: 80, veg: true, spice: 2, time: 7, desc: "Shredded country onions tossed in seasoned gram flour with fennel, curry leaves, and green chillies, fried extra crisp." },
  { num: 23, name: "Crispy Corn", cat: "veg_starters", price: 140, veg: true, spice: 2, time: 9, desc: "Tender American sweet corn kernels dusted with seasoned flour, wok-fried crisp and tossed with crushed pepper and spring onions." },
  { num: 24, name: "Gobi 65", cat: "veg_starters", price: 160, veg: true, spice: 3, time: 10, desc: "Fresh cauliflower florets marinated in crushed garlic, curd, and Andhra red chilli paste, fried crisp and garnished with curry leaves." },
  { num: 25, name: "Paneer 65", cat: "veg_starters", price: 210, veg: true, spice: 3, time: 10, desc: "Succulent cubes of fresh dairy paneer tossed with aromatic spices, curry leaves, and slit green chillies." },
  { num: 26, name: "Chilli Paneer", cat: "veg_starters", price: 220, veg: true, spice: 3, time: 11, desc: "Cottage cheese cubes wok-tossed with crunchy bell peppers, diced onions, green chillies, and savoury garlic soy reduction." },
  { num: 27, name: "Baby Corn Manchurian", cat: "veg_starters", price: 180, veg: true, spice: 2, time: 10, desc: "Crisp baby corn batons stir-fried with ginger, minced garlic, spring onions, and tangy oriental spices in a dry finish." },
  { num: 28, name: "Mushroom 65", cat: "veg_starters", price: 190, veg: true, spice: 3, time: 10, desc: "Fresh button mushrooms coated in rustic Andhra spice blend and crisp-fried with roasted curry leaves and green chillies." },

  // 3. RAYALASEEMA NON-VEG STARTERS (29-48)
  { num: 29, name: "Rayalaseema Chicken Fry", cat: "nonveg_starters", price: 260, veg: false, spice: 4, time: 12, desc: "Signature dish: Tender farm chicken pieces slow-roasted on an iron skillet with dry coconut, coriander seeds, and fiery Guntur chillies." },
  { num: 30, name: "Kodi Vepudu", cat: "nonveg_starters", price: 260, veg: false, spice: 4, time: 12, desc: "Classic Andhra country-style chicken fry loaded with caramelized shallots, curry leaves, and freshly hand-pounded garam masala." },
  { num: 31, name: "Guntur Chicken Fry", cat: "nonveg_starters", price: 270, veg: false, spice: 5, time: 12, desc: "Intensely spicy dry preparation featuring tender chicken coated with roasted Guntur red chilli flakes and crushed black pepper." },
  { num: 32, name: "Chicken 65", cat: "nonveg_starters", price: 240, veg: false, spice: 3, time: 11, desc: "The time-honoured South Indian appetizer: boneless chicken morsels marinated in spiced yogurt and fried with crackling curry leaves." },
  { num: 33, name: "Chicken Majestic", cat: "nonveg_starters", price: 280, veg: false, spice: 2, time: 12, desc: "Thin boneless chicken strips fried crisp and wok-tossed with fresh mint, creamy curd, and fine garlic slivers." },
  { num: 34, name: "Chicken Lollipop", cat: "nonveg_starters", price: 280, veg: false, spice: 3, time: 12, desc: "Crispy frenched chicken winglets marinated in ginger-garlic paste and spices, served with tangy house dipping sauce." },
  { num: 35, name: "Pepper Chicken", cat: "nonveg_starters", price: 260, veg: false, spice: 4, time: 11, desc: "Dry roasted chicken tossed in freshly crushed Tellicherry black peppercorns, curry leaves, and caramelized sliced onions." },
  { num: 36, name: "Chicken Pakoda", cat: "nonveg_starters", price: 230, veg: false, spice: 3, time: 10, desc: "Bite-sized chicken chunks dipped in spiced gram flour and cornmeal batter, deep-fried until crunchy and golden." },
  { num: 37, name: "Natu Kodi Fry", cat: "nonveg_starters", price: 340, veg: false, spice: 4, time: 15, desc: "Authentic free-range country chicken pan-fried on high heat with rustic spices, garlic cloves, and toasted dry coconut." },
  { num: 38, name: "Gongura Chicken Fry", cat: "nonveg_starters", price: 280, veg: false, spice: 4, time: 13, desc: "Tender chicken roasted with sour and tangy fresh red sorrel (Gongura) leaves, green chillies, and country spices." },
  { num: 39, name: "Mutton Fry", cat: "nonveg_starters", price: 380, veg: false, spice: 4, time: 15, desc: "Tender grass-fed mutton pieces pan-roasted until dark and aromatic with whole spices, black pepper, and curry leaves." },
  { num: 40, name: "Rayalaseema Mutton Roast", cat: "nonveg_starters", price: 400, veg: false, spice: 5, time: 16, desc: "Dry roasted bone-in mutton cooked slowly with roasted coriander, dry red chillies, and crushed garlic in rich sesame oil." },
  { num: 41, name: "Mutton Pepper Fry", cat: "nonveg_starters", price: 390, veg: false, spice: 4, time: 15, desc: "Succulent mutton pieces tossed with cracked black pepper, slivered ginger, and crisp curry leaves in a hot pan." },
  { num: 42, name: "Mutton Keema Fry", cat: "nonveg_starters", price: 390, veg: false, spice: 4, time: 14, desc: "Hand-minced fresh mutton cooked dry with green peas, toasted cumin seeds, red chillies, and aromatic spices." },
  { num: 43, name: "Fish Fry", cat: "nonveg_starters", price: 310, veg: false, spice: 3, time: 12, desc: "Fresh freshwater fish fillets marinated with Andhra chilli paste, lemon, and spices, tawa-fried to a golden crust." },
  { num: 44, name: "Apollo Fish", cat: "nonveg_starters", price: 320, veg: false, spice: 3, time: 12, desc: "Crisp boneless fish cubes tossed with tangy curd, green chillies, fresh coriander, and ginger-garlic reduction." },
  { num: 45, name: "Chilli Fish", cat: "nonveg_starters", price: 310, veg: false, spice: 3, time: 12, desc: "Battered fish fillets tossed in a fiery wok with slit green chillies, capsicum, and garlic soy sauce." },
  { num: 46, name: "Royyala Vepudu", cat: "nonveg_starters", price: 360, veg: false, spice: 4, time: 13, desc: "Juicy coastal prawns pan-fried dry with sliced shallots, green chillies, aromatic Andhra masala, and curry leaves." },
  { num: 47, name: "Prawns 65", cat: "nonveg_starters", price: 350, veg: false, spice: 3, time: 12, desc: "Marinated plump prawns coated in seasoned cornstarch batter, deep-fried crisp and finished with tempered spices." },
  { num: 48, name: "Prawns Pepper Fry", cat: "nonveg_starters", price: 360, veg: false, spice: 4, time: 13, desc: "Fresh prawns skillet-roasted with crushed Malabar black pepper, garlic flakes, and crispy curry leaves." },

  // 4. RAYALASEEMA SPECIAL CURRIES (49-65)
  { num: 49, name: "Natu Kodi Pulusu", cat: "special_curries", price: 350, veg: false, spice: 5, time: 16, desc: "Signature Andhra country fowl stew simmered in a spicy, tangy tamarind, poppy seed, and red chilli gravy. Perfect with Ragi Sangati." },
  { num: 50, name: "Rayalaseema Chicken Curry", cat: "special_curries", price: 270, veg: false, spice: 4, time: 14, desc: "Hearty chicken simmered in a rustic Rayalaseema gravy of roasted coriander, dry coconut, and stone-ground spices." },
  { num: 51, name: "Gongura Chicken Curry", cat: "special_curries", price: 280, veg: false, spice: 4, time: 14, desc: "Farm-fresh chicken cooked in a rich, tangy gravy made of sour Gongura leaves and fiery Andhra chillies." },
  { num: 52, name: "Kodi Kura", cat: "special_curries", price: 260, veg: false, spice: 3, time: 13, desc: "Traditional home-style chicken curry with sliced onions, ripe tomatoes, ginger, garlic, and fresh ground spices." },
  { num: 53, name: "Chicken Kheema Curry", cat: "special_curries", price: 290, veg: false, spice: 3, time: 13, desc: "Delicately minced chicken cooked in an onion-tomato reduction flavoured with cinnamon, cloves, and green cardamom." },
  { num: 54, name: "Andhra Chicken Masala", cat: "special_curries", price: 270, veg: false, spice: 4, time: 14, desc: "Tender chicken cooked in a thick, semi-dry gravy packed with roasted spices, poppy seeds, and fried shallots." },
  { num: 55, name: "Ulavacharu Chicken Curry", cat: "special_curries", price: 310, veg: false, spice: 4, time: 15, desc: "Chicken simmered slowly in traditional thick horse gram broth (Ulavacharu) enriched with country butter and roasted cumin." },
  { num: 56, name: "Rayalaseema Mutton Curry", cat: "special_curries", price: 390, veg: false, spice: 5, time: 18, desc: "Prime bone-in mutton slow-cooked in a fiery rustic red gravy made with roasted dried spices and poppy seeds." },
  { num: 57, name: "Natu Kodi Curry", cat: "special_curries", price: 350, veg: false, spice: 4, time: 16, desc: "Rich and robust country chicken cooked in a savoury onion-ginger base with roasted whole spices." },
  { num: 58, name: "Gongura Mutton Curry", cat: "special_curries", price: 400, veg: false, spice: 5, time: 18, desc: "Tender mutton pieces braised in a tangy sorrel leaf gravy tempered with mustard, cumin, and dried red chillies." },
  { num: 59, name: "Mutton Kheema Curry", cat: "special_curries", price: 410, veg: false, spice: 4, time: 16, desc: "Spiced minced mutton simmered gently with tender green peas, roasted cloves, and fresh coriander." },
  { num: 60, name: "Mutton Bone Marrow Curry", cat: "special_curries", price: 430, veg: false, spice: 5, time: 20, desc: "Tender mutton shanks with rich bone marrow simmered in an aromatic, gelatinous spiced broth." },
  { num: 61, name: "Talakaya Kura", cat: "special_curries", price: 370, veg: false, spice: 5, time: 18, desc: "Authentic Rayalaseema delicacy: spiced goat meat cooked slow in a robust rustic broth of crushed pepper and garlic." },
  { num: 62, name: "Royyala Iguru", cat: "special_curries", price: 360, veg: false, spice: 4, time: 14, desc: "Fresh coastal prawns cooked in a semi-dry onion-tomato gravy with slit green chillies and fragrant curry leaves." },
  { num: 63, name: "Andhra Fish Pulusu", cat: "special_curries", price: 320, veg: false, spice: 4, time: 15, desc: "Fresh fish fillets simmered in a tangy tamarind stew with fenugreek seeds, mustard, and green chillies." },
  { num: 64, name: "Chepala Pulusu", cat: "special_curries", price: 320, veg: false, spice: 4, time: 15, desc: "Traditional earthen pot fish curry with tamarind pulp, shallots, garlic, and freshly grounded spices." },
  { num: 65, name: "Gongura Prawns Curry", cat: "special_curries", price: 370, veg: false, spice: 4, time: 15, desc: "Juicy prawns cooked in sour Gongura leaves and fiery Andhra spices, creating a tangy and spicy gravy." },

  // 5. VEGETARIAN CURRIES (66-79)
  { num: 66, name: "Gutti Vankaya Kura", cat: "veg_curries", price: 190, veg: true, spice: 3, time: 14, desc: "Tender purple baby brinjals stuffed with a roasted peanut, sesame, dry coconut, and coriander spice paste, simmered to perfection." },
  { num: 67, name: "Bendakaya Fry", cat: "veg_curries", price: 170, veg: true, spice: 2, time: 12, desc: "Crisp-fried fresh ladyfingers tossed with roasted garlic cloves, crunchy peanuts, and mildly spiced red chilli powder." },
  { num: 68, name: "Tomato Pappu", cat: "veg_curries", price: 150, veg: true, spice: 2, time: 10, desc: "Yellow toor dal slow-cooked with juicy country tomatoes, tempered in pure ghee with mustard, garlic, and curry leaves." },
  { num: 69, name: "Palakura Pappu", cat: "veg_curries", price: 150, veg: true, spice: 2, time: 10, desc: "Wholesome toor lentil stew cooked with fresh green spinach, green chillies, and fragrant cumin-garlic tempering." },
  { num: 70, name: "Gongura Pappu", cat: "veg_curries", price: 160, veg: true, spice: 3, time: 11, desc: "The soul of Andhra dining: yellow lentils simmered with tangy red sorrel leaves and finished with garlic-ghee tadka." },
  { num: 71, name: "Dosakaya Pappu", cat: "veg_curries", price: 150, veg: true, spice: 2, time: 10, desc: "Yellow toor dal gently cooked with crisp yellow cucumber chunks and finished with aromatic mustard tempering." },
  { num: 72, name: "Mango Pappu", cat: "veg_curries", price: 160, veg: true, spice: 3, time: 11, desc: "Seasonal special: toor dal simmered with raw tangy green mango slices, green chillies, and rich ghee tempering." },
  { num: 73, name: "Beerakaya Curry", cat: "veg_curries", price: 170, veg: true, spice: 2, time: 12, desc: "Tender ridge gourd cooked with milk or moong dal in a mild homestyle gravy with curry leaves and mustard." },
  { num: 74, name: "Potato Fry", cat: "veg_curries", price: 160, veg: true, spice: 2, time: 11, desc: "Diced potatoes pan-fried golden crisp with cumin, crushed red chilli flakes, and fresh curry leaves." },
  { num: 75, name: "Dondakaya Fry", cat: "veg_curries", price: 170, veg: true, spice: 2, time: 12, desc: "Crispy ivy gourd roundels skillet-fried with garlic cloves, crushed peanuts, and dry roasted spices." },
  { num: 76, name: "Cabbage Poriyal", cat: "veg_curries", price: 150, veg: true, spice: 1, time: 10, desc: "Finely shredded cabbage steamed with mild green chillies, mustard tempering, and finished with fresh grated coconut." },
  { num: 77, name: "Paneer Butter Masala", cat: "veg_curries", price: 230, veg: true, spice: 2, time: 13, desc: "Fresh cottage cheese cubes simmered in a velvety smooth tomato, butter, and cashew nut cream gravy." },
  { num: 78, name: "Mushroom Masala", cat: "veg_curries", price: 210, veg: true, spice: 3, time: 12, desc: "Fresh button mushrooms tossed in an onion-tomato gravy infused with roasted cumin, coriander, and kasuri methi." },
  { num: 79, name: "Kaju Curry", cat: "veg_curries", price: 270, veg: true, spice: 2, time: 14, desc: "Golden fried whole cashew nuts simmered in a luxurious rich onion-tomato and aromatic cream gravy." },

  // 6. BIRYANI & PULAO (80-95)
  { num: 80, name: "Rayalaseema Chicken Dum Biryani", cat: "biryani_pulao", price: 310, veg: false, spice: 4, time: 12, desc: "Our house masterwork: Long-grain aged basmati rice cooked on slow dum with marinated chicken, saffron milk, and Rayalaseema spices." },
  { num: 81, name: "Natu Kodi Biryani", cat: "biryani_pulao", price: 380, veg: false, spice: 4, time: 15, desc: "Country chicken cooked with fragrant seeraga samba / basmati rice, mint, fresh spices, and rich ghee." },
  { num: 82, name: "Gongura Chicken Biryani", cat: "biryani_pulao", price: 330, veg: false, spice: 4, time: 14, desc: "Aromatic basmati biryani infused with tangy Andhra gongura paste and tender spiced chicken pieces." },
  { num: 83, name: "Guntur Chicken Biryani", cat: "biryani_pulao", price: 320, veg: false, spice: 5, time: 13, desc: "Spicy biryani layered with chicken tossed in hot Guntur red chilli masala and saffron rice." },
  { num: 84, name: "Chicken Fry Piece Biryani", cat: "biryani_pulao", price: 320, veg: false, spice: 4, time: 12, desc: "Fragrant seasoned biryani rice topped with spicy, crisp pan-roasted Andhra bone-in chicken fry pieces." },
  { num: 85, name: "Chicken Boneless Biryani", cat: "biryani_pulao", price: 340, veg: false, spice: 3, time: 12, desc: "Tender boneless chicken morsels cooked in aromatic spice masala layered with fluffy long-grain basmati rice." },
  { num: 86, name: "Mutton Dum Biryani", cat: "biryani_pulao", price: 420, veg: false, spice: 4, time: 15, desc: "Prime cuts of fresh mutton marinated in yogurt and spices, slow-cooked with basmati rice under dough seal." },
  { num: 87, name: "Rayalaseema Mutton Biryani", cat: "biryani_pulao", price: 430, veg: false, spice: 5, time: 16, desc: "Fiery Rayalaseema style mutton biryani enriched with roasted whole spices, mint, and pure country ghee." },
  { num: 88, name: "Gongura Mutton Biryani", cat: "biryani_pulao", price: 440, veg: false, spice: 5, time: 16, desc: "Tender mutton braised in tangy red sorrel leaves, layered over fragrant ghee-infused basmati rice." },
  { num: 89, name: "Prawns Biryani", cat: "biryani_pulao", price: 390, veg: false, spice: 3, time: 14, desc: "Fresh coastal prawns cooked in mild spices, layered with fragrant basmati rice and fresh mint." },
  { num: 90, name: "Fish Biryani", cat: "biryani_pulao", price: 350, veg: false, spice: 3, time: 14, desc: "Delicate fish fillets marinated in mild spices, layered with saffron basmati rice and fried onions." },
  { num: 91, name: "Egg Biryani", cat: "biryani_pulao", price: 240, veg: false, spice: 3, time: 10, desc: "Two roasted hard-boiled eggs tossed in spicy masala, served over rich dum-cooked basmati rice." },
  { num: 92, name: "Veg Dum Biryani", cat: "biryani_pulao", price: 220, veg: true, spice: 2, time: 12, desc: "Fresh carrots, beans, peas, and potatoes dum-cooked with fragrant spices and saffron basmati rice." },
  { num: 93, name: "Paneer Biryani", cat: "biryani_pulao", price: 260, veg: true, spice: 2, time: 12, desc: "Marinated soft cottage cheese cubes layered with spiced basmati rice, mint, and crisp brown onions." },
  { num: 94, name: "Mushroom Biryani", cat: "biryani_pulao", price: 250, veg: true, spice: 3, time: 12, desc: "Fresh button mushrooms tossed with herbs and roasted spices, layered with fluffy basmati rice." },
  { num: 95, name: "Kaju Pulao", cat: "biryani_pulao", price: 290, veg: true, spice: 1, time: 12, desc: "Mild, fragrant basmati rice cooked with whole spices, crunchy roasted cashews, and pure ghee." },

  // 7. RICE & MEALS (96-110)
  { num: 96, name: "Rayalaseema Special Meals", cat: "rice_meals", price: 220, veg: true, spice: 3, time: 5, desc: "Complete traditional thali: Plain rice, pappu, sambar, rasam, 2 veg curries, curd, sweet, papad, and podi with ghee." },
  { num: 97, name: "Andhra Veg Meals", cat: "rice_meals", price: 180, veg: true, spice: 2, time: 5, desc: "Unlimited homestyle meal with steamed rice, dal, rasam, curd, seasonal vegetable curry, pickle, and crunchy papad." },
  { num: 98, name: "Chicken Meals", cat: "rice_meals", price: 290, veg: false, spice: 4, time: 6, desc: "Full thali served with spicy Rayalaseema chicken curry, steamed rice, rasam, curd, and papad." },
  { num: 99, name: "Mutton Meals", cat: "rice_meals", price: 390, veg: false, spice: 4, time: 6, desc: "Hearty non-veg meal featuring slow-cooked tender mutton curry, plain rice, rasam, curd, and accompaniment." },
  { num: 100, name: "Natu Kodi Meals", cat: "rice_meals", price: 370, veg: false, spice: 4, time: 7, desc: "Country chicken curry served with steamed hot rice, flavorful rasam, pachadi, curd, and papad." },
  { num: 101, name: "Curd Rice", cat: "rice_meals", price: 110, veg: true, spice: 1, time: 4, desc: "Cooling steamed rice blended with fresh curd and tempered with mustard seeds, ginger, curry leaves, and pomegranate." },
  { num: 102, name: "Lemon Rice", cat: "rice_meals", price: 120, veg: true, spice: 2, time: 5, desc: "Tangy rice tossed with fresh lemon juice, turmeric, crunchy roasted peanuts, mustard seeds, and green chillies." },
  { num: 103, name: "Tamarind Rice", cat: "rice_meals", price: 130, veg: true, spice: 3, time: 5, desc: "Authentic temple-style Pulihora made with thick tamarind pulp, roasted sesame, groundnuts, and curry leaves." },
  { num: 104, name: "Tomato Rice", cat: "rice_meals", price: 120, veg: true, spice: 2, time: 6, desc: "Fragrant rice tossed in an aromatic paste of ripe tomatoes, whole cloves, cinnamon, and mint." },
  { num: 105, name: "Ghee Rice", cat: "rice_meals", price: 160, veg: true, spice: 1, time: 6, desc: "Aromatic basmati rice cooked gently with pure village ghee, whole mild spices, and golden roasted cashews." },
  { num: 106, name: "Plain Rice", cat: "rice_meals", price: 80, veg: true, spice: 0, time: 3, desc: "Steamed fluffy high-grade Sona Masoori rice served hot." },
  { num: 107, name: "Sambar Rice", cat: "rice_meals", price: 130, veg: true, spice: 2, time: 5, desc: "Rice cooked together with flavorful lentil sambar, vegetables, and finished with a dollop of fresh ghee." },
  { num: 108, name: "Pappu Annam", cat: "rice_meals", price: 140, veg: true, spice: 2, time: 5, desc: "Hot steamed rice mixed with freshly tempered toor dal, ghee, and traditional Andhra podi." },
  { num: 109, name: "Gongura Annam", cat: "rice_meals", price: 150, veg: true, spice: 3, time: 6, desc: "Steamed rice blended with spicy Gongura pickle paste and finished with ghee and fried red chillies." },
  { num: 110, name: "Ulavacharu Annam", cat: "rice_meals", price: 180, veg: true, spice: 3, time: 6, desc: "Steamed rice mixed with thick horse gram soup (Ulavacharu) and served with rich fresh cream." },

  // 8. BREADS & ROTIS (111-118)
  { num: 111, name: "Chapati", cat: "breads_rotis", price: 30, veg: true, spice: 0, time: 5, desc: "Soft, hand-rolled whole wheat tawa flatbread." },
  { num: 112, name: "Plain Paratha", cat: "breads_rotis", price: 45, veg: true, spice: 0, time: 6, desc: "Layered and flaky whole wheat flatbread roasted on a hot iron griddle." },
  { num: 113, name: "Butter Paratha", cat: "breads_rotis", price: 55, veg: true, spice: 0, time: 6, desc: "Flaky, crisp-layered flatbread generously brushed with melted dairy butter." },
  { num: 114, name: "Tandoori Roti", cat: "breads_rotis", price: 35, veg: true, spice: 0, time: 6, desc: "Traditional whole wheat bread baked against the clay walls of a flaming tandoor." },
  { num: 115, name: "Butter Roti", cat: "breads_rotis", price: 45, veg: true, spice: 0, time: 6, desc: "Clay-oven baked tandoori roti generously topped with melted butter." },
  { num: 116, name: "Garlic Naan", cat: "breads_rotis", price: 70, veg: true, spice: 1, time: 7, desc: "Soft leavened tandoor flatbread infused with minced roasted garlic and fresh coriander." },
  { num: 117, name: "Butter Naan", cat: "breads_rotis", price: 60, veg: true, spice: 0, time: 7, desc: "Tear-drop shaped leavened white flour bread baked in a clay oven, glazed with butter." },
  { num: 118, name: "Plain Naan", cat: "breads_rotis", price: 50, veg: true, spice: 0, time: 6, desc: "Classic soft and pillowy leavened flatbread freshly baked in the tandoor." },

  // 9. DESSERTS & SWEETS (119-129)
  { num: 119, name: "Qubani Ka Meetha", cat: "desserts_sweets", price: 140, veg: true, spice: 0, time: 4, desc: "Decadent Hyderabadi stewed apricot compote garnished with apricot kernel nuts and fresh dairy cream." },
  { num: 120, name: "Double Ka Meetha", cat: "desserts_sweets", price: 130, veg: true, spice: 0, time: 4, desc: "Crisp fried bread slices soaked in saffron-cardamom flavoured condensed milk, topped with sliced pistachios." },
  { num: 121, name: "Bobbatlu", cat: "desserts_sweets", price: 80, veg: true, spice: 0, time: 6, desc: "Two traditional sweet flatbreads stuffed with sweetened chana dal and jaggery, served warm with melted ghee." },
  { num: 122, name: "Poornam Boorelu", cat: "desserts_sweets", price: 80, veg: true, spice: 0, time: 6, desc: "Crispy golden fried dumplings stuffed with sweet jaggery-dal filling, an Andhra festive classic." },
  { num: 123, name: "Sunnundalu", cat: "desserts_sweets", price: 70, veg: true, spice: 0, time: 3, desc: "Traditional sweet ladoos made with roasted urad dal flour, pure ghee, and powdered sugar or jaggery." },
  { num: 124, name: "Rava Kesari", cat: "desserts_sweets", price: 80, veg: true, spice: 0, time: 5, desc: "Melt-in-mouth semolina pudding cooked with ghee, sugar, saffron, and golden fried cashew nuts." },
  { num: 125, name: "Gulab Jamun", cat: "desserts_sweets", price: 70, veg: true, spice: 0, time: 3, desc: "Two soft khoya dumplings fried golden and soaked in warm rose-scented cardamom sugar syrup." },
  { num: 126, name: "Rasmalai", cat: "desserts_sweets", price: 90, veg: true, spice: 0, time: 3, desc: "Two tender flattened paneer discs soaked in chilled thickened saffron milk with sliced almonds." },
  { num: 127, name: "Payasam", cat: "desserts_sweets", price: 80, veg: true, spice: 0, time: 4, desc: "Traditional South Indian dessert made with vermicelli, milk, cardamom, and ghee-roasted cashews." },
  { num: 128, name: "Junnu", cat: "desserts_sweets", price: 90, veg: true, spice: 0, time: 3, desc: "Delicious steamed pudding made from fresh colostrum milk, flavoured with black pepper and cardamom." },
  { num: 129, name: "Bellam Paramannam", cat: "desserts_sweets", price: 85, veg: true, spice: 0, time: 5, desc: "Temple-style sweet rice pudding cooked in rich milk, pure country jaggery, cardamom, and cashew nuts." },

  // 10. BEVERAGES (130-141)
  { num: 130, name: "Buttermilk", cat: "beverages", price: 40, veg: true, spice: 1, time: 2, desc: "Traditional churned fresh yogurt drink lightly salted and served chilled." },
  { num: 131, name: "Masala Buttermilk", cat: "beverages", price: 50, veg: true, spice: 2, time: 2, desc: "Refreshing spiced buttermilk infused with crushed ginger, green chillies, curry leaves, and cumin." },
  { num: 132, name: "Fresh Lime Soda", cat: "beverages", price: 50, veg: true, spice: 0, time: 3, desc: "Freshly squeezed lime juice with bubbly soda, served sweet, salted, or mixed." },
  { num: 133, name: "Sweet Lassi", cat: "beverages", price: 70, veg: true, spice: 0, time: 3, desc: "Thick creamy churned yogurt sweetened with sugar and scented with fragrant cardamom." },
  { num: 134, name: "Salt Lassi", cat: "beverages", price: 65, veg: true, spice: 1, time: 3, desc: "Smooth creamy churned yogurt whisked with rock salt, roasted cumin powder, and fresh mint." },
  { num: 135, name: "Mango Lassi", cat: "beverages", price: 85, veg: true, spice: 0, time: 4, desc: "Rich and luscious blend of Alphonso mango pulp and fresh whole-milk yogurt, served chilled." },
  { num: 136, name: "Badam Milk", cat: "beverages", price: 75, veg: true, spice: 0, time: 3, desc: "Traditional warm or chilled milk infused with ground almonds, saffron strands, and cardamom." },
  { num: 137, name: "Filter Coffee", cat: "beverages", price: 40, veg: true, spice: 0, time: 4, desc: "Authentic South Indian chicory-blend decoction frothed high with hot creamy milk in a brass tumbler." },
  { num: 138, name: "Tea", cat: "beverages", price: 30, veg: true, spice: 0, time: 3, desc: "Hot brewed homestyle ginger and cardamom tea boiled with fresh milk." },
  { num: 139, name: "Irani Chai", cat: "beverages", price: 35, veg: true, spice: 0, time: 3, desc: "Slow-simmered rich tea decoction mixed with sweet creamy condensed milk, Hyderabad style." },
  { num: 140, name: "Soft Drinks", cat: "beverages", price: 40, veg: true, spice: 0, time: 1, desc: "Chilled bottle of Thums Up, Sprite, or Coca-Cola (300ml)." },
  { num: 141, name: "Mineral Water", cat: "beverages", price: 25, veg: true, spice: 0, time: 1, desc: "Sealed 1 Litre packaged drinking water bottle." }
];

const categoryList = [
  { id: "all", label: "Full Menu", short: "All", count: 141 },
  { id: "tiffins_breakfast", label: "Tiffins & Breakfast", short: "Tiffins", count: 18 },
  { id: "veg_starters", label: "Rayalaseema Veg Starters", short: "Veg Starters", count: 10 },
  { id: "nonveg_starters", label: "Rayalaseema Non-Veg Starters", short: "Non-Veg Starters", count: 20 },
  { id: "special_curries", label: "Rayalaseema Special Curries", short: "Special Curries", count: 17 },
  { id: "veg_curries", label: "Vegetarian Curries", short: "Veg Curries", count: 14 },
  { id: "biryani_pulao", label: "Biryani & Pulao", short: "Biryani", count: 16 },
  { id: "rice_meals", label: "Rice & Meals", short: "Rice & Meals", count: 15 },
  { id: "breads_rotis", label: "Breads & Rotis", short: "Rotis & Naans", count: 8 },
  { id: "desserts_sweets", label: "Desserts & Sweets", short: "Desserts", count: 11 },
  { id: "beverages", label: "Beverages", short: "Drinks", count: 12 }
];

const foodImages = {
  tiffins_breakfast: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
  veg_starters: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
  nonveg_starters: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80",
  special_curries: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
  veg_curries: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
  biryani_pulao: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  rice_meals: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
  breads_rotis: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  desserts_sweets: "https://images.unsplash.com/photo-1605197147775-654cb6590680?auto=format&fit=crop&w=600&q=80",
  beverages: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
};

const itemsFormatted = menuRaw.map(item => {
  const dietary = item.veg ? ["VEG"] : ["NON_VEG"];
  if (item.spice >= 3) dietary.push("RAYALASEEMA_SPICY");
  if ([1, 6, 9, 29, 39, 49, 56, 80, 84, 96, 119, 137].includes(item.num)) {
    dietary.push("CHEF_SPECIAL");
  }

  const idSlug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, '_');

  return {
    id: `item_${item.num}_${idSlug}`,
    itemNumber: item.num,
    name: item.name,
    course: item.cat,
    price: item.price,
    cost: Math.round(item.price * 0.32),
    description: item.desc,
    image: dishImages[item.num] || foodImages[item.cat] || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    dietary: dietary,
    isChefSignature: [1, 6, 9, 29, 39, 49, 56, 80, 84, 96, 119, 137].includes(item.num),
    prepTimeMins: item.time,
    spiceLevel: item.spice,
    available: true,
    modifiers: [
      {
        id: "spice_pref",
        name: "Spice Level",
        required: false,
        options: [
          { label: "Medium Spice", extraPrice: 0 },
          { label: "Traditional Andhra Fiery Spice", extraPrice: 0 },
          { label: "Mild Spice", extraPrice: 0 }
        ]
      }
    ]
  };
});

const establishmentCode = `export const ESTABLISHMENT = {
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

export const COURSES = ${JSON.stringify(categoryList, null, 2)};

export const ALLERGENS = {
  VEG: { code: "V", label: "Pure Veg", color: "text-[#4CC38A] border-[#4CC38A]/30 bg-[#4CC38A]/10" },
  NON_VEG: { code: "NV", label: "Non-Veg", color: "text-[#E5484D] border-[#E5484D]/30 bg-[#E5484D]/10" },
  RAYALASEEMA_SPICY: { code: "R", label: "Rayalaseema Spice", color: "text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10" },
  CHEF_SPECIAL: { code: "★", label: "Chef Signature", color: "text-[#DC2626] border-[#DC2626]/30 bg-[#DC2626]/10" }
};

export const MENU_ITEMS = ${JSON.stringify(itemsFormatted, null, 2)};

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
`;

fs.writeFileSync(path.join(__dirname, 'src/data/restaurantData.js'), establishmentCode, 'utf8');
console.log('Successfully generated src/data/restaurantData.js with 141 items and Table 1 - 6!');
