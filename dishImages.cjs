const https = require('https');
const http = require('http');

const dishImages = {
  // 1. TIFFINS & BREAKFAST (1-18)
  1: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", // Idli
  2: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Sambar-Popular_south-Indian_food.jpg/960px-Sambar-Popular_south-Indian_food.jpg", // Sambar Idli
  3: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Thatte_Idli.jpg/960px-Thatte_Idli.jpg", // Ghee Karam Idli
  4: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Thatte_Idli.jpg/960px-Thatte_Idli.jpg", // Thatte Idli
  5: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80", // Plain Dosa
  6: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg", // Masala Dosa
  7: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Masala_dosa_2.jpg/960px-Masala_dosa_2.jpg", // Ghee Karam Dosa
  8: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Pesarattu.jpg", // Pesarattu
  9: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Pesarattu.jpg", // MLA Pesarattu
  10: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Upma-_Breakfast_meal.jpg/960px-Upma-_Breakfast_meal.jpg", // Upma Pesarattu
  11: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80", // Onion Dosa
  12: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80", // Set Dosa
  13: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg", // Mysore Masala Dosa
  14: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Poori_bhaji.jpg/960px-Poori_bhaji.jpg", // Poori with Potato Curry
  15: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Upma-_Breakfast_meal.jpg/960px-Upma-_Breakfast_meal.jpg", // Andhra Upma
  16: "https://upload.wikimedia.org/wikipedia/commons/8/86/Mysore_Bajji.jpg", // Punugulu
  17: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/%E0%B4%89%E0%B4%B4%E0%B5%81%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B5%81%E0%B4%B5%E0%B4%9F%E0%B4%95%E0%B5%BE.JPG/960px-%E0%B4%89%E0%B4%B4%E0%B5%81%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B5%81%E0%B4%B5%E0%B4%9F%E0%B4%95%E0%B5%BE.JPG", // Minapa Vada
  18: "https://upload.wikimedia.org/wikipedia/commons/8/86/Mysore_Bajji.jpg", // Mysore Bonda

  // 2. RAYALASEEMA SPECIAL VEG STARTERS (19-28)
  19: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG/960px-Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG", // Guntur Chilli Bajji
  20: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG/960px-Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG", // Mirchi Bajji
  21: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG/960px-Mirapakaya_Bajji_or_Mirchi_Bhajji.JPG", // Cut Mirchi
  22: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Onion_pakoda.JPG/960px-Onion_pakoda.JPG", // Onion Pakoda
  23: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Food-Crispy-Baby-Corn.jpg/960px-Food-Crispy-Baby-Corn.jpg", // Crispy Corn
  24: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Gobi_65_%28cauliflower_fry%29.jpg/960px-Gobi_65_%28cauliflower_fry%29.jpg", // Gobi 65
  25: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Paneer_dish_at_Indian_restaurant_in_Nuwara_Eliya.jpg/960px-Paneer_dish_at_Indian_restaurant_in_Nuwara_Eliya.jpg", // Paneer 65
  26: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Panner_Chilli.jpg/960px-Panner_Chilli.jpg", // Chilli Paneer
  27: "https://upload.wikimedia.org/wikipedia/commons/8/88/Baby_Corn_Manchurian.jpg", // Baby Corn Manchurian
  28: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Gobi_65_%28cauliflower_fry%29.jpg/960px-Gobi_65_%28cauliflower_fry%29.jpg", // Mushroom 65

  // 3. RAYALASEEMA NON-VEG STARTERS (29-48)
  29: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Tandoori_Chicken_Fry.jpg/960px-Tandoori_Chicken_Fry.jpg", // Rayalaseema Chicken Fry
  30: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/960px-Chicken_65_%28Dish%29.jpg", // Kodi Vepudu
  31: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Tandoori_Chicken_Fry.jpg/960px-Tandoori_Chicken_Fry.jpg", // Guntur Chicken Fry
  32: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/960px-Chicken_65_%28Dish%29.jpg", // Chicken 65
  33: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Lemon_rice_and_Chicken_65.jpg/960px-Lemon_rice_and_Chicken_65.jpg", // Chicken Majestic
  34: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Chicken_lollipop_in_Goa.jpg/960px-Chicken_lollipop_in_Goa.jpg", // Chicken Lollipop
  35: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Pepper Chicken
  36: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/960px-Chicken_65_%28Dish%29.jpg", // Chicken Pakoda
  37: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Tandoori_Chicken_Fry.jpg/960px-Tandoori_Chicken_Fry.jpg", // Natu Kodi Fry
  38: "https://upload.wikimedia.org/wikipedia/commons/3/36/Indian_food_%28Thali%29.jpg", // Gongura Chicken Fry
  39: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Mutton Fry
  40: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Rayalaseema Mutton Roast
  41: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Mutton Pepper Fry
  42: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Mutton Keema Fry
  43: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Fish_fry_%2855761%29.jpg/960px-Fish_fry_%2855761%29.jpg", // Fish Fry
  44: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Apollo_fish.jpg/960px-Apollo_fish.jpg", // Apollo Fish
  45: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Apollo_fish.jpg/960px-Apollo_fish.jpg", // Chilli Fish
  46: "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg", // Royyala Vepudu
  47: "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg", // Prawns 65
  48: "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg", // Prawns Pepper Fry

  // 4. RAYALASEEMA SPECIAL CURRIES (49-65)
  49: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Natu Kodi Pulusu
  50: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Rayalaseema Chicken Curry
  51: "https://upload.wikimedia.org/wikipedia/commons/3/36/Indian_food_%28Thali%29.jpg", // Gongura Chicken Curry
  52: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Kodi Kura
  53: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Chicken Kheema Curry
  54: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Andhra Chicken Masala
  55: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Ulavacharu Chicken Curry
  56: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Rayalaseema Mutton Curry
  57: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_Curry_%281453447361%29.jpg/960px-Chicken_Curry_%281453447361%29.jpg", // Natu Kodi Curry
  58: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Mutton_biryani_-_Avakai_gongura_ruchulu%2C_ND_6%2C_First_Floor%2C_beside_BVRIT_Outgate%2C_Jaya_Deepika_Estates_Colony%2C_Whisper_Valley_-_Hyderabad_-_DSC_0026.jpg", // Gongura Mutton Curry
  59: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Mutton Kheema Curry
  60: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Mutton Bone Marrow Curry
  61: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Indian_mutton_Curry.JPG/960px-Indian_mutton_Curry.JPG", // Talakaya Kura
  62: "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg", // Royyala Iguru
  63: "https://upload.wikimedia.org/wikipedia/commons/5/59/Andhra-style_fish_curry_meal.jpg", // Andhra Fish Pulusu
  64: "https://upload.wikimedia.org/wikipedia/commons/5/59/Andhra-style_fish_curry_meal.jpg", // Chepala Pulusu
  65: "https://upload.wikimedia.org/wikipedia/commons/9/97/South_Indian_prawn_fry.jpg", // Gongura Prawns Curry

  // 5. VEGETARIAN CURRIES (66-79)
  66: "https://upload.wikimedia.org/wikipedia/commons/1/12/Gutti-vankaya_kura.jpg", // Gutti Vankaya Kura
  67: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg/960px-Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg", // Bendakaya Fry
  68: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/The_best_Indian_food.jpg/960px-The_best_Indian_food.jpg", // Tomato Pappu
  69: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Palak_Dal_Bhaji_from_Nagpur.JPG/960px-Palak_Dal_Bhaji_from_Nagpur.JPG", // Palakura Pappu
  70: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Gongura_Pickle.jpg/960px-Gongura_Pickle.jpg", // Gongura Pappu
  71: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Tadka_Dal.jpg", // Dosakaya Pappu
  72: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Tadka_Dal.jpg", // Mango Pappu
  73: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/The_best_Indian_food.jpg/960px-The_best_Indian_food.jpg", // Beerakaya Curry
  74: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Poori_bhaji.jpg/960px-Poori_bhaji.jpg", // Potato Fry
  75: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg/960px-Stir-fried_okra_with_Indian_spices_%282894973682%29.jpg", // Dondakaya Fry
  76: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg", // Cabbage Poriyal
  77: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Paneer_butter_masala_2.jpg/960px-Paneer_butter_masala_2.jpg", // Paneer Butter Masala
  78: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Paneer_butter_masala_2.jpg/960px-Paneer_butter_masala_2.jpg", // Mushroom Masala
  79: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Cashew_Curry.JPG/960px-Cashew_Curry.JPG", // Kaju Curry

  // 6. BIRYANI & PULAO (80-95)
  80: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", // Rayalaseema Chicken Dum Biryani
  81: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", // Natu Kodi Biryani
  82: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Mutton_biryani_-_Avakai_gongura_ruchulu%2C_ND_6%2C_First_Floor%2C_beside_BVRIT_Outgate%2C_Jaya_Deepika_Estates_Colony%2C_Whisper_Valley_-_Hyderabad_-_DSC_0026.jpg", // Gongura Chicken Biryani
  83: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", // Guntur Chicken Biryani
  84: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Lemon_rice_and_Chicken_65.jpg/960px-Lemon_rice_and_Chicken_65.jpg", // Chicken Fry Piece Biryani
  85: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", // Chicken Boneless Biryani
  86: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80", // Mutton Dum Biryani
  87: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80", // Rayalaseema Mutton Biryani
  88: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Mutton_biryani_-_Avakai_gongura_ruchulu%2C_ND_6%2C_First_Floor%2C_beside_BVRIT_Outgate%2C_Jaya_Deepika_Estates_Colony%2C_Whisper_Valley_-_Hyderabad_-_DSC_0026.jpg", // Gongura Mutton Biryani
  89: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Prawn_Biryani_by_Sukla_Dhar.jpg/960px-Prawn_Biryani_by_Sukla_Dhar.jpg", // Prawns Biryani
  90: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Shrimp_Biriyani.JPG/960px-Shrimp_Biriyani.JPG", // Fish Biryani
  91: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Egg_biriyani_kerala_style.jpg/960px-Egg_biriyani_kerala_style.jpg", // Egg Biryani
  92: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biriyani_vegetable.jpg/960px-Biriyani_vegetable.jpg", // Veg Dum Biryani
  93: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biriyani_vegetable.jpg/960px-Biriyani_vegetable.jpg", // Paneer Biryani
  94: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Biriyani_vegetable.jpg/960px-Biriyani_vegetable.jpg", // Mushroom Biryani
  95: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Chicken_Pulav.jpg/960px-Chicken_Pulav.jpg", // Kaju Pulao

  // 7. RICE & MEALS (96-110)
  96: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg", // Rayalaseema Special Meals
  97: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg", // Andhra Veg Meals
  98: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg", // Chicken Meals
  99: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg", // Mutton Meals
  100: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Vegetarian_Andhra_Meal.jpg/960px-Vegetarian_Andhra_Meal.jpg", // Natu Kodi Meals
  101: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/South_Indian_Curd_Rice.jpg/960px-South_Indian_Curd_Rice.jpg", // Curd Rice
  102: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Lemon_Rice_in_Kerala.jpg/960px-Lemon_Rice_in_Kerala.jpg", // Lemon Rice
  103: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Tamarind_rice%2C.jpg/960px-Tamarind_rice%2C.jpg", // Tamarind Rice
  104: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Tomato_Rice_Recipe%2C_South_Indian_Style.jpg", // Tomato Rice
  105: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg/960px-Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg", // Ghee Rice
  106: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/A_bowl_of_rice.jpg/960px-A_bowl_of_rice.jpg", // Plain Rice
  107: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Sambar_4.jpg/960px-Sambar_4.jpg", // Sambar Rice
  108: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg/960px-Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg", // Pappu Annam
  109: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Gongura_Pickle.jpg/960px-Gongura_Pickle.jpg", // Gongura Annam
  110: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg/960px-Parippu_served_on_top_of_rice_with_a_drop_of_ghee_-_PXL_20200901_193714980.PORTRAIT-01.cover.jpg", // Ulavacharu Annam

  // 8. BREADS & ROTIS (111-118)
  111: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2012_%27Z%C3%BCrcher_Theater_Spektakel%27_-_Chapati_2012-08-25_17-46-31_%28P7000%29.JPG/960px-2012_%27Z%C3%BCrcher_Theater_Spektakel%27_-_Chapati_2012-08-25_17-46-31_%28P7000%29.JPG", // Chapati
  112: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Paratha_Sabji_MA01.jpg/960px-Paratha_Sabji_MA01.jpg", // Plain Paratha
  113: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Paratha_Sabji_MA01.jpg/960px-Paratha_Sabji_MA01.jpg", // Butter Paratha
  114: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Tandoori_Roti_in_clay_oven.JPG/960px-Tandoori_Roti_in_clay_oven.JPG", // Tandoori Roti
  115: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Tandoori_Roti_in_clay_oven.JPG/960px-Tandoori_Roti_in_clay_oven.JPG", // Butter Roti
  116: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Garlic_Butter_Naan_Food_by_Ms_Ujwala_Kasambe_DSCN1136_%283%29.jpg/960px-Garlic_Butter_Naan_Food_by_Ms_Ujwala_Kasambe_DSCN1136_%283%29.jpg", // Garlic Naan
  117: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/New_Punjab_Club_food_spread.jpg/960px-New_Punjab_Club_food_spread.jpg", // Butter Naan
  118: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tandoori_Mix_at_restaurant_Yeti_Nepal_in_Ruoholahti%2C_Helsinki%2C_Finland.jpg/960px-Tandoori_Mix_at_restaurant_Yeti_Nepal_in_Ruoholahti%2C_Helsinki%2C_Finland.jpg", // Plain Naan

  // 9. DESSERTS & SWEETS (119-129)
  119: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Khobani_Ka_Meetha.JPG/960px-Khobani_Ka_Meetha.JPG", // Qubani Ka Meetha
  120: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Shahi_Tukra.jpg/960px-Shahi_Tukra.jpg", // Double Ka Meetha
  121: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Puran_Poli_image.jpg/960px-Puran_Poli_image.jpg", // Bobbatlu
  122: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Poornalu.JPG/960px-Poornalu.JPG", // Poornam Boorelu
  123: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Laddu_preparation_for_Punjabi_wedding_06.jpg/960px-Laddu_preparation_for_Punjabi_wedding_06.jpg", // Sunnundalu
  124: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Easy_Rava_Kesari.JPG/960px-Easy_Rava_Kesari.JPG", // Rava Kesari
  125: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/KalaJamoon.JPG/960px-KalaJamoon.JPG", // Gulab Jamun
  126: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Rasmalai_with_carrot.jpg/960px-Rasmalai_with_carrot.jpg", // Rasmalai
  127: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Raisin_Sprinkled_Noodle_Kheer.jpg/960px-Raisin_Sprinkled_Noodle_Kheer.jpg", // Payasam
  128: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Basundi_Indian_Dessert_Mithai_Sweets.jpg/960px-Basundi_Indian_Dessert_Mithai_Sweets.jpg", // Junnu
  129: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Raisin_Sprinkled_Noodle_Kheer.jpg/960px-Raisin_Sprinkled_Noodle_Kheer.jpg", // Bellam Paramannam

  // 10. BEVERAGES (130-141)
  130: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Chaas_%28Buttermilk%29.jpg/960px-Chaas_%28Buttermilk%29.jpg", // Buttermilk
  131: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Masala_Buttermilk.JPG/960px-Masala_Buttermilk.JPG", // Masala Buttermilk
  132: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80", // Fresh Lime Soda
  133: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Lassi_%28Sweet%29.JPG/960px-Lassi_%28Sweet%29.JPG", // Sweet Lassi
  134: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Lassi%28sweet%29.JPG/960px-Lassi%28sweet%29.JPG", // Salt Lassi
  135: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Mango_Lassi_.jpg/960px-Mango_Lassi_.jpg", // Mango Lassi
  136: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Thandai.jpg", // Badam Milk
  137: "https://upload.wikimedia.org/wikipedia/commons/8/84/Indian_filter_coffee_in_Dabarah.jpg", // Filter Coffee
  138: "https://upload.wikimedia.org/wikipedia/commons/8/87/South_Indian_tea_%285399611578%29.jpg", // Tea
  139: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Irani_chai%2C_osmania_biscuit.jpg/960px-Irani_chai%2C_osmania_biscuit.jpg", // Irani Chai
  140: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/15-09-26-RalfR-WLC-0098_-_Coca-Cola_glass_bottle_%28Germany%29.jpg/960px-15-09-26-RalfR-WLC-0098_-_Coca-Cola_glass_bottle_%28Germany%29.jpg", // Soft Drinks
  141: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Watsons_Water_minerals_800mL.JPG/960px-Watsons_Water_minerals_800mL.JPG"  // Mineral Water
};

module.exports = { dishImages };
