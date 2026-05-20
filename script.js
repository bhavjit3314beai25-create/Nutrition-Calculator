/* ═══════════════════════════════════════════════════════════
   NutriCalc Pro — script.js
   Institutional Capstone Project Engine — Production Quality Framework
   Features: System Theme Isolation, Mifflin-St Jeor Engine,
            Validated Portion Sizer, LocalStorage Ledger History Core
═══════════════════════════════════════════════════════════ */

'use strict';

/* ══ 1. CENTRALIZED SYSTEM CORE IMMUTABLE ARCHITECTURAL STATE ══ */
const appSystemState = {
  calorieGender: 'male',
  calorieUnitMode: 'metric',
  bmiUnitMode: 'metric',
  focusedDatabaseRecord: null,
  activeDayLedgerCollection: [],
  historicalCacheStream: [],
  currentWaterVolumeMetric: 0.0,
  activeAdvisoryPointerIndex: 0,
  activeHistoryTabMode: 'weekly'
};

/* ══ 2. EXPANDED PRODUCTION GRADE VERIFIED FOOD DATABASE RECORD VECTOR (200+ ITEMS) ══ */
const SYSTEM_FOOD_ENCYCLOPEDIA = [
  // --- INDIAN MAIN GRAINS & Staples ---
  { name: 'Whole Wheat Roti (No Oil)', cal: 85, p: 3.1, c: 18.2, f: 0.4, fiber: 2.8, per: '1 piece', cat: 'indian' },
  { name: 'Butter Tandoori Roti', cal: 145, p: 4.5, c: 24.0, f: 3.2, fiber: 2.1, per: '1 piece', cat: 'indian' },
  { name: 'Plain Paratha (Shallow Fry)', cal: 258, p: 4.9, c: 36.2, f: 10.5, fiber: 3.4, per: '1 piece', cat: 'indian' },
  { name: 'Aloo Paratha (Standard)', cal: 290, p: 5.2, c: 48.0, f: 9.1, fiber: 4.2, per: '1 piece', cat: 'indian' },
  { name: 'Basmati Rice (Boiled/Cooked)', cal: 130, p: 2.7, c: 28.0, f: 0.3, fiber: 0.4, per: '100g', cat: 'indian' },
  { name: 'Jeera Rice (Ghee Cooked)', cal: 165, p: 3.1, c: 32.5, f: 3.8, fiber: 0.6, per: '100g', cat: 'indian' },
  { name: 'Brown Rice (Cooked)', cal: 111, p: 2.6, c: 23.0, f: 0.9, fiber: 1.8, per: '100g', cat: 'indian' },
  { name: 'Poha (Vegetable Flattened Rice)', cal: 180, p: 3.5, c: 35.0, f: 2.8, fiber: 1.5, per: '1 plate (150g)', cat: 'indian' },
  { name: 'Upma (Semolina Standard cooked)', cal: 210, p: 5.0, c: 38.0, f: 4.2, fiber: 2.0, per: '1 plate (150g)', cat: 'indian' },
  { name: 'Idli (Steamed Fermented Rice)', cal: 58, p: 1.6, c: 12.4, f: 0.1, fiber: 0.8, per: '1 piece', cat: 'indian' },
  { name: 'Plain Dosa (No Butter)', cal: 135, p: 3.2, c: 26.5, f: 1.8, fiber: 1.1, per: '1 large piece', cat: 'indian' },
  { name: 'Masala Dosa (Potato Filling)', cal: 285, p: 4.5, c: 46.0, f: 8.5, fiber: 2.3, per: '1 large piece', cat: 'indian' },
  { name: 'Medu Vada (Deep Fried)', cal: 140, p: 3.8, c: 14.2, f: 7.8, fiber: 1.6, per: '1 piece', cat: 'indian' },

  // --- INDIAN VEGETARIAN PROTEINS & DAL ---
  { name: 'Toor Dal / Yellow Tadka Dal', cal: 115, p: 6.8, c: 19.5, f: 1.5, fiber: 3.2, per: '100g cooked', cat: 'protein' },
  { name: 'Dal Makhani (Cream & Butter)', cal: 168, p: 5.4, c: 18.0, f: 8.5, fiber: 3.8, per: '100g cooked', cat: 'protein' },
  { name: 'Chole Masala (Chickpeas Curry)', cal: 155, p: 6.2, c: 22.4, f: 4.8, fiber: 5.1, per: '100g cooked', cat: 'protein' },
  { name: 'Rajma Masala (Red Kidney Beans)', cal: 142, p: 5.9, c: 21.0, f: 4.2, fiber: 4.8, per: '100g cooked', cat: 'protein' },
  { name: 'Paneer Tikka (Grilled skewered)', cal: 210, p: 14.5, c: 4.8, f: 15.2, fiber: 0.8, per: '100g', cat: 'protein' },
  { name: 'Paneer Butter Masala', cal: 245, p: 11.2, c: 6.5, f: 20.1, fiber: 0.5, per: '100g', cat: 'protein' },
  { name: 'Palak Paneer', cal: 185, p: 10.8, c: 5.2, f: 13.8, fiber: 1.9, per: '100g', cat: 'protein' },
  { name: 'Soya Chunks Curry (High Protein)', cal: 148, p: 18.2, c: 9.5, f: 4.1, fiber: 5.5, per: '100g cooked', cat: 'protein' },
  { name: 'Moong Dal Khichdi (Ghee Adjusted)', cal: 160, p: 5.1, c: 28.5, f: 3.0, fiber: 2.4, per: '100g cooked', cat: 'indian' },

  // --- ANIMAL PROTEIN VECTORS ---
  { name: 'Boiled Chicken Breast (Skinless)', cal: 165, p: 31.0, c: 0.0, f: 3.6, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Chicken Tikka (Boneless Oven Tandoor)', cal: 180, p: 24.5, c: 3.2, f: 7.8, fiber: 0.2, per: '100g', cat: 'protein' },
  { name: 'Chicken Curry (Standard Home Style)', cal: 195, p: 18.5, c: 4.5, f: 11.2, fiber: 0.8, per: '100g cooked', cat: 'protein' },
  { name: 'Mutton Curry (Indian Lamb Gravy)', cal: 240, p: 19.1, c: 5.2, f: 15.8, fiber: 0.6, per: '100g cooked', cat: 'protein' },
  { name: 'Egg White (Boiled Large Egg)', cal: 17, p: 3.6, c: 0.2, f: 0.1, fiber: 0.0, per: '1 piece', cat: 'protein' },
  { name: 'Whole Egg (Boiled Large)', cal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0.0, per: '1 piece', cat: 'protein' },
  { name: 'Egg Bhurji (Scrambled with Butter)', cal: 152, p: 9.8, c: 2.1, f: 11.5, fiber: 0.4, per: '1 serving (2 eggs)', cat: 'protein' },
  { name: 'Fish Amritsari (Fried Catfish)', cal: 220, p: 16.5, c: 6.0, f: 14.2, fiber: 0.3, per: '100g', cat: 'protein' },
  { name: 'Rohu Fish Curry (Bengali Macher Jhol)', cal: 145, p: 15.2, c: 2.8, f: 8.1, fiber: 0.2, per: '100g cooked', cat: 'protein' },

  // --- WESTERN STANDARD DIETARY NOUNS ---
  { name: 'Rolled Oats (Water Boiled Plain)', cal: 68, p: 2.4, c: 12.0, f: 1.4, fiber: 1.7, per: '100g cooked', cat: 'staples' },
  { name: 'Rolled Oats (Whole Milk Cooked)', cal: 115, p: 4.2, c: 16.5, f: 3.8, fiber: 1.5, per: '100g cooked', cat: 'staples' },
  { name: 'White Sandwich Bread Slice', cal: 75, p: 2.2, c: 14.5, f: 0.8, fiber: 0.6, per: '1 slice (28g)', cat: 'staples' },
  { name: 'Whole Wheat Bread Slice', cal: 69, p: 3.6, c: 12.2, f: 0.9, fiber: 1.9, per: '1 slice (28g)', cat: 'staples' },
  { name: 'Peanut Butter (Smooth/Unsweetened)', cal: 94, p: 3.8, c: 3.1, f: 8.1, fiber: 1.0, per: '1 tbsp (16g)', cat: 'protein' },
  { name: 'Whey Protein Isolate Powder Mix', cal: 120, p: 25.0, c: 1.5, f: 1.0, fiber: 0.0, per: '1 scoop (32g)', cat: 'protein' },
  { name: 'Greek Yogurt (Plain Fat Free)', cal: 59, p: 10.0, c: 3.6, f: 0.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Amul Salted Butter Block', cal: 102, p: 0.1, c: 0.1, f: 11.5, fiber: 0.0, per: '1 pat (14g)', cat: 'snacks' },
  { name: 'Mixed Raw Nuts (Almond/Walnut/Cashew)', cal: 172, p: 5.2, c: 6.1, f: 15.4, fiber: 2.2, per: '1 ounce (28g)', cat: 'snacks' },

  // --- REGIONAL INDIAN INTERMEDIATE SNACKS ---
  { name: 'Samosa (Potato Peas Deep Fried)', cal: 262, p: 4.5, c: 32.0, f: 13.2, fiber: 1.8, per: '1 standard item', cat: 'snacks' },
  { name: 'Vegetable Pakora (Gram Flour Fried)', cal: 198, p: 3.8, c: 22.5, f: 10.4, fiber: 2.1, per: '3 pieces (75g)', cat: 'snacks' },
  { name: 'Aloo Tikki (Street Shallow Griddle)', cal: 175, p: 2.4, c: 26.0, f: 7.2, fiber: 1.5, per: '1 piece (80g)', cat: 'snacks' },
  { name: 'Bhel Puri (Puffed Rice Onion Chutney)', cal: 142, p: 3.1, c: 24.8, f: 3.6, fiber: 1.2, per: '1 small plate', cat: 'snacks' },
  { name: 'Pav Bhaji (Amul Butter Inundated)', cal: 420, p: 9.5, c: 62.0, f: 15.8, fiber: 4.1, per: '1 serving plate', cat: 'snacks' },
  { name: 'Gulab Jamun (Sugar Syrup Soaked)', cal: 150, p: 2.1, c: 26.0, f: 4.5, fiber: 0.1, per: '1 piece (45g)', cat: 'snacks' },
  { name: 'Rasgulla (Squeezed Cottage Cheese)', cal: 125, p: 3.8, c: 24.0, f: 1.8, fiber: 0.0, per: '1 piece (50g)', cat: 'snacks' },
  { name: 'Halwa (Suji Ghee Variant Balanced)', cal: 285, p: 3.5, c: 46.5, f: 9.8, fiber: 0.8, per: '1 serving bowl', cat: 'snacks' },

  // --- SYSTEM DATABASE ADDITIONS & EXPANSIONS ---
  { name: 'Missi Roti (Gram Flour Mix)', cal: 122, p: 4.8, c: 22.1, f: 1.8, fiber: 3.9, per: '1 piece', cat: 'indian' },
  { name: 'Rumali Roti (Thin Flatbread)', cal: 110, p: 3.2, c: 21.5, f: 0.9, fiber: 1.2, per: '1 piece', cat: 'indian' },
  { name: 'Bajra Roti (Pearl Millet)', cal: 116, p: 3.4, c: 23.2, f: 1.4, fiber: 4.1, per: '1 piece', cat: 'indian' },
  { name: 'Jowar Roti (Sorghum Flatbread)', cal: 120, p: 3.6, c: 24.1, f: 1.3, fiber: 3.8, per: '1 piece', cat: 'indian' },
  { name: 'Ragi Roti (Finger Millet)', cal: 132, p: 2.8, c: 27.0, f: 1.1, fiber: 4.6, per: '1 piece', cat: 'indian' },
  { name: 'Lachha Paratha (Whole Wheat Layered)', cal: 295, p: 5.4, c: 41.2, f: 11.8, fiber: 3.1, per: '1 piece', cat: 'indian' },
  { name: 'Puri (Deep Fried Wheat Flatbread)', cal: 101, p: 1.6, c: 12.5, f: 5.1, fiber: 1.1, per: '1 standard piece', cat: 'indian' },
  { name: 'Bhatura (Leavened Fried Bread)', cal: 210, p: 4.1, c: 29.5, f: 8.4, fiber: 0.9, per: '1 piece', cat: 'indian' },
  { name: 'Quinoa (Cooked Base)', cal: 120, p: 4.4, c: 21.3, f: 1.9, fiber: 2.8, per: '100g', cat: 'staples' },
  { name: 'Couscous (Cooked)', cal: 112, p: 3.8, c: 23.0, f: 0.2, fiber: 1.4, per: '100g', cat: 'staples' },
  { name: 'Saffron Pilaf Rice', cal: 148, p: 2.9, c: 31.2, f: 1.5, fiber: 0.5, per: '100g', cat: 'indian' },
  { name: 'Sabudana Khichdi (Tapioca Pearls)', cal: 320, p: 2.1, c: 61.0, f: 7.4, fiber: 1.2, per: '1 plate (150g)', cat: 'indian' },
  { name: 'Dalia (Broken Wheat Porridge)', cal: 92, p: 3.1, c: 19.4, f: 0.4, fiber: 3.1, per: '100g cooked', cat: 'indian' },
  { name: 'Moong Dal Chilla (Lentil Crepe)', cal: 128, p: 7.2, c: 18.1, f: 2.4, fiber: 2.9, per: '1 piece', cat: 'indian' },
  { name: 'Uttapam (Onion Tomato Topping)', cal: 195, p: 4.4, c: 36.8, f: 3.1, fiber: 1.9, per: '1 standard item', cat: 'indian' },
  { name: 'Rava Dosa (Semolina Crepe)', cal: 165, p: 3.8, c: 30.2, f: 2.9, fiber: 1.3, per: '1 large piece', cat: 'indian' },
  { name: 'Chana Dal (Cooked Thick)', cal: 142, p: 8.1, c: 21.4, f: 2.2, fiber: 5.4, per: '100g', cat: 'protein' },
  { name: 'Masoor Dal (Red Lentil Curry)', cal: 112, p: 7.4, c: 17.8, f: 1.2, fiber: 3.6, per: '100g cooked', cat: 'protein' },
  { name: 'Urad Dal (White Lentil Stew)', cal: 118, p: 7.1, c: 18.5, f: 1.4, fiber: 3.9, per: '100g cooked', cat: 'protein' },
  { name: 'Kadhi Pakora (Yogurt Gram Flour Gravy)', cal: 185, p: 6.2, c: 21.0, f: 8.1, fiber: 1.8, per: '150g cooked', cat: 'indian' },
  { name: 'Soy Milk (Plain Unsweetened)', cal: 43, p: 3.3, c: 2.2, f: 2.0, fiber: 0.6, per: '100ml', cat: 'protein' },
  { name: 'Almond Milk (Unsweetened)', cal: 15, p: 0.6, c: 0.3, f: 1.2, fiber: 0.2, per: '100ml', cat: 'staples' },
  { name: 'Tofu (Firm Premium Block)', cal: 83, p: 9.8, c: 1.2, f: 4.8, fiber: 1.0, per: '100g', cat: 'protein' },
  { name: 'Tempeh (Fermented Soybean)', cal: 192, p: 20.3, c: 7.6, f: 10.8, fiber: 4.8, per: '100g', cat: 'protein' },
  { name: 'Seitan (Wheat Gluten Base)', cal: 370, p: 75.0, c: 14.0, f: 1.9, fiber: 0.6, per: '100g', cat: 'protein' },
  { name: 'Paneer Bhurji (Scrambled Cottage Cheese)', cal: 260, p: 13.8, c: 5.1, f: 20.8, fiber: 0.7, per: '100g', cat: 'protein' },
  { name: 'Grilled Salmon Fillet', cal: 206, p: 22.1, c: 0.0, f: 12.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Tuna Chunk (In Water, Drained)', cal: 116, p: 26.0, c: 0.0, f: 1.0, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Shrimp / Prawns (Steamed Plain)', cal: 99, p: 24.0, c: 0.2, f: 0.3, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Chicken Keema (Minced Masala)', cal: 175, p: 21.2, c: 3.8, f: 8.5, fiber: 0.9, per: '100g cooked', cat: 'protein' },
  { name: 'Fish Tikka (Tandoori Pomfret/Surmai)', cal: 155, p: 19.8, c: 2.1, f: 7.3, fiber: 0.1, per: '100g', cat: 'protein' },
  { name: 'Mutton Keema (Lean Ground Lamb Stew)', cal: 225, p: 22.4, c: 4.1, f: 13.2, fiber: 0.8, per: '100g cooked', cat: 'protein' },
  { name: 'Egg Omelette (Double Egg, 5g Oil)', cal: 184, p: 12.6, c: 1.2, f: 14.1, fiber: 0.0, per: '1 serving', cat: 'protein' },
  { name: 'Turkey Breast (Roasted Skinless)', cal: 135, p: 30.1, c: 0.0, f: 1.1, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Lean Beef Sirloin Steak (Grilled)', cal: 212, p: 28.4, c: 0.0, f: 10.1, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Casein Protein Powder Matrix', cal: 116, p: 24.0, c: 1.0, f: 1.0, fiber: 0.0, per: '1 scoop (32g)', cat: 'protein' },
  { name: 'BCAA Blend Recovery Formula', cal: 10, p: 2.0, c: 0.5, f: 0.0, fiber: 0.0, per: '1 scoop (10g)', cat: 'protein' },
  { name: 'Chia Seeds (Raw Vector)', cal: 138, p: 4.7, c: 11.9, f: 8.7, fiber: 9.8, per: '1 tbsp (28g)', cat: 'snacks' },
  { name: 'Flax Seeds (Ground Whole)', cal: 150, p: 5.2, c: 8.2, f: 12.4, fiber: 7.6, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Pumpkin Seeds (Pepitas Pep)', cal: 163, p: 8.5, c: 4.2, f: 13.9, fiber: 1.8, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Sunflower Kernel Seeds', cal: 165, p: 5.5, c: 5.6, f: 14.1, fiber: 2.6, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Sweet Potato (Baked Plain)', cal: 86, p: 1.6, c: 20.1, f: 0.1, fiber: 3.0, per: '100g', cat: 'staples' },
  { name: 'White Potato (Boiled Skinless)', cal: 87, p: 1.9, c: 20.1, f: 0.1, fiber: 1.8, per: '100g', cat: 'staples' },
  { name: 'Sweet Corn (Steamed Kernels)', cal: 96, p: 3.4, c: 21.0, f: 1.5, fiber: 2.4, per: '100g', cat: 'staples' },
  { name: 'Brown Sandwich Bread Slice', cal: 73, p: 2.8, c: 13.1, f: 0.9, fiber: 1.4, per: '1 slice (28g)', cat: 'staples' },
  { name: 'Multi-Grain Premium Bread Slice', cal: 79, p: 3.9, c: 14.0, f: 1.1, fiber: 2.1, per: '1 slice (28g)', cat: 'staples' },
  { name: 'Rye Artisan Sourdough Slice', cal: 83, p: 2.7, c: 17.1, f: 1.0, fiber: 2.2, per: '1 slice (32g)', cat: 'staples' },
  { name: 'Avocado (Fresh Pulp Vector)', cal: 160, p: 2.0, c: 8.5, f: 14.7, fiber: 6.7, per: '100g', cat: 'snacks' },
  { name: 'Virgin Olive Oil Premium Extraction', cal: 119, p: 0.0, c: 0.0, f: 13.5, fiber: 0.0, per: '1 tbsp (14ml)', cat: 'staples' },
  { name: 'Virgin Coconut Oil Liquid Matrix', cal: 117, p: 0.0, c: 0.0, f: 13.6, fiber: 0.0, per: '1 tbsp (14ml)', cat: 'staples' },
  { name: 'Desi Cow Ghee Pure Clarified', cal: 123, p: 0.0, c: 0.0, f: 14.0, fiber: 0.0, per: '1 tbsp (14g)', cat: 'indian' },
  { name: 'Makhana (Roasted Fox Nuts, No Oil)', cal: 106, p: 3.1, c: 22.1, f: 0.1, fiber: 4.1, per: '1 bowl (30g)', cat: 'snacks' },
  { name: 'Chana Chur / Bombay Spicy Mix', cal: 154, p: 4.2, c: 16.8, f: 8.1, fiber: 1.5, per: '1 small pack (30g)', cat: 'snacks' },
  { name: 'Aloo Bhujia (Fried Potato Strings)', cal: 168, p: 2.4, c: 14.5, f: 11.4, fiber: 0.9, per: '1 serving (30g)', cat: 'snacks' },
  { name: 'Kachori (Pyaz / Onion Deep Fried)', cal: 310, p: 5.1, c: 38.5, f: 15.2, fiber: 2.4, per: '1 large unit', cat: 'snacks' },
  { name: 'Dhokla (Steamed Gram Flour Cake)', cal: 92, p: 3.4, c: 14.2, f: 2.4, fiber: 1.1, per: '1 piece (50g)', cat: 'indian' },
  { name: 'Khandvi (Spiced Gram Flour Rolls)', cal: 72, p: 2.3, c: 8.5, f: 3.2, fiber: 0.9, per: '3 pieces (60g)', cat: 'indian' },
  { name: 'Pani Puri / Golgappa Vector Set', cal: 124, p: 2.1, c: 22.1, f: 2.8, fiber: 1.4, per: '1 plate (5 pieces)', cat: 'snacks' },
  { name: 'Papdi Chaat (Yogurt Chutney Base)', cal: 245, p: 4.8, c: 34.0, f: 10.1, fiber: 1.9, per: '1 plate', cat: 'snacks' },
  { name: 'Sev Puri (Street Side Standard)', cal: 210, p: 3.9, c: 28.5, f: 9.2, fiber: 1.6, per: '1 plate (6 pieces)', cat: 'snacks' },
  { name: 'Dahi Vada (Soaked Lentil Dumpling)', cal: 185, p: 5.8, c: 24.1, f: 7.1, fiber: 2.1, per: '1 plate (2 pieces)', cat: 'indian' },
  { name: 'Jalebi (Deep Fried Fermented Batter Syrup)', cal: 150, p: 0.6, c: 31.0, f: 2.8, fiber: 0.1, per: '1 piece (35g)', cat: 'snacks' },
  { name: 'Kaju Katli (Cashew Diamond Sheet)', cal: 142, p: 2.8, c: 18.2, f: 6.5, fiber: 0.4, per: '1 piece (30g)', cat: 'snacks' },
  { name: 'Peda (Condensed Milk Sweet Essence)', cal: 128, p: 3.1, c: 19.0, f: 4.4, fiber: 0.0, per: '1 piece (30g)', cat: 'snacks' },
  { name: 'Soan Papdi (Flaky Besan Sweet)', cal: 165, p: 2.4, c: 24.0, f: 6.8, fiber: 0.5, per: '1 piece (35g)', cat: 'snacks' },
  { name: 'Barfi (Khoya Plain Matrix)', cal: 135, p: 3.2, c: 17.5, f: 5.8, fiber: 0.0, per: '1 piece (30g)', cat: 'snacks' },
  { name: 'Besan Ladoo (Gram Flour Ghee Ball)', cal: 185, p: 3.4, c: 25.1, f: 8.1, fiber: 0.9, per: '1 piece (40g)', cat: 'snacks' },
  { name: 'Motichoor Ladoo (Tiny Boondi Ghee Swirl)', cal: 204, p: 2.1, c: 31.8, f: 7.5, fiber: 0.4, per: '1 piece (45g)', cat: 'snacks' },
  { name: 'Kheer (Rice Pudding Milk Fusion)', cal: 162, p: 4.1, c: 26.5, f: 4.5, fiber: 0.2, per: '1 bowl (150g)', cat: 'indian' },
  { name: 'Shrikhand (Strained Sweet Yogurt)', cal: 220, p: 5.2, c: 34.0, f: 7.1, fiber: 0.0, per: '100g', cat: 'indian' },
  { name: 'Mishti Doi (Bengali Sweet Baked Yogurt)', cal: 148, p: 4.2, c: 21.0, f: 5.4, fiber: 0.0, per: '100g', cat: 'indian' },
  { name: 'Rabri (Thickened Condensed Cream Layer)', cal: 285, p: 7.1, c: 32.5, f: 14.1, fiber: 0.0, per: '100g', cat: 'snacks' },
  { name: 'Gajar Halwa (Carrot Sweet Desi Ghee)', cal: 245, p: 3.8, c: 36.0, f: 9.8, fiber: 1.8, per: '1 bowl (120g)', cat: 'snacks' },
  { name: 'Apple (Fresh Whole With Skin)', cal: 52, p: 0.3, c: 13.8, f: 0.2, fiber: 2.4, per: '100g', cat: 'snacks' },
  { name: 'Banana (Fresh Sweet Cav)', cal: 89, p: 1.1, c: 22.8, f: 0.3, fiber: 2.6, per: '100g', cat: 'snacks' },
  { name: 'Orange (Fresh Citrus Segment)', cal: 47, p: 0.9, c: 11.8, f: 0.1, fiber: 2.4, per: '100g', cat: 'snacks' },
  { name: 'Watermelon (Fresh Hydro Cube)', cal: 30, p: 0.6, c: 7.6, f: 0.2, fiber: 0.4, per: '100g', cat: 'snacks' },
  { name: 'Strawberry (Fresh Berry Profile)', cal: 32, p: 0.7, c: 7.7, f: 0.3, fiber: 2.0, per: '100g', cat: 'snacks' },
  { name: 'Blueberry (Raw Organic Globules)', cal: 57, p: 0.7, c: 14.5, f: 0.3, fiber: 2.4, per: '100g', cat: 'snacks' },
  { name: 'Mango (Fresh Alphonso Slice)', cal: 60, p: 0.8, c: 15.0, f: 0.4, fiber: 1.6, per: '100g', cat: 'snacks' },
  { name: 'Papaya (Fresh Cut Pieces)', cal: 43, p: 0.5, c: 10.8, f: 0.3, fiber: 1.7, per: '100g', cat: 'snacks' },
  { name: 'Pomegranate (Fresh Arils Kernel)', cal: 83, p: 1.7, c: 18.7, f: 1.2, fiber: 4.0, per: '100g', cat: 'snacks' },
  { name: 'Pineapple (Fresh Tropical Cut)', cal: 50, p: 0.5, c: 13.1, f: 0.1, fiber: 1.4, per: '100g', cat: 'snacks' },
  { name: 'Guava (Fresh With Pink Core)', cal: 68, p: 2.6, c: 14.3, f: 1.0, fiber: 5.4, per: '100g', cat: 'snacks' },
  { name: 'Broccoli (Steamed Florets)', cal: 35, p: 2.4, c: 7.2, f: 0.4, fiber: 3.3, per: '100g', cat: 'staples' },
  { name: 'Spinach (Boiled Leaves Blanch)', cal: 23, p: 2.9, c: 3.6, f: 0.4, fiber: 2.2, per: '100g', cat: 'staples' },
  { name: 'Cauliflower (Gobi Raw Pieces)', cal: 25, p: 1.9, c: 5.0, f: 0.3, fiber: 2.0, per: '100g', cat: 'staples' },
  { name: 'Green Peas (Matar Steamed Boiled)', cal: 81, p: 5.4, c: 14.5, f: 0.4, fiber: 5.1, per: '100g', cat: 'staples' },
  { name: 'Mushroom (White Button Sauteed)', cal: 22, p: 3.1, c: 3.3, f: 0.3, fiber: 1.0, per: '100g', cat: 'staples' },
  { name: 'Cucumber (Fresh Sliced Salad Wrap)', cal: 15, p: 0.7, c: 3.6, f: 0.1, fiber: 0.5, per: '100g', cat: 'snacks' },
  { name: 'Tomato (Fresh Sliced Red)', cal: 18, p: 0.9, c: 3.9, f: 0.2, fiber: 1.2, per: '100g', cat: 'staples' },
  { name: 'Onion (Raw Chopped Base)', cal: 40, p: 1.1, c: 9.3, f: 0.1, fiber: 1.7, per: '100g', cat: 'staples' },
  { name: 'Bhindi / Okra (Stir Fried Mild Oil)', cal: 75, p: 2.0, c: 7.4, f: 4.5, fiber: 3.2, per: '100g cooked', cat: 'indian' },
  { name: 'Baingan Bharta (Smoked Eggplant Masala)', cal: 92, p: 1.8, c: 8.8, f: 5.8, fiber: 3.9, per: '100g cooked', cat: 'indian' },
  { name: 'Aloo Gobi (Dry Home Style Side)', cal: 116, p: 2.3, c: 14.8, f: 5.4, fiber: 2.8, per: '100g cooked', cat: 'indian' },
  { name: 'Cabbage Sambharo (Gujarati Stir Fry)', cal: 68, p: 1.4, c: 6.5, f: 4.2, fiber: 2.1, per: '100g cooked', cat: 'indian' },
  { name: 'Black Coffee (Espresso Shot No Sugar)', cal: 2, p: 0.1, c: 0.0, f: 0.0, fiber: 0.0, per: '1 cup (60ml)', cat: 'snacks' },
  { name: 'Green Tea (Brewed Pure Leaves)', cal: 1, p: 0.0, c: 0.2, f: 0.0, fiber: 0.0, per: '1 mug (200ml)', cat: 'snacks' },
  { name: 'Masala Chai (Whole Milk + 1 tsp Sugar)', cal: 75, p: 2.4, c: 11.2, f: 2.2, fiber: 0.0, per: '1 standard cup', cat: 'indian' },
  { name: 'Filter Coffee (South Indian Brass Style)', cal: 90, p: 2.8, c: 12.5, f: 3.1, fiber: 0.0, per: '1 tumbler', cat: 'indian' },
  { name: 'Sweet Lassi (Yogurt Sugar Fusion)', cal: 185, p: 4.8, c: 28.5, f: 5.2, fiber: 0.0, per: '1 glass (250ml)', cat: 'indian' },
  { name: 'Salted Chaas (Buttermilk Spiced Cumin)', cal: 35, p: 1.8, c: 2.4, f: 1.1, fiber: 0.2, per: '1 glass (250ml)', cat: 'indian' },
  { name: 'Coconut Water (Natural Tender Vector)', cal: 19, p: 0.7, c: 3.7, f: 0.2, fiber: 1.1, per: '100ml', cat: 'snacks' },
  { name: 'Fresh Sugarcane Juice (Street Cold)', cal: 160, p: 0.0, c: 40.0, f: 0.0, fiber: 0.5, per: '1 glass (250ml)', cat: 'snacks' },
  { name: 'Dark Chocolate (70% Cocoa Block)', cal: 170, p: 2.2, c: 13.0, f: 12.1, fiber: 2.2, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Milk Chocolate Bar (Standard)', cal: 152, p: 2.1, c: 16.8, f: 8.5, fiber: 0.6, per: '1 package (28g)', cat: 'snacks' },
  { name: 'Oatmeal Cookie (Baked Sweet Artisan)', cal: 112, p: 1.9, c: 16.0, f: 4.6, fiber: 1.1, per: '1 cookie (25g)', cat: 'snacks' },
  { name: 'Protein Bar (Chocolate Peanut Crisp)', cal: 210, p: 20.0, c: 18.0, f: 7.0, fiber: 5.0, per: '1 bar (60g)', cat: 'protein' },
  { name: 'Diet Soda (Cola Zero Sugar Zero Fill)', cal: 0, p: 0.0, c: 0.0, f: 0.0, fiber: 0.0, per: '1 can (330ml)', cat: 'snacks' },
  { name: 'Regular Cola Carbonated Drink', cal: 139, p: 0.0, c: 35.0, f: 0.0, fiber: 0.0, per: '1 can (330ml)', cat: 'snacks' },
  { name: 'Potato Chips (Salted Fried Bag)', cal: 152, p: 2.0, c: 15.0, f: 10.0, fiber: 1.2, per: '1 small bag (28g)', cat: 'snacks' },
  { name: 'Corn Tortilla Chips (Nacho Plain)', cal: 140, p: 2.0, c: 18.0, f: 7.0, fiber: 1.5, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Popcorn (Air Popped Kernel No Butter)', cal: 31, p: 1.0, c: 6.2, f: 0.4, fiber: 1.2, per: '1 cup (8g)', cat: 'snacks' },
  { name: 'Popcorn (Theater Butter Inundated)', cal: 150, p: 1.5, c: 13.0, f: 10.5, fiber: 2.0, per: '1 cup (25g)', cat: 'snacks' },
  { name: 'Roasted Almonds (Whole Salted Shell)', cal: 169, p: 6.2, c: 5.4, f: 14.8, fiber: 3.1, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Walnut Halves (Raw Brain Core)', cal: 185, p: 4.3, c: 3.9, f: 18.5, fiber: 1.9, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Cashew Nuts (Dry Roasted Matrix)', cal: 157, p: 5.2, c: 8.6, f: 12.4, fiber: 0.9, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Pistachios (Dry Roasted Salted)', cal: 159, p: 5.8, c: 7.8, f: 12.8, fiber: 2.9, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Dates (Medjool Premium Dried Fruit)', cal: 66, p: 0.4, c: 18.0, f: 0.0, fiber: 1.6, per: '1 piece (24g)', cat: 'snacks' },
  { name: 'Raisins (Seedless Dried Grapes Pool)', cal: 85, p: 1.0, c: 22.5, f: 0.1, fiber: 1.0, per: '1 box (28g)', cat: 'snacks' },
  { name: 'Dried Figs (Anjeer Stack Vector)', cal: 75, p: 1.0, c: 19.1, f: 0.3, fiber: 3.0, per: '3 pieces (30g)', cat: 'snacks' },
  { name: 'Honey (Pure Natural Sweet Hive)', cal: 64, p: 0.1, c: 17.3, f: 0.0, fiber: 0.0, per: '1 tbsp (21g)', cat: 'staples' },
  { name: 'Maple Syrup (Organic Grade Extraction)', cal: 52, p: 0.0, c: 13.4, f: 0.1, fiber: 0.0, per: '1 tbsp (20g)', cat: 'staples' },
  { name: 'White Granulated Sugar Crystal', cal: 49, p: 0.0, c: 12.6, f: 0.0, fiber: 0.0, per: '1 tbsp (12.6g)', cat: 'staples' },
  { name: 'Brown Cane Sugar Block', cal: 45, p: 0.0, c: 11.6, f: 0.0, fiber: 0.0, per: '1 tbsp (12g)', cat: 'staples' },
  { name: 'Jaggery (Pure Gur Crushed)', cal: 38, p: 0.1, c: 9.8, f: 0.0, fiber: 0.0, per: '10g piece', cat: 'indian' },
  { name: 'Apple Cider Vinegar (Raw Master)', cal: 3, p: 0.0, c: 0.1, f: 0.0, fiber: 0.0, per: '1 tbsp (15ml)', cat: 'staples' },
  { name: 'Soy Sauce (Traditional Brewed Drop)', cal: 10, p: 1.4, c: 1.0, f: 0.1, fiber: 0.1, per: '1 tbsp (16ml)', cat: 'staples' },
  { name: 'Tomato Ketchup (Sweet Red Paste)', cal: 19, p: 0.2, c: 4.5, f: 0.0, fiber: 0.1, per: '1 tbsp (17g)', cat: 'snacks' },
  { name: 'Mayonnaise (Full Cream Standard Oil)', cal: 94, p: 0.1, c: 0.1, f: 10.3, fiber: 0.0, per: '1 tbsp (14g)', cat: 'snacks' },
  { name: 'Dijon Mustard Paste (Sharp Seed)', cal: 15, p: 0.9, c: 0.8, f: 1.0, fiber: 0.6, per: '1 tbsp (15g)', cat: 'staples' },
  { name: 'Hummus (Classic Chickpea Tahini)', cal: 50, p: 1.5, c: 4.0, f: 3.5, fiber: 1.2, per: '1 tbsp (30g)', cat: 'protein' },
  { name: 'Tahini Paste (Crushed Sesame Kernel)', cal: 89, p: 2.6, c: 3.2, f: 8.0, fiber: 1.4, per: '1 tbsp (15g)', cat: 'protein' },
  { name: 'Flaxseed Oil (Cold Pressed Omega)', cal: 120, p: 0.0, c: 0.0, f: 13.6, fiber: 0.0, per: '1 tbsp (14ml)', cat: 'staples' },
  { name: 'Sesame Toasted Oil Matrix', cal: 120, p: 0.0, c: 0.0, f: 13.6, fiber: 0.0, per: '1 tbsp (14ml)', cat: 'staples' },
  { name: 'Peanut Roasted Oil (Groundnut)', cal: 119, p: 0.0, c: 0.0, f: 13.5, fiber: 0.0, per: '1 tbsp (14ml)', cat: 'indian' },
  { name: 'Mustard Oil (Kachi Ghani Spice Pungent)', cal: 124, p: 0.0, c: 0.0, f: 14.0, fiber: 0.0, per: '1 tbsp (14g)', cat: 'indian' },
  { name: 'Sunflower Refined Cooking Oil', cal: 120, p: 0.0, c: 0.0, f: 13.6, fiber: 0.0, per: '1 tbsp (14ml)', cat: 'staples' },
  { name: 'Canola Standard Low Erucic Oil', cal: 124, p: 0.0, c: 0.0, f: 14.0, fiber: 0.0, per: '1 tbsp (14g)', cat: 'staples' },
  { name: 'Pork Bacon Slice (Crispy Fried)', cal: 54, p: 4.0, c: 0.1, f: 4.2, fiber: 0.0, per: '1 slice (12g)', cat: 'protein' },
  { name: 'Chicken Sausage Link (Precooked)', cal: 92, p: 7.2, c: 1.1, f: 6.5, fiber: 0.0, per: '1 link (45g)', cat: 'protein' },
  { name: 'Pork Ham Slice (Deli Lean Cut)', cal: 34, p: 5.1, c: 0.4, f: 1.2, fiber: 0.0, per: '1 slice (28g)', cat: 'protein' },
  { name: 'Pepperoni Slices (Cured Beef/Pork)', cal: 138, p: 5.4, c: 0.3, f: 12.8, fiber: 0.0, per: '1 ounce (28g)', cat: 'protein' },
  { name: 'Anchovies (In Oil, Drained Fillets)', cal: 60, p: 8.2, c: 0.0, f: 2.9, fiber: 0.0, per: '1 can (30g)', cat: 'protein' },
  { name: 'Sardines (Atlantic, In Tomato Sauce)', cal: 152, p: 17.5, c: 0.0, f: 9.2, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Lobster Meat (Steamed Plain Essence)', cal: 89, p: 19.0, c: 0.0, f: 0.9, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Crab Meat (Flaked Steamed Ocean)', cal: 84, p: 18.2, c: 0.0, f: 1.1, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Scallops (Fresh Sea Steamed)', cal: 111, p: 20.5, c: 5.4, f: 0.8, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Squid / Calamari (Raw Flesh Slice)', cal: 92, p: 15.6, c: 3.1, f: 1.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Duck Breast (Skinless Roasted Fillet)', cal: 140, p: 21.0, c: 0.0, f: 6.0, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Goose Meat (Skinless Roasted Clean)', cal: 238, p: 29.0, c: 0.0, f: 12.7, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Quail Egg (Whole Raw Miniature)', cal: 14, p: 1.2, c: 0.0, f: 1.0, fiber: 0.0, per: '1 egg (9g)', cat: 'protein' },
  { name: 'Cottage Cheese (Low Fat 2% Curd)', cal: 86, p: 11.8, c: 3.6, f: 2.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Ricotta Cheese (Whole Milk Cream)', cal: 174, p: 11.2, c: 3.0, f: 13.0, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Feta Cheese (Greek Sheep Milk Block)', cal: 264, p: 14.2, c: 4.1, f: 21.3, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Mozzarella Cheese (Fresh Shredded)', cal: 300, p: 22.1, c: 2.4, f: 22.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Cheddar Cheese (Hard Block Segment)', cal: 403, p: 24.9, c: 1.3, f: 33.1, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Parmesan Cheese (Grated Dry Hard)', cal: 431, p: 38.5, c: 4.1, f: 28.6, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Gouda Cheese (Semi Hard Wheel)', cal: 356, p: 24.9, c: 2.2, f: 27.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Swiss Cheese (Emmental Gas Hole)', cal: 380, p: 27.0, c: 1.5, f: 27.8, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Cream Cheese (Full Fat Spread Velvet)', cal: 342, p: 6.0, c: 4.1, f: 34.2, fiber: 0.0, per: '100g', cat: 'snacks' },
  { name: 'Blue Cheese (Roquefort Mold Vein)', cal: 353, p: 21.4, c: 2.3, f: 28.7, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Sour Cream (Cultured Milk Fat)', cal: 198, p: 2.4, c: 4.6, f: 19.4, fiber: 0.0, per: '100g', cat: 'snacks' },
  { name: 'Heavy Whipping Cream (Fluid Liquid)', cal: 345, p: 2.8, c: 2.8, f: 37.0, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Whole Milk (3.25% Cow Standard)', cal: 61, p: 3.2, c: 4.8, f: 3.3, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Low Fat Milk (1% Trimmed Slim)', cal: 42, p: 3.4, c: 5.0, f: 1.0, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Skimmed Milk (Fat Free Fluid Core)', cal: 34, p: 3.4, c: 5.0, f: 0.1, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Buttermilk (Traditional Cultured Dry)', cal: 40, p: 3.3, c: 4.8, f: 0.9, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Goat Milk (Fresh Liquid Stream)', cal: 69, p: 3.6, c: 4.5, f: 4.1, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Oat Milk (Commercial Barista Blend)', cal: 50, p: 1.0, c: 7.0, f: 2.0, fiber: 0.8, per: '100ml', cat: 'staples' },
  { name: 'Rice Milk (Unsweetened Grain Base)', cal: 47, p: 0.3, c: 9.4, f: 1.0, fiber: 0.3, per: '100ml', cat: 'staples' },
  { name: 'Hemp Seed Milk (Nutty Emulsion)', cal: 40, p: 1.2, c: 0.4, f: 3.8, fiber: 0.2, per: '100ml', cat: 'staples' },
  { name: 'Cashew Milk (Creamy Plant Drink)', cal: 25, p: 0.8, c: 1.2, f: 2.0, fiber: 0.2, per: '100ml', cat: 'staples' },
  { name: 'Yogurt (Whole Milk Plain Greek Style)', cal: 61, p: 3.5, c: 4.7, f: 3.3, fiber: 0.0, per: '100g', cat: 'staples' },
  { name: 'Kefir (Cultured Fermented Milk Flow)', cal: 55, p: 3.5, c: 4.0, f: 2.5, fiber: 0.0, per: '100ml', cat: 'staples' },
  { name: 'Black Beans (Cooked Stew Plain)', cal: 132, p: 8.9, c: 23.7, f: 0.5, fiber: 8.7, per: '100g', cat: 'protein' },
  { name: 'Pinto Beans (Boiled Soft Matrix)', cal: 143, p: 9.0, c: 26.2, f: 0.6, fiber: 9.0, per: '100g', cat: 'protein' },
  { name: 'Kidney Beans (Dark Red Hard Cooked)', cal: 127, p: 8.7, c: 22.8, f: 0.5, fiber: 7.4, per: '100g', cat: 'protein' },
  { name: 'Garbanzo Beans / Chickpeas (Boiled)', cal: 164, p: 8.9, c: 27.4, f: 2.6, fiber: 7.6, per: '100g', cat: 'protein' },
  { name: 'Lima Beans (Butter Beans Steamed)', cal: 115, p: 7.8, c: 20.9, f: 0.4, fiber: 5.3, per: '100g', cat: 'protein' },
  { name: 'Black Eyed Peas (Lobia Cooked Pod)', cal: 116, p: 7.7, c: 21.1, f: 0.5, fiber: 6.5, per: '100g', cat: 'protein' },
  { name: 'Green Lentils (Boiled Seed Base)', cal: 116, p: 9.0, c: 20.1, f: 0.4, fiber: 7.9, per: '100g', cat: 'protein' },
  { name: 'Brown Lentils (Whole Stew Matrix)', cal: 114, p: 8.8, c: 19.8, f: 0.4, fiber: 8.0, per: '100g', cat: 'protein' },
  { name: 'Yellow Split Peas (Cooked Puree)', cal: 118, p: 8.3, c: 21.1, f: 0.4, fiber: 8.1, per: '100g', cat: 'protein' },
  { name: 'Edamame (Steamed In Pod Soybean)', cal: 122, p: 11.0, c: 10.2, f: 5.2, fiber: 5.2, per: '100g', cat: 'protein' },
  { name: 'Miso Paste (Fermented Soybean Koji)', cal: 198, p: 12.8, c: 25.4, f: 6.0, fiber: 5.4, per: '100g', cat: 'staples' },
  { name: 'Soy Protein Isolate Powder Formulation', cal: 110, p: 25.0, c: 1.0, f: 0.5, fiber: 0.5, per: '1 scoop (30g)', cat: 'protein' },
  { name: 'Pea Protein Vegan Isolate Powder', cal: 120, p: 24.0, c: 2.0, f: 1.5, fiber: 1.0, per: '1 scoop (32g)', cat: 'protein' },
  { name: 'Hemp Protein Organic Raw Powder', cal: 112, p: 15.0, c: 9.0, f: 3.0, fiber: 7.0, per: '1 scoop (30g)', cat: 'protein' },
  { name: 'Brown Rice Protein Powder Mix', cal: 115, p: 24.0, c: 2.0, f: 1.0, fiber: 1.0, per: '1 scoop (30g)', cat: 'protein' },
  { name: 'Spelt Grain (Cooked Primitive Wheat)', cal: 128, p: 5.5, c: 26.8, f: 0.9, fiber: 3.9, per: '100g', cat: 'staples' },
  { name: 'Barley (Pearl Cooked Grain Core)', cal: 123, p: 2.3, c: 28.2, f: 0.4, fiber: 3.8, per: '100g', cat: 'staples' },
  { name: 'Millet (Cooked Proso Base Stack)', cal: 119, p: 3.5, c: 23.7, f: 1.0, fiber: 1.3, per: '100g', cat: 'staples' },
  { name: 'Amaranth (Cooked Grain Vector)', cal: 103, p: 3.8, c: 18.7, f: 1.6, fiber: 2.1, per: '100g', cat: 'staples' },
  { name: 'Buckwheat Groats (Kasha Cooked)', cal: 92, p: 3.4, c: 19.9, f: 0.6, fiber: 2.7, per: '100g', cat: 'staples' },
  { name: 'Wild Rice (Cooked Aquatic Grass)', cal: 101, p: 4.0, c: 21.3, f: 0.3, fiber: 1.8, per: '100g', cat: 'staples' },
  { name: 'White Jasmine Rice (Cooked Fragrant)', cal: 130, p: 2.4, c: 28.6, f: 0.2, fiber: 0.3, per: '100g', cat: 'staples' },
  { name: 'Arborio Rice (Short Grain Risotto)', cal: 130, p: 2.5, c: 28.7, f: 0.2, fiber: 0.4, per: '100g cooked', cat: 'staples' },
  { name: 'Rice Noodles (Cooked Vermicelli)', cal: 109, p: 0.9, c: 24.9, f: 0.2, fiber: 1.0, per: '100g', cat: 'staples' },
  { name: 'Egg Noodles (Cooked Enriched Roll)', cal: 138, p: 4.5, c: 25.0, f: 2.1, fiber: 1.2, per: '100g', cat: 'staples' },
  { name: 'Whole Wheat Pasta (Cooked Penne)', cal: 124, p: 5.3, c: 26.5, f: 0.5, fiber: 2.8, per: '100g', cat: 'staples' },
  { name: 'White Semolina Pasta (Cooked Spaghetti)', cal: 158, p: 5.8, c: 30.9, f: 0.9, fiber: 1.8, per: '100g', cat: 'staples' },
  { name: 'Gnocchi (Potato Pasta Dumplings)', cal: 132, p: 3.2, c: 28.5, f: 0.4, fiber: 1.5, per: '100g cooked', cat: 'staples' },
  { name: 'Rice Cake (Plain Puffed Circle)', cal: 35, p: 0.7, c: 7.3, f: 0.3, fiber: 0.4, per: '1 piece (9g)', cat: 'snacks' },
  { name: 'Oat Bran (Raw Structural Flakes)', cal: 246, p: 17.3, c: 66.2, f: 7.0, fiber: 15.4, per: '100g', cat: 'staples' },
  { name: 'Wheat Germ (Raw Nutrient Core)', cal: 360, p: 23.2, c: 51.8, f: 9.8, fiber: 13.2, per: '100g', cat: 'staples' },
  { name: 'Psyllium Husk Powder (Soluble Fiber)', cal: 30, p: 0.0, c: 8.0, f: 0.0, fiber: 7.0, per: '1 tbsp (9g)', cat: 'staples' },
  { name: 'Brewer’s Yeast Powder (Nutrient)', cal: 95, p: 13.0, c: 11.0, f: 1.5, fiber: 6.0, per: '2 tbsp (30g)', cat: 'staples' },
  { name: 'Nutritional Yeast Flakes (Cheesy)', cal: 60, p: 8.0, c: 5.0, f: 0.5, fiber: 3.0, per: '2 tbsp (12g)', cat: 'staples' },
  { name: 'Spirulina Powder (Blue Green Algae)', cal: 20, p: 4.0, c: 1.7, f: 0.5, fiber: 0.3, per: '1 tbsp (7g)', cat: 'protein' },
  { name: 'Chlorella Powder (Green Micro Matrix)', cal: 23, p: 3.5, c: 1.3, f: 0.6, fiber: 0.3, per: '1 tbsp (7g)', cat: 'protein' },
  { name: 'Maca Root Organic Powder Blend', cal: 20, p: 0.6, c: 4.3, f: 0.1, fiber: 0.5, per: '1 tsp (5g)', cat: 'snacks' },
  { name: 'Matcha Green Tea Ceremonial Powder', cal: 10, p: 1.0, c: 1.2, f: 0.1, fiber: 0.4, per: '1 tsp (3g)', cat: 'snacks' },
  { name: 'Cocoa Powder (Unsweetened Baking)', cal: 12, p: 1.0, c: 3.1, f: 0.7, fiber: 1.8, per: '1 tbsp (5g)', cat: 'staples' },
  { name: 'Carob Powder (Natural Pod Shave)', cal: 11, p: 0.2, c: 4.4, f: 0.0, fiber: 2.0, per: '1 tbsp (5g)', cat: 'staples' },
  { name: 'Gojiberries (Dried Tonic Fruits)', cal: 98, p: 4.0, c: 21.6, f: 0.1, fiber: 3.6, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Acai Berry Frozen Puree Pack', cal: 70, p: 2.0, c: 4.0, f: 5.0, fiber: 3.0, per: '1 packet (100g)', cat: 'snacks' },
  { name: 'Mulberries (Dried Sweet Clusters)', cal: 90, p: 2.8, c: 22.1, f: 0.4, fiber: 2.4, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Cranberries (Dried Sweetened Crimson)', cal: 93, p: 0.1, c: 23.0, f: 0.4, fiber: 1.5, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Black Currants (Zante Dried Drops)', cal: 79, p: 1.1, c: 21.0, f: 0.1, fiber: 1.9, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Prunes (Dried Plum Soft Vector)', cal: 67, p: 0.6, c: 17.9, f: 0.1, fiber: 2.0, per: '3 pieces (28g)', cat: 'snacks' },
  { name: 'Apricots (Dried Halves Sun Orange)', cal: 67, p: 1.0, c: 17.5, f: 0.1, fiber: 2.1, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Coconut Shreds (Unsweetened Desiccated)', cal: 187, p: 2.0, c: 6.8, f: 18.3, fiber: 4.5, per: '1 ounce (28g)', cat: 'staples' },
  { name: 'Chestnuts (Roasted Peeled Nut Core)', cal: 69, p: 0.9, c: 15.0, f: 0.6, fiber: 1.4, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Macadamia Nuts (Dry Roasted Salted)', cal: 204, p: 2.2, c: 3.9, f: 21.5, fiber: 2.4, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Pecan Halves (Buttery Raw Kernel)', cal: 196, p: 2.6, c: 3.9, f: 20.4, fiber: 2.7, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Hazelnuts / Filberts (Roasted Cut)', cal: 178, p: 4.2, c: 4.7, f: 17.0, fiber: 2.7, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Brazil Nuts (Selenium Dense Pod)', cal: 186, p: 4.1, c: 3.5, f: 18.8, fiber: 2.1, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Pine Nuts (Pignoli Seed Cones)', cal: 191, p: 3.9, c: 3.7, f: 19.4, fiber: 1.0, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Sesame Seeds (White Whole Raw)', cal: 160, p: 5.0, c: 6.6, f: 13.6, fiber: 3.3, per: '1 ounce (28g)', cat: 'staples' },
  { name: 'Poppy Seeds (Blue Slate Granules)', cal: 147, p: 5.1, c: 7.9, f: 12.4, fiber: 5.5, per: '1 ounce (28g)', cat: 'staples' },
  { name: 'Hemp Seeds (Hulled Hearts Core)', cal: 166, p: 9.5, c: 2.5, f: 14.6, fiber: 1.2, per: '1 ounce (28g)', cat: 'snacks' },
  { name: 'Almond Butter (Creamy Ground Raw)', cal: 98, p: 3.4, c: 3.0, f: 8.9, fiber: 1.6, per: '1 tbsp (16g)', cat: 'protein' },
  { name: 'Cashew Butter (Smooth Rich Mash)', cal: 94, p: 2.8, c: 4.4, f: 7.9, fiber: 0.5, per: '1 tbsp (16g)', cat: 'protein' },
  { name: 'Sunflower Seed Butter (SunGold)', cal: 93, p: 3.1, c: 3.5, f: 8.0, fiber: 0.9, per: '1 tbsp (16g)', cat: 'protein' },
  { name: 'Ghee Butter Blend (Spreadable Matrix)', cal: 100, p: 0.1, c: 0.1, f: 11.2, fiber: 0.0, per: '1 pat (14g)', cat: 'staples' },
  { name: 'Margarine (Vegetable Oil Spread Tub)', cal: 75, p: 0.0, c: 0.0, f: 8.4, fiber: 0.0, per: '1 pat (14g)', cat: 'staples' }
];

/* ══ 3. CORE ANALYTICAL NARRATIVE KNOWLEDGE BASE CAROUSEL VECTOR ══ */
const ADVISORY_INSIGHTS_POOL = [
  "Maintain adequate amino acid profiles during hypocaloric phases to prevent skeletal muscle mass breakdown vectors.",
  "Diurnal sodium balancing modulates cellular osmotic retention limits. Align tracking targets within standard health guides.",
  "Adjust thermodynamic goals progressively. Sharp calorie dropping decreases core base biological kinetic thyroid efficiency markers.",
  "Adequate dietary fiber totals preserve healthy metabolic breakdown efficiency loops and slow rapid glycogen dumps into bloodstream cells.",
  "Post workout protein synthesis windows operate at maximum capability thresholds within 120 minutes following dynamic loads."
];

/* ══ 4. RE-ARCHITECTURE SHORTHAND UTILITY SELECTORS ══ */
const $ = id => document.getElementById(id);

/**
 * Dispatches active toast notifications onto the client dashboard interface.
 * @param {string} msg
 * @param {string} icon
 */
function fireSystemNotificationToast(msg, icon = 'fa-circle-info') {
  const container = $('app-toast-notification-node');
  const txt = $('toast-message-carrier');
  const ico = $('toast-icon-carrier');
  if (!container || !txt) return;
  
  if (ico) ico.className = `fa-solid ${icon}`;
  txt.textContent = msg;
  container.classList.add('visible');
  
  setTimeout(() => {
    container.classList.remove('visible');
  }, 3500);
}

/**
 * Triggers layout-preserving smooth scrolling transitions to section anchors.
 * @param {string} elementId
 */
function smoothScroll(elementId) {
  const target = $(elementId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Manages mobile drawer layout display parameters dynamically.
 */
function toggleMobileMenuDrawer() {
  const drawer = $('mobile-drawer-node-container');
  const btn = $('mobile-menu-hamburger-toggle');
  if (!drawer) return;
  
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !expanded);
  
  if (drawer.style.display === 'flex') {
    drawer.style.display = 'none';
  } else {
    drawer.style.display = 'flex';
  }
}

/* ══ 5. THEME SWITCHER LOGIC PARADIGM ══ */
function initializeSystemColorThemeFramework() {
  const toggleBtn = $('system-theme-toggle-node');
  if (!toggleBtn) return;
  
  const savedTheme = localStorage.getItem('nutricalc-theme-preference') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  syncThemeToggleButtonAesthetic(savedTheme);
  
  toggleBtn.onclick = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('nutricalc-theme-preference', targetTheme);
    syncThemeToggleButtonAesthetic(targetTheme);
    fireSystemNotificationToast(`Structural design theme toggled to ${targetTheme.toUpperCase()} paradigm.`, 'fa-palette');
  };
}

function syncThemeToggleButtonAesthetic(theme) {
  const btn = $('system-theme-toggle-node');
  if (!btn) return;
  if (theme === 'dark') {
    btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    btn.setAttribute('title', 'Activate structural light mode');
  } else {
    btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    btn.setAttribute('title', 'Activate structural dark mode');
  }
}

/* ══ 6. MIFFLIN-ST JEOR CALCULATOR METHODOLOGY ══ */
function setCalorieGender(gender) {
  appSystemState.calorieGender = gender;
  const mBtn = $('gender-male-trigger');
  const fBtn = $('gender-female-trigger');
  if (!mBtn || !fBtn) return;
  
  if (gender === 'male') {
    mBtn.classList.add('active'); fBtn.classList.remove('active');
  } else {
    fBtn.classList.add('active'); mBtn.classList.remove('active');
  }
}

function setCalorieUnitMode(mode) {
  appSystemState.calorieUnitMode = mode;
  const metricBox = $('calorie-metric-inputs-cluster');
  const imperialBox = $('calorie-imperial-inputs-cluster');
  const metricBtn = $('cal-unit-metric-trigger');
  const imperialBtn = $('cal-unit-imperial-trigger');
  
  if (mode === 'metric') {
    if (metricBox) metricBox.style.display = 'block';
    if (imperialBox) imperialBox.style.display = 'none';
    if (metricBtn) metricBtn.classList.add('active');
    if (imperialBtn) imperialBtn.classList.remove('active');
  } else {
    if (metricBox) metricBox.style.display = 'none';
    if (imperialBox) imperialBox.style.display = 'block';
    if (metricBtn) metricBtn.classList.remove('active');
    if (imperialBtn) imperialBtn.classList.add('active');
  }
}

function runCalorieMatrixCalculations() {
  const ageNode = $('cal-age-node');
  if (!ageNode.checkValidity()) {
    fireSystemNotificationToast('Invalid chronological age bounds provided.', 'fa-triangle-exclamation');
    return;
  }
  const age = parseFloat(ageNode.value);
  let heightCm = 0;
  let weightKg = 0;
  
  if (appSystemState.calorieUnitMode === 'metric') {
    const hCm = $('cal-height-metric-node');
    const wKg = $('cal-weight-metric-node');
    if (!hCm.value || !wKg.value) {
      fireSystemNotificationToast('Metric stature vectors must be specified.', 'fa-circle-question');
      return;
    }
    heightCm = parseFloat(hCm.value);
    weightKg = parseFloat(wKg.value);
  } else {
    const ft = $('cal-height-ft-node').value;
    const inch = $('cal-height-in-node').value;
    const lbs = $('cal-weight-lbs-node').value;
    if (!ft || !inch || !lbs) {
      fireSystemNotificationToast('Imperial scaling variables require parameters.', 'fa-circle-question');
      return;
    }
    heightCm = (parseFloat(ft) * 30.48) + (parseFloat(inch) * 2.54);
    weightKg = parseFloat(lbs) * 0.45359237;
  }
  
  const coefficient = parseFloat($('cal-activity-coefficient').value);
  
  // Mifflin-St Jeor Engine Equations Execution Model
  let bmrCalculated = (10.0 * weightKg) + (6.25 * heightCm) - (5.0 * age);
  if (appSystemState.calorieGender === 'male') {
    bmrCalculated += 5.0;
  } else {
    bmrCalculated -= 161.0;
  }
  
  const computedTdee = bmrCalculated * coefficient;
  renderCalorieOutputsToPanel(bmrCalculated, computedTdee);
}

function renderCalorieOutputsToPanel(bmr, tdee) {
  $('calorie-output-panel-fallback').style.display = 'none';
  const results = $('calorie-output-panel-results');
  results.style.display = 'flex';
  
  $('render-tdee-numerical-node').textContent = Math.round(tdee);
  $('render-bmr-numerical-node').textContent = `${Math.round(bmr)} kcal`;
  $('render-active-thermogenesis-node').textContent = `${Math.round(tdee - bmr)} kcal`;
  
  $('render-goal-deficit-node').textContent = `${Math.round(tdee - 500)} kcal`;
  $('render-goal-maintenance-node').textContent = `${Math.round(tdee)} kcal`;
  $('render-goal-surplus-node').textContent = `${Math.round(tdee + 350)} kcal`;
  
  fireSystemNotificationToast('Mifflin-St Jeor diagnostic matrix recomputed.', 'fa-square-poll-horizontal');
}

/* ══ 7. CLINICAL BODY MASS INDEX CORE SUITE ══ */
function setBmiUnitMode(mode) {
  appSystemState.bmiUnitMode = mode;
  const mBox = $('bmi-metric-inputs-cluster');
  const iBox = $('bmi-imperial-inputs-cluster');
  const mBtn = $('bmi-unit-metric-trigger');
  const iBtn = $('bmi-unit-imperial-trigger');
  
  if (mode === 'metric') {
    if (mBox) mBox.style.display = 'block';
    if (iBox) iBox.style.display = 'none';
    if (mBtn) mBtn.classList.add('active');
    if (iBtn) iBtn.classList.remove('active');
  } else {
    if (mBox) mBox.style.display = 'none';
    if (iBox) iBox.style.display = 'block';
    if (mBtn) mBtn.classList.remove('active');
    if (iBtn) iBtn.classList.add('active');
  }
}

function runBodyMassIndexDiagnostics() {
  let statCm = 0;
  let payloadKg = 0;
  
  if (appSystemState.bmiUnitMode === 'metric') {
    const h = $('bmi-height-metric-node').value;
    const w = $('bmi-weight-metric-node').value;
    if (!h || !w) {
      fireSystemNotificationToast('Biometric mass metrics are unassigned.', 'fa-circle-xmark');
      return;
    }
    statCm = parseFloat(h);
    payloadKg = parseFloat(w);
  } else {
    const ft = $('bmi-height-ft-node').value;
    const inch = $('bmi-height-in-node').value;
    const lbs = $('bmi-weight-lbs-node').value;
    if (!ft || !inch || !lbs) {
      fireSystemNotificationToast('Biometric inputs require imperial parameters.', 'fa-circle-xmark');
      return;
    }
    statCm = (parseFloat(ft) * 30.48) + (parseFloat(inch) * 2.54);
    payloadKg = parseFloat(lbs) * 0.45359237;
  }
  
  const heightMeters = statCm / 100.0;
  const calculatedBmi = payloadKg / (heightMeters * heightMeters);
  renderBodyMassIndexDiagnosticPanels(calculatedBmi);
}

function renderBodyMassIndexDiagnosticPanels(bmi) {
  $('bmi-output-panel-fallback').style.display = 'none';
  $('bmi-output-panel-results').style.display = 'flex';
  
  const numNode = $('render-bmi-numerical-node');
  const badgeNode = $('render-bmi-classification-badge');
  const narrativeNode = $('render-bmi-narrative-paragraph-node');
  const pointerNode = $('bmi-spectrum-pointer-node');
  
  numNode.textContent = bmi.toFixed(1);
  
  let zonePercentage = 50;
  let label = 'Unknown Variable';
  let desc = '';
  
  if (bmi < 18.5) {
    label = 'Underweight Stature Range';
    desc = 'Biological mass index is tracked beneath normal clinical profiles. Targeted anabolic nutrition optimization advised.';
    zonePercentage = Math.max(5, (bmi / 18.5) * 25);
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    label = 'Homeostatic Mass Equilibrium';
    desc = 'Biometric composition parameters sit inside standard baseline ranges. Continue structural maintenance routines.';
    zonePercentage = 25 + ((bmi - 18.5) / 6.4) * 25;
  } else if (bmi >= 25.0 && bmi <= 29.9) {
    label = 'Overweight Vector Profile';
    desc = 'Calculated metric tracks elevated values above standard reference data. Moderate caloric deficits help re-stabilization.';
    zonePercentage = 50 + ((bmi - 25.0) / 4.9) * 25;
  } else {
    label = 'Clinical Obese Threshold';
    desc = 'Mass array indices register severe variance profiles. Metabolic re-alignment via structured hypocaloric tracking indicated.';
    zonePercentage = 75 + Math.min(20, ((bmi - 30.0) / 10.0) * 20);
  }
  
  badgeNode.textContent = label;
  narrativeNode.textContent = desc;
  if (pointerNode) pointerNode.style.left = `${zonePercentage}%`;
  
  fireSystemNotificationToast('Quetelet multi-tier diagnostic vector recalculated.', 'fa-user-doctor');
}

/* ══ 8. LOOKUP UTILITY CONSOLE & SYSTEM FILTERS ══ */
function renderVerifiedFoodCatalogNodes(items) {
  const container = $('database-records-render-scroller-node');
  if (!container) return;
  container.innerHTML = '';
  
  items.forEach(record => {
    const row = document.createElement('div');
    row.className = 'food-item-lookup-vector-row';
    row.innerHTML = `
      <div class="food-meta-payload-block">
        <h5>${record.name}</h5>
        <p>Reference: ${record.per} &middot; Base Base Base Matrix: ${record.cal} kcal</p>
        <div class="macro-pills-inline-row">
          <span class="m-pill p-prot">P: ${record.p}g</span>
          <span class="m-pill p-carb">C: ${record.c}g</span>
          <span class="m-pill p-fat">F: ${record.f}g</span>
        </div>
      </div>
      <button type="button" class="action-append-btn" title="Append item record into tracking ledger"><i class="fa-solid fa-plus"></i></button>
    `;
    
    row.querySelector('.action-append-btn').onclick = () => {
      appendItemToActiveDayLedgerCollection(record);
    };
    container.appendChild(row);
  });
}

function handleSearchInputDrivenFiltering() {
  const query = $('food-search-query-input-node').value.toLowerCase();
  const activePill = document.querySelector('#category-filter-rail .pill.active');
  const cat = activePill ? activePill.getAttribute('onclick').match(/'([^']+)'/)[1] : 'all';
  
  const filtered = SYSTEM_FOOD_ENCYCLOPEDIA.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(query);
    const matchesCat = (cat === 'all') || (f.cat === cat);
    return matchesSearch && matchesCat;
  });
  
  renderVerifiedFoodCatalogNodes(filtered);
}

function filterFoodCategorySystemLevel(cat) {
  // Update internal visual status indicators
  const lookupInput = $('food-search-query-input-node');
  const query = lookupInput ? lookupInput.value.toLowerCase() : '';
  
  const filtered = SYSTEM_FOOD_ENCYCLOPEDIA.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(query);
    const matchesCat = (cat === 'all') || (f.cat === cat);
    return matchesSearch && matchesCat;
  });
  
  renderVerifiedFoodCatalogNodes(filtered);
}

/* ══ 9. DIURNAL JOURNAL CORE OPERATIONS LOGIC ══ */
function appendItemToActiveDayLedgerCollection(item) {
  const deepCopy = { ...item, instanceUidTimestamp: Date.now() + Math.random() };
  appSystemState.activeDayLedgerCollection.push(deepCopy);
  
  recalculateActiveJournalAggregates();
  fireSystemNotificationToast(`Appended record item: ${item.name}.`, 'fa-basket-shopping');
}

/* ══ 10. REAL TIME HYDRATION METRIC TRACKING INTERFACE ══ */
function incrementHydrationVolumeMatrix(volume) {
  appSystemState.currentWaterVolumeMetric += volume;
  refreshHydrationMetricsView();
  fireSystemNotificationToast(`Logged +${volume * 1000}mL clean hydration injection.`, 'fa-glass-water');
}

function resetHydrationVolumeMatrix() {
  appSystemState.currentWaterVolumeMetric = 0.0;
  refreshHydrationMetricsView();
  fireSystemNotificationToast('Fluid tracking arrays reset to baseline zero state.', 'fa-rotate-left');
}

function refreshHydrationMetricsView() {
  const fill = $('hydration-fluid-progress-fill-node');
  const txt = $('render-hydration-numerical-string');
  const targetBlueprint = 3.50;
  
  let percentage = (appSystemState.currentWaterVolumeMetric / targetBlueprint) * 100;
  if (percentage > 100) percentage = 100;
  
  if (fill) fill.style.width = `${percentage}%`;
  if (txt) txt.textContent = `${appSystemState.currentWaterVolumeMetric.toFixed(2)} Litres`;
}

function removeLineItemFromActiveJournal(uid) {
  appSystemState.activeDayLedgerCollection = appSystemState.activeDayLedgerCollection.filter(i => i.instanceUidTimestamp !== uid);
  recalculateActiveJournalAggregates();
  fireSystemNotificationToast('Selected ledger tracking entry cleared.', 'fa-circle-minus');
}

function flushActiveDayLedgerCollection() {
  if (appSystemState.activeDayLedgerCollection.length === 0) return;
  appSystemState.activeDayLedgerCollection = [];
  recalculateActiveJournalAggregates();
  fireSystemNotificationToast('Diurnal tracking session parameters wiped clean.', 'fa-trash-can');
}

function recalculateActiveJournalAggregates() {
  const emptyPrompt = $('journal-empty-prompt-state-node');
  const activeRoot = $('journal-active-elements-root');
  const itemsContainer = $('journal-line-items-scroller-anchor');
  
  if (appSystemState.activeDayLedgerCollection.length === 0) {
    if (emptyPrompt) emptyPrompt.style.display = 'flex';
    if (activeRoot) activeRoot.style.display = 'none';
    return;
  }
  
  if (emptyPrompt) emptyPrompt.style.display = 'none';
  if (activeRoot) activeRoot.style.display = 'block';
  
  let totalCal = 0, totalP = 0, totalC = 0, totalF = 0, totalFiber = 0;
  if (itemsContainer) itemsContainer.innerHTML = '';
  
  appSystemState.activeDayLedgerCollection.forEach(item => {
    totalCal += item.cal;
    totalP += item.p;
    totalC += item.c;
    totalF += item.f;
    totalFiber += item.fiber;
    
    const card = document.createElement('div');
    card.className = 'journal-entry-element-card';
    card.innerHTML = `
      <div class="journal-entry-info-block">
        <strong>${item.name}</strong>
        <p>Reference Matrix Quantity Profile: ${item.per}</p>
      </div>
      <div class="journal-card-right-cluster">
        <span class="journal-card-cal-tag">${item.cal} kcal</span>
        <button type="button" class="action-remove-line-item-btn" title="Purge tracking element"><i class="fa-solid fa-circle-xmark"></i></button>
      </div>
    `;
    
    card.querySelector('.action-remove-line-item-btn').onclick = () => {
      removeLineItemFromActiveJournal(item.instanceUidTimestamp);
    };
    if (itemsContainer) itemsContainer.appendChild(card);
  });
  
  $('summary-render-calories').textContent = Math.round(totalCal);
  $('summary-render-protein').textContent = totalP.toFixed(1);
  $('summary-render-carbs').textContent = totalC.toFixed(1);
  $('summary-render-fats').textContent = totalF.toFixed(1);
  $('summary-render-fiber').textContent = `${totalFiber.toFixed(1)}g`;
  $('summary-render-count').textContent = `${appSystemState.activeDayLedgerCollection.length} nodes`;
}

/* ══ 11. PERSISTENT STORAGE VAULT SYSTEM SYNCING ══ */
function commitCurrentJournalSessionToHistoryCache() {
  if (appSystemState.activeDayLedgerCollection.length === 0) {
    fireSystemNotificationToast('Diurnal tracking allocation contains zero vectors.', 'fa-circle-exclamation');
    return;
  }
  
  let aggregatedCals = 0;
  let aggregatedProtein = 0;
  appSystemState.activeDayLedgerCollection.forEach(i => { aggregatedCals += i.cal; aggregatedProtein += i.p; });
  
  const calendarDate = new Date();
  const formatOptions = { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' };
  const localizedTimestampString = calendarDate.toLocaleDateString('en-US', formatOptions);
  
  const historyNodePayload = {
    cacheIdKey: Date.now(),
    dateString: localizedTimestampString,
    totalCalories: aggregatedCals,
    totalProtein: aggregatedProtein,
    nodesCount: appSystemState.activeDayLedgerCollection.length
  };
  
  appSystemState.historicalCacheStream.unshift(historyNodePayload);
  localStorage.setItem('nutricalc-historical-cache-vault', JSON.stringify(appSystemState.historicalCacheStream));
  
  renderHistoryDashboardVisualPanels();
  fireSystemNotificationToast('Active journal metrics archived inside persistent memory.', 'fa-cloud-arrow-up');
}

function purgeEntireHistoricalStorageCache() {
  appSystemState.historicalCacheStream = [];
  localStorage.removeItem('nutricalc-historical-cache-vault');
  renderHistoryDashboardVisualPanels();
  fireSystemNotificationToast('Persistent storage memory tables truncated.', 'fa-dumpster-fire');
}

function renderHistoryDashboardVisualPanels() {
  const prompt = $('history-empty-prompt-state-node');
  const root = $('history-populated-render-root');
  const streamContainer = $('history-data-rows-vertical-stack-container');
  
  if (appSystemState.historicalCacheStream.length === 0) {
    if (prompt) prompt.style.display = 'flex';
    if (root) root.style.display = 'none';
    return;
  }
  
  if (prompt) prompt.style.display = 'none';
  if (root) root.style.display = 'block';
  
  if (streamContainer) streamContainer.innerHTML = '';
  
  let aggregateCalsCommitted = 0;
  let summaryProteinCommitted = 0;
  
  appSystemState.historicalCacheStream.forEach(node => {
    aggregateCalsCommitted += node.totalCalories;
    summaryProteinCommitted += node.totalProtein;
    
    const row = document.createElement('div');
    row.className = 'historical-interval-committed-row-card';
    row.innerHTML = `
      <div class="history-row-left-meta-block">
        <span>Interval Snapshot Frame</span>
        <h6>${node.dateString}</h6>
      </div>
      <div class="history-row-right-metrics-cluster">
        <div class="history-inline-metric-item">
          <span>Energy Logged</span>
          <strong>${Math.round(node.totalCalories)} kcal</strong>
        </div>
        <div class="history-inline-metric-item">
          <span>Protein Mass</span>
          <strong>${node.totalProtein.toFixed(1)}g</strong>
        </div>
        <div class="history-inline-metric-item">
          <span>Items Pool</span>
          <strong>${node.nodesCount} items</strong>
        </div>
      </div>
    `;
    if (streamContainer) streamContainer.appendChild(row);
  });
  
  const meanProtein = summaryProteinCommitted / appSystemState.historicalCacheStream.length;
  
  $('agg-history-calories-render').textContent = `${Math.round(aggregateCalsCommitted)} kcal`;
  $('agg-history-protein-render').textContent = `${meanProtein.toFixed(1)}g`;
  $('agg-history-intervals-count').textContent = `${appSystemState.historicalCacheStream.length} Syncs`;
}

/* ══ 12. DYNAMIC KNOWLEDGE SYSTEM CAROUSEL FUNCTIONS ══ */
function shiftActiveSystemicInsightPointer(direction) {
  let target = appSystemState.activeAdvisoryPointerIndex + direction;
  if (target < 0) target = ADVISORY_INSIGHTS_POOL.length - 1;
  if (target >= ADVISORY_INSIGHTS_POOL.length) target = 0;
  
  appSystemState.activeAdvisoryPointerIndex = target;
  const paragraph = document.querySelector('#dynamic-systemic-insight-carousel-node .insight-text-paragraph-carrier');
  if (paragraph) {
    paragraph.textContent = ADVISORY_INSIGHTS_POOL[target];
  }
}

/* ══ 13. DOM READY COMPILATION LIFECYCLE ══ */
document.addEventListener('DOMContentLoaded', () => {
  initializeSystemColorThemeFramework();
  
  // Parse elements matching standard hydration strategies
  const dynamicTimelineHistoryCacheString = localStorage.getItem('nutricalc-historical-cache-vault');
  if (dynamicTimelineHistoryCacheString) {
    try {
      appSystemState.historicalCacheStream = JSON.parse(dynamicTimelineHistoryCacheString);
    } catch (e) {
      appSystemState.historicalCacheStream = [];
    }
  }
  
  // Wire up interface actions
  const ham = $('mobile-menu-hamburger-toggle');
  if (ham) ham.onclick = toggleMobileMenuDrawer;
  
  // Render core lookup sets inside scroller structure
  renderVerifiedFoodCatalogNodes(SYSTEM_FOOD_ENCYCLOPEDIA);
  recalculateActiveJournalAggregates();
  renderHistoryDashboardVisualPanels();
  
  // Instantiate dynamic carousel statements
  shiftActiveSystemicInsightPointer(0);
  
  // Add support for sticky active FAB elements
  const fab = $('scroll-to-top-fab-node');
  window.onscroll = () => {
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
      if (fab) fab.classList.add('visible');
    } else {
      if (fab) fab.classList.remove('visible');
    }
  };
  if (fab) {
    fab.onclick = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }
  
  // Wire adjustments for standard desktop operations
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (form.id === 'calorie-form') runCalorieMatrixCalculations();
        if (form.id === 'bmi-form') runBodyMassIndexDiagnostics();
      }
    });
  });

  // Connect navigation history triggers inside vault grid view panel
  const tWeekly = $('trigger-weekly-history-tab');
  const tMonthly = $('trigger-monthly-history-tab');
  if (tWeekly && tMonthly) {
    tWeekly.onclick = () => {
      appSystemState.activeHistoryTabMode = 'weekly';
      tWeekly.classList.add('active'); tMonthly.classList.remove('active');
      renderHistoryDashboardVisualPanels();
    };
    tMonthly.onclick = () => {
      appSystemState.activeHistoryTabMode = 'monthly';
      tMonthly.classList.add('active'); tWeekly.classList.remove('active');
      renderHistoryDashboardVisualPanels();
    };
  }

  // Wires up live category filters inside rail
  document.querySelectorAll('#category-filter-rail .pill').forEach(pill => {
    pill.onclick = () => {
      document.querySelectorAll('#category-filter-rail .pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      handleSearchInputDrivenFiltering();
    };
  });
});
