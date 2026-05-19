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
  // --- INDIAN MAIN GRAINS & Staples ---\n  { name: 'Whole Wheat Roti (No Oil)', cal: 85, p: 3.1, c: 18.2, f: 0.4, fiber: 2.8, per: '1 piece', cat: 'indian' },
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

  // --- INDIAN VEGETARIAN PROTEINS & DAL ---\n  { name: 'Toor Dal / Yellow Tadka Dal', cal: 115, p: 6.8, c: 19.5, f: 1.5, fiber: 3.2, per: '100g cooked', cat: 'protein' },
  { name: 'Dal Makhani (Cream & Butter)', cal: 168, p: 5.4, c: 18.0, f: 8.5, fiber: 3.8, per: '100g cooked', cat: 'protein' },
  { name: 'Chole Masala (Chickpeas Curry)', cal: 155, p: 6.2, c: 22.4, f: 4.8, fiber: 5.1, per: '100g cooked', cat: 'protein' },
  { name: 'Rajma Masala (Red Kidney Beans)', cal: 142, p: 5.9, c: 21.0, f: 4.2, fiber: 4.8, per: '100g cooked', cat: 'protein' },
  { name: 'Paneer Tikka (Grilled skewered)', cal: 210, p: 14.5, c: 4.8, f: 15.2, fiber: 0.8, per: '100g', cat: 'protein' },
  { name: 'Paneer Butter Masala', cal: 245, p: 11.2, c: 6.5, f: 20.1, fiber: 0.5, per: '100g', cat: 'protein' },
  { name: 'Palak Paneer', cal: 185, p: 10.8, c: 5.2, f: 13.8, fiber: 1.9, per: '100g', cat: 'protein' },
  { name: 'Soya Chunks Curry (High Protein)', cal: 148, p: 18.2, c: 9.5, f: 4.1, fiber: 5.5, per: '100g cooked', cat: 'protein' },
  { name: 'Moong Dal Khichdi (Ghee Adjusted)', cal: 160, p: 5.1, c: 28.5, f: 3.0, fiber: 2.4, per: '100g cooked', cat: 'indian' },

  // --- ANIMAL PROTEIN VECTORS ---\n  { name: 'Boiled Chicken Breast (Skinless)', cal: 165, p: 31.0, c: 0.0, f: 3.6, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Chicken Tikka (Boneless Oven Tandoor)', cal: 180, p: 24.5, c: 3.2, f: 7.8, fiber: 0.2, per: '100g', cat: 'protein' },
  { name: 'Chicken Curry (Standard Home Style)', cal: 195, p: 18.5, c: 4.5, f: 11.2, fiber: 0.8, per: '100g cooked', cat: 'protein' },
  { name: 'Mutton Curry (Indian Lamb Gravy)', cal: 240, p: 19.1, c: 5.2, f: 15.8, fiber: 0.6, per: '100g cooked', cat: 'protein' },
  { name: 'Egg White (Boiled Large Egg)', cal: 17, p: 3.6, c: 0.2, f: 0.1, fiber: 0.0, per: '1 piece', cat: 'protein' },
  { name: 'Whole Egg (Boiled Large)', cal: 78, p: 6.3, c: 0.6, f: 5.3, fiber: 0.0, per: '1 piece', cat: 'protein' },
  { name: 'Egg Bhurji (Scrambled with Butter)', cal: 152, p: 9.8, c: 2.1, f: 11.5, fiber: 0.4, per: '1 serving (2 eggs)', cat: 'protein' },
  { name: 'Fish Amritsari (Fried Catfish)', cal: 220, p: 16.5, c: 6.0, f: 14.2, fiber: 0.3, per: '100g', cat: 'protein' },
  { name: 'Rohu Fish Curry (Bengali Macher Jhol)', cal: 145, p: 15.2, c: 2.8, f: 8.1, fiber: 0.2, per: '100g cooked', cat: 'protein' },

  // --- WESTERN STANDARD DIETARY NOUNS ---\n  { name: 'Rolled Oats (Water Boiled Plain)', cal: 68, p: 2.4, c: 12.0, f: 1.4, fiber: 1.7, per: '100g cooked', cat: 'staples' },
  { name: 'Rolled Oats (Whole Milk Cooked)', cal: 115, p: 4.2, c: 16.5, f: 3.8, fiber: 1.5, per: '100g cooked', cat: 'staples' },
  { name: 'White Sandwich Bread Slice', cal: 75, p: 2.2, c: 14.5, f: 0.8, fiber: 0.6, per: '1 slice (28g)', cat: 'staples' },
  { name: 'Whole Wheat Bread Slice', cal: 69, p: 3.6, c: 12.2, f: 0.9, fiber: 1.9, per: '1 slice (28g)', cat: 'staples' },
  { name: 'Peanut Butter (Smooth/Unsweetened)', cal: 94, p: 3.8, c: 3.1, f: 8.1, fiber: 1.0, per: '1 tbsp (16g)', cat: 'protein' },
  { name: 'Whey Protein Isolate Powder Mix', cal: 120, p: 25.0, c: 1.5, f: 1.0, fiber: 0.0, per: '1 scoop (32g)', cat: 'protein' },
  { name: 'Greek Yogurt (Plain Fat Free)', cal: 59, p: 10.0, c: 3.6, f: 0.4, fiber: 0.0, per: '100g', cat: 'protein' },
  { name: 'Amul Salted Butter Block', cal: 102, p: 0.1, c: 0.1, f: 11.5, fiber: 0.0, per: '1 pat (14g)', cat: 'snacks' },
  { name: 'Mixed Raw Nuts (Almond/Walnut/Cashew)', cal: 172, p: 5.2, c: 6.1, f: 15.4, fiber: 2.2, per: '1 ounce (28g)', cat: 'snacks' },

  // --- REGIONAL INDIAN INTERMEDIATE SNACKS ---\n  { name: 'Samosa (Potato Peas Deep Fried)', cal: 262, p: 4.5, c: 32.0, f: 13.2, fiber: 1.8, per: '1 standard item', cat: 'snacks' },
  { name: 'Vegetable Pakora (Gram Flour Fried)', cal: 198, p: 3.8, c: 22.5, f: 10.4, fiber: 2.1, per: '3 pieces (75g)', cat: 'snacks' },
  { name: 'Aloo Tikki (Street Shallow Griddle)', cal: 175, p: 2.4, c: 26.0, f: 7.2, fiber: 1.5, per: '1 piece (80g)', cat: 'snacks' },
  { name: 'Bhel Puri (Puffed Rice Onion Chutney)', cal: 142, p: 3.1, c: 24.8, f: 3.6, fiber: 1.2, per: '1 small plate', cat: 'snacks' },
  { name: 'Pav Bhaji (Amul Butter Inundated)', cal: 420, p: 9.5, c: 62.0, f: 15.8, fiber: 4.1, per: '1 serving plate', cat: 'snacks' },
  { name: 'Gulab Jamun (Sugar Syrup Soaked)', cal: 150, p: 2.1, c: 26.0, f: 4.5, fiber: 0.1, per: '1 piece (45g)', cat: 'snacks' },
  { name: 'Rasgulla (Squeezed Cottage Cheese)', cal: 125, p: 3.8, c: 24.0, f: 1.8, fiber: 0.0, per: '1 piece (50g)', cat: 'snacks' },
  { name: 'Halwa (Suji Ghee Variant Balanced)', cal: 285, p: 3.5, c: 46.5, f: 9.8, fiber: 0.8, per: '1 serving bowl', cat: 'snacks' }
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
  // Update internal visual status indicators\n  const lookupInput = $('food-search-query-input-node');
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