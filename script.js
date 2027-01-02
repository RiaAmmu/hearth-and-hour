    const STORAGE_KEY = 'bora_and_seine_state_v1';
    const OLD_STORAGE_KEY = 'hearth_and_hour_state_v1';
    // One-time copy of data saved under the old name (the old entry stays as a backup)
    try {
      const old = localStorage.getItem(OLD_STORAGE_KEY);
      if (old && !localStorage.getItem(STORAGE_KEY)) localStorage.setItem(STORAGE_KEY, old);
    } catch (_err) {}

    const THEME_GREETINGS = {
      'early-morning': [
        'Soft Dawn, Ria ♡',
        'Joeun saebyeogieyo, Ria ♡',
        'Douce aube, Ria ♡',
      ],
      morning: [
        'Good Morning, Ria ☀️',
        'Joeun achimieyo, Ria ☀️',
        'Bonjour, Ria ☀️',
      ],
      afternoon: [
        'Good Afternoon, Ria 🌤️',
        'Annyeonghaseyo, Ria 🌤️',
        'Bon après-midi, Ria 🌤️',
      ],
      evening: [
        'Golden Evening, Ria 🌇',
        'Joeun jeonyeogieyo, Ria 🌇',
        'Bonsoir, Ria 🌇',
      ],
      night: [
        'Quiet Night, Ria 🌙',
        'Jal jayo, Ria 🌙',
        'Bonne nuit, Ria 🌙',
      ],
    };

    const SESSION_GREETING_LANG_INDEX = Math.floor(Math.random() * 3);

    function getGreetingForTheme(theme) {
      const list = THEME_GREETINGS[theme] || ['Welcome, Ria ♡'];
      return list[SESSION_GREETING_LANG_INDEX % list.length] || list[0];
    }

    const DEFAULT_STATE = {
      theme: null,
      autoSyncBackground: true,
      overlayOpacity: 25,
      mediaUrls: {
        backgrounds: {},
        videos: {},
      },
      todayMeta: {
        mood: 'Calm',
        energy: 4,
        intention: '',
        gratitude: '',
      },
      priorities: [
        { id: 'p1', text: 'Finish morning sanctuary plan', done: false },
        { id: 'p2', text: 'Review monthly wealth goals', done: false },
        { id: 'p3', text: 'Take a 20-minute garden walk', done: false },
      ],
      scratchpad: '',
      schedule: [
        { id: 's1', time: '08:00', title: 'Morning stretch & tea' },
        { id: 's2', time: '12:30', title: 'Lunch break with BT21 vibe' },
        { id: 's3', time: '21:30', title: 'Wind down & reading' },
      ],
      tasks: [
        { id: 't1', title: 'Map 5 BT21 backgrounds in Settings', project: 'Bora & Seine', priority: 'high', done: false },
        { id: 't2', title: 'Log grocery & coffee receipts', project: 'Wealth', priority: 'medium', done: false },
      ],
      habits: [
        { id: 'h1', name: 'Hydrate 2L water', days: [true, true, false, true, true, false, true], log: {} },
        { id: 'h2', name: '15m movement', days: [true, false, true, true, false, true, false], log: {} },
        { id: 'h3', name: 'Take Vitamins', days: [true, true, true, false, true, true, false], log: {} },
        { id: 'h4', name: 'Read 10 Pages', days: [false, true, true, true, false, true, false], log: {} },
        { id: 'h5', name: 'Evening gratitude note', days: [true, true, true, false, true, true, false], log: {} },
      ],
      habitStartDate: null,
      trackers: {
        hydrationGlasses: 0,
        hydrationGoal: 8,
        sleepLogs: [
          { id: 'sl1', date: new Date().toISOString().slice(0, 10), hours: 7.5, quality: 'Restful' },
        ],
        checkins: {},
      },
      gym: {
        vitals: { restingHr: 64, bloodPressure: '118/76', spo2: 98, readiness: 8, updatedAt: new Date().toISOString().slice(0, 10) },
        weights: [{ id: 'w1', date: new Date().toISOString().slice(0, 10), kg: 64.5, note: 'Baseline' }],
        sessions: [
          { id: 'g1', date: new Date().toISOString().slice(0, 10), exercise: 'Goblet Squat', sets: 3, reps: 12, weight: 16 },
          { id: 'g2', date: new Date().toISOString().slice(0, 10), exercise: 'Seated Cable Row', sets: 3, reps: 12, weight: 25 },
        ],
        videoUrls: { dura: '', zumba2: '' },
      },
      periodTracker: {
        year: new Date().getFullYear(),
        entries: {},
        cycleLengths: {},
        notes: {},
        vitaminTakenByDate: {},
      },
      kitchen: {
        meals: [
          { id: 'm1', slot: 'Breakfast', name: 'Masala oats & boiled eggs', done: false },
          { id: 'm2', slot: 'Lunch', name: 'Dal, brown rice & cucumber salad', done: false },
          { id: 'm3', slot: 'Dinner', name: 'Grilled paneer wrap & soup', done: false },
        ],
        groceries: [
          { id: 'gr1', name: 'Greek yogurt / curd', done: false },
          { id: 'gr2', name: 'Rolled oats', done: false },
          { id: 'gr3', name: 'Spinach & tomatoes', done: false },
        ],
        recipes: [
          {
            id: 'rc1',
            title: 'Cozy Masala Oats',
            time: '10m',
            tag: 'Breakfast',
            ingredients: ['1 cup rolled oats', '2 cups water', 'Chopped tomatoes, peas & turmeric', 'Salt & roasted cumin'],
            steps: 'Sauté veggies briefly, add water and spices, simmer oats for 4–5 minutes until creamy, and top with coriander.',
          },
        ],
      },
      inventory: [
        { id: 'inv1', name: 'Basmati Rice', category: 'Pantry', qty: 5, unit: 'kg', minQty: 2, note: 'Kitchen bin' },
        { id: 'inv2', name: 'Black Gel Pens', category: 'Stationery', qty: 4, unit: 'pcs', minQty: 2, note: 'Desk drawer' },
        { id: 'inv3', name: 'SPF 50 Sunscreen', category: 'Skin Care', qty: 1, unit: 'tube', minQty: 1, note: 'Vanity' },
        { id: 'inv4', name: 'Lip Tint', category: 'Cosmetics', qty: 2, unit: 'pcs', minQty: 1, note: 'Pouch' },
        { id: 'inv5', name: 'Laundry Detergent Pods', category: 'Detergents & Cleaning', qty: 18, unit: 'pods', minQty: 8, note: 'Utility shelf' },
      ],
      money: {
        currency: '₹',
        monthKey: new Date().toISOString().slice(0, 7),
        monthlyIncome: 0,
        bills: [],
        spending: [],
      },
      wealth360: {
        accounts: [
          { id: 'wa1', name: 'Primary Salary Account', type: 'Savings Bank', institution: 'HSBC Bank', balance: 0, updatedAt: '2026-12-28', notes: 'Salary & monthly bills' },
          { id: 'wa2', name: 'Daily Spend Account', type: 'Savings Bank', institution: 'Federal Bank - Jupiter', balance: 0, updatedAt: '2026-12-28', notes: 'UPI / everyday expenses' },
          { id: 'wa3', name: 'Emergency Cash', type: 'Savings Bank', institution: 'DCB Bank - Niyo', balance: 0, updatedAt: '2026-12-28', notes: 'Physical cash reserve' },
          { id: 'wa4', name: 'UPI Lite / Wallet', type: 'Wallet', institution: 'Scapia / Tata Neu / BHIM', balance: 0, updatedAt: '2026-12-28', notes: 'Small quick spends' },
          { id: 'wa5', name: 'FD - Savings', type: 'FD/Liquid', institution: 'Ujjivan Small Finance Bank', balance: 0, updatedAt: '2026-12-28', notes: '' },
          { id: 'wa6', name: 'FD - Savings', type: 'FD/Liquid', institution: 'Unity Small Finance Bank', balance: 0, updatedAt: '2026-12-28', notes: '' },
          { id: 'wa7', name: 'Scheme - Savings', type: 'Savings Bank', institution: 'Post Office Savings Bank', balance: 0, updatedAt: '2026-12-28', notes: '' },
          { id: 'wa8', name: 'PPF - Savings', type: 'Savings Bank', institution: 'SBI', balance: 0, updatedAt: '2026-12-28', notes: '' },
          { id: 'wa9', name: 'Old Salary Account', type: 'Checking', institution: 'DBS', balance: 0, updatedAt: '2026-12-28', notes: '' },
        ],
        creditCards: [
          { id: 'wc1', name: 'HPCL BobCard Rupay', issuer: 'BOBCARD', limit: 100000, balance: 0, dueDate: '2027-01-05', status: 'Active' },
          { id: 'wc2', name: 'Axis MyZone Rupay', issuer: 'AXIS', limit: 0, balance: 844.21, dueDate: '2026-12-31', status: 'Active' },
          { id: 'wc3', name: 'Axis Neo Rupay', issuer: 'AXIS', limit: 136000, balance: 672.01, dueDate: '2027-01-11', status: 'Active' },
          { id: 'wc4', name: 'Axis Indigo Rupay', issuer: 'AXIS', limit: 0, balance: 0, dueDate: '2026-12-31', status: 'Active' },
          { id: 'wc5', name: 'ICICI Amazon Pay VISA', issuer: 'ICICI', limitGroup: 'ICICI', limit: 70000, balance: 439, dueDate: '2026-12-31', status: 'Active' },
          { id: 'wc6', name: 'ICICI Coral Rupay', issuer: 'ICICI', limitGroup: 'ICICI', limit: 70000, balance: 0, dueDate: '2026-12-31', status: 'Active' },
          { id: 'wc7', name: 'UNI Rupay', issuer: 'YES BANK', limitGroup: 'UNI', limit: 85000, balance: 0, dueDate: '2027-01-14', status: 'Active' },
          { id: 'wc8', name: 'UNI Master Card', issuer: 'YES BANK', limitGroup: 'UNI', limit: 85000, balance: 0, dueDate: '2027-01-15', status: 'Active' },
          { id: 'wc9', name: 'CSB Edge Rupay', issuer: 'FEDERAL BANK', limit: 150000, balance: 1782.08, dueDate: '2026-12-31', status: 'Active' },
          { id: 'wc10', name: 'Onecard VISA', issuer: 'BOBCARD', limit: 150000, balance: 191, dueDate: '2027-01-08', status: 'Active' },
          { id: 'wc11', name: 'Scapia Rupay', issuer: 'FEDERAL BANK', limitGroup: 'Scapia', limit: 0, balance: 0, dueDate: '', status: 'Active' },
          { id: 'wc12', name: 'Scapia VISA', issuer: 'FEDERAL BANK', limitGroup: 'Scapia', limit: 0, balance: 0, dueDate: '', status: 'Active' },
        ],
        investments: [
          { id: 'wi1', name: 'DSP Multi Asset Allocation Fund', assetClass: 'Mutual Fund', platform: 'FundsIndia Wealth', invested: 49998, currentValue: 49509.99, notes: 'Long-term core' },
          { id: 'wi2', name: 'Nippon India Growth Mid Cap Fund', assetClass: 'Mutual Fund', platform: 'FundsIndia Wealth', invested: 69995, currentValue: 67327.27, notes: 'Long-term core' },
          { id: 'wi3', name: 'Jio Platforms', assetClass: 'Stocks', platform: 'Groww', invested: 13428, currentValue: 16297.20, notes: 'Long-term core' },
          { id: 'wi4', name: 'Zensar Technologies', assetClass: 'Stocks', platform: 'Groww', invested: 42900, currentValue: 41501.25, notes: 'Long-term core' },
          { id: 'wi5', name: 'EPF / PPF', assetClass: 'Retirement', platform: 'EPFO / Bank', invested: 0, currentValue: 0, notes: 'Tax-saving' },
          { id: 'wi6', name: 'Sovereign Gold / ETF', assetClass: 'Gold', platform: 'Broker', invested: 0, currentValue: 0, notes: 'Hedge' },
          { id: 'wi7', name: 'Fixed Deposit', assetClass: 'FD', platform: 'Bank', invested: 0, currentValue: 0, notes: 'Safe yield' },
          { id: 'wi8', name: 'MacBook', assetClass: 'Physical Asset', platform: 'Personal', invested: 220000, currentValue: 220000, notes: 'Purchased from earnings' },
          { id: 'wi9', name: '1gm Gold Coin', assetClass: 'Gold', platform: 'Personal', invested: 8000, currentValue: 8000, notes: 'Purchased from earnings' },
          { id: 'wi10', name: 'Scooty', assetClass: 'Physical Asset', platform: 'Personal', invested: 110000, currentValue: 110000, notes: 'Purchased from earnings' },
        ],
        savings: [
          { id: 'ws1', goal: 'Emergency Fund (6 mo)', target: 150000, saved: 100000, targetDate: '2027-06-30', account: 'Primary Savings' },
          { id: 'ws2', goal: 'Travel Fund', target: 50000, saved: 0, targetDate: '2027-05-01', account: 'Savings Pot' },
          { id: 'ws3', goal: 'Festive / Gifting', target: 25000, saved: 0, targetDate: '2027-10-31', account: 'Savings Pot' },
        ],
        income: [
          { id: 'win1', date: '2027-01-01', source: 'Monthly Salary', category: 'Salary', amount: 52597, account: 'Primary Salary Account', recurring: 'Yes' },
          { id: 'win2', date: '2027-01-01', source: 'Mobile & Internet Allowance', category: 'Allowance', amount: 0, account: 'Primary Salary Account', recurring: 'Yes' },
          { id: 'win3', date: '2027-01-01', source: 'Food Coupon', category: 'Allowance', amount: 2200, account: 'Pluxxe Card', recurring: 'Yes' },
          { id: 'win4', date: '2026-12-15', source: 'Interest / Dividend', category: 'Passive', amount: 0, account: 'Primary Salary Account', recurring: 'No' },
        ],
        bills: [
          { id: 'wb1', name: 'Rent', category: 'Housing', amount: 10500, dueDate: '2027-01-01', status: 'Due', autoPay: 'No' },
          { id: 'wb2', name: 'Electricity', category: 'Utilities', amount: 0, dueDate: '2027-01-10', status: 'Due', autoPay: 'No' },
          { id: 'wb3', name: 'Mobile & Internet', category: 'Utilities', amount: 0, dueDate: '2027-01-05', status: 'Due', autoPay: 'Yes' },
          { id: 'wb4', name: 'Cloud/App Subscriptions', category: 'Subscriptions', amount: 0, dueDate: '2027-01-12', status: 'Due', autoPay: 'Yes' },
          { id: 'wb5', name: 'Savings', category: 'Savings', amount: 30000, dueDate: '', status: 'Due', autoPay: 'No' },
        ],
        spends: [
          { id: 'wsp1', date: '2026-12-28', desc: 'Groceries & veggies', category: 'Food', amount: 0, method: 'UPI/Debit', notes: '' },
          { id: 'wsp2', date: '2026-12-28', desc: 'Metro / Auto', category: 'Getting around', amount: 0, method: 'UPI/Wallet', notes: '' },
        ],
      },
      calendar: {
        mode: 'week',
        anchorDate: new Date().toISOString().slice(0, 10),
        events: [],
      },
      books: [
        { id: 'b1', title: 'Atomic Habits — James Clear', done: false },
      ],
      journal: [
        { id: 'j1', date: new Date().toLocaleDateString(), text: 'Started using Bora & Seine to keep routines calm and visual.' },
      ],
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_STATE);
        const parsed = JSON.parse(raw);
        return {
          ...structuredClone(DEFAULT_STATE),
          ...parsed,
          mediaUrls: {
            backgrounds: { ...(parsed.mediaUrls?.backgrounds || {}) },
            videos: { ...(parsed.mediaUrls?.videos || {}) },
          },
          trackers: { ...structuredClone(DEFAULT_STATE.trackers), ...(parsed.trackers || {}), checkins: { ...structuredClone(DEFAULT_STATE.trackers.checkins), ...((parsed.trackers && parsed.trackers.checkins) || {}) } },
          gym: { ...structuredClone(DEFAULT_STATE.gym), ...(parsed.gym || {}), vitals: { ...structuredClone(DEFAULT_STATE.gym.vitals), ...((parsed.gym && parsed.gym.vitals) || {}) }, weights: Array.isArray(parsed.gym?.weights) ? parsed.gym.weights : structuredClone(DEFAULT_STATE.gym.weights) },
          periodTracker: {
            year: parsed.periodTracker?.year || new Date().getFullYear(),
            entries: parsed.periodTracker?.entries || {},
            cycleLengths: parsed.periodTracker?.cycleLengths || {},
            notes: parsed.periodTracker?.notes || {},
            vitaminTakenByDate: parsed.periodTracker?.vitaminTakenByDate || {},
          },
          kitchen: { ...structuredClone(DEFAULT_STATE.kitchen), ...(parsed.kitchen || {}), recipes: Array.isArray(parsed.kitchen?.recipes) ? parsed.kitchen.recipes : structuredClone(DEFAULT_STATE.kitchen.recipes) },
          inventory: Array.isArray(parsed.inventory) ? parsed.inventory : structuredClone(DEFAULT_STATE.inventory),
          money: { ...structuredClone(DEFAULT_STATE.money), ...(parsed.money || {}) },
          calendar: {
            ...structuredClone(DEFAULT_STATE.calendar),
            ...(parsed.calendar || {}),
            events: Array.isArray(parsed.calendar?.events) ? parsed.calendar.events : [],
          },
          wealth360: {
            ...structuredClone(DEFAULT_STATE.wealth360),
            ...(parsed.wealth360 || {}),
            bills: Array.isArray(parsed.wealth360?.bills)
              ? parsed.wealth360.bills
              : (Array.isArray(parsed.money?.bills) ? parsed.money.bills.map((b) => ({ id: b.id, name: b.name, category: 'Fixed', amount: Number(b.amount) || 0, dueDate: b.due || '', status: b.paid ? 'Paid' : 'Due', autoPay: 'No' })) : []),
            spends: Array.isArray(parsed.wealth360?.spends)
              ? parsed.wealth360.spends
              : (Array.isArray(parsed.money?.spending) ? parsed.money.spending.map((s) => ({ id: s.id, date: s.date || toIsoDate(new Date()), desc: s.desc, category: s.category || 'Other', amount: Number(s.amount) || 0, method: 'UPI', notes: '' })) : []),
          },
        };
      } catch (_err) {
        return structuredClone(DEFAULT_STATE);
      }
    }

    let state = loadState();
    let currentTaskFilter = 'all';
    let focusMode = false;
    let calendarTagFilter = 'all';
    let draggedEventId = null;
    let recipeModalMode = null;
    let editingRecipeId = null;
    let activeInventoryCategory = 'All';
    let openInventoryDrawer = 'Pantry';
    let inventoryLowOnly = false;

    const CAL_HOURS = ['07','08','09','10','11','12','13','14','15','16','17','18','19','20','21'];
    const CAL_TAG_DEFAULTS = {
      work: { label: 'Imp Work', emoji: '💼', cls: 'cal-tag-work' },
      holiday: { label: 'Holiday', emoji: '🎉', cls: 'cal-tag-holiday' },
      special: { label: 'Special Event', emoji: '✨', cls: 'cal-tag-special' },
      leave: { label: 'Leave', emoji: '🌿', cls: 'cal-tag-leave' },
      personal: { label: 'Personal', emoji: '♡', cls: 'cal-tag-personal' },
    };

    function getAllCalendarTags() {
      const custom = Array.isArray(state.calendar?.customTags) ? state.calendar.customTags : [];
      const merged = { ...CAL_TAG_DEFAULTS };
      custom.forEach((ct) => {
        if (ct && ct.key) merged[ct.key] = ct;
      });
      return merged;
    }

    function toggleCustomTagForm(forceState) {
      const form = document.getElementById('custom-tag-form');
      if (!form) return;
      const show = typeof forceState === 'boolean' ? forceState : form.classList.contains('hidden');
      form.classList.toggle('hidden', !show);
      form.classList.toggle('flex', show);
      if (show) document.getElementById('custom-tag-label')?.focus();
    }

    function addCustomCalendarTag() {
      const labelEl = document.getElementById('custom-tag-label');
      const emojiEl = document.getElementById('custom-tag-emoji');
      const colorEl = document.getElementById('custom-tag-color');
      const label = (labelEl?.value || '').trim();
      if (!label) return showToast('Enter a name for the custom event type');
      const emoji = (emojiEl?.value || '').trim() || '🏷️';
      const color = colorEl?.value || '#9b5de5';
      const key = `custom_${label.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${Date.now().toString(36).slice(-3)}`;

      if (!state.calendar) state.calendar = { mode: 'week', anchorDate: toIsoDate(new Date()), events: [], customTags: [] };
      if (!Array.isArray(state.calendar.customTags)) state.calendar.customTags = [];
      state.calendar.customTags.push({ key, label, emoji, color });

      if (labelEl) labelEl.value = '';
      toggleCustomTagForm(false);
      saveState();
      renderCalendarTagUI();
      const selectEl = document.getElementById('cal-tag');
      if (selectEl) { selectEl.value = key; syncEmojiWithTag(key); }
      showToast(`Added "${emoji} ${label}" event type`);
    }

    function deleteCustomCalendarTag(key, evt) {
      evt?.stopPropagation();
      if (!Array.isArray(state.calendar?.customTags)) return;
      state.calendar.customTags = state.calendar.customTags.filter((ct) => ct.key !== key);
      if (calendarTagFilter === key) calendarTagFilter = 'all';
      saveState();
      renderCalendarTagUI();
      renderCalendar();
      showToast('Custom event type removed');
    }

    function renderCalendarTagUI() {
      const allTags = getAllCalendarTags();
      const customTags = Array.isArray(state.calendar?.customTags) ? state.calendar.customTags : [];

      const pillsEl = document.getElementById('cal-filter-pills');
      if (pillsEl) {
        const defaultKeys = ['holiday', 'special', 'leave', 'work', 'personal'];
        const allBtn = `<button type="button" onclick="setCalendarTagFilter('all')" data-cal-filter="all" class="cal-filter-btn ${calendarTagFilter === 'all' ? 'accent-btn' : 'border border-[var(--glass-border)]'} px-2.5 py-1 rounded-full font-semibold">All</button>`;
        const defBtns = defaultKeys.map((k) => {
          const t = allTags[k];
          const active = calendarTagFilter === k;
          return `<button type="button" onclick="setCalendarTagFilter('${k}')" data-cal-filter="${k}" class="cal-filter-btn ${active ? 'accent-btn font-semibold' : 'border border-[var(--glass-border)] font-medium'} px-2.5 py-1 rounded-full">${escapeHtml(t.emoji)} ${escapeHtml(t.label)}</button>`;
        }).join('');
        const custBtns = customTags.map((ct) => {
          const active = calendarTagFilter === ct.key;
          return `<span class="inline-flex items-center gap-1 rounded-full ${active ? 'accent-btn font-semibold' : 'border border-[var(--glass-border)] font-medium'} pl-2.5 pr-1.5 py-1">
            <button type="button" onclick="setCalendarTagFilter('${ct.key}')" data-cal-filter="${ct.key}" class="cal-filter-btn">${escapeHtml(ct.emoji)} ${escapeHtml(ct.label)}</button>
            <button type="button" onclick="deleteCustomCalendarTag('${ct.key}', event)" title="Remove custom type" class="opacity-60 hover:opacity-100 text-[10px] leading-none">✕</button>
          </span>`;
        }).join('');
        pillsEl.innerHTML = allBtn + defBtns + custBtns;
      }

      const selectEl = document.getElementById('cal-tag');
      if (selectEl) {
        const prev = selectEl.value;
        selectEl.innerHTML = Object.entries(allTags).map(([k, t]) =>
          `<option value="${escapeHtml(k)}">${escapeHtml(t.emoji)} ${escapeHtml(t.label)}</option>`
        ).join('');
        if (allTags[prev]) selectEl.value = prev;
      }
    }

    function toIsoDate(d) {
      const date = d instanceof Date ? d : new Date(d);
      if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 10);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    function parseIsoDate(iso) {
      if (typeof iso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(iso)) {
        const [y, m, d] = iso.split('-').map(Number);
        const dt = new Date(y, m - 1, d);
        if (!Number.isNaN(dt.getTime())) return dt;
      }
      const fb = new Date(iso);
      return Number.isNaN(fb.getTime()) ? new Date() : fb;
    }

    function escapeHtml(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2400);
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        scheduleFirebasePush();
      } catch (_err) {
        showToast('Could not save to localStorage');
      }
    }

    /* FIREBASE CLOUD SYNC (AUTH + FIRESTORE) */
    let firebaseUser = null;
    let firebasePushTimer = null;

    function initFirebase() {
      const fb = window.__fb;
      if (!fb || !fb.auth) {
        setSyncStatus('Local', 'Firebase SDK loading…');
        return;
      }
      fb.onAuthStateChanged(fb.auth, (user) => {
        firebaseUser = user || null;
        updateFirebaseAuthUI();
        if (firebaseUser) syncPullFromFirebase(true);
      });
    }

    window.addEventListener('firebase-ready', () => {
      initFirebase();
    });

    function setSyncStatus(pill, text) {
      const pillEl = document.getElementById('firebase-status-pill');
      const textEl = document.getElementById('firebase-status-text');
      const sideText = document.getElementById('sidebar-sync-text');
      const sideDot = document.getElementById('sidebar-sync-dot');
      if (pillEl) pillEl.textContent = pill;
      if (textEl) textEl.textContent = text;
      if (sideText) sideText.textContent = pill === 'Synced' ? 'Cloud synced' : 'Auto-saved locally';
      if (sideDot) sideDot.className = `inline-block w-2 h-2 rounded-full ${pill === 'Synced' ? 'bg-emerald-400' : pill === 'Syncing' ? 'bg-amber-400' : 'bg-slate-400'}`;
    }

    function updateFirebaseAuthUI() {
      const outUi = document.getElementById('firebase-signed-out-ui');
      const inUi = document.getElementById('firebase-signed-in-ui');
      const emailEl = document.getElementById('firebase-user-email');
      if (firebaseUser) {
        outUi?.classList.add('hidden');
        inUi?.classList.remove('hidden');
        inUi?.classList.add('flex');
        if (emailEl) emailEl.textContent = firebaseUser.email || firebaseUser.displayName || 'Signed in';
        setSyncStatus('Synced', 'Connected to Firebase');
      } else {
        outUi?.classList.remove('hidden');
        inUi?.classList.add('hidden');
        inUi?.classList.remove('flex');
        setSyncStatus('Local', 'Sign in to sync across devices');
      }
    }

    async function signInWithFirebaseGoogle() {
      const fb = window.__fb;
      if (!fb) return showToast('Firebase not ready yet');
      try {
        const provider = new fb.GoogleAuthProvider();
        await fb.signInWithPopup(fb.auth, provider);
        showToast('Signed in with Google');
      } catch (err) {
        setSyncStatus('Local', err.message || 'Google sign-in failed');
        showToast(err.message || 'Google sign-in cancelled');
      }
    }

    async function signInWithFirebasePassword() {
      const fb = window.__fb;
      if (!fb) return showToast('Firebase not ready yet');
      const email = (document.getElementById('firebase-email-input')?.value || '').trim();
      const password = document.getElementById('firebase-password-input')?.value || '';
      if (!email || !password) return showToast('Enter both email and password');
      try {
        await fb.signInWithEmailAndPassword(fb.auth, email, password);
        showToast('Signed in to Firebase');
      } catch (err) {
        setSyncStatus('Local', err.message || 'Sign-in failed');
        showToast(err.message || 'Could not sign in');
      }
    }

    async function signUpWithFirebasePassword() {
      const fb = window.__fb;
      if (!fb) return showToast('Firebase not ready yet');
      const email = (document.getElementById('firebase-email-input')?.value || '').trim();
      const password = document.getElementById('firebase-password-input')?.value || '';
      if (!email || !password || password.length < 6) return showToast('Valid email & 6+ char password required');
      try {
        await fb.createUserWithEmailAndPassword(fb.auth, email, password);
        showToast('Account created & signed in');
      } catch (err) {
        setSyncStatus('Local', err.message || 'Sign-up failed');
        showToast(err.message || 'Could not create account');
      }
    }

    async function signOutFirebase() {
      const fb = window.__fb;
      if (!fb) return;
      await fb.signOut(fb.auth);
      firebaseUser = null;
      updateFirebaseAuthUI();
      showToast('Signed out');
    }

    function scheduleFirebasePush() {
      if (!window.__fb || !firebaseUser) return;
      clearTimeout(firebasePushTimer);
      setSyncStatus('Syncing', 'Pending cloud backup…');
      firebasePushTimer = setTimeout(() => syncPushToFirebase(true), 1200);
    }

    async function syncPushToFirebase(silent = false) {
      const fb = window.__fb;
      if (!fb || !firebaseUser) return;
      try {
        setSyncStatus('Syncing', 'Saving to Firestore…');
        const ref = fb.doc(fb.db, 'planner_snapshots', firebaseUser.uid);
        await fb.setDoc(ref, { state: JSON.parse(JSON.stringify(state)), updatedAt: new Date().toISOString() }, { merge: true });
        setSyncStatus('Synced', `Synced ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
        if (!silent) showToast('Pushed to Firebase');
      } catch (err) {
        setSyncStatus('Local', err.message || 'Push failed');
        if (!silent) showToast('Cloud push failed');
      }
    }

    async function syncPullFromFirebase(silent = false) {
      const fb = window.__fb;
      if (!fb || !firebaseUser) return;
      try {
        const ref = fb.doc(fb.db, 'planner_snapshots', firebaseUser.uid);
        const snap = await fb.getDoc(ref);
        if (snap.exists() && snap.data()?.state) {
          state = { ...structuredClone(DEFAULT_STATE), ...snap.data().state };
          seedIndianFestivalsToCalendar();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          renderAll();
          await openIndexedDb();
          await hydrateBackgroundUrls();
          await hydrateVideoGuides();
          setSyncStatus('Synced', `Pulled ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
          if (!silent) showToast('Synced from Firebase');
        } else {
          setSyncStatus('Synced', 'Ready — push to save snapshot');
        }
      } catch (err) {
        setSyncStatus('Local', err.message || 'Pull failed');
        if (!silent) showToast('Cloud pull failed');
      }
    }

    /* FIREBASE STORAGE MEDIA HELPERS (BACKGROUNDS & EXERCISE VIDEOS) */
    function ensureMediaUrls() {
      if (!state.mediaUrls) state.mediaUrls = { backgrounds: {}, videos: {} };
      if (!state.mediaUrls.backgrounds) state.mediaUrls.backgrounds = {};
      if (!state.mediaUrls.videos) state.mediaUrls.videos = {};
      return state.mediaUrls;
    }

    async function uploadMediaToStorage(category, slot, file) {
      const url = (state.gsheetUrl || document.getElementById('gsheet-url-input')?.value || '').trim();
      const token = (state.gsheetToken || document.getElementById('gsheet-token-input')?.value || '').trim();
      if (!url || !file) return null;

      try {
        const base64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const res = String(reader.result || '');
            const commaIdx = res.indexOf(',');
            resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
          };
          reader.onerror = () => reject(new Error('File read failed'));
          reader.readAsDataURL(file);
        });

        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            type: 'upload_media',
            token,
            category,
            slot,
            mimeType: file.type || 'application/octet-stream',
            base64,
          }),
        });
        const data = await resp.json();
        if (data && data.ok && data.url) {
          const media = ensureMediaUrls();
          media[category][slot] = data.url;
          saveState();
          return data.url;
        }
        console.warn('Google Drive upload error:', data);
        return null;
      } catch (err) {
        console.warn('Google Drive upload skipped:', err);
        return null;
      }
    }

    async function deleteMediaFromStorage(category, slot) {
      const media = ensureMediaUrls();
      if (media[category] && media[category][slot]) {
        delete media[category][slot];
        saveState();
      }
    }

    async function deleteMediaFromStorage(category, slot) {
      const media = ensureMediaUrls();
      if (media[category] && media[category][slot]) {
        delete media[category][slot];
        saveState();
      }
      const fb = window.__fb;
      if (!fb || !fb.storage || !firebaseUser) return;
      try {
        const storageRef = fb.ref(fb.storage, `users/${firebaseUser.uid}/${category}/${slot}`);
        await fb.deleteObject(storageRef);
      } catch (_err) {
        // Ignore if file was not in Storage yet
      }
    }

    /* THEME & INDEXEDDB */
    const BG_DB_NAME = 'bora_and_seine_bg_db';
    const OLD_BG_DB_NAME = 'hearth_and_hour_bg_db';
    const BG_MIGRATED_FLAG = 'bora_and_seine_bg_migrated';
    const BG_STORE_NAME = 'backgrounds';
    const TIME_SLOTS = [
      { key: 'early-morning', label: 'Early Morning', hours: '4:00 AM – 6:59 AM', emoji: '🌸' },
      { key: 'morning', label: 'Morning', hours: '7:00 AM – 11:59 AM', emoji: '☀️' },
      { key: 'afternoon', label: 'Afternoon', hours: '12:00 PM – 4:59 PM', emoji: '🌤️' },
      { key: 'evening', label: 'Evening', hours: '5:00 PM – 7:59 PM', emoji: '🌇' },
      { key: 'night', label: 'Night', hours: '8:00 PM – 3:59 AM', emoji: '🌙' },
    ];
    // Festival backgrounds: file name (without extension), festival key and time slots
    const ALL_DAY = ['early-morning', 'morning', 'afternoon', 'evening', 'night'];
    const DAYTIME = ['early-morning', 'morning', 'afternoon'];
    const FEST_SLOTS = [
      ['newYear', 'newyear', 'New Year', ['evening', 'night', 'early-morning']],
      ['christmasDay', 'christmas', 'Christmas (day)', DAYTIME],
      ['christmasEvening', 'christmas', 'Christmas (evening)', ['evening', 'night']],
      ['Diwali', 'diwali', 'Diwali', ['evening', 'night']],
      ['holi', 'holi', 'Holi', DAYTIME],
      ['lunarNewYear', 'lunarnewyear', 'Lunar New Year', ['morning', 'evening', 'night']],
      ['chuseok', 'chuseok', 'Chuseok', ['evening', 'night']],
      ['IndependanceDay', 'independence', 'Independence Days', DAYTIME],
      ['dasara', 'dussehra', 'Dasara', ['afternoon', 'evening']],
      ['krishnaAshtami', 'janmashtami', 'Krishna Janmashtami', ['evening', 'night']],
      ['ganeshPooja', 'ganesh', 'Ganesh Chaturthi', ['morning', 'afternoon', 'evening']],
      ['birthday', 'birthday', 'Birthday', ALL_DAY],
    ].map(([file, fest, label, times]) => ({ key: `fest-${file}`, file, fest, label, times, emoji: '🎉', hours: times.join(', ') }));
    const ALL_BG_SLOTS = () => [...TIME_SLOTS, ...FEST_SLOTS];
    let previewBgSlot = null;

    // The festival image for this time slot, if one is due and uploaded
    function festivalBgKey(theme) {
      if (previewBgSlot) return previewBgSlot;
      const now = new Date();
      // After midnight the previous evening's festival continues (except on 1 January)
      if (now.getHours() < 4 && !(now.getMonth() === 0 && now.getDate() === 1)) now.setDate(now.getDate() - 1);
      const today = detectTodaysFestival(now);
      if (!today) return null;
      let fest = today.key;
      if (fest === 'samil' || /independence|liberation/i.test(today.title || '')) fest = 'independence';
      const match = FEST_SLOTS.find((f) => f.fest === fest && f.times.includes(theme) && customBgUrls[f.key]);
      return match ? match.key : null;
    }

    function previewFestivalBg(slot) {
      previewBgSlot = slot;
      closeSettingsDrawer();
      applyBackgroundForTheme(document.body.getAttribute('data-theme') || 'afternoon');
      setTimeout(() => { previewBgSlot = null; applyBackgroundForTheme(document.body.getAttribute('data-theme') || 'afternoon'); }, 8000);
    }

    // Upload several images at once; each is matched to a slot by its file name
    async function handleBulkBackgroundUpload(event) {
      const files = Array.from(event.target.files || []);
      event.target.value = '';
      const skipped = [];
      let done = 0;
      for (const file of files) {
        const name = file.name.replace(/\.[^.]+$/, '').toLowerCase();
        const slot = ALL_BG_SLOTS().find((x) => (x.file || x.key).toLowerCase() === name);
        if (!slot) { skipped.push(file.name); continue; }
        await handleBackgroundUpload({ target: { files: [file], value: '' } }, slot.key, slot.label);
        done += 1;
      }
      showToast(`Added ${done} image(s)${skipped.length ? `; not matched: ${skipped.join(', ')}` : ''}`);
    }

    // Link the images already in the Drive folder to their slots, by file name
    async function loadBackgroundsFromDrive() {
      if (!state.gsheetUrl) { showToast('Save your Apps Script URL first'); return; }
      showToast('Reading your Drive folder…');
      try {
        const resp = await fetch(state.gsheetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type: 'list_backgrounds', token: state.gsheetToken || '' }),
        });
        const data = await resp.json();
        if (!data.ok || !Array.isArray(data.files)) { showToast(data.error || 'Update and redeploy your Apps Script'); return; }
        const media = ensureMediaUrls();
        let done = 0;
        for (const file of data.files) {
          const name = file.name.replace(/\.[^.]+$/, '').toLowerCase();
          const slot = ALL_BG_SLOTS().find((x) => (x.file || x.key).toLowerCase() === name);
          // Library and Theatre pictures are used by their own pages
          const roomKey = { librarybg: 'room-library-day', librarynight: 'room-library-night', theaterday: 'room-theatre-day', theaternight: 'room-theatre-night' }[name];
          if (roomKey) { media.backgrounds[roomKey] = file.url; done += 1; continue; }
          if (!slot) continue;
          media.backgrounds[slot.key] = file.url;
          await deleteBackgroundBlob(slot.key);
          done += 1;
        }
        saveState();
        await hydrateBackgroundUrls();
        showToast(`Loaded ${done} background(s) from Drive`);
      } catch (err) {
        console.warn('Drive load failed:', err);
        showToast('Could not read the Drive folder');
      }
    }

    let bgDb = null;
    let bgStorageMode = 'indexeddb';
    const customBgUrls = {};
    const memoryBgFallback = {};
    const localVideoObjectUrls = {};

    function detectTimeOfDay() {
      const h = new Date().getHours();
      if (h >= 4 && h < 7) return 'early-morning';
      if (h >= 7 && h < 12) return 'morning';
      if (h >= 12 && h < 17) return 'afternoon';
      if (h >= 17 && h < 20) return 'evening';
      return 'night';
    }

    function setTheme(theme, save = false) {
      document.body.setAttribute('data-theme', theme);
      document.getElementById('greeting-text').textContent = getGreetingForTheme(theme);
      document.querySelectorAll('.theme-pill').forEach((btn) => btn.classList.toggle('accent-btn', btn.dataset.themePill === theme));
      if (save) { state.theme = theme; state.autoSyncBackground = false; saveState(); }
      applyBackgroundForTheme(theme);
      updateAutoSyncUI();
    }

    // Copies files from the old database once. The old database stays as a backup.
    async function migrateOldBgDb(db) {
      if (localStorage.getItem(BG_MIGRATED_FLAG)) return;
      const records = await new Promise((resolve, reject) => {
        const req = indexedDB.open(OLD_BG_DB_NAME);
        let missing = false;
        // Abort so that visitors with no old database don't get an empty one created
        req.onupgradeneeded = () => { missing = true; req.transaction.abort(); };
        req.onerror = (e) => { e.preventDefault(); if (missing) resolve([]); else reject(req.error); };
        req.onsuccess = () => {
          const old = req.result;
          if (!old.objectStoreNames.contains(BG_STORE_NAME)) { old.close(); resolve([]); return; }
          const all = old.transaction(BG_STORE_NAME, 'readonly').objectStore(BG_STORE_NAME).getAll();
          all.onsuccess = () => { old.close(); resolve(all.result); };
          all.onerror = () => { old.close(); reject(all.error); };
        };
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction(BG_STORE_NAME, 'readwrite');
        const store = tx.objectStore(BG_STORE_NAME);
        records.forEach((record) => {
          const found = store.count(record.slot);
          // Never overwrite a newer file already saved under the new name
          found.onsuccess = () => { if (!found.result) store.put(record); };
        });
        tx.oncomplete = resolve;
        tx.onabort = () => reject(tx.error);
      });
      localStorage.setItem(BG_MIGRATED_FLAG, '1');
    }

    let bgDbPromise = null;
    function openIndexedDb() {
      if (bgDbPromise) return bgDbPromise;
      bgDbPromise = new Promise((resolve) => {
        if (!('indexedDB' in window)) { bgStorageMode = 'memory-fallback'; resolve(null); return; }
        try {
          const req = indexedDB.open(BG_DB_NAME, 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(BG_STORE_NAME)) db.createObjectStore(BG_STORE_NAME, { keyPath: 'slot' });
          };
          req.onsuccess = async (e) => {
            bgDb = e.target.result; bgStorageMode = 'indexeddb';
            try { await migrateOldBgDb(bgDb); } catch (err) { console.warn('Old file copy failed, will retry next load:', err); }
            resolve(bgDb);
          };
          req.onerror = () => { bgStorageMode = 'memory-fallback'; resolve(null); };
        } catch (_err) { bgStorageMode = 'memory-fallback'; resolve(null); }
      });
      return bgDbPromise;
    }

    function saveBackgroundBlob(slot, blob, name = '') {
      memoryBgFallback[slot] = blob;
      if (!bgDb) return Promise.resolve(false);
      return new Promise((resolve) => {
        try {
          const tx = bgDb.transaction(BG_STORE_NAME, 'readwrite');
          const req = tx.objectStore(BG_STORE_NAME).put({ slot, blob, name, updatedAt: Date.now() });
          req.onsuccess = () => resolve(true);
          req.onerror = () => resolve(false);
        } catch (_err) { resolve(false); }
      });
    }

    function getBackgroundBlobFromDb(slot) {
      if (memoryBgFallback[slot]) return Promise.resolve(memoryBgFallback[slot]);
      if (!bgDb) return Promise.resolve(null);
      return new Promise((resolve) => {
        try {
          const tx = bgDb.transaction(BG_STORE_NAME, 'readonly');
          const req = tx.objectStore(BG_STORE_NAME).get(slot);
          req.onsuccess = () => resolve(req.result?.blob || null);
          req.onerror = () => resolve(null);
        } catch (_err) { resolve(null); }
      });
    }

    function deleteBackgroundBlob(slot) {
      delete memoryBgFallback[slot];
      if (!bgDb) return Promise.resolve();
      return new Promise((resolve) => {
        try {
          const tx = bgDb.transaction(BG_STORE_NAME, 'readwrite');
          const req = tx.objectStore(BG_STORE_NAME).delete(slot);
          req.onsuccess = () => resolve();
          req.onerror = () => resolve();
        } catch (_err) { resolve(); }
      });
    }

    async function hydrateBackgroundUrls() {
      const media = ensureMediaUrls();
      for (const s of ALL_BG_SLOTS()) {
        if (customBgUrls[s.key] && customBgUrls[s.key].startsWith('blob:')) {
          URL.revokeObjectURL(customBgUrls[s.key]);
        }
        delete customBgUrls[s.key];
        const blob = await getBackgroundBlobFromDb(s.key);
        if (blob) {
          customBgUrls[s.key] = URL.createObjectURL(blob);
        } else if (media.backgrounds[s.key]) {
          customBgUrls[s.key] = media.backgrounds[s.key];
        }
      }
      applyBackgroundForTheme(document.body.getAttribute('data-theme') || 'afternoon');
      renderBackgroundSlots();
      updateStorageBadge();
    }

    function applyBackgroundForTheme(theme) {
      const layer = document.getElementById('custom-bg-layer');
      let url = customBgUrls[festivalBgKey(theme)] || customBgUrls[theme];
      // Ask Drive for the original size rather than a scaled copy
      if (url && url.startsWith('https://lh3.googleusercontent.com/d/') && !url.includes('=')) url += '=s0';
      if (url) { layer.style.backgroundImage = `url("${url}")`; document.body.classList.add('has-custom-bg'); }
      else { layer.style.backgroundImage = ''; document.body.classList.remove('has-custom-bg'); }
    }

    function updateOverlayOpacity(value) {
      const num = Math.max(0, Math.min(65, Number(value) || 0));
      state.overlayOpacity = num;
      document.documentElement.style.setProperty('--overlay-opacity', (num / 100).toFixed(2));
      const label = document.getElementById('overlay-opacity-label');
      if (label) label.textContent = `${num}%`;
      saveState();
    }

    function updateStorageBadge() {
      const badge = document.getElementById('storage-status-badge');
      if (badge) badge.textContent = bgStorageMode === 'indexeddb' ? `IndexedDB Ready • ${Object.keys(customBgUrls).length}/${ALL_BG_SLOTS().length} uploaded` : `Session Fallback • ${Object.keys(customBgUrls).length}/${ALL_BG_SLOTS().length} uploaded`;
    }

    function updateAutoSyncUI() {
      const enabled = state.autoSyncBackground !== false;
      const toggle = document.getElementById('auto-sync-toggle');
      const hint = document.getElementById('auto-sync-hint');
      if (!toggle) return;
      toggle.setAttribute('aria-checked', String(enabled));
      toggle.classList.toggle('accent-btn', enabled);
      toggle.classList.toggle('justify-end', enabled);
      toggle.classList.toggle('bg-black/20', !enabled);
      toggle.classList.toggle('justify-start', !enabled);
      if (hint) hint.textContent = enabled ? 'Automatically switches at 4am, 7am, 12pm, 5pm & 8pm' : 'Manual mode — using your selected time-of-day pill';
    }

    function toggleAutoSyncBackground() {
      state.autoSyncBackground = !(state.autoSyncBackground !== false);
      if (state.autoSyncBackground) { state.theme = null; saveState(); setTheme(detectTimeOfDay(), false); showToast('Auto-sync enabled'); }
      else { state.theme = document.body.getAttribute('data-theme') || 'afternoon'; saveState(); updateAutoSyncUI(); showToast('Manual lock enabled'); }
    }

    function openSettingsDrawer() {
      document.getElementById('settings-backdrop').classList.remove('hidden');
      document.getElementById('settings-drawer').classList.remove('translate-x-full');
      const slider = document.getElementById('overlay-opacity-slider');
      if (slider) slider.value = state.overlayOpacity ?? 25;
      const gUrl = document.getElementById('gsheet-url-input');
      const gTok = document.getElementById('gsheet-token-input');
      if (gUrl) gUrl.value = state.gsheetUrl || '';
      if (gTok) gTok.value = state.gsheetToken || '';
      renderBackgroundSlots(); updateAutoSyncUI(); updateStorageBadge();
    }

    function closeSettingsDrawer() {
      document.getElementById('settings-backdrop').classList.add('hidden');
      document.getElementById('settings-drawer').classList.add('translate-x-full');
    }

    function renderBackgroundSlots() {
      const container = document.getElementById('bg-slots-container');
      if (!container) return;
      container.innerHTML = `<button type="button" onclick="loadBackgroundsFromDrive()" class="accent-btn w-full px-3 py-2 rounded-xl text-xs font-semibold">Load from Drive</button><label class="accent-btn block px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer text-center">Upload all images (matched by file name)<input type="file" multiple accept="image/png,image/jpeg,image/webp" class="hidden" onchange="handleBulkBackgroundUpload(event)" /></label>` + ALL_BG_SLOTS().map((slot) => {
        const hasImg = Boolean(customBgUrls[slot.key]);
        return `
          <div class="p-3.5 rounded-2xl bg-black/5 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              ${hasImg ? `<img src="${customBgUrls[slot.key]}" alt="${slot.label}" class="w-20 h-14 object-cover rounded-xl border border-[var(--glass-border)] shrink-0" />` : `<div class="w-20 h-14 rounded-xl border border-dashed border-[var(--glass-border)] bg-black/5 flex items-center justify-center text-[10px] text-muted shrink-0">Default</div>`}
              <div class="min-w-0">
                <p class="text-sm font-bold truncate">${slot.emoji} ${slot.label}</p>
                <p class="text-[11px] text-muted">${slot.hours}</p>
                <p class="text-[10px] font-semibold mt-0.5" style="color: var(--accent)">${hasImg ? 'Custom BT21 image saved' : 'Using gradient sky'}</p>
              </div>
            </div>
            <div class="flex flex-col gap-1.5 shrink-0">
              <label class="accent-btn px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer text-center">
                Upload
                <input type="file" accept="image/png,image/jpeg,image/webp" class="hidden" onchange="handleBackgroundUpload(event, '${slot.key}', '${slot.label}')" />
              </label>
              ${hasImg && slot.fest ? `<button type="button" onclick="previewFestivalBg('${slot.key}')" class="px-3 py-1 rounded-xl text-[11px] font-semibold border border-[var(--glass-border)]">Preview</button>` : ''}
              ${hasImg ? `<button type="button" onclick="resetBackgroundSlot('${slot.key}', '${slot.label}')" class="px-3 py-1 rounded-xl text-[11px] font-semibold border border-[var(--glass-border)] hover:text-rose-500 transition">Reset</button>` : ''}
            </div>
          </div>`;
      }).join('');
    }

    async function handleBackgroundUpload(event, slot, label) {
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      const persisted = await saveBackgroundBlob(slot, file, file.name);
      if (customBgUrls[slot] && customBgUrls[slot].startsWith('blob:')) URL.revokeObjectURL(customBgUrls[slot]);
      customBgUrls[slot] = URL.createObjectURL(file);
      applyBackgroundForTheme(document.body.getAttribute('data-theme') || 'afternoon');
      renderBackgroundSlots();
      updateStorageBadge();
      if (state.gsheetUrl) {
        showToast(`Uploading ${label} to cloud…`);
        const cloudUrl = await uploadMediaToStorage('backgrounds', slot, file);
        showToast(cloudUrl ? `Saved ${label} to Google Drive` : `Saved ${label} locally (cloud upload failed)`);
      } else {
        showToast(persisted ? `Saved ${label} background to IndexedDB` : `Applied ${label} (session fallback)`);
      }
    }

    async function resetBackgroundSlot(slot, label) {
      await deleteBackgroundBlob(slot);
      await deleteMediaFromStorage('backgrounds', slot);
      if (customBgUrls[slot] && customBgUrls[slot].startsWith('blob:')) URL.revokeObjectURL(customBgUrls[slot]);
      delete customBgUrls[slot];
      if (document.body.getAttribute('data-theme') === slot) applyBackgroundForTheme(slot);
      renderBackgroundSlots();
      updateStorageBadge();
      showToast(`Reset ${label} to default sky`);
    }

    async function resetAllCustomBackgrounds() {
      for (const slotObj of ALL_BG_SLOTS()) {
        await deleteBackgroundBlob(slotObj.key);
        await deleteMediaFromStorage('backgrounds', slotObj.key);
        if (customBgUrls[slotObj.key] && customBgUrls[slotObj.key].startsWith('blob:')) URL.revokeObjectURL(customBgUrls[slotObj.key]);
        delete customBgUrls[slotObj.key];
      }
      applyBackgroundForTheme(document.body.getAttribute('data-theme') || 'afternoon');
      renderBackgroundSlots();
      updateStorageBadge();
      showToast('All custom backgrounds reset');
    }

    /* ======================================================
       NAVIGATION & FOCUS MODE
    ====================================================== */
    function openMobileMenu() {
      document.body.classList.add('mobile-menu-open');
      document.getElementById('mobile-sidebar-backdrop')?.classList.remove('hidden');
    }

    function closeMobileMenu() {
      document.body.classList.remove('mobile-menu-open');
      document.getElementById('mobile-sidebar-backdrop')?.classList.add('hidden');
    }

    function toggleMobileMenu() {
      if (document.body.classList.contains('mobile-menu-open')) closeMobileMenu();
      else openMobileMenu();
    }

    function switchView(view) {
      document.querySelectorAll('.view-section').forEach((sec) => sec.classList.add('hidden'));
      const target = document.getElementById(`view-${view}`);
      if (target) target.classList.remove('hidden');
      document.querySelectorAll('.nav-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.view === view);
      });
      closeMobileMenu();
    }

    function toggleFocusMode() {
      focusMode = !focusMode;
      document.body.classList.toggle('focus-mode', focusMode);
      const btn = document.getElementById('focus-mode-btn');
      const iconSvg = document.getElementById('focus-icon-svg');
      if (btn) {
        btn.title = focusMode ? 'Exit Focus Mode' : 'Focus Mode (Show greetings only)';
        btn.setAttribute('aria-label', btn.title);
      }
      if (iconSvg) {
        iconSvg.innerHTML = focusMode
          ? `<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" />`
          : `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />`;
      }
    }

    function applySidebarCollapsed(collapsed) {
      document.body.classList.toggle('sidebar-collapsed', Boolean(collapsed));
      const btn = document.getElementById('sidebar-collapse-btn');
      if (btn) {
        btn.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
        btn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      }
    }

    function toggleSidebar() {
      const next = !document.body.classList.contains('sidebar-collapsed');
      state.sidebarCollapsed = next;
      applySidebarCollapsed(next);
      saveState();
    }

    /* ======================================================
       POMODORO TIMER
    ====================================================== */
    let timerSeconds = 25 * 60;
    let timerInterval = null;

    function formatTimer(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function toggleTimer() {
      const btn = document.getElementById('timer-toggle-btn');
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.textContent = 'Start';
      } else {
        btn.textContent = 'Pause';
        timerInterval = setInterval(() => {
          timerSeconds = Math.max(0, timerSeconds - 1);
          document.getElementById('timer-display').textContent = formatTimer(timerSeconds);
          if (timerSeconds === 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            btn.textContent = 'Start';
            showToast('Focus session complete!');
          }
        }, 1000);
      }
    }

    function resetTimer(minutes) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerSeconds = minutes * 60;
      document.getElementById('timer-display').textContent = formatTimer(timerSeconds);
      document.getElementById('timer-toggle-btn').textContent = 'Start';
    }

    /* ======================================================
       TODAY: PRIORITIES, PULSE, MOOD, PREVIEWS & SCHEDULE
    ====================================================== */
    const TODAY_MOODS = [
      { key: 'Happy', emoji: '😊' },
      { key: 'Calm', emoji: '🌿' },
      { key: 'Focused', emoji: '✨' },
      { key: 'Tired', emoji: '😴' },
      { key: 'Stressed', emoji: '🌧️' },
    ];

    function ensureTodayMeta() {
      if (!state.todayMeta) state.todayMeta = { mood: 'Calm', energy: 4, intention: '', gratitude: '' };
      return state.todayMeta;
    }

    function setTodayMood(mood) {
      ensureTodayMeta().mood = mood;
      saveState();
      renderTodayDashboard();
    }

    function setTodayEnergy(level) {
      ensureTodayMeta().energy = level;
      saveState();
      renderTodayDashboard();
    }

    function updateTodayIntention(val) {
      ensureTodayMeta().intention = val;
      saveState();
    }

    function updateTodayGratitude(val) {
      ensureTodayMeta().gratitude = val;
      saveState();
    }

    function renderTodayDashboard() {
      const meta = ensureTodayMeta();
      const todayIso = toIsoDate(new Date());

      // Pulse KPI Strip
      const pulseEl = document.getElementById('today-pulse-strip');
      if (pulseEl) {
        const pDone = (state.priorities || []).filter((p) => p.done).length;
        const pTotal = (state.priorities || []).length || 3;
        resetHydrationIfNewDay();
        const hGlasses = Number(state.trackers?.hydrationGlasses) || 0;
        const hGoal = Math.max(1, Number(state.trackers?.hydrationGoal) || 8);
        const activeTasks = (state.tasks || []).filter((t) => !t.done).length;
        const vitTaken = Boolean(state.periodTracker?.vitaminTakenByDate?.[todayIso]);
        const todayEvents = (state.calendar?.events || []).filter((e) => e.date === todayIso).length;
        const habitsArr = Array.isArray(state.habits) ? state.habits : [];
        let weekDone = 0;
        const weekTotal = Math.max(1, habitsArr.length * 7);
        for (let i = 0; i < 7; i++) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const iso = toIsoDate(d);
          habitsArr.forEach((h) => { if (h.log?.[iso]) weekDone += 1; });
        }
        const weekHabitPct = habitsArr.length ? Math.round((weekDone / weekTotal) * 100) : 0;
        const wTotals = typeof computeWealthTotals === 'function'
          ? computeWealthTotals()
          : { totalSpends: 0, totalIncome: 0, billsPaid: 0, billsDue: 0, cashFlowLeft: 0 };
        const isOverspent = wTotals.totalIncome > 0
          ? (wTotals.totalSpends + wTotals.billsPaid + wTotals.billsDue) > wTotals.totalIncome
          : wTotals.cashFlowLeft < 0;

        const cards = [
          { label: 'Priorities', val: `${pDone} / ${pTotal}`, sub: pDone === pTotal ? 'All done!' : 'In progress', action: '' },
          { label: 'Hydration', val: `${hGlasses} / ${hGoal}`, sub: `${Math.min(100, Math.round((hGlasses / hGoal) * 100))}% goal`, action: "switchView('habits')" },
          { label: 'Habit Week', val: `${weekHabitPct}%`, sub: `${weekDone} / ${habitsArr.length * 7} checks`, action: "switchView('habits')" },
          { label: 'Active Tasks', val: `${activeTasks}`, sub: 'Tap to manage', action: "switchView('tasks')" },
          { label: 'Daily Vitamin', val: vitTaken ? 'Taken ✓' : 'Pending', sub: vitTaken ? 'Happy capsule!' : 'Tap to log', action: "switchView('health')", accent: vitTaken },
          { label: 'Money Spent', val: formatMoney(wTotals.totalSpends), sub: isOverspent ? 'Over budget!' : (wTotals.totalIncome > 0 ? `${Math.round((wTotals.totalSpends / wTotals.totalIncome) * 100)}% of income` : 'View Wealth'), action: "switchView('wealth')", warn: isOverspent },
        ];
        pulseEl.innerHTML = cards.map((c) => `
          <button type="button" ${c.action ? `onclick="${c.action}"` : ''} class="glass rounded-2xl p-3.5 text-left transition ${c.action ? 'hover:scale-[1.02] cursor-pointer' : 'cursor-default'} ${c.accent ? 'border-[var(--accent)]' : ''} ${c.warn ? 'border-rose-400/70' : ''}">
            <p class="text-[10px] font-bold uppercase tracking-wider text-muted">${c.label}</p>
            <p class="font-serif text-xl font-bold mt-0.5 truncate ${c.warn ? 'text-rose-500' : ''}">${c.val}</p>
            <p class="text-[11px] mt-0.5 ${c.warn ? 'text-rose-500 font-semibold' : 'text-muted'}">${c.sub}</p>
          </button>
        `).join('');

        // Bestie Smart Reminders Agent
        const remListEl = document.getElementById('today-reminders-list');
        const remBadgeEl = document.getElementById('today-reminders-badge');
        if (remListEl) {
          const reminders = [];
          const hasWorkoutToday = (state.gym?.sessions || []).some((s) => s.date === todayIso)
            || (state.habits || []).some((h) => /move|exercise|workout|gym/i.test(h.name || '') && h.days?.[6]);

          if (hGlasses < hGoal) {
            const left = hGoal - hGlasses;
            reminders.push({
              icon: '💧',
              msg: `Drink water, Ria! You're at ${hGlasses}/${hGoal} glasses — only ${left} more so we don't turn into a cute raisin.`,
              action: "switchView('habits')",
              cta: 'Log water',
            });
          }
          if (!hasWorkoutToday) {
            reminders.push({
              icon: '🏋️‍♀️',
              msg: `No workout logged yet today! Even a 10-min stretch or leg day counts — your future self is already thanking you.`,
              action: "switchView('gym')",
              cta: 'Open Gym',
            });
          }
          if (isOverspent) {
            reminders.push({
              icon: '💸',
              msg: `Bestie, step away from the shopping cart! Your spends + bills are higher than your income right now (${formatMoney(wTotals.totalSpends)} spent).`,
              action: "switchView('wealth')",
              cta: 'Check Wealth',
              warn: true,
            });
          } else if (wTotals.totalIncome > 0 && wTotals.totalSpends > wTotals.totalIncome * 0.7) {
            reminders.push({
              icon: '🛍️',
              msg: `Heads up! You've spent ${formatMoney(wTotals.totalSpends)} (${Math.round((wTotals.totalSpends / wTotals.totalIncome) * 100)}% of income). Let's keep it cozy for the rest of the month.`,
              action: "switchView('wealth')",
              cta: 'View Spends',
            });
          }
          if (!vitTaken) {
            reminders.push({
              icon: '💊',
              msg: `Your tiny vitamin capsule is patiently waiting for you to make it smile today!`,
              action: "switchView('health')",
              cta: 'Take vitamin',
            });
          }
          if (pDone < pTotal) {
            reminders.push({
              icon: '✨',
              msg: `You've got ${pTotal - pDone} top ${pTotal - pDone === 1 ? 'priority' : 'priorities'} left. One tiny step at a time, you've totally got this.`,
              action: '',
              cta: '',
            });
          }

          // 2027 No-Buy Goal: Cosmetics, Skincare & Body Washes
          const noBuySpends = (state.wealth360?.spends || []).filter((s) => {
            const text = `${s.desc || ''} ${s.notes || ''} ${s.category || ''}`.toLowerCase();
            return /cosmetic|makeup|skincare|skin care|serum|moisturiz|cleanser|toner|sunscreen|spf|lip|mascara|foundation|blush|body\s*wash|shower\s*gel|lotion/.test(text);
          });
          const noBuyTotal = noBuySpends.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
          if (noBuyTotal > 0) {
            reminders.push({
              icon: '🛑',
              msg: `2027 No-Buy Alert! Looks like ${formatMoney(noBuyTotal)} went toward cosmetics/skincare/body wash. Remember—you already have plenty stocked up!`,
              action: "switchView('inventory')",
              cta: 'Check Inventory',
              warn: true,
            });
          } else {
            reminders.push({
              icon: '🧴',
              msg: `2027 No-Buy Goal: ₹0 spent on cosmetics, skincare & body washes so far! Use up what you already own before buying anything new.`,
              action: "switchView('inventory')",
              cta: 'View Stock',
            });
          }

          // Interactive Event & Occasion Alerts (Today + Next 7 Days)
          const todayStart = new Date();
          todayStart.setHours(0, 0, 0, 0);
          const calEvents = Array.isArray(state.calendar?.events) ? state.calendar.events : [];
          const occasionToday = calEvents.filter((e) => e.date === todayIso);
          occasionToday.forEach((ev) => {
            const isSpecial = ev.tag === 'holiday' || ev.tag === 'special';
            const timeLabel = ev.hour === 'all-day' ? 'all day' : `at ${formatExactTime(ev.time || `${ev.hour}:00`)}`;
            reminders.push({
              icon: ev.emoji || (isSpecial ? '🎉' : '📅'),
              msg: isSpecial
                ? `Yay, today is ${ev.title}! Wishing you the happiest, coziest time celebrating ♡`
                : `Heads up, Ria! "${ev.title}" is happening today (${timeLabel}). I'm rooting for you!`,
              action: "switchView('calendar')",
              cta: 'Open Calendar',
            });
          });

          const upcomingEvents = calEvents
            .filter((e) => e.date && e.date > todayIso)
            .map((e) => ({ ev: e, daysAway: Math.round((parseIsoDate(e.date) - todayStart) / 86400000) }))
            .filter((x) => x.daysAway >= 1 && x.daysAway <= 7)
            .sort((a, b) => a.daysAway - b.daysAway)
            .slice(0, 2);

          upcomingEvents.forEach(({ ev, daysAway }) => {
            const when = daysAway === 1 ? 'tomorrow' : `in ${daysAway} days`;
            const isSpecial = ev.tag === 'holiday' || ev.tag === 'special';
            reminders.push({
              icon: ev.emoji || (isSpecial ? '✨' : '🗓️'),
              msg: isSpecial
                ? `Something lovely is coming up! "${ev.title}" is ${when} — get excited ♡`
                : `Gentle reminder: "${ev.title}" is coming up ${when}. You've got plenty of time to prep calmly.`,
              action: "switchView('calendar')",
              cta: 'View Date',
            });
          });

          // Upcoming Bills Due Soon (Today or Next 3 Days)
          const dueSoonBills = (state.wealth360?.bills || [])
            .filter((b) => b.status !== 'Paid' && b.dueDate && b.dueDate >= todayIso)
            .map((b) => ({ bill: b, daysAway: Math.round((parseIsoDate(b.dueDate) - todayStart) / 86400000) }))
            .filter((x) => x.daysAway >= 0 && x.daysAway <= 3)
            .sort((a, b) => a.daysAway - b.daysAway)
            .slice(0, 1);

          dueSoonBills.forEach(({ bill, daysAway }) => {
            const when = daysAway === 0 ? 'today' : daysAway === 1 ? 'tomorrow' : `in ${daysAway} days`;
            reminders.push({
              icon: '🧾',
              msg: `Friendly bill alert: "${bill.name}" (${formatMoney(bill.amount)}) is due ${when}.`,
              action: "switchView('wealth'); setWealthTab('bills')",
              cta: 'Pay / View',
              warn: daysAway === 0,
            });
          });

          if (remBadgeEl) {
            remBadgeEl.textContent = reminders.length === 0 ? 'All clear!' : `${reminders.length} gentle ${reminders.length === 1 ? 'nudge' : 'nudges'}`;
          }
          remListEl.innerHTML = reminders.length
            ? reminders.map((r) => `
              <div class="flex items-start justify-between gap-2.5 p-3 rounded-2xl border ${r.warn ? 'bg-rose-500/10 border-rose-400/50' : 'bg-black/5 border-[var(--glass-border)]'} text-xs">
                <div class="flex items-start gap-2 min-w-0">
                  <span class="text-base shrink-0 leading-none mt-0.5">${r.icon}</span>
                  <p class="leading-relaxed font-medium">${escapeHtml(r.msg)}</p>
                </div>
                ${r.action ? `<button type="button" onclick="${r.action}" class="shrink-0 px-2.5 py-1 rounded-lg font-semibold accent-soft-bg hover:opacity-90 transition">${escapeHtml(r.cta)}</button>` : ''}
              </div>
            `).join('')
            : `<div class="md:col-span-2 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold flex items-center gap-2"><span>🎉</span><span>Look at you go, Ria! Water, movement, vitamin, priorities, and budget are all on track today.</span></div>`;
        }
      }

      // Mood Check-In Pills
      const moodEl = document.getElementById('today-mood-pills');
      if (moodEl) {
        moodEl.innerHTML = TODAY_MOODS.map((m) => {
          const active = meta.mood === m.key;
          return `<button type="button" onclick="setTodayMood('${m.key}')" class="px-2.5 py-1 rounded-xl text-xs font-semibold transition flex items-center gap-1 ${active ? 'accent-btn shadow-sm' : 'border border-[var(--glass-border)] hover:bg-black/5'}"><span>${m.emoji}</span><span>${m.key}</span></button>`;
        }).join('');
      }

      // Energy Level (1–5)
      const energyEl = document.getElementById('today-energy-pills');
      if (energyEl) {
        energyEl.innerHTML = [1, 2, 3, 4, 5].map((lvl) => {
          const active = Number(meta.energy) >= lvl;
          return `<button type="button" onclick="setTodayEnergy(${lvl})" class="w-8 h-8 rounded-xl text-xs font-bold transition ${active ? 'accent-btn' : 'border border-[var(--glass-border)] hover:bg-black/5'}" title="Energy ${lvl}/5">${lvl}</button>`;
        }).join('');
      }

      // Intention & Gratitude inputs
      const intEl = document.getElementById('today-intention-input');
      if (intEl && document.activeElement !== intEl) intEl.value = meta.intention || '';
      const gratEl = document.getElementById('today-gratitude-input');
      if (gratEl && document.activeElement !== gratEl) gratEl.value = meta.gratitude || '';

      // Today's Calendar Preview
      const calPrevEl = document.getElementById('today-calendar-preview');
      if (calPrevEl) {
        const events = (state.calendar?.events || [])
          .filter((e) => e.date === todayIso)
          .sort((a, b) => String(a.time || a.hour || '').localeCompare(String(b.time || b.hour || '')));
        calPrevEl.innerHTML = events.length
          ? events.slice(0, 4).map((e) => `<div class="flex items-center justify-between gap-2 text-xs p-2 rounded-xl bg-black/5"><span class="truncate font-medium">${escapeHtml(e.emoji || '📌')} ${escapeHtml(e.title)}</span><span class="text-[10px] text-muted shrink-0">${e.hour === 'all-day' ? 'All-day' : escapeHtml(formatExactTime(e.time || `${e.hour}:00`))}</span></div>`).join('')
          : '<p class="text-xs text-muted py-1">No events scheduled for today.</p>';
      }

      // Active Tasks Preview
      const tasksPrevEl = document.getElementById('today-tasks-preview');
      if (tasksPrevEl) {
        const active = (state.tasks || []).filter((t) => !t.done).slice(0, 4);
        tasksPrevEl.innerHTML = active.length
          ? active.map((t) => `<label class="flex items-center gap-2 text-xs p-2 rounded-xl bg-black/5 cursor-pointer"><input type="checkbox" onchange="toggleTask('${t.id}')" class="w-3.5 h-3.5 accent-purple-500 cursor-pointer shrink-0" /><span class="truncate font-medium">${escapeHtml(t.title)}</span></label>`).join('')
          : '<p class="text-xs text-muted py-1">All caught up on tasks!</p>';
      }
    }

    function renderPriorities() {
      const list = document.getElementById('priorities-list');
      const progress = document.getElementById('priority-progress');
      const priorities = Array.isArray(state.priorities) ? state.priorities : [];
      const doneCount = priorities.filter((p) => p.done).length;
      if (progress) progress.textContent = `${doneCount} / ${priorities.length || 3} done`;
      if (!list) return;
      list.innerHTML = priorities.map((p) => `
        <div class="flex items-center gap-3 p-3 rounded-2xl bg-black/5 border border-[var(--glass-border)]">
          <input type="checkbox" ${p.done ? 'checked' : ''} onchange="togglePriority('${p.id}')" class="w-4 h-4 accent-purple-500 cursor-pointer shrink-0" />
          <input type="text" value="${escapeHtml(p.text || '')}" oninput="updatePriorityText('${p.id}', this.value)" placeholder="Priority…" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-sm focus:outline-none ${p.done ? 'line-through opacity-60' : 'font-medium'}" />
        </div>
      `).join('');
    }

    function togglePriority(id) {
      const p = (state.priorities || []).find((x) => x.id === id);
      if (!p) return;
      p.done = !p.done;
      saveState();
      renderPriorities();
      renderTodayDashboard();
    }

    function updatePriorityText(id, val) {
      const p = (state.priorities || []).find((x) => x.id === id);
      if (!p) return;
      p.text = val;
      saveState();
    }

    function updateScratchpad(val) {
      state.scratchpad = val;
      saveState();
    }

    function renderSchedule() {
      const list = document.getElementById('schedule-list');
      if (!list) return;
      const items = (state.schedule || []).slice().sort((a, b) => String(a.time || '').localeCompare(String(b.time || '')));
      list.innerHTML = items.length ? items.map((s) => `
        <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-black/5 border border-[var(--glass-border)] text-sm">
          <div class="flex items-center gap-3 min-w-0">
            <span class="text-xs font-bold px-2.5 py-1 rounded-lg accent-soft-bg shrink-0 tabular-nums">${escapeHtml(s.time || '')}</span>
            <span class="truncate font-medium">${escapeHtml(s.title || '')}</span>
          </div>
          <button type="button" onclick="deleteScheduleBlock('${s.id}')" class="text-xs text-muted hover:text-rose-500 shrink-0">✕</button>
        </div>
      `).join('') : '<p class="text-xs text-muted py-3 text-center">No schedule blocks yet.</p>';
    }

    function addScheduleBlock(e) {
      e.preventDefault();
      const time = (document.getElementById('sched-time')?.value || '').trim();
      const title = (document.getElementById('sched-title')?.value || '').trim();
      if (!time || !title) return;
      state.schedule = Array.isArray(state.schedule) ? state.schedule : [];
      state.schedule.push({ id: `s_${Date.now()}`, time, title });
      e.target.reset();
      saveState();
      renderSchedule();
      showToast('Schedule block added');
    }

    function deleteScheduleBlock(id) {
      state.schedule = (state.schedule || []).filter((s) => s.id !== id);
      saveState();
      renderSchedule();
    }

    /* ======================================================
       TASKS & PROJECTS
    ====================================================== */
    function setTaskFilter(filter) {
      currentTaskFilter = filter;
      document.querySelectorAll('.task-filter').forEach((btn) => {
        const active = btn.dataset.filter === filter;
        btn.classList.toggle('accent-btn', active);
        btn.classList.toggle('border', !active);
        btn.classList.toggle('border-[var(--glass-border)]', !active);
      });
      renderTasks();
    }

    function addTask(e) {
      e.preventDefault();
      const title = (document.getElementById('task-title')?.value || '').trim();
      const project = (document.getElementById('task-project')?.value || '').trim() || 'General';
      const priority = document.getElementById('task-priority')?.value || 'medium';
      if (!title) return;
      state.tasks = Array.isArray(state.tasks) ? state.tasks : [];
      state.tasks.unshift({ id: `t_${Date.now()}`, title, project, priority, done: false });
      e.target.reset();
      saveState();
      renderTasks();
      renderTodayDashboard();
      showToast('Task added');
    }

    function toggleTask(id) {
      const task = (state.tasks || []).find((t) => t.id === id);
      if (!task) return;
      task.done = !task.done;
      saveState();
      renderTasks();
      renderTodayDashboard();
    }

    function deleteTask(id) {
      state.tasks = (state.tasks || []).filter((t) => t.id !== id);
      saveState();
      renderTasks();
      renderTodayDashboard();
    }

    function renderTasks() {
      const list = document.getElementById('tasks-list');
      if (!list) return;
      const all = Array.isArray(state.tasks) ? state.tasks : [];
      const filtered = all.filter((t) => {
        if (currentTaskFilter === 'active') return !t.done;
        if (currentTaskFilter === 'done') return Boolean(t.done);
        return true;
      });
      const prioCls = {
        high: 'bg-rose-500/15 text-rose-600',
        medium: 'bg-amber-400/20 text-amber-700',
        low: 'bg-emerald-500/15 text-emerald-700',
      };
      list.innerHTML = filtered.length ? filtered.map((t) => `
        <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-black/5 border border-[var(--glass-border)] text-sm">
          <label class="flex items-center gap-3 cursor-pointer min-w-0 flex-1">
            <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask('${t.id}')" class="w-4 h-4 accent-purple-500 cursor-pointer shrink-0" />
            <div class="min-w-0">
              <p class="truncate ${t.done ? 'line-through opacity-60' : 'font-semibold'}">${escapeHtml(t.title || '')}</p>
              <div class="flex items-center gap-1.5 mt-0.5 text-[11px] text-muted">
                <span>${escapeHtml(t.project || 'General')}</span>
                <span class="px-2 py-0.5 rounded-full font-bold capitalize ${prioCls[t.priority] || prioCls.medium}">${escapeHtml(t.priority || 'medium')}</span>
              </div>
            </div>
          </label>
          <button type="button" onclick="deleteTask('${t.id}')" class="text-xs text-muted hover:text-rose-500 shrink-0" aria-label="Delete task">✕</button>
        </div>
      `).join('') : '<p class="text-sm text-muted py-6 text-center">No tasks match this filter.</p>';
    }

    /* ======================================================
       ROUTINES, HABITS, HYDRATION, SLEEP & 52-WEEK HEATMAP
    ====================================================== */
    function ensureTrackers() {
      if (!state.trackers) state.trackers = structuredClone(DEFAULT_STATE.trackers);
      if (typeof state.trackers.hydrationGlasses !== 'number') state.trackers.hydrationGlasses = 0;
      if (typeof state.trackers.hydrationGoal !== 'number' || state.trackers.hydrationGoal < 1) state.trackers.hydrationGoal = 8;
      resetHydrationIfNewDay();
      if (!Array.isArray(state.trackers.sleepLogs)) state.trackers.sleepLogs = [];
      if (!state.trackers.checkins || typeof state.trackers.checkins !== 'object') state.trackers.checkins = {};
      return state.trackers;
    }

    // Glasses are counted per day: start from zero when the date changes
    function resetHydrationIfNewDay() {
      const tr = state.trackers;
      const today = toIsoDate(new Date());
      if (!tr || tr.hydrationDate === today) return false;
      tr.hydrationDate = today;
      tr.hydrationGlasses = 0;
      return true;
    }

    // Mirror a tracker action into today's cell of the matching habit
    function markHabitToday(pattern, done) {
      const today = toIsoDate(new Date());
      (state.habits || []).filter((h) => pattern.test(h.name || '')).forEach((h) => {
        if (!h.log || typeof h.log !== 'object') h.log = {};
        h.log[today] = done;
      });
    }

    // Only acts when the goal is newly reached or lost, so manual ticks are left alone
    function syncHydrationHabit(wasMet) {
      const met = state.trackers.hydrationGlasses >= state.trackers.hydrationGoal;
      if (met !== wasMet) markHabitToday(/hydrat|water/i, met);
    }

    function adjustHydration(delta) {
      const tr = ensureTrackers();
      const wasMet = tr.hydrationGlasses >= tr.hydrationGoal;
      tr.hydrationGlasses = Math.max(0, Math.min(30, tr.hydrationGlasses + delta));
      syncHydrationHabit(wasMet);
      saveState();
      renderHabits();
      renderTodayDashboard();
    }

    function setHydration(count) {
      const tr = ensureTrackers();
      const wasMet = tr.hydrationGlasses >= tr.hydrationGoal;
      const target = tr.hydrationGlasses === count ? count - 1 : count;
      tr.hydrationGlasses = Math.max(0, Math.min(30, target));
      syncHydrationHabit(wasMet);
      saveState();
      renderHabits();
      renderTodayDashboard();
    }

    function updateHydrationGoal(val) {
      const tr = ensureTrackers();
      const wasMet = tr.hydrationGlasses >= tr.hydrationGoal;
      tr.hydrationGoal = Math.max(1, Math.min(20, Number(val) || 8));
      syncHydrationHabit(wasMet);
      saveState();
      renderHabits();
      renderTodayDashboard();
    }

    function logSleep(e) {
      e.preventDefault();
      const hours = Number(document.getElementById('sleep-hours')?.value);
      const quality = document.getElementById('sleep-quality')?.value || 'Good';
      if (!(hours >= 0)) return;
      const tr = ensureTrackers();
      tr.sleepLogs.unshift({ id: `sl_${Date.now()}`, date: toIsoDate(new Date()), hours, quality });
      e.target.reset();
      saveState();
      renderHabits();
      showToast(`Logged ${hours} hrs sleep`);
    }

    function deleteSleepLog(id) {
      const tr = ensureTrackers();
      tr.sleepLogs = tr.sleepLogs.filter((s) => s.id !== id);
      saveState();
      renderHabits();
    }

    function logTodayCheckin() {
      const tr = ensureTrackers();
      const iso = toIsoDate(new Date());
      tr.checkins[iso] = Math.min(4, (Number(tr.checkins[iso]) || 0) + 1);
      saveState();
      renderHabits();
      showToast('Checked in for today!');
    }

    function addHabit(e) {
      e.preventDefault();
      const input = document.getElementById('habit-name');
      const name = (input?.value || '').trim();
      if (!name) return;
      state.habits = Array.isArray(state.habits) ? state.habits : [];
      state.habits.push({ id: `h_${Date.now()}`, name, days: [false, false, false, false, false, false, false], log: {} });
      if (input) input.value = '';
      saveState();
      renderHabits();
      renderTodayDashboard();
      showToast(`Added habit: ${name}`);
    }

    function setHabitStartDate(iso) {
      if (!iso) return;
      state.habitStartDate = iso;
      saveState();
      renderHabits();
    }

    function getHabitStartDate() {
      if (state.habitStartDate && /^\d{4}-\d{2}-\d{2}$/.test(state.habitStartDate)) return state.habitStartDate;
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
    }

    function toggleHabitDate(id, iso) {
      const h = (state.habits || []).find((x) => x.id === id);
      if (!h) return;
      if (!h.log || typeof h.log !== 'object') h.log = {};
      h.log[iso] = !h.log[iso];
      saveState();
      renderHabits();
      renderTodayDashboard();
    }

    function computeHabitStreak(h) {
      const log = h.log || {};
      let streak = 0;
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      for (let i = 0; i < 365; i++) {
        const iso = toIsoDate(d);
        if (log[iso]) {
          streak += 1;
          d.setDate(d.getDate() - 1);
        } else if (i === 0) {
          d.setDate(d.getDate() - 1);
        } else {
          break;
        }
      }
      return streak;
    }

    function toggleHabitDay(id, dayIdx) {
      const h = (state.habits || []).find((x) => x.id === id);
      if (!h) return;
      if (!Array.isArray(h.days)) h.days = [false, false, false, false, false, false, false];
      h.days[dayIdx] = !h.days[dayIdx];
      if (!h.log || typeof h.log !== 'object') h.log = {};
      if (dayIdx === 6) h.log[toIsoDate(new Date())] = h.days[dayIdx];
      saveState();
      renderHabits();
      renderTodayDashboard();
    }

    function deleteHabit(id) {
      state.habits = (state.habits || []).filter((h) => h.id !== id);
      saveState();
      renderHabits();
      renderTodayDashboard();
      showToast('Habit deleted');
    }

    function renderHabits() {
      // Hydration Tracker
      const tr = ensureTrackers();
      const hGlasses = tr.hydrationGlasses;
      const hGoal = tr.hydrationGoal;
      const hPct = Math.min(100, Math.round((hGlasses / hGoal) * 100));
      const hSummary = document.getElementById('hydration-summary');
      const hBar = document.getElementById('hydration-bar');
      const hGoalInput = document.getElementById('hydration-goal-input');
      const hGrid = document.getElementById('hydration-glasses');
      if (hSummary) hSummary.textContent = `${hGlasses} / ${hGoal} glasses today (${hPct}%)`;
      if (hBar) hBar.style.width = `${hPct}%`;
      if (hGoalInput && document.activeElement !== hGoalInput) hGoalInput.value = hGoal;
      if (hGrid) {
        hGrid.innerHTML = Array.from({ length: Math.min(hGoal, 16) }, (_, i) => {
          const filled = i < hGlasses;
          return `<button type="button" onclick="setHydration(${i + 1})" class="water-glass-btn ${filled ? 'is-filled' : ''} h-14 rounded-xl border border-[var(--glass-border)] bg-black/5 flex flex-col items-center justify-center p-1" title="Glass ${i + 1}${filled ? ' (filled)' : ' (empty)'}" aria-label="Glass ${i + 1}${filled ? ' filled' : ' empty'}">
            <svg viewBox="0 0 36 44" class="w-7 h-9" aria-hidden="true">
              <defs>
                <clipPath id="glass-clip-${i}">
                  <path d="M7 6 L29 6 L26 38 Q25.7 40 23.5 40 L12.5 40 Q10.3 40 10 38 Z" />
                </clipPath>
              </defs>
              <g clip-path="url(#glass-clip-${i})">
                <rect x="4" y="10" width="28" height="32" fill="#38bdf8" fill-opacity="0.82" class="water-glass-fill" style="transform: scaleY(${filled ? 1 : 0}); opacity: ${filled ? 1 : 0};" />
                ${filled ? `<path d="M4 11 Q11 8 18 11 T32 11 L32 16 L4 16 Z" fill="#7dd3fc" class="water-glass-wave" />` : ''}
              </g>
              <path d="M7 6 L29 6 L26 38 Q25.7 40 23.5 40 L12.5 40 Q10.3 40 10 38 Z" fill="none" stroke="currentColor" stroke-opacity="${filled ? 0.7 : 0.35}" stroke-width="2" stroke-linejoin="round" />
              <path d="M11 11 L13 34" stroke="#ffffff" stroke-opacity="${filled ? 0.45 : 0.15}" stroke-width="1.5" stroke-linecap="round" />
            </svg>
          </button>`;
        }).join('');
      }

      // Sleep Tracker
      const sleepLogs = tr.sleepLogs || [];
      const sSummary = document.getElementById('sleep-summary');
      const sAvg = document.getElementById('sleep-avg-badge');
      const sHist = document.getElementById('sleep-history');
      if (sleepLogs.length) {
        const latest = sleepLogs[0];
        if (sSummary) sSummary.textContent = `Last logged: ${latest.hours} hrs · ${latest.quality}`;
        const recent = sleepLogs.slice(0, 7);
        const avg = (recent.reduce((sum, x) => sum + Number(x.hours || 0), 0) / recent.length).toFixed(1);
        if (sAvg) sAvg.textContent = `7d avg: ${avg}h`;
      } else {
        if (sSummary) sSummary.textContent = 'No sleep logged yet';
        if (sAvg) sAvg.textContent = '7d avg: 0h';
      }
      if (sHist) {
        sHist.innerHTML = sleepLogs.slice(0, 7).map((s) => `
          <div class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-black/5 text-xs">
            <span><strong>${escapeHtml(s.date)}</strong> · ${s.hours} hrs · ${escapeHtml(s.quality)}</span>
            <button type="button" onclick="deleteSleepLog('${s.id}')" class="text-muted hover:text-rose-500">✕</button>
          </div>`).join('');
      }

      // 52-Week Consistency Heatmap (364 days)
      const hmGrid = document.getElementById('heatmap-grid');
      const hmStats = document.getElementById('heatmap-stats');
      if (hmGrid) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const start = new Date(today);
        start.setDate(today.getDate() - 363);
        let activeDays = 0;
        const cells = [];
        for (let i = 0; i < 364; i++) {
          const d = new Date(start);
          d.setDate(start.getDate() + i);
          const iso = toIsoDate(d);
          const level = Math.max(0, Math.min(4, Number(tr.checkins[iso]) || 0));
          if (level > 0) activeDays += 1;
          cells.push(`<div class="heatmap-cell hm-${level}" title="${iso}: level ${level}"></div>`);
        }
        hmGrid.innerHTML = cells.join('');
        if (hmStats) hmStats.textContent = `${activeDays} active day${activeDays === 1 ? '' : 's'} across the last 364 days`;
      }

      // 5-Week Monthly Habit Tracker Grid + Bar Chart + Weekly Pie Charts
      const habits = Array.isArray(state.habits) ? state.habits : [];
      const startIso = getHabitStartDate();
      const startDate = parseIsoDate(startIso);
      const startInput = document.getElementById('habit-start-date');
      if (startInput && document.activeElement !== startInput) startInput.value = startIso;
      const monthLabel = document.getElementById('habit-month-label');
      if (monthLabel) monthLabel.textContent = startDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

      const weekColors = [
        { name: 'WEEK 1', bar: '#f87171', soft: 'rgba(248, 113, 113, 0.22)' },
        { name: 'WEEK 2', bar: '#fbbf24', soft: 'rgba(251, 191, 36, 0.24)' },
        { name: 'WEEK 3', bar: '#34d399', soft: 'rgba(52, 211, 153, 0.24)' },
        { name: 'WEEK 4', bar: '#38bdf8', soft: 'rgba(56, 189, 248, 0.24)' },
        { name: 'WEEK 5', bar: '#c084fc', soft: 'rgba(192, 132, 252, 0.24)' },
      ];
      const dayLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      const days35 = Array.from({ length: 35 }, (_, i) => {
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        return {
          idx: i,
          weekIdx: Math.floor(i / 7),
          iso: toIsoDate(d),
          dom: d.getDate(),
          dow: dayLetters[d.getDay()],
          isWeekend: d.getDay() === 0 || d.getDay() === 6,
        };
      });

      const todayIso = toIsoDate(new Date());
      let totalDone35 = 0;
      const totalPossible35 = habits.length * 35;

      // Daily completion bar chart
      const barChartEl = document.getElementById('habit-bar-chart');
      if (barChartEl) {
        barChartEl.innerHTML = days35.map((day) => {
          const done = habits.filter((h) => h.log?.[day.iso]).length;
          totalDone35 += done;
          const pctDay = habits.length ? Math.round((done / habits.length) * 100) : 0;
          const color = weekColors[day.weekIdx].bar;
          return `<div class="flex-1 min-w-[18px] h-full flex flex-col items-center justify-end gap-0.5" title="${day.iso}: ${done}/${habits.length} (${pctDay}%)">
            <span class="text-[8px] font-bold text-muted tabular-nums">${pctDay}%</span>
            <div class="w-full rounded-t-md transition-all duration-300" style="height:${Math.max(4, pctDay * 0.72)}px; background:${color}; opacity:${pctDay === 0 ? 0.22 : 0.92};"></div>
            <span class="text-[9px] font-semibold text-muted tabular-nums">${day.dom}</span>
          </div>`;
        }).join('');
      }
      const overallPctEl = document.getElementById('habit-overall-pct');
      if (overallPctEl) {
        const overallPct = totalPossible35 ? Math.round((totalDone35 / totalPossible35) * 100) : 0;
        overallPctEl.textContent = `${overallPct}% (${totalDone35}/${totalPossible35}) this 5-week cycle`;
      }

      // 35-day matrix grid
      const matrixEl = document.getElementById('habit-matrix-grid');
      if (matrixEl) {
        const weekHeader = `<div class="grid grid-cols-[190px_repeat(35,minmax(24px,1fr))] border-b border-[var(--glass-border)]">
          <div class="p-2 font-bold uppercase tracking-wider text-muted flex items-center">Daily Habits</div>
          ${weekColors.map((wc) => `<div class="col-span-7 text-center font-bold py-1.5 border-l border-[var(--glass-border)]" style="background:${wc.soft};">${wc.name}</div>`).join('')}
        </div>`;

        const dayNumRow = `<div class="grid grid-cols-[190px_repeat(35,minmax(24px,1fr))] border-b border-[var(--glass-border)] text-center">
          <div class="px-2 py-1 text-left font-semibold text-muted">Day of Month / Streak</div>
          ${days35.map((d) => `<div class="py-1 border-l border-[var(--glass-border)] tabular-nums font-bold ${d.iso === todayIso ? 'underline' : ''}" style="${d.iso === todayIso ? `color:var(--accent);` : ''}">${d.dom}</div>`).join('')}
        </div>`;

        const dowRow = `<div class="grid grid-cols-[190px_repeat(35,minmax(24px,1fr))] border-b border-[var(--glass-border)] text-center text-[10px]">
          <div class="px-2 py-1 text-left text-muted">Day of Week</div>
          ${days35.map((d) => `<div class="py-1 border-l border-[var(--glass-border)] font-semibold ${d.isWeekend ? 'font-bold' : 'text-muted'}" style="${d.isWeekend ? `background:${weekColors[d.weekIdx].soft};` : ''}">${d.dow}</div>`).join('')}
        </div>`;

        const habitRows = habits.length ? habits.map((h, hIdx) => {
          const streak = computeHabitStreak(h);
          const cells = days35.map((d) => {
            const checked = Boolean(h.log?.[d.iso]);
            const wc = weekColors[d.weekIdx];
            return `<button type="button" onclick="toggleHabitDate('${h.id}','${d.iso}')" title="${escapeHtml(h.name)} · ${d.iso}" class="h-8 border-l border-[var(--glass-border)] flex items-center justify-center text-[9px] font-bold transition hover:opacity-85" style="background:${checked ? wc.soft : 'transparent'}; color:${checked ? 'inherit' : 'transparent'};">${checked ? 'Yes' : '·'}</button>`;
          }).join('');
          return `<div class="grid grid-cols-[190px_repeat(35,minmax(24px,1fr))] border-b border-[var(--glass-border)] last:border-b-0 items-center">
            <div class="px-2 py-1 flex items-center justify-between gap-1.5 min-w-0">
              <div class="min-w-0">
                <p class="font-semibold truncate">${hIdx + 1}. ${escapeHtml(h.name)}</p>
                <span class="text-[9px] font-bold text-muted">${streak > 0 ? `🔥 ${streak}d streak` : 'No streak yet'}</span>
              </div>
              <button type="button" onclick="deleteHabit('${h.id}')" class="text-[10px] text-muted hover:text-rose-500 shrink-0" title="Delete habit">✕</button>
            </div>
            ${cells}
          </div>`;
        }).join('') : `<div class="p-6 text-center text-muted text-xs">No habits yet. Add your first habit above!</div>`;

        matrixEl.innerHTML = weekHeader + dayNumRow + dowRow + habitRows;
      }

      // Weekly Progress Donut Charts
      const piesEl = document.getElementById('habit-weekly-pies');
      if (piesEl) {
        piesEl.innerHTML = weekColors.map((wc, wIdx) => {
          const wDays = days35.slice(wIdx * 7, wIdx * 7 + 7);
          const done = wDays.reduce((sum, d) => sum + habits.filter((h) => h.log?.[d.iso]).length, 0);
          const total = habits.length * 7;
          const pctW = total ? Math.round((done / total) * 100) : 0;
          const pendingPct = 100 - pctW;
          return `<div class="p-3 rounded-2xl health-subcard flex items-center gap-3">
            <div class="w-14 h-14 rounded-full shrink-0 flex items-center justify-center relative" style="background: conic-gradient(${wc.bar} ${pctW}%, rgba(148,163,184,0.22) ${pctW}% 100%);">
              <div class="w-9 h-9 rounded-full glass-strong flex items-center justify-center text-[10px] font-bold tabular-nums">${pctW}%</div>
            </div>
            <div class="min-w-0 text-[11px]">
              <p class="font-bold">${wc.name}</p>
              <p class="text-muted tabular-nums">${done} / ${total} done</p>
              <p class="text-[10px] text-muted">${pendingPct}% pending</p>
            </div>
          </div>`;
        }).join('');
      }

      // Quick Habits card on Today tab (synced to today's date in log)
      const quickEl = document.getElementById('quick-habits-list');
      if (quickEl) {
        quickEl.innerHTML = habits.length ? habits.map((h) => {
          const checked = Boolean(h.log?.[todayIso]);
          const streak = computeHabitStreak(h);
          return `<label class="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-black/5 border border-[var(--glass-border)] text-sm cursor-pointer">
            <span class="flex items-center gap-2.5 min-w-0">
              <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleHabitDate('${h.id}', '${todayIso}')" class="w-4 h-4 accent-purple-500 cursor-pointer shrink-0" />
              <span class="truncate ${checked ? 'line-through opacity-60' : 'font-medium'}">${escapeHtml(h.name)}</span>
            </span>
            ${streak > 0 ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full accent-soft-bg shrink-0">🔥 ${streak}d</span>` : ''}
          </label>`;
        }).join('') : '<p class="text-xs text-muted">No habits yet.</p>';
      }
    }

    /* ======================================================
       EXERCISE LIBRARY, DO-ALONG, PERIOD TRACKER & VITAMIN
    ====================================================== */
    let activeExerciseGroup = 'All';
    let runnerExerciseName = '';
    let exerciseModalName = null;
    let doAlongModalOpen = false;
    let activePeriodBrush = 'medium';

    const EXERCISE_LIBRARY = [
      { name: 'Morning Yoga Flow', group: 'Yoga', sets: 1, reps: 29, weight: 0, bg: '#f5f3ff' },
      { name: '10 Minute Leg Day', group: 'Legs', sets: 3, reps: 10, weight: 0, bg: '#eff6ff' },
      { name: 'Yoga to Lose Weight', group: 'Yoga', sets: 1, reps: 12, weight: 0, bg: '#fdf4ff' },
      { name: '12 Night Stretches', group: 'Recovery', sets: 1, reps: 12, weight: 0, bg: '#f5f3ff' },
    ];

    function getGuideImageSrc(ex) {
      const safeName = escapeHtml(ex.name);
      const bg = ex.bg || '#f5f3ff';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="160"><rect width="120" height="160" rx="12" fill="${bg}"/><text x="60" y="84" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#2d2238">${safeName}</text></svg>`;
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }

    function setExerciseGroup(group) {
      activeExerciseGroup = group;
      document.querySelectorAll('.ex-group-btn').forEach((btn) => {
        const active = btn.dataset.group === group;
        btn.classList.toggle('accent-btn', active);
        btn.classList.toggle('border', !active);
        btn.classList.toggle('border-[var(--glass-border)]', !active);
      });
      renderExerciseLibrary();
    }

    function pickExerciseFromLibrary(name, sets, reps, weight) {
      const exEl = document.getElementById('gym-exercise');
      const sEl = document.getElementById('gym-sets');
      const rEl = document.getElementById('gym-reps');
      const wEl = document.getElementById('gym-weight');
      if (exEl) exEl.value = name;
      if (sEl) sEl.value = sets;
      if (rEl) rEl.value = reps;
      if (wEl) wEl.value = weight || '';
      showToast(`Loaded ${name} into log form`);
    }

    function selectGuidedExercise(name) {
      runnerExerciseName = name;
      renderExerciseLibrary();
      showToast(`Selected guide: ${name}`);
    }

    function openExerciseModal(name) {
      exerciseModalName = name;
      const ex = EXERCISE_LIBRARY.find((e) => e.name === name);
      if (!ex) return;
      const backdrop = document.getElementById('exercise-modal-backdrop');
      document.getElementById('exercise-modal-title').textContent = ex.name;
      document.getElementById('exercise-modal-meta').innerHTML = `<span class="px-2 py-0.5 rounded-lg accent-soft-bg font-semibold">${ex.group}</span><span>${ex.sets} set(s) · ${ex.reps} moves</span>`;
      document.getElementById('exercise-modal-body').innerHTML = `<div class="flex flex-col items-center gap-3"><img src="${getGuideImageSrc(ex)}" alt="${escapeHtml(ex.name)}" class="w-48 rounded-2xl border border-[var(--glass-border)]" /><button type="button" onclick="pickExerciseFromLibrary('${escapeHtml(ex.name)}', ${ex.sets}, ${ex.reps}, ${ex.weight}); closeExerciseModal();" class="accent-btn px-4 py-2 rounded-xl text-xs font-semibold">Use in Gym Log</button></div>`;
      backdrop.classList.remove('hidden');
      backdrop.classList.add('flex');
    }

    function closeExerciseModal() {
      exerciseModalName = null;
      const backdrop = document.getElementById('exercise-modal-backdrop');
      if (backdrop) { backdrop.classList.add('hidden'); backdrop.classList.remove('flex'); }
    }

    function openGuideLightbox(name) {
      const ex = EXERCISE_LIBRARY.find((e) => e.name === name);
      if (!ex) return;
      const img = document.getElementById('guide-lightbox-img');
      const title = document.getElementById('guide-lightbox-title');
      const backdrop = document.getElementById('guide-lightbox-backdrop');
      if (img) img.src = getGuideImageSrc(ex);
      if (title) title.textContent = ex.name;
      guideZoom = 1; guidePanX = 0; guidePanY = 0;
      applyGuideTransform();
      backdrop.classList.remove('hidden');
      backdrop.classList.add('flex');
    }

    function closeGuideLightbox() {
      const backdrop = document.getElementById('guide-lightbox-backdrop');
      if (backdrop) { backdrop.classList.add('hidden'); backdrop.classList.remove('flex'); }
    }

    function adjustGuideZoom(delta) {
      guideZoom = Math.max(0.5, Math.min(3, guideZoom + delta));
      applyGuideTransform();
    }

    function resetGuideZoom() {
      guideZoom = 1; guidePanX = 0; guidePanY = 0;
      applyGuideTransform();
    }

    function toggleGuideFullscreen() {
      const el = document.getElementById('guide-lightbox-backdrop');
      if (!document.fullscreenElement) el?.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    }

    function handleGuideWheelZoom(e) {
      e.preventDefault();
      adjustGuideZoom(e.deltaY < 0 ? 0.15 : -0.15);
    }

    function startGuidePan(e) {
      isGuidePanning = true;
      guidePanStartX = e.clientX - guidePanX;
      guidePanStartY = e.clientY - guidePanY;
    }

    function openDoAlongModal() {
      doAlongModalOpen = true;
      const backdrop = document.getElementById('do-along-modal-backdrop');
      document.getElementById('do-along-modal-body').innerHTML = `<p class="text-sm text-muted">Pick a guide from Exercise Corner and follow along at your own pace.</p>`;
      backdrop.classList.remove('hidden');
      backdrop.classList.add('flex');
    }

    function closeDoAlongModal() {
      doAlongModalOpen = false;
      const backdrop = document.getElementById('do-along-modal-backdrop');
      if (backdrop) { backdrop.classList.add('hidden'); backdrop.classList.remove('flex'); }
    }

    async function hydrateGuideImages() {}
    async function hydrateVideoGuides(onlySlot = null) {
      const media = ensureMediaUrls();
      const slots = onlySlot ? [onlySlot] : ['dura', 'zumba2'];
      slots.forEach((slot) => {
        const wrap = document.getElementById(`${slot}-video-player-wrap`);
        const urlInput = document.getElementById(`${slot}-video-url`);
        const cloudUrl = media.videos[slot];
        const manualUrl = state.gym?.videoUrls?.[slot];
        const localUrl = localVideoObjectUrls[slot];
        const src = localUrl || cloudUrl || manualUrl || '';
        if (urlInput && manualUrl !== undefined && document.activeElement !== urlInput) urlInput.value = manualUrl || '';
        if (!wrap) return;
        if (!src) {
          wrap.innerHTML = `<p class="text-xs text-white/60 px-4 text-center">No video uploaded yet</p>`;
        } else if (src.includes('drive.google.com') && src.includes('/preview')) {
          wrap.innerHTML = `<iframe src="${escapeHtml(src)}" allow="autoplay; fullscreen" class="w-full h-[240px] border-0"></iframe>`;
        } else if (src.includes('youtube.com') || src.includes('youtu.be')) {
          wrap.innerHTML = `<a href="${escapeHtml(src)}" target="_blank" rel="noopener" class="text-xs font-semibold text-white underline px-4">Open YouTube Video ↗</a>`;
        } else {
          wrap.innerHTML = `<video src="${escapeHtml(src)}" controls class="w-full max-h-[260px] object-contain"></video>`;
        }
      });
    }
    function openVideoModal() {}
    function closeVideoModal() {
      const b = document.getElementById('video-modal-backdrop');
      if (b) { b.classList.add('hidden'); b.classList.remove('flex'); }
    }
    function toggleVideoFullscreen() {}
    async function handleVideoUpload(event, slot, label) {
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if (localVideoObjectUrls[slot]) URL.revokeObjectURL(localVideoObjectUrls[slot]);
      const localUrl = URL.createObjectURL(file);
      localVideoObjectUrls[slot] = localUrl;
      const wrap = document.getElementById(`${slot}-video-player-wrap`);
      if (wrap) wrap.innerHTML = `<video src="${localUrl}" controls class="w-full max-h-[260px] object-contain"></video>`;
      if (firebaseUser) {
        showToast(`Uploading ${label} to cloud…`);
        const cloudUrl = await uploadMediaToStorage('videos', slot, file);
        if (cloudUrl) {
          showToast(`Saved ${label} to Google Drive`);
          hydrateVideoGuides(slot);
        } else {
          showToast(`Playing ${label} locally (cloud upload failed)`);
        }
      } else {
        showToast(`Sign in to Firebase to save ${label} to the cloud`);
      }
    }
    async function clearVideoSlot(slot) {
      if (localVideoObjectUrls[slot]) {
        URL.revokeObjectURL(localVideoObjectUrls[slot]);
        delete localVideoObjectUrls[slot];
      }
      await deleteMediaFromStorage('videos', slot);
      if (state.gym?.videoUrls) state.gym.videoUrls[slot] = '';
      saveState();
      hydrateVideoGuides(slot);
      showToast('Video cleared');
    }
    function saveVideoUrl(slot) {
      const url = (document.getElementById(`${slot}-video-url`)?.value || '').trim();
      if (localVideoObjectUrls[slot]) {
        URL.revokeObjectURL(localVideoObjectUrls[slot]);
        delete localVideoObjectUrls[slot];
      }
      state.gym = state.gym || {};
      state.gym.videoUrls = state.gym.videoUrls || {};
      state.gym.videoUrls[slot] = url;
      saveState();
      hydrateVideoGuides(slot);
      showToast('Video URL saved');
    }

    function saveVitals() {
      state.gym = state.gym || {};
      state.gym.vitals = {
        restingHr: document.getElementById('vital-hr')?.value || '',
        bloodPressure: document.getElementById('vital-bp')?.value || '',
        spo2: document.getElementById('vital-spo2')?.value || '',
        readiness: document.getElementById('vital-readiness')?.value || '',
        updatedAt: toIsoDate(new Date()),
      };
      saveState();
      renderGym();
      showToast('Vitals saved');
    }

    const PERIOD_TYPES = [
      { key: 'spotting', label: 'Spotting', color: '#f87171' },
      { key: 'light', label: 'Light', color: '#fbcfe8' },
      { key: 'medium', label: 'Medium', color: '#fb7185' },
      { key: 'heavy', label: 'Heavy', color: '#991b1b' },
      { key: 'cramps', label: 'Cramps', color: '#dc2626' },
      { key: 'headache', label: 'Headache', color: '#450a0a' },
    ];
    const PERIOD_MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    const PERIOD_MONTH_FULL = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    function ensurePeriodTracker() {
      if (!state.periodTracker) state.periodTracker = structuredClone(DEFAULT_STATE.periodTracker);
      if (!state.periodTracker.entries) state.periodTracker.entries = {};
      if (!state.periodTracker.cycleLengths) state.periodTracker.cycleLengths = {};
      if (!state.periodTracker.notes) state.periodTracker.notes = {};
      if (!state.periodTracker.vitaminTakenByDate) state.periodTracker.vitaminTakenByDate = {};
      return state.periodTracker;
    }

    function renderVitaminTile(animate = false) {
      const pt = ensurePeriodTracker();
      const todayIso = toIsoDate(new Date());
      const taken = Boolean(pt.vitaminTakenByDate[todayIso]);
      const svg = document.getElementById('vitamin-capsule-svg');
      const faceNeutral = document.getElementById('capsule-face-neutral');
      const faceHappy = document.getElementById('capsule-face-happy');
      const badge = document.getElementById('vitamin-status-badge');
      const sub = document.getElementById('vitamin-subtitle');
      const btn = document.getElementById('vitamin-toggle-btn');

      if (faceNeutral) faceNeutral.classList.toggle('hidden', taken);
      if (faceHappy) faceHappy.classList.toggle('hidden', !taken);
      if (badge) {
        badge.textContent = taken ? 'Taken today' : 'Not taken';
        badge.className = `text-[10px] font-bold px-2.5 py-0.5 rounded-full ${taken ? 'bg-emerald-500/20 text-emerald-700' : 'bg-black/10 text-muted'}`;
      }
      if (sub) sub.textContent = taken ? 'Your vitamin capsule is so happy!' : 'Tap the capsule or button when taken';
      if (btn) btn.textContent = taken ? '✓ Taken Today (Undo)' : 'Mark Vitamin Taken';
      if (svg) {
        svg.classList.remove('is-happy');
        if (taken && animate) {
          void svg.offsetWidth;
          svg.classList.add('is-happy');
        }
      }
    }

    function toggleVitaminTaken() {
      const pt = ensurePeriodTracker();
      const todayIso = toIsoDate(new Date());
      pt.vitaminTakenByDate[todayIso] = !pt.vitaminTakenByDate[todayIso];
      markHabitToday(/vitamin/i, pt.vitaminTakenByDate[todayIso]);
      saveState();
      renderHabits();
      renderVitaminTile(true);
      renderTodayDashboard();
      if (pt.vitaminTakenByDate[todayIso]) showToast('Yay! Daily vitamin taken');
    }

    function renderExerciseLibrary() {
      const list = document.getElementById('exercise-library-list');
      if (!list) return;
      const items = activeExerciseGroup === 'All' ? EXERCISE_LIBRARY : EXERCISE_LIBRARY.filter((ex) => ex.group === activeExerciseGroup);
      list.innerHTML = items.map((ex) => `
        <div class="p-2.5 rounded-xl health-subcard border ${runnerExerciseName === ex.name ? 'border-[var(--accent)]' : 'border-[var(--glass-border)]'} space-y-2">
          <div class="flex items-start gap-2.5">
            <img src="${getGuideImageSrc(ex)}" alt="${escapeHtml(ex.name)}" onclick="openGuideLightbox('${escapeHtml(ex.name)}')" class="w-12 h-16 object-cover rounded-lg border border-[var(--glass-border)] shrink-0 cursor-zoom-in" />
            <div class="min-w-0 flex-1">
              <button type="button" onclick="openExerciseModal('${escapeHtml(ex.name)}')" class="text-left w-full"><p class="text-xs font-bold leading-snug truncate">${escapeHtml(ex.name)}</p><p class="text-[10px] text-muted">${ex.group} · ${ex.reps} moves</p></button>
              <div class="flex flex-wrap items-center gap-1 mt-1.5">
                <button type="button" onclick="openGuideLightbox('${escapeHtml(ex.name)}')" class="text-[10px] font-semibold px-2 py-0.5 rounded-lg border border-[var(--glass-border)]">Zoom</button>
                <button type="button" onclick="selectGuidedExercise('${escapeHtml(ex.name)}')" class="text-[10px] font-semibold px-2 py-0.5 rounded-lg border border-[var(--glass-border)]">Guide</button>
                <button type="button" onclick="pickExerciseFromLibrary('${escapeHtml(ex.name)}', ${ex.sets}, ${ex.reps}, ${ex.weight})" class="text-[10px] font-semibold px-2 py-0.5 rounded-lg accent-soft-bg">Use</button>
              </div>
            </div>
          </div>
        </div>`).join('');
    }

    function shiftPeriodYear(delta) {
      const pt = ensurePeriodTracker();
      pt.year = (Number(pt.year) || new Date().getFullYear()) + delta;
      saveState();
      renderPeriodTracker();
    }

    function selectPeriodBrush(brush) {
      activePeriodBrush = brush;
      renderPeriodTracker();
    }

    function togglePeriodCell(monthIdx, day) {
      const pt = ensurePeriodTracker();
      const key = `${pt.year}-${monthIdx + 1}-${day}`;
      if (activePeriodBrush === 'clear' || pt.entries[key] === activePeriodBrush) {
        delete pt.entries[key];
      } else {
        pt.entries[key] = activePeriodBrush;
      }
      saveState();
      renderPeriodTracker();
    }

    function savePeriodCycleLength(monthIdx, val) {
      const pt = ensurePeriodTracker();
      const key = `${pt.year}-${monthIdx + 1}`;
      const trimmed = String(val || '').trim();
      if (!trimmed) delete pt.cycleLengths[key];
      else pt.cycleLengths[key] = trimmed;
      saveState();
    }

    function savePeriodNotes(val) {
      const pt = ensurePeriodTracker();
      pt.notes[String(pt.year)] = String(val || '');
      saveState();
    }

    function renderPeriodTracker() {
      const pt = ensurePeriodTracker();
      const y = pt.year;
      const yearLabel = document.getElementById('period-year-label');
      if (yearLabel) yearLabel.textContent = String(y);

      const legendEl = document.getElementById('period-legend-buttons');
      if (legendEl) {
        legendEl.innerHTML = PERIOD_TYPES.map((t) => {
          const active = activePeriodBrush === t.key;
          return `<button type="button" onclick="selectPeriodBrush('${t.key}')" class="flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition health-pill-chip ${active ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/40' : 'hover:opacity-90'}">
            <span class="w-3.5 h-3.5 rounded-[4px] border border-black/20 shrink-0" style="background:${t.color};"></span>
            <span class="truncate">${escapeHtml(t.label)}</span>
          </button>`;
        }).join('');
      }
      const clearBtn = document.getElementById('period-brush-clear');
      if (clearBtn) {
        clearBtn.classList.toggle('accent-btn', activePeriodBrush === 'clear');
      }

      const gridEl = document.getElementById('period-tracker-grid');
      if (gridEl) {
        const typeMap = Object.fromEntries(PERIOD_TYPES.map((t) => [t.key, t]));
        const headerRow = `<div class="grid grid-cols-[24px_repeat(12,22px)] gap-[2px] mb-1 text-center text-[10px] font-bold text-muted">
          <div></div>${PERIOD_MONTHS.map((m) => `<div>${m}</div>`).join('')}
        </div>`;
        const dayRows = Array.from({ length: 31 }, (_, dIdx) => {
          const day = dIdx + 1;
          const cells = PERIOD_MONTHS.map((_, mIdx) => {
            const key = `${y}-${mIdx + 1}-${day}`;
            const val = pt.entries[key];
            const info = val ? typeMap[val] : null;
            const bg = info ? info.color : 'rgba(255,255,255,0.65)';
            const emptyCls = info ? '' : ' period-cell-empty';
            const title = `${PERIOD_MONTH_FULL[mIdx]} ${day}, ${y}${info ? ` · ${info.label}` : ''}`;
            return `<button type="button" onclick="togglePeriodCell(${mIdx}, ${day})" title="${escapeHtml(title)}" class="w-[22px] h-[16px] rounded-[3px] border border-black/15 hover:scale-110 transition-transform${emptyCls}" style="background:${bg};"></button>`;
          }).join('');
          return `<div class="grid grid-cols-[24px_repeat(12,22px)] gap-[2px] items-center">
            <span class="text-[9px] font-semibold text-muted text-right pr-1 tabular-nums">${day}</span>${cells}
          </div>`;
        }).join('');
        gridEl.innerHTML = headerRow + dayRows;
      }

      const cycleEl = document.getElementById('period-cycle-lengths');
      if (cycleEl) {
        cycleEl.innerHTML = PERIOD_MONTH_FULL.map((mName, mIdx) => {
          const key = `${y}-${mIdx + 1}`;
          const val = pt.cycleLengths[key] || '';
          return `<div class="rounded-xl health-pill-chip p-1.5 text-center">
            <div class="text-[9px] font-bold text-muted">${mName}</div>
            <input type="text" value="${escapeHtml(val)}" placeholder="—" onchange="savePeriodCycleLength(${mIdx}, this.value)" class="w-full text-center text-[11px] font-bold text-rose-600 bg-transparent border-0 p-0 focus:outline-none" />
          </div>`;
        }).join('');
      }

      const notesEl = document.getElementById('period-notes-input');
      if (notesEl && document.activeElement !== notesEl) {
        notesEl.value = pt.notes[String(y)] || '';
      }
      renderVitaminTile(false);
    }

    /* ======================================================
       DAILY WEIGHT PIXEL TRACKER & GYM LOG HELPERS
    ====================================================== */
    let selectedWeightDate = null;

    function addWeightEntry(e) {
      e.preventDefault();
      const dateInput = document.getElementById('weight-date');
      const valInput = document.getElementById('weight-value');
      const noteInput = document.getElementById('weight-note');
      const date = (dateInput?.value || toIsoDate(new Date())).trim();
      const kg = Number(valInput?.value);
      const note = (noteInput?.value || '').trim();
      if (!date || !(kg > 0)) return;

      state.gym = state.gym || {};
      state.gym.weights = Array.isArray(state.gym.weights) ? state.gym.weights : [];
      const existing = state.gym.weights.find((w) => w.date === date);
      if (existing) {
        existing.kg = kg;
        existing.note = note;
      } else {
        state.gym.weights.unshift({ id: `w_${Date.now()}`, date, kg, note });
      }
      selectedWeightDate = date;
      if (valInput) valInput.value = '';
      if (noteInput) noteInput.value = '';
      saveState();
      renderGym();
      showToast(`Saved ${kg} kg for ${date}`);
    }

    function deleteWeightEntry(id) {
      if (!state.gym || !Array.isArray(state.gym.weights)) return;
      state.gym.weights = state.gym.weights.filter((w) => w.id !== id);
      saveState();
      renderGym();
      showToast('Weight entry deleted');
    }

    function selectWeightPixel(isoDate) {
      selectedWeightDate = isoDate;
      const dateInput = document.getElementById('weight-date');
      const valInput = document.getElementById('weight-value');
      const noteInput = document.getElementById('weight-note');
      const entry = (state.gym?.weights || []).find((w) => w.date === isoDate);
      if (dateInput) dateInput.value = isoDate;
      if (valInput) valInput.value = entry ? entry.kg : '';
      if (noteInput) noteInput.value = entry ? (entry.note || '') : '';
      renderWeightPixelMap();
      if (valInput) valInput.focus();
    }

    function renderWeightPixelMap() {
      const grid = document.getElementById('weight-pixel-grid');
      const streakBadge = document.getElementById('weight-streak-badge');
      const inspector = document.getElementById('weight-pixel-inspector');
      if (!grid) return;

      const weights = (state.gym?.weights || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
      const byDate = {};
      const deltaByDate = {};
      weights.forEach((w, idx) => {
        byDate[w.date] = w;
        if (idx === 0) deltaByDate[w.date] = null;
        else deltaByDate[w.date] = Number((Number(w.kg) - Number(weights[idx - 1].kg)).toFixed(1));
      });

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayIso = toIsoDate(today);
      // Calendar year, filling from 1 January on the left
      const year = today.getFullYear();
      const start = new Date(year, 0, 1);
      const totalDays = new Date(year, 1, 29).getMonth() === 1 ? 366 : 365;

      let loggedCount = 0;
      const cells = [];
      for (let i = 0; i < totalDays; i++) {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        const iso = toIsoDate(d);
        const entry = byDate[iso];
        let cls = 'wp-empty';
        let tip = `${iso} · No entry`;
        if (entry) {
          loggedCount += 1;
          const delta = deltaByDate[iso];
          if (delta === null) {
            cls = 'wp-base';
            tip = `${iso} · ${entry.kg} kg (base)${entry.note ? ` · ${entry.note}` : ''}`;
          } else if (delta < 0) {
            cls = 'wp-loss';
            tip = `${iso} · ${entry.kg} kg (${delta} kg)${entry.note ? ` · ${entry.note}` : ''}`;
          } else if (delta > 0) {
            cls = 'wp-gain';
            tip = `${iso} · ${entry.kg} kg (+${delta} kg)${entry.note ? ` · ${entry.note}` : ''}`;
          } else {
            cls = 'wp-same';
            tip = `${iso} · ${entry.kg} kg (0.0 kg)${entry.note ? ` · ${entry.note}` : ''}`;
          }
        }
        const isToday = iso === todayIso ? ' is-today' : '';
        const isSelected = iso === selectedWeightDate ? ' is-selected' : '';
        cells.push(`<button type="button" onclick="selectWeightPixel('${iso}')" class="wpixel ${cls}${isToday}${isSelected}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}"></button>`);
      }

      grid.innerHTML = cells.join('');
      if (streakBadge) streakBadge.textContent = `${loggedCount} / ${totalDays} days`;

      if (inspector) {
        if (selectedWeightDate) {
          const entry = byDate[selectedWeightDate];
          const delta = deltaByDate[selectedWeightDate];
          if (entry) {
            const deltaStr = delta === null ? 'Base entry' : (delta === 0 ? 'Steady (0.0 kg)' : `${delta > 0 ? '+' : ''}${delta} kg vs prev`);
            inspector.innerHTML = `<span><strong>${escapeHtml(selectedWeightDate)}:</strong> ${entry.kg} kg · ${deltaStr}${entry.note ? ` · ${escapeHtml(entry.note)}` : ''}</span><span class="text-[10px]">Loaded in form above to edit</span>`;
          } else {
            inspector.innerHTML = `<span><strong>${escapeHtml(selectedWeightDate)}:</strong> No weight logged yet.</span><span class="text-[10px]">Enter a weight above to log this day</span>`;
          }
        } else {
          inspector.innerHTML = `<span>Click any pixel to inspect, log, or edit that day's weight.</span>`;
        }
      }
    }

    function addGymSession(e) {
      e.preventDefault();
      const exercise = (document.getElementById('gym-exercise')?.value || '').trim();
      const sets = Math.max(1, Number(document.getElementById('gym-sets')?.value) || 1);
      const reps = Math.max(1, Number(document.getElementById('gym-reps')?.value) || 1);
      const weight = Number(document.getElementById('gym-weight')?.value) || 0;
      if (!exercise) return;
      state.gym = state.gym || {};
      state.gym.sessions = Array.isArray(state.gym.sessions) ? state.gym.sessions : [];
      state.gym.sessions.unshift({ id: `g_${Date.now()}`, date: toIsoDate(new Date()), exercise, sets, reps, weight });
      e.target.reset();
      markHabitToday(/exercise|workout/i, true);
      saveState();
      renderGym();
      renderHabits();
      showToast(`Logged ${exercise}`);
    }

    function deleteGymSession(id) {
      if (!state.gym || !Array.isArray(state.gym.sessions)) return;
      state.gym.sessions = state.gym.sessions.filter((s) => s.id !== id);
      saveState();
      renderGym();
    }

    function renderGym() {
      const gym = state.gym || DEFAULT_STATE.gym;
      const v = gym.vitals || {};
      const hrEl = document.getElementById('vital-hr'), bpEl = document.getElementById('vital-bp'), spo2El = document.getElementById('vital-spo2'), readinessEl = document.getElementById('vital-readiness');
      if (hrEl && document.activeElement !== hrEl) hrEl.value = v.restingHr ?? '';
      if (bpEl && document.activeElement !== bpEl) bpEl.value = v.bloodPressure ?? '';
      if (spo2El && document.activeElement !== spo2El) spo2El.value = v.spo2 ?? '';
      if (readinessEl && document.activeElement !== readinessEl) readinessEl.value = v.readiness ?? '';
      const vUpdated = document.getElementById('vitals-updated-label');
      if (vUpdated && v.updatedAt) vUpdated.textContent = `Last updated: ${v.updatedAt}`;

      const weights = (gym.weights || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const weightDateInput = document.getElementById('weight-date');
      if (weightDateInput && !weightDateInput.value) weightDateInput.value = toIsoDate(new Date());
      const HEIGHT_CM = 149;
      const latestWeight = (state.gym?.weights || []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date))).pop();
      const wBmi = document.getElementById('weight-bmi-badge');
      if (wBmi) wBmi.textContent = latestWeight ? `BMI: ${(Number(latestWeight.kg) / (HEIGHT_CM / 100) ** 2).toFixed(1)}` : 'BMI: —';
      const wSummary = document.getElementById('weight-summary'), wAvg = document.getElementById('weight-avg-badge'), wDelta = document.getElementById('weight-delta-badge'), wHist = document.getElementById('weight-history');
      if (weights.length) {
        const latest = Number(weights[0].kg), baseline = Number(weights[weights.length - 1].kg), diff = Number((latest - baseline).toFixed(1));
        const from = new Date(`${weights[0].date}T00:00:00`);
        from.setDate(from.getDate() - 6);
        const recent7 = weights.filter((x) => x.date >= toIsoDate(from));
        const avg7 = (recent7.reduce((sum, x) => sum + Number(x.kg || 0), 0) / recent7.length).toFixed(1);
        const prevDiff = weights.length > 1 ? Number((latest - Number(weights[1].kg)).toFixed(1)) : null;
        if (wSummary) wSummary.textContent = `Latest: ${latest} kg (${weights[0].date})${prevDiff !== null ? ` · ${prevDiff > 0 ? '+' : ''}${prevDiff} kg vs prev day` : ''} · ${weights.length} days`;
        if (wAvg) wAvg.textContent = `7d avg: ${avg7} kg`;
        if (wDelta) wDelta.textContent = diff === 0 ? 'No overall change' : `${diff > 0 ? '+' : ''}${diff} kg overall`;
      } else {
        if (wSummary) wSummary.textContent = 'One entry per day · track daily & 7-day trends';
        if (wAvg) wAvg.textContent = '7d avg: —';
        if (wDelta) wDelta.textContent = 'No delta yet';
      }
      if (wHist) {
        wHist.innerHTML = weights.slice(0, 14).map((w, idx) => {
          const nextOlder = weights[idx + 1];
          const dayDelta = nextOlder ? Number((Number(w.kg) - Number(nextOlder.kg)).toFixed(1)) : null;
          const deltaText = dayDelta === null ? '' : (dayDelta === 0 ? '0.0' : `${dayDelta > 0 ? '+' : ''}${dayDelta}`);
          return `<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl health-subcard text-xs">
            <div class="flex items-center gap-2 min-w-0"><span class="font-bold text-muted shrink-0">${escapeHtml(w.date)}</span><span class="font-bold">${w.kg} kg</span>${deltaText ? `<span class="px-1.5 py-0.5 rounded-md accent-soft-bg text-[10px] font-semibold">${deltaText}</span>` : ''}${w.note ? `<span class="text-muted truncate">${escapeHtml(w.note)}</span>` : ''}</div>
            <button type="button" onclick="deleteWeightEntry('${w.id}')" class="text-muted hover:text-rose-500 shrink-0" title="Delete entry">✕</button>
          </div>`;
        }).join('');
      }
      renderWeightPixelMap();

      const sessions = gym.sessions || [];
      const badge = document.getElementById('gym-summary-badge');
      if (badge) badge.textContent = `${sessions.length} session${sessions.length === 1 ? '' : 's'}`;
      const list = document.getElementById('gym-sessions-list');
      if (list) {
        list.innerHTML = sessions.length ? sessions.map((s) => `
          <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-black/5">
            <div><p class="text-sm font-bold">${escapeHtml(s.exercise)}</p><p class="text-xs text-muted">${s.sets} sets × ${s.reps} reps${s.weight > 0 ? ` @ ${s.weight} kg` : ''} · ${escapeHtml(s.date)}</p></div>
            <button type="button" onclick="deleteGymSession('${s.id}')" class="text-xs text-muted hover:text-rose-500">✕</button>
          </div>`).join('') : '<p class="text-sm text-muted py-4 text-center">No sessions logged yet.</p>';
      }
      renderExerciseLibrary();
    }

    /* ======================================================
       KITCHEN & RECIPE BOX
    ====================================================== */
    function addMealPlan(e) { e.preventDefault(); const slot = document.getElementById('meal-slot').value; const name = document.getElementById('meal-name').value.trim(); if (!name) return; state.kitchen.meals.push({ id: `m_${Date.now()}`, slot, name, done: false }); document.getElementById('meal-name').value = ''; saveState(); renderKitchen(); }
    function toggleMeal(id) { const m = state.kitchen.meals.find((x) => x.id === id); if (m) m.done = !m.done; saveState(); renderKitchen(); }
    function deleteMeal(id) { state.kitchen.meals = state.kitchen.meals.filter((x) => x.id !== id); saveState(); renderKitchen(); }
    function addGroceryItem(e) { e.preventDefault(); const name = document.getElementById('grocery-name').value.trim(); if (!name) return; state.kitchen.groceries.push({ id: `gr_${Date.now()}`, name, done: false }); document.getElementById('grocery-name').value = ''; saveState(); renderKitchen(); }
    function toggleGrocery(id) { const g = state.kitchen.groceries.find((x) => x.id === id); if (g) g.done = !g.done; saveState(); renderKitchen(); }
    function clearCheckedGroceries() { state.kitchen.groceries = state.kitchen.groceries.filter((x) => !x.done); saveState(); renderKitchen(); }
    function addRecipe(e) {
      e.preventDefault();
      const title = document.getElementById('recipe-title').value.trim();
      const time = document.getElementById('recipe-time').value.trim() || '15m';
      const tag = document.getElementById('recipe-tag').value;
      const ingredients = document.getElementById('recipe-ingredients').value.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
      const steps = document.getElementById('recipe-steps').value.trim();
      if (!title || !ingredients.length || !steps) return;
      state.kitchen.recipes.unshift({ id: `rc_${Date.now()}`, title, time, tag, ingredients, steps });
      e.target.reset(); saveState(); renderKitchen(); showToast('Recipe saved');
    }
    function closeRecipeModal() { recipeModalMode = null; editingRecipeId = null; const b = document.getElementById('recipe-modal-backdrop'); if (b) { b.classList.add('hidden'); b.classList.remove('flex'); } }
    function openRecipeModal(id, mode = 'view') {
      const recipe = (state.kitchen.recipes || []).find((r) => r.id === id);
      if (!recipe) return;
      recipeModalMode = mode; editingRecipeId = id;
      const backdrop = document.getElementById('recipe-modal-backdrop');
      document.getElementById('recipe-modal-title').textContent = recipe.title;
      document.getElementById('recipe-modal-meta').innerHTML = `<span class="px-2 py-0.5 rounded-lg accent-soft-bg font-semibold">${escapeHtml(recipe.tag)}</span><span>${escapeHtml(recipe.time)}</span>`;
      const bodyEl = document.getElementById('recipe-modal-body');
      bodyEl.innerHTML = mode === 'edit' ? `
        <div class="space-y-3">
          <input id="edit-recipe-title" type="text" value="${escapeHtml(recipe.title)}" class="w-full rounded-xl px-3 py-2 text-sm" />
          <div class="grid grid-cols-2 gap-2">
            <input id="edit-recipe-time" type="text" value="${escapeHtml(recipe.time)}" class="rounded-xl px-3 py-2 text-sm" />
            <select id="edit-recipe-tag" class="rounded-xl px-3 py-2 text-sm">${['Breakfast','Lunch','Snack','Dinner'].map((t) => `<option value="${t}" ${recipe.tag === t ? 'selected' : ''}>${t}</option>`).join('')}</select>
          </div>
          <textarea id="edit-recipe-ingredients" rows="3" class="w-full rounded-xl p-3 text-sm">${escapeHtml((recipe.ingredients || []).join('\n'))}</textarea>
          <textarea id="edit-recipe-steps" rows="4" class="w-full rounded-xl p-3 text-sm">${escapeHtml(recipe.steps || '')}</textarea>
          <div class="flex justify-end gap-2"><button type="button" onclick="closeRecipeModal()" class="px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--glass-border)]">Cancel</button><button type="button" onclick="saveRecipeEdit('${id}')" class="accent-btn px-4 py-2 rounded-xl text-xs font-semibold">Save Changes</button></div>
        </div>` : `
        <div class="space-y-3">
          <div><p class="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">Ingredients</p><ul class="list-disc list-inside text-sm space-y-1">${(recipe.ingredients || []).map((ing) => `<li>${escapeHtml(ing)}</li>`).join('')}</ul></div>
          <div><p class="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">Steps</p><p class="text-sm leading-relaxed whitespace-pre-line">${escapeHtml(recipe.steps || '')}</p></div>
          <div class="flex justify-end gap-2 pt-2"><button type="button" onclick="deleteRecipe('${id}')" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-500 border border-[var(--glass-border)]">Delete</button><button type="button" onclick="openRecipeModal('${id}', 'edit')" class="accent-btn px-4 py-2 rounded-xl text-xs font-semibold">Edit Recipe</button></div>
        </div>`;
      backdrop.classList.remove('hidden'); backdrop.classList.add('flex');
    }
    function saveRecipeEdit(id) {
      const r = (state.kitchen.recipes || []).find((x) => x.id === id);
      if (!r) return;
      r.title = document.getElementById('edit-recipe-title').value.trim() || r.title;
      r.time = document.getElementById('edit-recipe-time').value.trim() || r.time;
      r.tag = document.getElementById('edit-recipe-tag').value;
      r.ingredients = document.getElementById('edit-recipe-ingredients').value.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
      r.steps = document.getElementById('edit-recipe-steps').value.trim();
      saveState(); closeRecipeModal(); renderKitchen(); showToast('Recipe updated');
    }
    function deleteRecipe(id) { state.kitchen.recipes = (state.kitchen.recipes || []).filter((r) => r.id !== id); saveState(); closeRecipeModal(); renderKitchen(); showToast('Recipe deleted'); }
    function renderKitchen() {
      const k = state.kitchen || DEFAULT_STATE.kitchen;
      const meals = k.meals || [], doneMeals = meals.filter((m) => m.done).length;
      const badge = document.getElementById('meal-count-badge'); if (badge) badge.textContent = `${doneMeals}/${meals.length} done`;
      const mealsEl = document.getElementById('meals-list');
      if (mealsEl) mealsEl.innerHTML = meals.map((m) => `<div class="flex items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-sm"><label class="flex items-center gap-2.5 cursor-pointer min-w-0"><input type="checkbox" ${m.done ? 'checked' : ''} onchange="toggleMeal('${m.id}')" class="w-4 h-4 accent-purple-500 cursor-pointer" /><span class="text-xs font-bold px-2 py-0.5 rounded-lg accent-soft-bg shrink-0">${escapeHtml(m.slot)}</span><span class="truncate ${m.done ? 'line-through opacity-60' : 'font-medium'}">${escapeHtml(m.name)}</span></label><button type="button" onclick="deleteMeal('${m.id}')" class="text-xs text-muted hover:text-rose-500">✕</button></div>`).join('');
      const groceryEl = document.getElementById('grocery-list');
      if (groceryEl) groceryEl.innerHTML = (k.groceries || []).map((g) => `<div class="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-black/5 text-sm"><label class="flex items-center gap-2.5 cursor-pointer"><input type="checkbox" ${g.done ? 'checked' : ''} onchange="toggleGrocery('${g.id}')" class="w-4 h-4 accent-purple-500 cursor-pointer" /><span class="${g.done ? 'line-through opacity-60' : ''}">${escapeHtml(g.name)}</span></label></div>`).join('');
      const recipes = k.recipes || [];
      const rBadge = document.getElementById('recipe-count-badge'); if (rBadge) rBadge.textContent = `${recipes.length} recipe${recipes.length === 1 ? '' : 's'}`;
      const recipesEl = document.getElementById('recipes-list');
      if (recipesEl) recipesEl.innerHTML = recipes.map((r) => `<div onclick="openRecipeModal('${r.id}', 'view')" class="p-4 rounded-2xl bg-black/5 border border-[var(--glass-border)] hover:border-[var(--accent)] transition cursor-pointer space-y-1.5"><div class="flex items-center justify-between gap-2"><p class="font-serif text-base font-bold truncate">${escapeHtml(r.title)}</p><span class="text-[11px] font-semibold px-2 py-0.5 rounded-full accent-soft-bg shrink-0">${escapeHtml(r.tag)}</span></div><p class="text-xs text-muted">${escapeHtml(r.time)} · ${(r.ingredients || []).length} ingredients</p></div>`).join('');
    }

    /* ======================================================
       HOME INVENTORY
    ====================================================== */
    const INVENTORY_CATEGORIES = [
      { key: 'Pantry', icon: '🌾' },
      { key: 'Stationery', icon: '✏️' },
      { key: 'Skin Care', icon: '🧴' },
      { key: 'Cosmetics', icon: '💄' },
      { key: 'Detergents & Cleaning', icon: '🧼' },
    ];
    function setInventoryCategory(category) {
      activeInventoryCategory = category;
      if (category !== 'All') openInventoryDrawer = category;
      document.querySelectorAll('.inv-cat-btn').forEach((btn) => { const a = btn.dataset.invCat === category; btn.classList.toggle('accent-btn', a); btn.classList.toggle('border', !a); btn.classList.toggle('border-[var(--glass-border)]', !a); });
      renderInventory();
    }
    function openCupboardDrawer(category) { openInventoryDrawer = category; renderInventory(); document.getElementById('inventory-drawer')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    function toggleInventoryLowOnly() { inventoryLowOnly = !inventoryLowOnly; document.getElementById('inventory-low-toggle')?.classList.toggle('accent-btn', inventoryLowOnly); renderInventory(); }
    function addInventoryItem(e) {
      e.preventDefault();
      const name = (document.getElementById('inv-name')?.value || '').trim();
      if (!name) return;
      state.inventory = state.inventory || [];
      state.inventory.unshift({
        id: `inv_${Date.now()}`,
        name,
        category: document.getElementById('inv-category')?.value || 'Pantry',
        qty: Math.max(0, Number(document.getElementById('inv-qty')?.value) || 0),
        unit: (document.getElementById('inv-unit')?.value || '').trim() || 'pcs',
        minQty: Math.max(0, Number(document.getElementById('inv-min')?.value) || 0),
        expDate: (document.getElementById('inv-exp')?.value || '').trim(),
        shelfLife: (document.getElementById('inv-shelf')?.value || '').trim(),
        note: (document.getElementById('inv-note')?.value || '').trim(),
      });
      e.target.reset(); saveState(); renderInventory(); showToast(`Added ${name}`);
    }
    function adjustInventoryQty(id, delta) { const item = (state.inventory || []).find((x) => x.id === id); if (!item) return; item.qty = Math.max(0, Number(item.qty || 0) + delta); saveState(); renderInventory(); }
    function deleteInventoryItem(id) { state.inventory = (state.inventory || []).filter((x) => x.id !== id); saveState(); renderInventory(); }
    function renderInventory() {
      const cupboardsEl = document.getElementById('inventory-cupboards'), listEl = document.getElementById('inventory-list');
      if (!listEl) return;
      const items = state.inventory || [], lowItems = items.filter((i) => Number(i.qty || 0) <= Number(i.minQty || 0));
      const totalBadge = document.getElementById('inventory-total-badge'), lowBadge = document.getElementById('inventory-low-badge');
      if (totalBadge) totalBadge.textContent = `${items.length} item${items.length === 1 ? '' : 's'}`;
      if (lowBadge) lowBadge.textContent = `${lowItems.length} to restock`;
      const iconMap = Object.fromEntries(INVENTORY_CATEGORIES.map((c) => [c.key, c.icon]));
      if (cupboardsEl) {
        cupboardsEl.innerHTML = INVENTORY_CATEGORIES.map((cat) => {
          const catItems = items.filter((i) => i.category === cat.key), restockCount = catItems.filter((i) => Number(i.qty || 0) <= Number(i.minQty || 0)).length, skipCount = catItems.length - restockCount, isOpen = openInventoryDrawer === cat.key;
          return `<button type="button" onclick="openCupboardDrawer('${cat.key}')" class="w-full text-left p-3.5 rounded-2xl transition border ${isOpen ? 'glass-strong border-[var(--accent)] ring-2 ring-[var(--accent)]/30 translate-x-1' : 'bg-white/55 border-[var(--glass-border)] hover:bg-white/75'} space-y-2">
            <div class="flex items-center justify-between gap-2"><div class="flex items-center gap-2.5 min-w-0"><span class="text-xl shrink-0">${cat.icon}</span><div class="min-w-0"><p class="font-serif text-base font-bold leading-tight truncate">${escapeHtml(cat.key)}</p><p class="text-[11px] text-muted">${catItems.length} in stock · ${skipCount} skip buying</p></div></div><span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${restockCount > 0 ? 'bg-rose-500/15 text-rose-600' : 'bg-emerald-600/20 text-emerald-950'}">${restockCount > 0 ? `${restockCount} restock` : 'No spend'}</span></div>
          </button>`;
        }).join('');
      }
      const query = (document.getElementById('inventory-search')?.value || '').trim().toLowerCase();
      const drawerCategory = activeInventoryCategory === 'All' ? openInventoryDrawer : activeInventoryCategory;
      const filtered = items.filter((item) => {
        if (!query && activeInventoryCategory !== 'All' && item.category !== activeInventoryCategory) return false;
        if (!query && activeInventoryCategory === 'All' && item.category !== drawerCategory) return false;
        if (inventoryLowOnly && Number(item.qty || 0) > Number(item.minQty || 0)) return false;
        if (query && !`${item.name} ${item.category} ${item.note || ''}`.toLowerCase().includes(query)) return false;
        return true;
      });
      const drawerTitle = document.getElementById('inventory-drawer-title');
      if (drawerTitle) drawerTitle.textContent = query ? `Search Results (${filtered.length})` : `${iconMap[drawerCategory] || '📦'} ${drawerCategory} Drawer`;
      listEl.innerHTML = filtered.length ? filtered.map((item) => {
        const qty = Number(item.qty || 0), minQty = Number(item.minQty || 0), isLow = qty <= minQty;
        let expBadge = '';
        if (item.expDate) {
          const daysLeft = Math.ceil((parseIsoDate(item.expDate) - new Date(new Date().setHours(0, 0, 0, 0))) / 86400000);
          if (daysLeft < 0) expBadge = `<span class="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-rose-500/20 text-rose-600">Expired</span>`;
          else if (daysLeft <= 30) expBadge = `<span class="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-400/25 text-amber-800">Exp in ${daysLeft}d</span>`;
          else expBadge = `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-black/5 text-muted">Exp: ${escapeHtml(item.expDate)}</span>`;
        }
        const shelfText = item.shelfLife ? ` · Shelf life: ${escapeHtml(item.shelfLife)}` : '';
        return `<div class="p-4 rounded-2xl glass-strong border ${isLow ? 'border-rose-400/70' : 'border-emerald-500/35'} flex items-center justify-between gap-3">
          <div class="min-w-0 space-y-1"><div class="flex flex-wrap items-center gap-1"><span class="text-xs font-bold px-2 py-0.5 rounded-lg accent-soft-bg">${iconMap[item.category] || '📦'} ${escapeHtml(item.category)}</span>${expBadge}</div><p class="text-sm font-bold truncate">${escapeHtml(item.name)}</p><p class="text-[11px] text-muted truncate">Keep ≥ ${minQty} ${escapeHtml(item.unit || 'pcs')}${shelfText}${item.note ? ` · ${escapeHtml(item.note)}` : ''}</p></div>
          <div class="flex items-center gap-1.5 shrink-0"><button type="button" onclick="adjustInventoryQty('${item.id}', -1)" class="w-7 h-7 rounded-lg border border-[var(--glass-border)] text-xs font-bold">−</button><span class="min-w-[3rem] text-center text-xs font-bold px-2 py-1 rounded-lg bg-black/5">${qty} ${escapeHtml(item.unit || 'pcs')}</span><button type="button" onclick="adjustInventoryQty('${item.id}', 1)" class="w-7 h-7 rounded-lg accent-btn text-xs font-bold">+</button><button type="button" onclick="deleteInventoryItem('${item.id}')" class="ml-1 text-xs text-muted hover:text-rose-500">✕</button></div>
        </div>`;
      }).join('') : '<p class="md:col-span-2 text-sm text-muted py-6 text-center">No items in this drawer match your filter.</p>';
    }

    /* WEALTH 360 DASHBOARD & EXCEL SYNC */
    const WEALTH_SPEND_CATEGORIES = ['Food', 'Home', 'Fun', 'Getting around', 'Self-care', 'Shopping', 'Health', 'Other'];
    let activeWealthTab = 'overview';
    let activeSpendCategory = 'Food';

    function ensureWealth360() {
      if (!state.wealth360) state.wealth360 = structuredClone(DEFAULT_STATE.wealth360);
      ['accounts', 'creditCards', 'investments', 'savings', 'income', 'bills', 'spends'].forEach((k) => {
        if (!Array.isArray(state.wealth360[k])) state.wealth360[k] = [];
      });
      return state.wealth360;
    }

    function formatMoney(n) {
      const val = Number(n) || 0;
      const sign = val < 0 ? '-' : '';
      return `${sign}₹${Math.abs(val).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
    }

    function setWealthTab(tab) {
      activeWealthTab = tab;
      document.querySelectorAll('.wtab-btn').forEach((b) => {
        const active = b.dataset.wtab === tab;
        b.classList.toggle('accent-btn', active);
        b.classList.toggle('hover:bg-black/5', !active);
      });
      renderWealth();
    }

    function selectSpendCategory(cat) {
      activeSpendCategory = cat;
      document.querySelectorAll('#w360-spend-cats .cat-pill').forEach((b) => b.classList.toggle('active', b.dataset.cat === cat));
    }

    function rolloverMonthMoney() {
      const w = ensureWealth360();
      w.bills = w.bills.map((b) => ({ ...b, status: 'Due' }));
      w.spends = [];
      saveState();
      renderWealth();
      showToast('Fresh month started — bills reset to Due & spends cleared');
    }

    function getCardLimitMetrics(card, allCards = ensureWealth360().creditCards) {
      const group = card.limitGroup || (/^icici/i.test(card.name || '') ? 'ICICI' : /^uni\b/i.test(card.name || '') ? 'UNI' : /^scapia/i.test(card.name || '') ? 'Scapia' : '');
      if (!group) {
        const lim = Number(card.limit) || 0;
        const bal = Number(card.balance) || 0;
        return { limit: lim, used: bal, available: Math.max(0, lim - bal), util: lim > 0 ? ((bal / lim) * 100).toFixed(1) : '0.0', shared: false, group: '' };
      }
      const peers = allCards.filter((c) => {
        const cg = c.limitGroup || (/^icici/i.test(c.name || '') ? 'ICICI' : /^uni\b/i.test(c.name || '') ? 'UNI' : /^scapia/i.test(c.name || '') ? 'Scapia' : '');
        return cg === group;
      });
      const sharedLimit = peers.reduce((m, c) => Math.max(m, Number(c.limit) || 0), 0);
      const sharedUsed = peers.reduce((s, c) => s + (Number(c.balance) || 0), 0);
      return {
        limit: sharedLimit,
        used: sharedUsed,
        available: Math.max(0, sharedLimit - sharedUsed),
        util: sharedLimit > 0 ? ((sharedUsed / sharedLimit) * 100).toFixed(1) : '0.0',
        shared: peers.length > 1,
        group,
      };
    }

    function computeWealthTotals() {
      const w = ensureWealth360();
      const liquidAccounts = w.accounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);
      const cardDebt = w.creditCards.reduce((s, c) => s + (Number(c.balance) || 0), 0);
      const seenGroups = new Set();
      const cardLimit = w.creditCards.reduce((s, c) => {
        const m = getCardLimitMetrics(c, w.creditCards);
        if (m.group) {
          if (seenGroups.has(m.group)) return s;
          seenGroups.add(m.group);
          return s + m.limit;
        }
        return s + m.limit;
      }, 0);
      const investmentsValue = w.investments.reduce((s, i) => s + (Number(i.currentValue) || 0), 0);
      const investmentsCost = w.investments.reduce((s, i) => s + (Number(i.invested) || 0), 0);
      const savingsTotal = w.savings.reduce((s, g) => s + (Number(g.saved) || 0), 0);
      const totalIncome = w.income.reduce((s, x) => s + (Number(x.amount) || 0), 0);
      const billsPaid = w.bills.filter((b) => b.status === 'Paid').reduce((s, b) => s + (Number(b.amount) || 0), 0);
      const billsDue = w.bills.filter((b) => b.status !== 'Paid').reduce((s, b) => s + (Number(b.amount) || 0), 0);
      const totalSpends = w.spends.reduce((s, x) => s + (Number(x.amount) || 0), 0);
      const netWorth = liquidAccounts + investmentsValue - cardDebt;
      const cashFlowLeft = totalIncome - billsPaid - billsDue - totalSpends;
      return { liquidAccounts, cardDebt, cardLimit, investmentsValue, investmentsCost, savingsTotal, totalIncome, billsPaid, billsDue, totalSpends, netWorth, cashFlowLeft };
    }

    // CRUD Actions
    async function pushWealthUpsert(partial, silent = true) {
      const url = (state.gsheetUrl || document.getElementById('gsheet-url-input')?.value || '').trim();
      const token = (state.gsheetToken || document.getElementById('gsheet-token-input')?.value || '').trim();
      const statusEl = document.getElementById('gsheet-status-text');
      if (!url) return false;
      try {
        if (!silent && statusEl) statusEl.textContent = 'Syncing Wealth updates…';
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type: 'wealth_upsert', token, ...partial }),
        });
        const data = await resp.json();
        if (!data || !data.ok) throw new Error(data?.error || 'Apps Script returned an error');
        const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (statusEl) statusEl.textContent = `Wealth upserted (${(data.updatedSheets || []).join(', ') || 'ok'}) at ${stamp}`;
        if (!silent) showToast(`Synced ${(data.updatedSheets || []).length} tab(s) safely`);
        return true;
      } catch (err) {
        if (statusEl) statusEl.textContent = `Upsert failed: ${err.message || 'Check URL'}`;
        if (!silent) showToast(`Wealth sync failed: ${err.message || 'Check URL'}`);
        return false;
      }
    }

    function addW360Account(e) {
      e.preventDefault();
      const acc = {
        id: `wa_${Date.now()}`,
        name: document.getElementById('wa-name').value.trim(),
        type: document.getElementById('wa-type').value,
        institution: document.getElementById('wa-inst').value.trim(),
        balance: Number(document.getElementById('wa-bal').value) || 0,
        updatedAt: toIsoDate(new Date()),
        notes: document.getElementById('wa-notes').value.trim(),
      };
      ensureWealth360().accounts.unshift(acc);
      e.target.reset(); saveState(); renderWealth(); showToast('Account saved');
      pushWealthUpsert({ accounts: [{ accountName: acc.name, balance: acc.balance, lastUpdated: acc.updatedAt, notes: acc.notes }] }, true);
    }

    function addW360Card(e) {
      e.preventDefault();
      ensureWealth360().creditCards.unshift({
        id: `wc_${Date.now()}`,
        name: document.getElementById('wc-name').value.trim(),
        issuer: document.getElementById('wc-issuer').value.trim(),
        limit: Number(document.getElementById('wc-limit').value) || 0,
        balance: Number(document.getElementById('wc-bal').value) || 0,
        dueDate: document.getElementById('wc-due').value,
        status: document.getElementById('wc-status').value,
      });
      e.target.reset(); saveState(); renderWealth(); showToast('Credit card saved');
    }

    function addW360Investment(e) {
      e.preventDefault();
      ensureWealth360().investments.unshift({
        id: `wi_${Date.now()}`,
        name: document.getElementById('wi-name').value.trim(),
        assetClass: document.getElementById('wi-class').value,
        platform: document.getElementById('wi-platform').value.trim(),
        invested: Number(document.getElementById('wi-inv').value) || 0,
        currentValue: Number(document.getElementById('wi-cur').value) || 0,
        notes: document.getElementById('wi-notes').value.trim(),
      });
      e.target.reset(); saveState(); renderWealth(); showToast('Investment saved');
    }

    function addW360Saving(e) {
      e.preventDefault();
      ensureWealth360().savings.unshift({
        id: `ws_${Date.now()}`,
        goal: document.getElementById('ws-goal').value.trim(),
        target: Number(document.getElementById('ws-target').value) || 0,
        saved: Number(document.getElementById('ws-saved').value) || 0,
        targetDate: document.getElementById('ws-date').value,
        account: document.getElementById('ws-acc').value.trim(),
      });
      e.target.reset(); saveState(); renderWealth(); showToast('Savings goal saved');
    }

    function toggleAllocDestFields(dest) {
      const bankWrap = document.getElementById('alloc-bank-wrap');
      const existingInvWrap = document.getElementById('alloc-existing-inv-wrap');
      const customNameWrap = document.getElementById('alloc-jewel-wrap');
      const nameInput = document.getElementById('alloc-jewel-name');
      const isBank = dest === 'bank';
      const isMarket = dest === 'mf' || dest === 'stocks';

      if (bankWrap) bankWrap.classList.toggle('hidden', !isBank);
      if (existingInvWrap) existingInvWrap.classList.toggle('hidden', !isMarket);
      if (customNameWrap) {
        if (isBank) {
          customNameWrap.classList.add('hidden');
        } else if (isMarket) {
          const selVal = document.getElementById('alloc-existing-inv')?.value || '__new__';
          customNameWrap.classList.toggle('hidden', selVal !== '__new__');
        } else {
          customNameWrap.classList.remove('hidden');
        }
      }
      if (nameInput) {
        const placeholders = {
          gold: 'Scheme / item (e.g., Tanishq Gold Scheme, Gold Ring)',
          silver: 'Item name (e.g., Silver Anklet, Silver Coin)',
          mf: 'New Mutual Fund name',
          stocks: 'New Stock name',
        };
        nameInput.placeholder = placeholders[dest] || 'Asset / Scheme name';
      }
    }

    function onAllocExistingInvChange(val) {
      const customNameWrap = document.getElementById('alloc-jewel-wrap');
      if (customNameWrap) customNameWrap.classList.toggle('hidden', val !== '__new__');
    }

    function allocateMonthlySavings(e) {
      e.preventDefault();
      const w = ensureWealth360();
      const amount = Number(document.getElementById('alloc-amt')?.value) || 0;
      const dest = document.getElementById('alloc-dest')?.value || 'bank';
      const goalId = document.getElementById('alloc-goal-id')?.value || '';
      const markBillPaid = Boolean(document.getElementById('alloc-mark-bill')?.checked);
      if (amount <= 0) return showToast('Enter a savings amount greater than 0');

      const todayIso = toIsoDate(new Date());
      const upsertPayload = {};
      let destLabel = 'Bank / RD';

      if (dest === 'bank') {
        const accId = document.getElementById('alloc-bank-id')?.value;
        const acc = w.accounts.find((a) => a.id === accId) || w.accounts[0];
        if (acc) {
          acc.balance = Number(acc.balance || 0) + amount;
          acc.updatedAt = todayIso;
          destLabel = acc.name;
          upsertPayload.accounts = [{
            accountName: acc.name,
            balance: acc.balance,
            lastUpdated: acc.updatedAt,
            notes: acc.notes || '',
          }];
        }
      } else {
        const classMap = { gold: 'Gold', silver: 'Silver', mf: 'Mutual Fund', stocks: 'Stocks' };
        const defaultNameMap = {
          gold: 'Gold Scheme / Jewellery',
          silver: 'Silver Jewellery',
          mf: 'Monthly Mutual Fund SIP',
          stocks: 'Direct Stocks',
        };
        const assetClass = classMap[dest] || 'Gold';
        const isMarket = dest === 'mf' || dest === 'stocks';
        const selectedInvId = isMarket ? (document.getElementById('alloc-existing-inv')?.value || '__new__') : '__new__';

        if (isMarket && selectedInvId !== '__new__') {
          const existingById = w.investments.find((i) => i.id === selectedInvId);
          if (existingById) {
            existingById.invested = Number(existingById.invested || 0) + amount;
            existingById.currentValue = Number(existingById.currentValue || 0) + amount;
            destLabel = existingById.name;
          }
        } else {
          const rawName = (document.getElementById('alloc-jewel-name')?.value || '').trim();
          const label = rawName || defaultNameMap[dest];
          destLabel = label;
          const existing = w.investments.find((i) => String(i.name || '').toLowerCase() === label.toLowerCase());
          if (existing) {
            existing.invested = Number(existing.invested || 0) + amount;
            existing.currentValue = Number(existing.currentValue || 0) + amount;
          } else {
            w.investments.unshift({
              id: `wi_${Date.now()}`,
              name: label,
              assetClass,
              platform: isMarket ? 'SIP / Broker' : 'Personal',
              invested: amount,
              currentValue: amount,
              notes: `Allocated ${todayIso}`,
            });
          }
        }
      }

      if (goalId) {
        const goalObj = w.savings.find((g) => g.id === goalId);
        if (goalObj) {
          goalObj.saved = Number(goalObj.saved || 0) + amount;
        }
      }

      if (markBillPaid) {
        const savBill = w.bills.find((b) => /saving/i.test(b.name || '') || /saving/i.test(b.category || ''));
        if (savBill) {
          savBill.status = 'Paid';
          upsertPayload.bills = [{
            billName: savBill.name,
            category: savBill.category || 'Savings',
            amount: Number(savBill.amount) || amount,
            dueDate: savBill.dueDate || '',
            status: 'Paid',
            autoPay: savBill.autoPay || 'No',
          }];
        }
      }

      saveState();
      renderWealth();
      renderTodayDashboard();
      if (Object.keys(upsertPayload).length > 0) {
        pushWealthUpsert(upsertPayload, true);
      }
      showToast(`Allocated ${formatMoney(amount)} to ${destLabel}!`);
    }

    function allocateMonthlySavings(e) {
      e.preventDefault();
      const w = ensureWealth360();
      const amount = Number(document.getElementById('alloc-amt')?.value) || 0;
      const dest = document.getElementById('alloc-dest')?.value || 'bank';
      const markBillPaid = Boolean(document.getElementById('alloc-mark-bill')?.checked);
      if (amount <= 0) return showToast('Enter a savings amount greater than 0');

      const todayIso = toIsoDate(new Date());
      const upsertPayload = {};

      if (dest === 'bank') {
        const accId = document.getElementById('alloc-bank-id')?.value;
        const acc = w.accounts.find((a) => a.id === accId) || w.accounts[0];
        if (acc) {
          acc.balance = Number(acc.balance || 0) + amount;
          acc.updatedAt = todayIso;
          upsertPayload.accounts = [{
            accountName: acc.name,
            balance: acc.balance,
            lastUpdated: acc.updatedAt,
            notes: acc.notes || '',
          }];
        }
      } else {
        const rawName = (document.getElementById('alloc-jewel-name')?.value || '').trim();
        const label = rawName || (dest === 'gold' ? 'Gold Jewellery' : 'Silver Jewellery');
        const assetClass = dest === 'gold' ? 'Gold' : 'Silver';
        const existing = w.investments.find((i) => String(i.name || '').toLowerCase() === label.toLowerCase());
        if (existing) {
          existing.invested = Number(existing.invested || 0) + amount;
          existing.currentValue = Number(existing.currentValue || 0) + amount;
        } else {
          w.investments.unshift({
            id: `wi_${Date.now()}`,
            name: label,
            assetClass,
            platform: 'Personal',
            invested: amount,
            currentValue: amount,
            notes: `Allocated ${todayIso}`,
          });
        }
      }

      if (markBillPaid) {
        const savBill = w.bills.find((b) => /saving/i.test(b.name || '') || /saving/i.test(b.category || ''));
        if (savBill) {
          savBill.status = 'Paid';
          upsertPayload.bills = [{
            billName: savBill.name,
            category: savBill.category || 'Savings',
            amount: Number(savBill.amount) || amount,
            dueDate: savBill.dueDate || '',
            status: 'Paid',
            autoPay: savBill.autoPay || 'No',
          }];
        }
      }

      saveState();
      renderWealth();
      renderTodayDashboard();
      if (Object.keys(upsertPayload).length > 0) {
        pushWealthUpsert(upsertPayload, true);
      }
      showToast(`Allocated ${formatMoney(amount)} to ${dest === 'bank' ? 'Bank Account' : (dest === 'gold' ? 'Gold' : 'Silver')}!`);
    }

    function addW360Bill(e) {
      e.preventDefault();
      const bill = {
        id: `wb_${Date.now()}`,
        name: document.getElementById('wb-name').value.trim(),
        category: document.getElementById('wb-cat').value,
        amount: Number(document.getElementById('wb-amt').value) || 0,
        dueDate: document.getElementById('wb-due').value,
        status: document.getElementById('wb-status').value,
        autoPay: document.getElementById('wb-auto').value,
      };
      ensureWealth360().bills.unshift(bill);
      e.target.reset(); saveState(); renderWealth(); showToast('Bill added');
      pushWealthUpsert({ bills: [{ billName: bill.name, category: bill.category, amount: bill.amount, dueDate: bill.dueDate, status: bill.status, autoPay: bill.autoPay }] }, true);
    }

    function cycleW360BillStatus(id) {
      const b = ensureWealth360().bills.find((x) => x.id === id);
      if (!b) return;
      const order = ['Due', 'Paid', 'Overdue'];
      b.status = order[(order.indexOf(b.status) + 1) % order.length];
      saveState(); renderWealth();
      pushWealthUpsert({ bills: [{ billName: b.name, category: b.category, amount: b.amount, dueDate: b.dueDate, status: b.status, autoPay: b.autoPay }] }, true);
    }

    function markW360CardPaid(id) {
      const c = ensureWealth360().creditCards.find((x) => x.id === id);
      if (!c) return;
      c.balance = 0;
      c.status = 'Paid Off';
      saveState();
      renderWealth();
      renderTodayDashboard();
      showToast(`${c.name} marked Paid — full limit available`);
      pushWealthUpsert({ creditCards: [{ cardName: c.name, currentBalance: 0, dueDate: c.dueDate || '', status: 'Paid Off' }] }, true);
    }

    function addW360Spend(e) {
      e.preventDefault();
      const w = ensureWealth360();
      const sp = {
        id: `wsp_${Date.now()}`,
        date: document.getElementById('wsp-date').value || toIsoDate(new Date()),
        desc: document.getElementById('wsp-desc').value.trim(),
        category: activeSpendCategory,
        amount: Number(document.getElementById('wsp-amt').value) || 0,
        method: document.getElementById('wsp-method').value,
        notes: document.getElementById('wsp-notes').value.trim(),
      };
      w.spends.unshift(sp);

      const upsertPayload = {
        spends: [{
          date: sp.date,
          description: sp.desc,
          category: sp.category,
          amount: sp.amount,
          paymentMethod: sp.method,
          notes: sp.notes,
        }],
      };

      // If paid using a specific Credit Card, automatically add to that card's balance
      const matchedCard = w.creditCards.find((c) => c.name === sp.method);
      if (matchedCard && sp.amount > 0) {
        matchedCard.balance = Number(((Number(matchedCard.balance) || 0) + sp.amount).toFixed(2));
        matchedCard.status = 'Active';
        upsertPayload.creditCards = [{
          cardName: matchedCard.name,
          currentBalance: matchedCard.balance,
          dueDate: matchedCard.dueDate || '',
          status: matchedCard.status,
        }];
      }

      e.target.reset();
      saveState();
      renderWealth();
      renderTodayDashboard();
      pushWealthUpsert(upsertPayload, true);
      showToast(matchedCard
        ? `Logged ${formatMoney(sp.amount)} on ${matchedCard.name} (card balance updated)`
        : `Logged ${activeSpendCategory} spend`);
    }

    function deleteW360Item(bucket, id) {
      const w = ensureWealth360();
      w[bucket] = (w[bucket] || []).filter((x) => x.id !== id);
      saveState(); renderWealth();
    }

    function adjustW360Field(bucket, id, field, value) {
      const item = (ensureWealth360()[bucket] || []).find((x) => x.id === id);
      if (!item) return;
      item[field] = Number(value) || 0;
      if (bucket === 'accounts') {
        item.updatedAt = toIsoDate(new Date());
        pushWealthUpsert({ accounts: [{ accountName: item.name, balance: item.balance, lastUpdated: item.updatedAt, notes: item.notes || '' }] }, true);
      }
      saveState(); renderWealth();
    }

    function markW360CardPaid(id) {
      const c = ensureWealth360().creditCards.find((x) => x.id === id);
      if (!c) return;
      c.balance = 0;
      c.status = 'Paid Off';
      saveState();
      renderWealth();
      renderTodayDashboard();
      showToast(`${c.name} marked Paid — full limit available`);
    }

    function addW360Spend(e) {
      e.preventDefault();
      ensureWealth360().spends.unshift({
        id: `wsp_${Date.now()}`,
        date: document.getElementById('wsp-date').value || toIsoDate(new Date()),
        desc: document.getElementById('wsp-desc').value.trim(),
        category: activeSpendCategory,
        amount: Number(document.getElementById('wsp-amt').value) || 0,
        method: document.getElementById('wsp-method').value,
        notes: document.getElementById('wsp-notes').value.trim(),
      });
      e.target.reset(); saveState(); renderWealth(); showToast(`Logged ${activeSpendCategory} spend`);
    }

    function deleteW360Item(bucket, id) {
      const w = ensureWealth360();
      w[bucket] = (w[bucket] || []).filter((x) => x.id !== id);
      saveState(); renderWealth();
    }

    function adjustW360Field(bucket, id, field, value) {
      const item = (ensureWealth360()[bucket] || []).find((x) => x.id === id);
      if (!item) return;
      item[field] = Number(value) || 0;
      if (bucket === 'accounts') item.updatedAt = toIsoDate(new Date());
      saveState(); renderWealth();
    }

    // One-click Excel (.xlsx) Export & Import via SheetJS
    function exportWealthToXlsx() {
      if (typeof XLSX === 'undefined') return showToast('SheetJS library not loaded yet');
      const w = ensureWealth360();
      const t = computeWealthTotals();
      const wb = XLSX.utils.book_new();

      const dashboardRows = [
        ['Bora & Seine — Wealth 360 Dashboard', new Date().toLocaleDateString('en-IN')],
        [],
        ['Metric', 'Amount (INR)'],
        ['Net Worth', t.netWorth],
        ['Liquid Accounts', t.liquidAccounts],
        ['Investments Value', t.investmentsValue],
        ['Savings Pots', t.savingsTotal],
        ['Credit Card Debt', t.cardDebt],
        ['Total Income', t.totalIncome],
        ['Bills Paid', t.billsPaid],
        ['Bills Due', t.billsDue],
        ['Total Spends', t.totalSpends],
        ['Left Over Cash Flow', t.cashFlowLeft],
      ];
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(dashboardRows), 'Dashboard');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.accounts.map((a) => ({
        'Account Name': a.name, Type: a.type, Institution: a.institution, 'Balance (INR)': a.balance, 'Last Updated': a.updatedAt, Notes: a.notes || '',
      }))), 'Accounts');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.creditCards.map((c) => ({
        'Card Name': c.name, Issuer: c.issuer, 'Credit Limit (INR)': c.limit, 'Current Balance (INR)': c.balance,
        'Available Limit (INR)': Math.max(0, (Number(c.limit) || 0) - (Number(c.balance) || 0)),
        'Utilization %': c.limit > 0 ? Number(((c.balance / c.limit) * 100).toFixed(1)) : 0,
        'Due Date': c.dueDate || '', Status: c.status || 'Active',
      }))), 'Credit Cards');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.investments.map((i) => ({
        'Asset / Holding': i.name, 'Asset Class': i.assetClass, Platform: i.platform,
        'Invested Amount (INR)': i.invested, 'Current Value (INR)': i.currentValue,
        'Gain / Loss (INR)': (Number(i.currentValue) || 0) - (Number(i.invested) || 0),
        'Return %': i.invested > 0 ? Number((((i.currentValue - i.invested) / i.invested) * 100).toFixed(1)) : 0,
        Notes: i.notes || '',
      }))), 'Investments');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.savings.map((s) => ({
        Goal: s.goal, 'Target Amount (INR)': s.target, 'Saved So Far (INR)': s.saved,
        'Remaining (INR)': Math.max(0, (Number(s.target) || 0) - (Number(s.saved) || 0)),
        'Progress %': s.target > 0 ? Number(((s.saved / s.target) * 100).toFixed(1)) : 0,
        'Target Date': s.targetDate || '', 'Linked Account': s.account || '',
      }))), 'Savings');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.income.map((x) => ({
        Date: x.date || '', Source: x.source, Category: x.category, 'Amount (INR)': x.amount, Account: x.account || '', Recurring: x.recurring || 'No',
      }))), 'Income');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.bills.map((b) => ({
        'Bill Name': b.name, Category: b.category || 'Fixed', 'Amount (INR)': b.amount, 'Due Date': b.dueDate || '', Status: b.status || 'Due', 'Auto-Pay': b.autoPay || 'No',
      }))), 'Bills');

      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(w.spends.map((s) => ({
        Date: s.date || '', Description: s.desc, Category: s.category, 'Amount (INR)': s.amount, 'Payment Method': s.method || 'UPI', Notes: s.notes || '',
      }))), 'Spends');

      XLSX.writeFile(wb, 'Bora_and_Seine_Wealth_Dashboard.xlsx');
      showToast('Exported Bora_and_Seine_Wealth_Dashboard.xlsx');
    }

    function saveGSheetSettings() {
      state.gsheetUrl = (document.getElementById('gsheet-url-input')?.value || '').trim();
      state.gsheetToken = (document.getElementById('gsheet-token-input')?.value || '').trim();
      saveState();
    }

    function buildFullMonthlySheetsAoa() {
      const todayIso = toIsoDate(new Date());
      const w = ensureWealth360();
      const t = computeWealthTotals();
      const pt = ensurePeriodTracker();

      const dashboard = [
        ['Bora & Seine — Full Planner Monthly Export', todayIso],
        [],
        ['Metric', 'Value'],
        ['Priorities Done', `${(state.priorities || []).filter((p) => p.done).length} / ${(state.priorities || []).length || 3}`],
        ['Hydration Today', `${state.trackers?.hydrationGlasses || 0} / ${state.trackers?.hydrationGoal || 8}`],
        ['Active Tasks', (state.tasks || []).filter((x) => !x.done).length],
        ['Daily Vitamin Today', pt.vitaminTakenByDate?.[todayIso] ? 'Taken' : 'Pending'],
        ['Net Worth (INR)', t.netWorth],
        ['Total Income (INR)', t.totalIncome],
        ['Total Spends (INR)', t.totalSpends],
        ['Bills Paid (INR)', t.billsPaid],
        ['Bills Due (INR)', t.billsDue],
        ['Cash Flow Left (INR)', t.cashFlowLeft],
      ];

      const habits = [['Habit', 'Streak (Days)', 'Date', 'Done']];
      (state.habits || []).forEach((h) => {
        const streak = computeHabitStreak(h);
        const dates = Object.keys(h.log || {}).sort();
        if (!dates.length) habits.push([h.name, streak, '', 'No']);
        else dates.forEach((d) => habits.push([h.name, streak, d, h.log[d] ? 'Yes' : 'No']));
      });

      const sleep = [['Date', 'Hours', 'Quality']];
      (state.trackers?.sleepLogs || []).forEach((s) => sleep.push([s.date, s.hours, s.quality]));

      const weights = [['Date', 'Weight (kg)', 'Note']];
      (state.gym?.weights || []).forEach((x) => weights.push([x.date, x.kg, x.note || '']));

      const gymSessions = [['Date', 'Exercise', 'Sets', 'Reps', 'Weight (kg)']];
      (state.gym?.sessions || []).forEach((g) => gymSessions.push([g.date, g.exercise, g.sets, g.reps, g.weight || 0]));

      const period = [['Date Key', 'Flow / Symptom']];
      Object.entries(pt.entries || {}).sort().forEach(([k, v]) => period.push([k, v]));

      const tasks = [['Title', 'Project', 'Priority', 'Done']];
      (state.tasks || []).forEach((x) => tasks.push([x.title, x.project || 'General', x.priority || 'medium', x.done ? 'Yes' : 'No']));

      const calendar = [['Date', 'Time', 'Title', 'Tag']];
      (state.calendar?.events || []).forEach((e) => calendar.push([e.date, e.time || e.hour || '', e.title, e.tag || '']));

      const accounts = [['Account Name', 'Type', 'Institution', 'Balance (INR)', 'Last Updated', 'Notes']];
      w.accounts.forEach((a) => accounts.push([a.name, a.type, a.institution, a.balance, a.updatedAt, a.notes || '']));

      const spends = [['Date', 'Description', 'Category', 'Amount (INR)', 'Method', 'Notes']];
      w.spends.forEach((s) => spends.push([s.date, s.desc, s.category, s.amount, s.method || 'UPI', s.notes || '']));

      const bills = [['Bill Name', 'Category', 'Amount (INR)', 'Due Date', 'Status', 'Auto-Pay']];
      w.bills.forEach((b) => bills.push([b.name, b.category || 'Fixed', b.amount, b.dueDate || '', b.status || 'Due', b.autoPay || 'No']));

      return {
        Dashboard: dashboard,
        Habits: habits,
        'Sleep Logs': sleep,
        'Weight Pixels': weights,
        'Gym Sessions': gymSessions,
        'Period Tracker': period,
        Tasks: tasks,
        Calendar: calendar,
        Accounts: accounts,
        Spends: spends,
        Bills: bills,
      };
    }

    function buildWealthSheetsAoa() {
      const w = ensureWealth360();
      const t = computeWealthTotals();
      return {
        Dashboard: [
          ['Bora & Seine — Wealth 360', new Date().toLocaleDateString('en-IN')],
          [],
          ['Metric', 'Amount (INR)'],
          ['Net Worth', t.netWorth],
          ['Liquid Accounts', t.liquidAccounts],
          ['Investments Value', t.investmentsValue],
          ['Savings Pots', t.savingsTotal],
          ['Credit Card Debt', t.cardDebt],
          ['Total Income', t.totalIncome],
          ['Bills Paid', t.billsPaid],
          ['Bills Due', t.billsDue],
          ['Total Spends', t.totalSpends],
          ['Left Over Cash Flow', t.cashFlowLeft],
        ],
        Accounts: [['Account Name', 'Type', 'Institution', 'Balance (INR)', 'Last Updated', 'Notes'], ...w.accounts.map((a) => [a.name, a.type, a.institution, a.balance, a.updatedAt, a.notes || ''])],
        'Credit Cards': [['Card Name', 'Issuer', 'Credit Limit (INR)', 'Current Balance (INR)', 'Available (INR)', 'Utilization %', 'Due Date', 'Status'], ...w.creditCards.map((c) => {
          const lim = Number(c.limit) || 0;
          const bal = Number(c.balance) || 0;
          return [c.name, c.issuer, lim, bal, Math.max(0, lim - bal), lim > 0 ? Number(((bal / lim) * 100).toFixed(1)) : 0, c.dueDate || '', c.status || 'Active'];
        })],
        Investments: [['Asset / Holding', 'Asset Class', 'Platform', 'Invested Amount (INR)', 'Current Value (INR)', 'Gain / Loss (INR)', 'Return %', 'Notes'], ...w.investments.map((i) => {
          const inv = Number(i.invested) || 0;
          const cur = Number(i.currentValue) || 0;
          return [i.name, i.assetClass, i.platform, inv, cur, cur - inv, inv > 0 ? Number((((cur - inv) / inv) * 100).toFixed(1)) : 0, i.notes || ''];
        })],
        Savings: [['Goal Name', 'Target Amount (INR)', 'Saved So Far (INR)', 'Remaining (INR)', 'Progress %', 'Target Date', 'Linked Account'], ...w.savings.map((s) => {
          const tgt = Number(s.target) || 0;
          const sav = Number(s.saved) || 0;
          return [s.goal, tgt, sav, Math.max(0, tgt - sav), tgt > 0 ? Number(((sav / tgt) * 100).toFixed(1)) : 0, s.targetDate || '', s.account || ''];
        })],
        Income: [['Date', 'Source / Description', 'Category', 'Amount (INR)', 'Account', 'Recurring?'], ...w.income.map((x) => [x.date, x.source, x.category, x.amount, x.account || '', x.recurring || 'No'])],
        Bills: [['Bill Name', 'Category', 'Amount (INR)', 'Due Date', 'Status', 'Auto-Pay?'], ...w.bills.map((b) => [b.name, b.category || 'Fixed', b.amount, b.dueDate || '', b.status || 'Due', b.autoPay || 'No'])],
        Spends: [['Date', 'Description', 'Category', 'Amount (INR)', 'Payment Method', 'Notes'], ...w.spends.map((s) => [s.date, s.desc, s.category, s.amount, s.method || 'UPI', s.notes || ''])],
      };
    }

    function exportFullMonthlyXlsx() {
      if (typeof XLSX === 'undefined') return showToast('SheetJS library not loaded yet');
      const sheets = buildFullMonthlySheetsAoa();
      const wb = XLSX.utils.book_new();
      Object.entries(sheets).forEach(([name, rows]) => {
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), name.slice(0, 31));
      });
      XLSX.writeFile(wb, `Full_Planner_Monthly_Export_${toIsoDate(new Date()).slice(0, 7)}.xlsx`);
      showToast('Exported Full Planner Monthly .xlsx');
    }

    async function syncToGoogleSheet(type = 'full_monthly') {
      const url = (state.gsheetUrl || document.getElementById('gsheet-url-input')?.value || '').trim();
      const token = (state.gsheetToken || document.getElementById('gsheet-token-input')?.value || '').trim();
      const statusEl = document.getElementById('gsheet-status-text');
      if (!url) {
        openSettingsDrawer();
        return showToast('Paste your Apps Script Web App URL in Settings');
      }
      if (type === 'wealth') {
        const w = ensureWealth360();
        return pushWealthUpsert({
          creditCards: w.creditCards.map((c) => ({ cardName: c.name, currentBalance: Number(c.balance) || 0, dueDate: c.dueDate || '', status: c.status || 'Active' })),
          bills: w.bills.map((b) => ({ billName: b.name, category: b.category || 'Fixed', amount: Number(b.amount) || 0, dueDate: b.dueDate || '', status: b.status || 'Due', autoPay: b.autoPay || 'No' })),
          spends: w.spends.map((s) => ({ date: s.date || toIsoDate(new Date()), description: s.desc || '', category: s.category || 'Other', amount: Number(s.amount) || 0, paymentMethod: s.method || 'UPI', notes: s.notes || '' })),
          accounts: w.accounts.map((a) => ({ accountName: a.name, balance: Number(a.balance) || 0, lastUpdated: a.updatedAt || toIsoDate(new Date()), notes: a.notes || '' })),
        }, false);
      }
      const sheets = buildFullMonthlySheetsAoa();
      try {
        if (statusEl) statusEl.textContent = 'Syncing to Google Sheet…';
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type, token, sheets }),
        });
        const data = await resp.json();
        if (!data || !data.ok) {
          throw new Error(data?.error || 'Apps Script returned an error');
        }
        const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (statusEl) statusEl.textContent = `Synced ${data.updatedSheets?.length || 0} tabs at ${stamp}`;
        showToast(`Synced ${data.updatedSheets?.length || 0} tabs to Google Sheet`);
      } catch (err) {
        if (statusEl) statusEl.textContent = `Sync failed: ${err.message || 'Check URL & deployment'}`;
        showToast(`Sheet sync failed: ${err.message || 'Check URL'}`);
      }
    }

    function buildWellnessDailyLogRows() {
      const dateSet = new Set([toIsoDate(new Date())]);
      (state.habits || []).forEach((h) => Object.keys(h.log || {}).forEach((d) => dateSet.add(d)));
      (state.trackers?.sleepLogs || []).forEach((s) => { if (s.date) dateSet.add(s.date); });
      (state.gym?.sessions || []).forEach((g) => { if (g.date) dateSet.add(g.date); });

      const todayIso = toIsoDate(new Date());
      const goalGlasses = Math.max(1, Number(state.trackers?.hydrationGoal) || 8);
      const todayGlasses = Number(state.trackers?.hydrationGlasses) || 0;

      const findHabitChecked = (regex, iso) => (state.habits || []).some((h) => regex.test(h.name || '') && Boolean(h.log?.[iso]));

      return Array.from(dateSet).sort().map((iso) => {
        const gymToday = (state.gym?.sessions || []).filter((g) => g.date === iso);
        const sleepEntry = (state.trackers?.sleepLogs || []).find((s) => s.date === iso);
        const [y, m, d] = iso.split('-').map(Number);
        const periodKey = `${y}-${m}-${d}`;
        const periodVal = state.periodTracker?.entries?.[periodKey] || '';
        const doExercise = gymToday.length > 0 || findHabitChecked(/exercise|workout|gym|move/i, iso);
        const wakeUp6am = findHabitChecked(/wake|6\s*am|morning/i, iso);
        const isToday = iso === todayIso;
        const waterLiters = isToday ? Number(((todayGlasses / goalGlasses) * 2.5).toFixed(2)) : 0;
        const hydrationGoal = isToday ? (todayGlasses >= goalGlasses) : findHabitChecked(/hydrat|water/i, iso);
        const exerciseText = gymToday.map((g) => g.exercise).join(' ').toLowerCase();
        const exerciseType = !doExercise
          ? 'Rest'
          : /run|jog|sprint/.test(exerciseText)
            ? 'Running'
            : /yoga|stretch|pilates/.test(exerciseText)
              ? 'Yoga'
              : /walk|steps/.test(exerciseText)
                ? 'Walking'
                : /cycl|bike/.test(exerciseText)
                  ? 'Cycling'
                  : 'Strength';
        const rawQuality = sleepEntry ? (sleepEntry.quality || '') : '';
        const sleepQualityMap = { Restful: 'Great', Good: 'Good', Light: 'Fair', Groggy: 'Poor' };
        const sleepQuality = sleepQualityMap[rawQuality] || rawQuality;
        const allowedPeriod = { spotting: 'Spotting', light: 'Light', medium: 'Medium', heavy: 'Heavy' };
        const periodCycle = allowedPeriod[String(periodVal).toLowerCase()] || 'None';

        return {
          date: iso,
          doExercise,
          wakeUp6am,
          hydrationGoal,
          waterLiters,
          exerciseType,
          sleepHours: sleepEntry ? Number(sleepEntry.hours) || 0 : 0,
          sleepQuality,
          periodCycle,
          notes: '',
        };
      });
    }

    async function syncWellnessDailyLog() {
      const url = (state.gsheetUrl || document.getElementById('gsheet-url-input')?.value || '').trim();
      const token = (state.gsheetToken || document.getElementById('gsheet-token-input')?.value || '').trim();
      const statusEl = document.getElementById('gsheet-status-text');
      if (!url) {
        openSettingsDrawer();
        return showToast('Paste your Apps Script Web App URL in Settings');
      }
      const dailyLogRows = buildWellnessDailyLogRows();
      const habitsSetupRows = (state.habits || []).map((h) => ({
        name: h.name,
        type: 'Build',
        identity: '',
        anchorHabit: '',
        dailyTarget: '',
        status: 'Active',
      }));
      try {
        if (statusEl) statusEl.textContent = 'Syncing Wellness Daily Log…';
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type: 'habits_daily_log', token, dailyLogRows, habitsSetupRows }),
        });
        const data = await resp.json();
        if (!data || !data.ok) throw new Error(data?.error || 'Apps Script returned an error');
        const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (statusEl) statusEl.textContent = `Wellness synced (${dailyLogRows.length} days) at ${stamp}`;
        showToast(`Synced ${dailyLogRows.length} days to 2027 Wellness Sheet`);
      } catch (err) {
        if (statusEl) statusEl.textContent = `Wellness sync failed: ${err.message || 'Check URL'}`;
        showToast(`Wellness sync failed: ${err.message || 'Check URL'}`);
      }
    }

    async function pullFromGoogleSheet(type = 'full_monthly') {
      const url = (state.gsheetUrl || document.getElementById('gsheet-url-input')?.value || '').trim();
      const token = (state.gsheetToken || document.getElementById('gsheet-token-input')?.value || '').trim();
      const statusEl = document.getElementById('gsheet-status-text');
      if (!url) {
        openSettingsDrawer();
        return showToast('Paste your Apps Script Web App URL in Settings');
      }
      try {
        if (statusEl) statusEl.textContent = 'Pulling from Google Sheet…';
        const qs = new URLSearchParams({ type, token });
        const resp = await fetch(`${url}?${qs.toString()}`);
        const data = await resp.json();
        if (!data || !data.ok || !data.sheets) {
          throw new Error(data?.error || 'Could not read sheets');
        }
        const s = data.sheets;
        const rowsToObjects = (rows, headerHints = []) => {
          if (!Array.isArray(rows) || rows.length < 2) return [];
          // Find the real header row (requires at least 2 matching hints so title/subtitle banners are skipped)
          let headerIdx = 0;
          if (headerHints.length) {
            const bestIdx = rows.findIndex((r) => {
              const cells = r.map((c) => String(c || '').trim().toLowerCase());
              const matchCount = headerHints.filter((hint) => {
                const hl = hint.toLowerCase();
                return cells.some((c) => c === hl || (hl.length >= 4 && c.includes(hl)));
              }).length;
              return matchCount >= Math.min(2, headerHints.length);
            });
            if (bestIdx >= 0) headerIdx = bestIdx;
          }
          const headers = rows[headerIdx].map((h) => String(h || '').trim());
          return rows.slice(headerIdx + 1)
            .filter((r) => {
              const nonEmpty = r.some((c) => c !== '' && c !== null && c !== undefined);
              if (!nonEmpty) return false;
              const firstCell = String(r[0] || '').trim().toLowerCase();
              return !firstCell.startsWith('total ');
            })
            .map((r) => {
              const obj = {};
              headers.forEach((h, i) => { if (h) obj[h] = r[i] ?? ''; });
              return obj;
            });
        };

        const pick = (row, keys, fallback = '') => {
          for (const k of keys) {
            if (row[k] !== undefined && row[k] !== '') return row[k];
          }
          const lowerKeys = Object.keys(row);
          for (const k of keys) {
            const kl = k.toLowerCase();
            const match = lowerKeys.find((rk) => rk.toLowerCase().includes(kl));
            if (match && row[match] !== undefined && row[match] !== '') return row[match];
          }
          return fallback;
        };
        const toNum = (v) => {
          if (typeof v === 'number') return v;
          const cleaned = String(v || '').replace(/[₹,\s]/g, '');
          return Number(cleaned) || 0;
        };

        if (type === 'habits' || type === 'habits_daily_log') {
          const setupRows = s['Habits & Setup'] ? rowsToObjects(s['Habits & Setup'], ['habit name']) : [];
          if (setupRows.length) {
            const existingMap = new Map((state.habits || []).map((h) => [String(h.name || '').trim().toLowerCase(), h]));
            setupRows.forEach((r, i) => {
              const name = String(pick(r, ['Habit Name'])).trim();
              if (!name) return;
              const key = name.toLowerCase();
              if (!existingMap.has(key)) {
                state.habits.push({ id: `h_gs_${i}_${Date.now()}`, name, days: [false, false, false, false, false, false, false], log: {} });
                existingMap.set(key, state.habits[state.habits.length - 1]);
              }
            });
          }

          const dailyRows = s['Daily Log'] ? rowsToObjects(s['Daily Log'], ['do exercise', 'sleep hours']) : [];
          if (dailyRows.length) {
            const pt = ensurePeriodTracker();
            const sleepByDate = new Map((state.trackers?.sleepLogs || []).map((sl) => [sl.date, sl]));
            const qualityReverse = { Great: 'Restful', Good: 'Good', Fair: 'Light', Poor: 'Groggy' };
            const todayIso = toIsoDate(new Date());

            dailyRows.forEach((r, i) => {
              const rawDate = pick(r, ['Date']);
              if (!rawDate) return;
              const dObj = new Date(rawDate);
              const iso = Number.isNaN(dObj.getTime()) ? String(rawDate).trim().slice(0, 10) : toIsoDate(dObj);
              if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return;

              const sleepHrs = toNum(pick(r, ['Sleep Hours']));
              const rawQual = String(pick(r, ['Sleep Quality'])).trim();
              const sleepQual = qualityReverse[rawQual] || rawQual || 'Good';
              if (sleepHrs > 0) {
                sleepByDate.set(iso, { id: `sl_gs_${iso}_${i}`, date: iso, hours: sleepHrs, quality: sleepQual });
              }

              const periodVal = String(pick(r, ['Period Cycle'])).trim().toLowerCase();
              const [y, m, d] = iso.split('-').map(Number);
              if (['spotting', 'light', 'medium', 'heavy'].includes(periodVal)) {
                pt.entries[`${y}-${m}-${d}`] = periodVal;
              }

              const waterL = toNum(pick(r, ['Water Intake']));
              if (iso === todayIso && waterL > 0) {
                const goalGlasses = Math.max(1, Number(state.trackers?.hydrationGoal) || 8);
                state.trackers.hydrationGlasses = Math.min(30, Math.round((waterL / 2.5) * goalGlasses));
              }

              const isTrue = (v) => v === true || String(v).toLowerCase() === 'true' || String(v).toLowerCase() === 'yes';
              (state.habits || []).forEach((h) => {
                h.log = h.log || {};
                if (/exercise|workout|gym|move/i.test(h.name || '') && isTrue(pick(r, ['Do Exercise']))) h.log[iso] = true;
                if (/wake|6\s*am|morning/i.test(h.name || '') && isTrue(pick(r, ['Wake Up by 6am']))) h.log[iso] = true;
                if (/hydrat|water/i.test(h.name || '') && isTrue(pick(r, ['Hydration Goal']))) h.log[iso] = true;
              });
            });

            state.trackers.sleepLogs = Array.from(sleepByDate.values()).sort((a, b) => String(b.date).localeCompare(String(a.date)));
          }
        } else {
          const w = ensureWealth360();
          if (s.Accounts) w.accounts = rowsToObjects(s.Accounts, ['account name', 'institution']).map((r, i) => ({ id: `wa_gs_${i}`, name: pick(r, ['Account Name'], 'Account'), type: pick(r, ['Type'], 'Savings Bank'), institution: pick(r, ['Institution'], ''), balance: toNum(pick(r, ['Balance'])), updatedAt: String(pick(r, ['Last Updated'], toIsoDate(new Date()))).slice(0, 10), notes: pick(r, ['Notes'], '') }));
          if (s['Credit Cards']) w.creditCards = rowsToObjects(s['Credit Cards'], ['card name', 'issuer']).map((r, i) => ({ id: `wc_gs_${i}`, name: pick(r, ['Card Name'], 'Card'), issuer: pick(r, ['Issuer'], ''), limit: toNum(pick(r, ['Credit Limit'])), balance: toNum(pick(r, ['Current Balance'])), dueDate: String(pick(r, ['Due Date'], '')).slice(0, 10), status: pick(r, ['Status'], 'Active') }));
          if (s.Investments) w.investments = rowsToObjects(s.Investments, ['asset / holding', 'asset class']).map((r, i) => ({ id: `wi_gs_${i}`, name: pick(r, ['Asset / Holding', 'Asset'], 'Asset'), assetClass: pick(r, ['Asset Class'], 'Mutual Fund'), platform: pick(r, ['Platform'], ''), invested: toNum(pick(r, ['Invested Amount', 'Invested'])), currentValue: toNum(pick(r, ['Current Value', 'Current'])), notes: pick(r, ['Notes'], '') }));
          if (s.Savings) w.savings = rowsToObjects(s.Savings, ['goal name', 'target amount']).map((r, i) => ({ id: `ws_gs_${i}`, goal: pick(r, ['Goal Name', 'Goal'], 'Goal'), target: toNum(pick(r, ['Target Amount', 'Target'])), saved: toNum(pick(r, ['Saved So Far', 'Saved'])), targetDate: String(pick(r, ['Target Date'], '')).slice(0, 10), account: pick(r, ['Linked Account', 'Account'], '') }));
          if (s.Income) w.income = rowsToObjects(s.Income, ['date', 'source / description', 'amount']).map((r, i) => ({ id: `win_gs_${i}`, date: String(pick(r, ['Date'], toIsoDate(new Date()))).slice(0, 10), source: pick(r, ['Source / Description', 'Source'], 'Income'), category: pick(r, ['Category'], 'Salary'), amount: toNum(pick(r, ['Amount'])), account: pick(r, ['Account'], ''), recurring: pick(r, ['Recurring?', 'Recurring'], 'No') }));
          if (s.Spends) w.spends = rowsToObjects(s.Spends, ['description', 'payment method']).map((r, i) => ({ id: `wsp_gs_${i}`, date: String(pick(r, ['Date'], toIsoDate(new Date()))).slice(0, 10), desc: pick(r, ['Description'], 'Spend'), category: pick(r, ['Category'], 'Other'), amount: toNum(pick(r, ['Amount'])), method: pick(r, ['Payment Method', 'Method'], 'UPI'), notes: pick(r, ['Notes'], '') }));
          if (s.Bills) w.bills = rowsToObjects(s.Bills, ['bill name', 'due date']).map((r, i) => ({ id: `wb_gs_${i}`, name: pick(r, ['Bill Name'], 'Bill'), category: pick(r, ['Category'], 'Fixed'), amount: toNum(pick(r, ['Amount'])), dueDate: String(pick(r, ['Due Date'], '')).slice(0, 10), status: pick(r, ['Status'], 'Due'), autoPay: pick(r, ['Auto-Pay?', 'Auto-Pay'], 'No') }));
        }

        saveState();
        renderAll();
        const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (statusEl) statusEl.textContent = `Pulled latest ${type === 'habits_daily_log' ? 'Wellness' : 'Wealth'} data at ${stamp}`;
        showToast(`Pulled updates from ${type === 'habits_daily_log' ? 'Wellness' : 'Wealth'} Sheet`);
      } catch (err) {
        if (statusEl) statusEl.textContent = `Pull failed: ${err.message || 'Check URL'}`;
        showToast(`Sheet pull failed: ${err.message || 'Check URL'}`);
      }
    }

    async function importWealthFromXlsx(e) {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      if (typeof XLSX === 'undefined') return showToast('SheetJS library not loaded yet');
      try {
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf, { type: 'array' });
        const w = ensureWealth360();
        const getRows = (name) => wb.Sheets[name] ? XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: '' }) : null;

        const acc = getRows('Accounts');
        if (acc) w.accounts = acc.map((r, i) => ({ id: `wa_imp_${i}_${Date.now()}`, name: r['Account Name'] || 'Account', type: r.Type || 'Savings Bank', institution: r.Institution || '', balance: Number(r['Balance (INR)']) || 0, updatedAt: r['Last Updated'] || toIsoDate(new Date()), notes: r.Notes || '' }));

        const cc = getRows('Credit Cards');
        if (cc) w.creditCards = cc.map((r, i) => ({ id: `wc_imp_${i}_${Date.now()}`, name: r['Card Name'] || 'Card', issuer: r.Issuer || '', limit: Number(r['Credit Limit (INR)']) || 0, balance: Number(r['Current Balance (INR)']) || 0, dueDate: r['Due Date'] || '', status: r.Status || 'Active' }));

        const inv = getRows('Investments');
        if (inv) w.investments = inv.map((r, i) => ({ id: `wi_imp_${i}_${Date.now()}`, name: r['Asset / Holding'] || 'Asset', assetClass: r['Asset Class'] || 'Mutual Fund', platform: r.Platform || '', invested: Number(r['Invested Amount (INR)']) || 0, currentValue: Number(r['Current Value (INR)']) || 0, notes: r.Notes || '' }));

        const sav = getRows('Savings');
        if (sav) w.savings = sav.map((r, i) => ({ id: `ws_imp_${i}_${Date.now()}`, goal: r['Goal Name'] || r.Goal || 'Goal', target: Number(r['Target Amount (INR)']) || 0, saved: Number(r['Saved So Far (INR)']) || 0, targetDate: r['Target Date'] || '', account: r['Linked Account'] || '' }));

        const inc = getRows('Income');
        if (inc) w.income = inc.map((r, i) => ({ id: `win_imp_${i}_${Date.now()}`, date: r.Date || toIsoDate(new Date()), source: r['Source / Description'] || r.Source || 'Income', category: r.Category || 'Salary', amount: Number(r['Amount (INR)']) || 0, account: r.Account || '', recurring: r['Recurring?'] || r.Recurring || 'No' }));

        const bills = getRows('Bills');
        if (bills) w.bills = bills.map((r, i) => ({ id: `wb_imp_${i}_${Date.now()}`, name: r['Bill Name'] || 'Bill', category: r.Category || 'Fixed', amount: Number(r['Amount (INR)']) || 0, dueDate: r['Due Date'] || '', status: r.Status || 'Due', autoPay: r['Auto-Pay?'] || r['Auto-Pay'] || 'No' }));

        const sp = getRows('Spends');
        if (sp) w.spends = sp.map((r, i) => ({ id: `wsp_imp_${i}_${Date.now()}`, date: r.Date || toIsoDate(new Date()), desc: r.Description || 'Spend', category: r.Category || 'Other', amount: Number(r['Amount (INR)']) || 0, method: r['Payment Method'] || 'UPI', notes: r.Notes || '' }));

        saveState();
        renderWealth();
        renderTodayDashboard();
        showToast('Imported Wealth 360 workbook');
      } catch (err) {
        showToast('Could not read .xlsx file');
      }
    }

    function renderWealth() {
      const kpiEl = document.getElementById('wealth-kpi-grid');
      const contentEl = document.getElementById('wealth-tab-content');
      if (!kpiEl || !contentEl) return;

      const w = ensureWealth360();
      const t = computeWealthTotals();

      const kpis = [
        { label: 'Net Worth', val: formatMoney(t.netWorth), sub: `${formatMoney(t.liquidAccounts)} cash · ${formatMoney(t.investmentsValue)} inv` },
        { label: 'Total Income', val: formatMoney(t.totalIncome), sub: `${w.income.length} entries` },
        { label: 'Bills Paid / Due', val: formatMoney(t.billsPaid), sub: `${formatMoney(t.billsDue)} still due` },
        { label: 'Total Spends', val: formatMoney(t.totalSpends), sub: `${w.spends.length} transactions` },
        { label: 'Cash Flow Left', val: formatMoney(t.cashFlowLeft), sub: t.cashFlowLeft < 0 ? 'Over budget!' : 'Available', warn: t.cashFlowLeft < 0 },
      ];
      kpiEl.innerHTML = kpis.map((k) => `
        <div class="p-3.5 rounded-2xl bg-black/5 border ${k.warn ? 'border-rose-400/60' : 'border-[var(--glass-border)]'}">
          <p class="text-[10px] font-bold uppercase tracking-wider text-muted">${k.label}</p>
          <p class="font-serif text-lg font-bold mt-0.5 truncate ${k.warn ? 'text-rose-500' : ''}">${k.val}</p>
          <p class="text-[10px] mt-0.5 ${k.warn ? 'text-rose-500 font-semibold' : 'text-muted'}">${k.sub}</p>
        </div>
      `).join('');

      if (activeWealthTab === 'overview') {
        const gain = t.investmentsValue - t.investmentsCost;
        const utilPct = t.cardLimit > 0 ? Math.round((t.cardDebt / t.cardLimit) * 100) : 0;
        contentEl.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <div class="p-4 rounded-2xl bg-black/5 border border-[var(--glass-border)] space-y-1">
              <p class="text-xs font-bold uppercase tracking-wider text-muted">🏦 Liquid Accounts</p>
              <p class="font-serif text-2xl font-bold">${formatMoney(t.liquidAccounts)}</p>
              <p class="text-[11px] text-muted">${w.accounts.length} active account(s)</p>
            </div>
            <div class="p-4 rounded-2xl bg-black/5 border border-[var(--glass-border)] space-y-1">
              <p class="text-xs font-bold uppercase tracking-wider text-muted">💳 Credit Card Debt</p>
              <p class="font-serif text-2xl font-bold">${formatMoney(t.cardDebt)}</p>
              <p class="text-[11px] text-muted">${utilPct}% utilization of ${formatMoney(t.cardLimit)}</p>
            </div>
            <div class="p-4 rounded-2xl bg-black/5 border border-[var(--glass-border)] space-y-1">
              <p class="text-xs font-bold uppercase tracking-wider text-muted">📈 Investments</p>
              <p class="font-serif text-2xl font-bold">${formatMoney(t.investmentsValue)}</p>
              <p class="text-[11px] ${gain >= 0 ? 'text-emerald-600' : 'text-rose-500'} font-semibold">${gain >= 0 ? '+' : ''}${formatMoney(gain)} total P&amp;L</p>
            </div>
          </div>`;
      } else if (activeWealthTab === 'accounts') {
        contentEl.innerHTML = `
          <form onsubmit="addW360Account(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="wa-name" type="text" required placeholder="Account name" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="wa-type" class="rounded-xl px-3 py-2 text-xs money-pill-input"><option>Savings Bank</option><option>Checking</option><option>Cash</option><option>Wallet</option></select>
            <input id="wa-inst" type="text" placeholder="Institution" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wa-bal" type="number" step="0.01" required placeholder="Balance" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
            <input id="wa-notes" type="text" placeholder="Notes (optional)" class="sm:col-span-6 rounded-xl px-3 py-2 text-xs money-pill-input" />
          </form>
          <div class="space-y-2">${w.accounts.map((a) => `
            <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-xs">
              <div><p class="font-bold text-sm">${escapeHtml(a.name)}</p><p class="text-muted">${escapeHtml(a.type)} · ${escapeHtml(a.institution || '')} ${a.notes ? `· ${escapeHtml(a.notes)}` : ''}</p></div>
              <div class="flex items-center gap-2">
                <input type="number" step="0.01" value="${a.balance}" onchange="adjustW360Field('accounts','${a.id}','balance',this.value)" class="w-28 rounded-lg px-2 py-1 text-xs font-bold text-right money-pill-input" />
                <button type="button" onclick="deleteW360Item('accounts','${a.id}')" class="text-muted hover:text-rose-500">✕</button>
              </div>
            </div>`).join('') || '<p class="text-xs text-muted text-center py-4">No accounts yet.</p>'}</div>`;
      } else if (activeWealthTab === 'cards') {
        contentEl.innerHTML = `
          <form onsubmit="addW360Card(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="wc-name" type="text" required placeholder="Card name" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wc-issuer" type="text" placeholder="Issuer" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wc-limit" type="number" step="0.01" required placeholder="Limit" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wc-bal" type="number" step="0.01" required placeholder="Balance" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
            <input id="wc-due" type="date" class="sm:col-span-3 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="wc-status" class="sm:col-span-3 rounded-xl px-3 py-2 text-xs money-pill-input"><option>Active</option><option>Paid Off</option><option>Inactive</option></select>
          </form>
          <div class="space-y-2">${w.creditCards.map((c) => {
            const m = getCardLimitMetrics(c, w.creditCards);
            const bal = Number(c.balance) || 0;
            const isPaid = bal <= 0;
            return `<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-xs">
              <div>
                <p class="font-bold text-sm flex items-center gap-1.5 flex-wrap">${escapeHtml(c.name)} ${m.shared ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full accent-soft-bg">Shared ${escapeHtml(m.group)} limit</span>` : ''}</p>
                <p class="text-muted">${escapeHtml(c.issuer)} · ${m.shared ? 'Shared Limit' : 'Limit'} ${formatMoney(m.limit)} · Available <strong class="text-emerald-600">${formatMoney(m.available)}</strong> (${m.util}% used) · Due ${escapeHtml(c.dueDate || '—')}</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-bold">${formatMoney(bal)}</span>
                ${!isPaid
                  ? `<button type="button" onclick="markW360CardPaid('${c.id}')" class="px-2.5 py-1 rounded-lg font-bold bg-emerald-500/20 text-emerald-700 hover:opacity-90 transition">Mark Paid</button>`
                  : `<span class="px-2.5 py-1 rounded-lg font-bold accent-soft-bg">Paid Off</span>`}
                <button type="button" onclick="deleteW360Item('creditCards','${c.id}')" class="text-muted hover:text-rose-500">✕</button>
              </div>
            </div>`;
          }).join('') || '<p class="text-xs text-muted text-center py-4">No credit cards yet.</p>'}</div>`;
      } else if (activeWealthTab === 'investments') {
        contentEl.innerHTML = `
          <form onsubmit="addW360Investment(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="wi-name" type="text" required placeholder="Asset / Holding" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="wi-class" class="rounded-xl px-3 py-2 text-xs money-pill-input"><option>Mutual Fund</option><option>Stocks</option><option>Gold</option><option>FD / Bond</option><option>Crypto</option></select>
            <input id="wi-platform" type="text" placeholder="Platform" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wi-inv" type="number" step="0.01" required placeholder="Invested" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wi-cur" type="number" step="0.01" required placeholder="Current" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wi-notes" type="text" placeholder="Notes (optional)" class="sm:col-span-5 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
          </form>
          <div class="space-y-2">${w.investments.map((i) => {
            const pnl = (Number(i.currentValue) || 0) - (Number(i.invested) || 0);
            return `<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-xs">
              <div><p class="font-bold text-sm">${escapeHtml(i.name)}</p><p class="text-muted">${escapeHtml(i.assetClass)} · ${escapeHtml(i.platform || '')}</p></div>
              <div class="flex items-center gap-2.5"><span class="font-bold">${formatMoney(i.currentValue)}</span><span class="${pnl >= 0 ? 'text-emerald-600' : 'text-rose-500'} font-semibold">${pnl >= 0 ? '+' : ''}${formatMoney(pnl)}</span><button type="button" onclick="deleteW360Item('investments','${i.id}')" class="text-muted hover:text-rose-500">✕</button></div>
            </div>`;
          }).join('') || '<p class="text-xs text-muted text-center py-4">No investments yet.</p>'}</div>`;
      } else if (activeWealthTab === 'savings') {
        const bankOpts = w.accounts.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${escapeHtml(a.institution || a.type)})</option>`).join('');
        const invOpts = w.investments.map((i) => `<option value="${escapeHtml(i.id)}">${escapeHtml(i.name)} (${escapeHtml(i.assetClass)})</option>`).join('');
        const goalOpts = w.savings.map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.goal)}</option>`).join('');
        contentEl.innerHTML = `
          <form onsubmit="allocateMonthlySavings(event)" class="p-3.5 rounded-2xl bg-black/5 border border-[var(--glass-border)] space-y-2.5">
            <div>
              <p class="text-xs font-bold">✨ Allocate Monthly Savings / SIP / Gold Scheme</p>
              <p class="text-[11px] text-muted">Route ₹30k, ₹5k, or any amount to Bank/RD, Gold Scheme/Jewellery, Silver, Mutual Funds, or Stocks — automatically updates Net Worth without double-counting</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-6 gap-2">
              <input id="alloc-amt" type="number" step="0.01" required value="30000" placeholder="Amount (e.g. 30000 or 5000)" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
              <select id="alloc-dest" onchange="toggleAllocDestFields(this.value)" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input">
                <option value="bank">🏦 Bank Account / RD / FD</option>
                <option value="gold">🥇 Gold Scheme / Jewellery</option>
                <option value="silver">🥈 Silver Jewellery</option>
                <option value="mf">📈 Mutual Fund / SIP</option>
                <option value="stocks">📊 Stocks</option>
              </select>
              <div id="alloc-bank-wrap" class="sm:col-span-2">
                <select id="alloc-bank-id" class="w-full rounded-xl px-3 py-2 text-xs money-pill-input">${bankOpts}</select>
              </div>
              <div id="alloc-existing-inv-wrap" class="sm:col-span-2 hidden">
                <select id="alloc-existing-inv" onchange="onAllocExistingInvChange(this.value)" class="w-full rounded-xl px-3 py-2 text-xs money-pill-input">
                  ${invOpts}
                  <option value="__new__">+ New Fund / Stock…</option>
                </select>
              </div>
              <div id="alloc-jewel-wrap" class="sm:col-span-2 hidden">
                <input id="alloc-jewel-name" type="text" placeholder="Scheme / item name" class="w-full rounded-xl px-3 py-2 text-xs money-pill-input" />
              </div>
              <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">Allocate</button>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-3 pt-0.5">
              <label class="inline-flex items-center gap-2 text-[11px] text-muted cursor-pointer">
                <input id="alloc-mark-bill" type="checkbox" checked class="w-3.5 h-3.5 accent-purple-500 cursor-pointer" />
                <span>Mark <strong>Savings</strong> bill as <strong>Paid</strong> (uncheck for extra ₹5k schemes)</span>
              </label>
              <div class="flex items-center gap-1.5 text-[11px] text-muted">
                <span>Goal bar:</span>
                <select id="alloc-goal-id" class="rounded-lg px-2 py-1 text-[11px] money-pill-input">
                  <option value="">None (Net Worth only)</option>
                  ${goalOpts}
                </select>
              </div>
            </div>
          </form>
          <form onsubmit="addW360Saving(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="ws-goal" type="text" required placeholder="Goal name" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="ws-target" type="number" step="0.01" required placeholder="Target" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="ws-saved" type="number" step="0.01" required placeholder="Saved" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="ws-date" type="date" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
            <input id="ws-acc" type="text" placeholder="Linked account (optional)" class="sm:col-span-6 rounded-xl px-3 py-2 text-xs money-pill-input" />
          </form>
          <div class="space-y-2">${w.savings.map((s) => {
            const pct = s.target > 0 ? Math.min(100, Math.round((s.saved / s.target) * 100)) : 0;
            return `<div class="p-3 rounded-2xl bg-black/5 text-xs space-y-1.5">
              <div class="flex items-center justify-between gap-2"><span class="font-bold text-sm">${escapeHtml(s.goal)}</span><div class="flex items-center gap-2"><span class="font-semibold">${formatMoney(s.saved)} / ${formatMoney(s.target)} (${pct}%)</span><button type="button" onclick="deleteW360Item('savings','${s.id}')" class="text-muted hover:text-rose-500">✕</button></div></div>
              <div class="w-full h-2 rounded-full bg-black/10 overflow-hidden"><div class="h-full rounded-full" style="width:${pct}%; background: var(--accent);"></div></div>
            </div>`;
          }).join('') || '<p class="text-xs text-muted text-center py-4">No savings goals yet.</p>'}</div>`;
      } else if (activeWealthTab === 'income') {
        contentEl.innerHTML = `
          <form onsubmit="addW360Income(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="win-date" type="date" value="${toIsoDate(new Date())}" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="win-source" type="text" required placeholder="Source" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="win-cat" class="rounded-xl px-3 py-2 text-xs money-pill-input"><option>Salary</option><option>Allowance</option><option>Freelance</option><option>Bonus</option><option>Other</option></select>
            <input id="win-amt" type="number" step="0.01" required placeholder="Amount" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
            <input id="win-acc" type="text" placeholder="Account (optional)" class="sm:col-span-4 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="win-rec" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input"><option value="Yes">Recurring: Yes</option><option value="No">Recurring: No</option></select>
          </form>
          <div class="space-y-2">${w.income.map((x) => `
            <div class="flex items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-xs">
              <div><p class="font-bold text-sm">${escapeHtml(x.source)}</p><p class="text-muted">${escapeHtml(x.date)} · ${escapeHtml(x.category)}</p></div>
              <div class="flex items-center gap-2"><span class="font-bold text-emerald-600">+${formatMoney(x.amount)}</span><button type="button" onclick="deleteW360Item('income','${x.id}')" class="text-muted hover:text-rose-500">✕</button></div>
            </div>`).join('') || '<p class="text-xs text-muted text-center py-4">No income entries yet.</p>'}</div>`;
      } else if (activeWealthTab === 'bills') {
        contentEl.innerHTML = `
          <form onsubmit="addW360Bill(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="wb-name" type="text" required placeholder="Bill name" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="wb-cat" class="rounded-xl px-3 py-2 text-xs money-pill-input"><option>Fixed</option><option>Utilities</option><option>Subscription</option><option>Rent</option><option>Other</option></select>
            <input id="wb-amt" type="number" step="0.01" required placeholder="Amount" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wb-due" type="date" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
            <select id="wb-status" class="sm:col-span-3 rounded-xl px-3 py-2 text-xs money-pill-input"><option>Due</option><option>Paid</option><option>Overdue</option></select>
            <select id="wb-auto" class="sm:col-span-3 rounded-xl px-3 py-2 text-xs money-pill-input"><option value="No">Auto-Pay: No</option><option value="Yes">Auto-Pay: Yes</option></select>
          </form>
          <div class="space-y-2">${w.bills.map((b) => `
            <div class="flex items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-xs">
              <div><p class="font-bold text-sm">${escapeHtml(b.name)}</p><p class="text-muted">${escapeHtml(b.category)} · Due ${escapeHtml(b.dueDate || '—')}</p></div>
              <div class="flex items-center gap-2">
                <span class="font-bold">${formatMoney(b.amount)}</span>
                <button type="button" onclick="cycleW360BillStatus('${b.id}')" class="px-2.5 py-1 rounded-lg font-bold ${b.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-700' : b.status === 'Overdue' ? 'bg-rose-500/20 text-rose-600' : 'bg-amber-400/25 text-amber-800'}">${escapeHtml(b.status)}</button>
                <button type="button" onclick="deleteW360Item('bills','${b.id}')" class="text-muted hover:text-rose-500">✕</button>
              </div>
            </div>`).join('') || '<p class="text-xs text-muted text-center py-4">No bills logged yet.</p>'}</div>`;
      } else {
        const cardOptions = w.creditCards
          .map((c) => `<option value="${escapeHtml(c.name)}">💳 ${escapeHtml(c.name)}</option>`)
          .join('');
        contentEl.innerHTML = `
          <div id="w360-spend-cats" class="flex flex-wrap gap-1.5">${WEALTH_SPEND_CATEGORIES.map((cat) => `<button type="button" data-cat="${cat}" onclick="selectSpendCategory('${cat}')" class="cat-pill px-3 py-1 rounded-full text-xs font-semibold ${activeSpendCategory === cat ? 'active' : ''}">${cat}</button>`).join('')}</div>
          <form onsubmit="addW360Spend(event)" class="grid grid-cols-1 sm:grid-cols-6 gap-2">
            <input id="wsp-date" type="date" value="${toIsoDate(new Date())}" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wsp-desc" type="text" required placeholder="What did you spend on?" class="sm:col-span-2 rounded-xl px-3 py-2 text-xs money-pill-input" />
            <input id="wsp-amt" type="number" step="0.01" required placeholder="Amount" class="rounded-xl px-3 py-2 text-xs money-pill-input" />
            <select id="wsp-method" class="rounded-xl px-3 py-2 text-xs money-pill-input">
              <option value="UPI">UPI</option>
              <option value="Debit Card">Debit Card</option>
              <option value="Cash">Cash</option>
              ${cardOptions ? `<optgroup label="Credit Cards (auto-updates balance)">${cardOptions}</optgroup>` : ''}
            </select>
            <button type="submit" class="accent-btn rounded-xl px-3 py-2 text-xs font-semibold">+ Add</button>
            <input id="wsp-notes" type="text" placeholder="Notes (optional)" class="sm:col-span-6 rounded-xl px-3 py-2 text-xs money-pill-input" />
          </form>
          <div class="space-y-2">${w.spends.map((s) => `
            <div class="flex items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-xs">
              <div><p class="font-bold text-sm">${escapeHtml(s.desc)}</p><p class="text-muted">${escapeHtml(s.date)} · ${escapeHtml(s.category)} · ${escapeHtml(s.method || 'UPI')}</p></div>
              <div class="flex items-center gap-2"><span class="font-bold text-rose-500">-${formatMoney(s.amount)}</span><button type="button" onclick="deleteW360Item('spends','${s.id}')" class="text-muted hover:text-rose-500">✕</button></div>
            </div>`).join('') || '<p class="text-xs text-muted text-center py-4">No spends logged yet.</p>'}</div>`;
      }
    }

    let calDtViewDate = new Date(2026, 11, 1);

    function getCalDtParts() {
      const raw = document.getElementById('cal-datetime')?.value || `${toIsoDate(new Date())}T10:00`;
      const [datePart = toIsoDate(new Date()), timePart = '10:00'] = raw.split('T');
      const [hhRaw, mmRaw] = timePart.split(':');
      const h24 = Math.max(0, Math.min(23, Number(hhRaw) || 0));
      const min = Math.max(0, Math.min(59, Number(mmRaw) || 0));
      const ampm = h24 >= 12 ? 'PM' : 'AM';
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      return { datePart, h24, h12, min, ampm };
    }

    function formatExactTime(hhmm) {
      if (!hhmm || hhmm === 'all-day') return 'All-day';
      const [hhRaw, mmRaw] = String(hhmm).split(':');
      const h24 = Math.max(0, Math.min(23, Number(hhRaw) || 0));
      const min = String(Math.max(0, Math.min(59, Number(mmRaw) || 0))).padStart(2, '0');
      const ampm = h24 >= 12 ? 'PM' : 'AM';
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      return `${h12}:${min} ${ampm}`;
    }

    function formatHourLabel(h) {
      if (h === 'all-day') return 'All-day';
      const h24 = Number(h);
      if (Number.isNaN(h24)) return String(h);
      const ampm = h24 >= 12 ? 'pm' : 'am';
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      return `${h12} ${ampm}`;
    }

    function updateCalDtDisplay() {
      const display = document.getElementById('cal-dt-display');
      if (!display) return;
      const isAllDay = Boolean(document.getElementById('cal-all-day')?.checked);
      const { datePart, h12, min, ampm } = getCalDtParts();
      const [y, m, d] = datePart.split('-');
      const dateStr = (y && m && d) ? `${d}/${m}/${y}` : datePart;
      display.textContent = isAllDay
        ? `${dateStr} (All-day)`
        : `${dateStr}, ${h12}:${String(min).padStart(2, '0')} ${ampm}`;
    }

    function setCalDtValue(isoDate, h24 = 10, min = 0) {
      const input = document.getElementById('cal-datetime');
      if (!input) return;
      const hh = String(Math.max(0, Math.min(23, Number(h24) || 0))).padStart(2, '0');
      const mm = String(Math.max(0, Math.min(59, Number(min) || 0))).padStart(2, '0');
      input.value = `${isoDate}T${hh}:${mm}`;
      updateCalDtDisplay();
    }

    function toggleCalAllDayInput() {
      updateCalDtDisplay();
    }

    function toggleCalDtPopover(e) {
      e?.stopPropagation();
      const pop = document.getElementById('cal-dt-popover');
      if (!pop) return;
      const isHidden = pop.classList.contains('hidden');
      if (isHidden) {
        const { datePart } = getCalDtParts();
        const dt = parseIsoDate(datePart);
        calDtViewDate = new Date(dt.getFullYear(), dt.getMonth(), 1);
        renderCalDtPopover();
        pop.classList.remove('hidden');
      } else {
        pop.classList.add('hidden');
      }
    }

    function closeCalDtPopover() {
      const pop = document.getElementById('cal-dt-popover');
      if (pop) pop.classList.add('hidden');
    }

    function shiftCalDtMonth(delta) {
      calDtViewDate.setMonth(calDtViewDate.getMonth() + delta);
      renderCalDtPopover();
    }

    function pickCalDtDay(iso) {
      const { h24, min } = getCalDtParts();
      setCalDtValue(iso, h24, min);
      renderCalDtPopover();
    }

    function pickCalDtHour(h12) {
      const { datePart, min, ampm } = getCalDtParts();
      const h24 = ampm === 'PM' ? (h12 === 12 ? 12 : h12 + 12) : (h12 === 12 ? 0 : h12);
      setCalDtValue(datePart, h24, min);
      renderCalDtPopover();
    }

    function pickCalDtMin(min) {
      const { datePart, h24 } = getCalDtParts();
      setCalDtValue(datePart, h24, min);
      renderCalDtPopover();
    }

    function pickCalDtAmPm(ampm) {
      const { datePart, h12, min } = getCalDtParts();
      const h24 = ampm === 'PM' ? (h12 === 12 ? 12 : h12 + 12) : (h12 === 12 ? 0 : h12);
      setCalDtValue(datePart, h24, min);
      renderCalDtPopover();
    }

    function stepCalDtHour(delta) {
      const { datePart, h24, min } = getCalDtParts();
      const nextH24 = (h24 + delta + 24) % 24;
      setCalDtValue(datePart, nextH24, min);
      renderCalDtPopover();
    }

    function stepCalDtMin(delta) {
      const { datePart, h24, min } = getCalDtParts();
      let total = h24 * 60 + min + delta;
      total = ((total % 1440) + 1440) % 1440;
      setCalDtValue(datePart, Math.floor(total / 60), total % 60);
      renderCalDtPopover();
    }

    function toggleCalDtAmPm() {
      const { ampm } = getCalDtParts();
      pickCalDtAmPm(ampm === 'AM' ? 'PM' : 'AM');
    }

    function setCalDtNow() {
      const now = new Date();
      setCalDtValue(toIsoDate(now), now.getHours(), now.getMinutes());
      calDtViewDate = new Date(now.getFullYear(), now.getMonth(), 1);
      renderCalDtPopover();
    }

    function renderCalDtPopover() {
      const monthLabel = document.getElementById('cal-dt-month-label');
      const daysEl = document.getElementById('cal-dt-days');
      const hourValEl = document.getElementById('cal-dt-hour-val');
      const minValEl = document.getElementById('cal-dt-min-val');
      const ampmValEl = document.getElementById('cal-dt-ampm-val');
      if (!monthLabel || !daysEl) return;

      const { datePart, h12, min, ampm } = getCalDtParts();
      const y = calDtViewDate.getFullYear();
      const m = calDtViewDate.getMonth();
      monthLabel.textContent = calDtViewDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

      const firstDay = new Date(y, m, 1).getDay();
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const cells = [];
      for (let i = 0; i < firstDay; i++) cells.push('<div></div>');
      for (let d = 1; d <= daysInMonth; d++) {
        const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const selected = iso === datePart;
        cells.push(`<button type="button" onclick="pickCalDtDay('${iso}')" class="h-7 rounded-lg text-[11px] font-semibold transition ${selected ? 'accent-btn' : 'hover:bg-black/10'}">${d}</button>`);
      }
      daysEl.innerHTML = cells.join('');

      if (hourValEl) hourValEl.textContent = String(h12).padStart(2, '0');
      if (minValEl) minValEl.textContent = String(min).padStart(2, '0');
      if (ampmValEl) ampmValEl.textContent = ampm;
    }
    function syncEmojiWithTag(tag) { if (CAL_TAG_DEFAULTS[tag]) document.getElementById('cal-emoji').value = CAL_TAG_DEFAULTS[tag].emoji; }
    function setCalendarMode(mode) { state.calendar.mode = mode; saveState(); renderCalendar(); }
    function setCalendarTagFilter(tag) { calendarTagFilter = tag; document.querySelectorAll('.cal-filter-btn').forEach((b) => b.classList.toggle('accent-btn', b.dataset.calFilter === tag)); renderCalendar(); }
    function shiftCalendarPeriod(delta) {
      const m = state.calendar.mode || 'week', d = parseIsoDate(state.calendar.anchorDate);
      if (m === 'day') d.setDate(d.getDate() + delta);
      else if (m === 'week') d.setDate(d.getDate() + delta * 7);
      else if (m === 'month') d.setMonth(d.getMonth() + delta);
      else d.setFullYear(d.getFullYear() + delta);
      state.calendar.anchorDate = toIsoDate(d); saveState(); renderCalendar();
    }
    function jumpCalendarToday() { state.calendar.anchorDate = toIsoDate(new Date()); saveState(); renderCalendar(); }
    function selectCalendarDateForForm(iso, h = '10') {
      const allDayCb = document.getElementById('cal-all-day');
      if (h === 'all-day') {
        if (allDayCb) allDayCb.checked = true;
        setCalDtValue(iso, 9, 0);
        toggleCalAllDayInput(true);
      } else {
        if (allDayCb) allDayCb.checked = false;
        setCalDtValue(iso, Number(h || '10'), 0);
        toggleCalAllDayInput(false);
      }
    }
    function addCalendarEvent(e) {
      e.preventDefault();
      const isAllDay = Boolean(document.getElementById('cal-all-day')?.checked);
      const rawDt = document.getElementById('cal-datetime')?.value || `${toIsoDate(new Date())}T10:00`;
      const [datePart, timePart = '10:00'] = rawDt.split('T');
      const [hh, mm] = timePart.split(':');
      const hour = isAllDay ? 'all-day' : String(hh || '10').padStart(2, '0');
      const time = isAllDay ? '' : `${hour}:${String(mm || '00').padStart(2, '0')}`;
      state.calendar.events.push({
        id: `c_${Date.now()}`,
        title: document.getElementById('cal-title').value.trim(),
        date: datePart || toIsoDate(new Date()),
        hour,
        time,
        tag: document.getElementById('cal-tag').value,
        emoji: document.getElementById('cal-emoji').value.trim() || '📌',
        userAdded: true,
      });
      document.getElementById('cal-title').value = '';
      saveState();
      renderCalendar();
    }
    function setCalendarTagFilter(tag) {
      calendarTagFilter = tag;
      renderCalendarTagUI();
      renderCalendar();
    }
    function deleteCalendarEvent(id, evt) { evt?.stopPropagation(); state.calendar.events = state.calendar.events.filter((x) => x.id !== id); saveState(); renderCalendar(); }
    function handleCalDragStart(e, id) { draggedEventId = id; e.dataTransfer.setData('text/plain', id); }
    function handleCalDragOver(e) { e.preventDefault(); e.currentTarget.classList.add('cal-drop-target'); }
    function handleCalDragLeave(e) { e.currentTarget.classList.remove('cal-drop-target'); }
    function handleCalDrop(e, date, hour) {
      e.preventDefault(); e.currentTarget.classList.remove('cal-drop-target');
      const id = draggedEventId || e.dataTransfer.getData('text/plain'); draggedEventId = null;
      const item = state.calendar.events.find((x) => x.id === id);
      if (item) {
        item.date = date;
        if (hour) {
          if (hour === 'all-day') {
            item.hour = 'all-day';
            item.time = '';
          } else {
            const mins = item.time && item.time.includes(':') ? item.time.split(':')[1] : '00';
            item.hour = hour;
            item.time = `${String(hour).padStart(2, '0')}:${mins}`;
          }
        }
        saveState();
        renderCalendar();
      }
    }
    function renderEventChip(ev) {
      const allTags = getAllCalendarTags();
      const m = allTags[ev.tag] || allTags.work;
      const customStyle = m.color
        ? `style="background: ${m.color}28; border-left: 3px solid ${m.color}; color: inherit;"`
        : '';
      const timeBadge = ev.time ? `<span class="opacity-75 font-medium">${formatExactTime(ev.time)}</span> ` : '';
      return `<div draggable="true" ondragstart="handleCalDragStart(event,'${ev.id}')" class="cal-event-chip ${m.cls || ''} rounded-xl px-2 py-1 text-[11px] flex items-center justify-between gap-1" ${customStyle}><span class="truncate font-semibold">${escapeHtml(ev.emoji || m.emoji)} ${timeBadge}${escapeHtml(ev.title)}</span><button type="button" onclick="deleteCalendarEvent('${ev.id}',event)" class="text-[10px] opacity-60 hover:opacity-100">✕</button></div>`;
    }
    function renderCalendar() {
      if (!state.calendar || typeof state.calendar !== 'object') {
        state.calendar = { mode: 'week', anchorDate: toIsoDate(new Date()), events: [], customTags: [] };
      }
      if (!Array.isArray(state.calendar.events)) state.calendar.events = [];
      if (!Array.isArray(state.calendar.customTags)) state.calendar.customTags = [];
      renderCalendarTagUI();
      const cal = state.calendar, mode = cal.mode || 'week', anchor = parseIsoDate(cal.anchorDate);
      const events = calendarTagFilter === 'all' ? cal.events : cal.events.filter((e) => e.tag === calendarTagFilter);
      const eventHour = (e) => (e.hour === 'all-day' ? 'all-day' : String(e.time ? e.time.split(':')[0] : e.hour || '10').padStart(2, '0'));
      const sortByTime = (a, b) => String(a.time || `${a.hour || '00'}:00`).localeCompare(String(b.time || `${b.hour || '00'}:00`));
      const usedHours = new Set(CAL_HOURS);
      events.forEach((e) => { const h = eventHour(e); if (h !== 'all-day' && /^\d{2}$/.test(h)) usedHours.add(h); });
      const activeHours = Array.from(usedHours).sort((a, b) => Number(a) - Number(b));
      document.querySelectorAll('.cal-mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.calMode === mode));
      const canvas = document.getElementById('calendar-canvas');
      if (mode === 'day') {
        const iso = toIsoDate(anchor);
        document.getElementById('cal-period-label').textContent = anchor.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
        canvas.innerHTML = `<div class="rounded-2xl border border-[var(--glass-border)] divide-y divide-[var(--glass-border)]">${['all-day', ...activeHours].map((h) => `<div ondragover="handleCalDragOver(event)" ondragleave="handleCalDragLeave(event)" ondrop="handleCalDrop(event,'${iso}','${h}')" onclick="selectCalendarDateForForm('${iso}','${h}')" class="grid grid-cols-[80px_1fr] min-h-[48px] p-2 hover:bg-black/5 cursor-pointer"><span class="text-xs text-muted">${formatHourLabel(h)}</span><div class="flex flex-wrap gap-1.5">${events.filter((e) => e.date === iso && eventHour(e) === h).sort(sortByTime).map(renderEventChip).join('')}</div></div>`).join('')}</div>`;
      } else if (mode === 'week') {
        const start = new Date(anchor); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
        const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
        document.getElementById('cal-period-label').textContent = `${days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${days[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
        canvas.innerHTML = `<div class="min-w-[740px] rounded-2xl border border-[var(--glass-border)] overflow-hidden"><div class="grid grid-cols-[70px_repeat(7,1fr)] bg-black/5 border-b border-[var(--glass-border)] text-center text-xs font-bold p-2"><div>Time</div>${days.map((d) => `<div>${d.toLocaleDateString('en-US', { weekday: 'short' })} ${d.getDate()}</div>`).join('')}</div><div class="divide-y divide-[var(--glass-border)]">${['all-day', ...activeHours].map((h) => `<div class="grid grid-cols-[70px_repeat(7,1fr)] min-h-[48px]"><div class="p-2 text-[11px] text-muted border-r border-[var(--glass-border)]">${formatHourLabel(h)}</div>${days.map((d) => { const iso = toIsoDate(d); return `<div ondragover="handleCalDragOver(event)" ondragleave="handleCalDragLeave(event)" ondrop="handleCalDrop(event,'${iso}','${h}')" onclick="selectCalendarDateForForm('${iso}','${h}')" class="p-1 border-l border-[var(--glass-border)] space-y-1 hover:bg-black/5">${events.filter((e) => e.date === iso && eventHour(e) === h).sort(sortByTime).map(renderEventChip).join('')}</div>`; }).join('')}</div>`).join('')}</div></div>`;
      } else if (mode === 'month') {
        const y = anchor.getFullYear(), m = anchor.getMonth();
        document.getElementById('cal-period-label').textContent = anchor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        const startOff = (new Date(y, m, 1).getDay() + 6) % 7;
        const cells = Array.from({ length: 42 }, (_, i) => new Date(y, m, 1 - startOff + i));
        canvas.innerHTML = `<div class="grid grid-cols-7 rounded-2xl border border-[var(--glass-border)] overflow-hidden">${cells.map((d) => { const iso = toIsoDate(d); return `<div ondragover="handleCalDragOver(event)" ondragleave="handleCalDragLeave(event)" ondrop="handleCalDrop(event,'${iso}',null)" onclick="selectCalendarDateForForm('${iso}','10')" class="min-h-[90px] p-1.5 border border-[var(--glass-border)] space-y-1 ${d.getMonth() === m ? '' : 'opacity-45'}"><div class="text-xs font-bold">${d.getDate()}</div>${events.filter((e) => e.date === iso).sort(sortByTime).map(renderEventChip).join('')}</div>`; }).join('')}</div>`;
      } else {
        const y = anchor.getFullYear();
        document.getElementById('cal-period-label').textContent = `${y}`;
        canvas.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">${Array.from({ length: 12 }, (_, m) => `<div class="p-3 rounded-2xl bg-black/5 border border-[var(--glass-border)]"><p class="font-serif text-sm font-bold mb-2">${new Date(y, m, 1).toLocaleDateString('en-US', { month: 'long' })}</p><div class="grid grid-cols-7 gap-1 text-[10px]">${Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, day) => { const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(day + 1).padStart(2, '0')}`; const has = events.some((e) => e.date === iso); return `<button type="button" onclick="state.calendar.anchorDate='${iso}'; setCalendarMode('day');" class="h-6 rounded ${has ? 'accent-soft-bg font-bold' : 'hover:bg-black/10'}">${day + 1}</button>`; }).join('')}</div></div>`).join('')}</div>`;
      }
    }

    /* LIFE VAULT (SIMPLE READING LIBRARY CHECKLIST + JOURNAL) */
    function addBook(e) {
      e.preventDefault();
      const input = document.getElementById('book-title');
      const title = (input?.value || '').trim();
      if (!title) return;
      state.books = state.books || [];
      state.books.unshift({ id: `b_${Date.now()}`, title, done: false });
      if (input) input.value = '';
      saveState(); renderVault(); showToast('Added to reading library');
    }
    function toggleBook(id) {
      const book = (state.books || []).find((b) => b.id === id);
      if (!book) return;
      book.done = !book.done;
      saveState(); renderVault();
    }
    function deleteBook(id) {
      state.books = (state.books || []).filter((b) => b.id !== id);
      saveState(); renderVault();
    }

    function addJournalEntry(e) {
      e.preventDefault();
      const input = document.getElementById('journal-text');
      const text = (input?.value || '').trim();
      if (!text) return;
      state.journal = state.journal || [];
      state.journal.unshift({ id: `j_${Date.now()}`, date: new Date().toLocaleDateString(), text });
      if (input) input.value = '';
      saveState(); renderVault(); showToast('Journal entry saved');
    }
    function deleteJournalEntry(id) {
      state.journal = (state.journal || []).filter((j) => j.id !== id);
      saveState(); renderVault();
    }

    function renderVault() {
      const booksEl = document.getElementById('books-list');
      const journalEl = document.getElementById('journal-list');
      const books = state.books || [];
      const journal = state.journal || [];

      if (booksEl) {
        booksEl.innerHTML = books.length ? books.map((b) => `
          <div class="flex items-center justify-between gap-2 p-3 rounded-2xl bg-black/5 text-sm">
            <label class="flex items-center gap-2.5 cursor-pointer min-w-0">
              <input type="checkbox" ${b.done ? 'checked' : ''} onchange="toggleBook('${b.id}')" class="w-4 h-4 accent-purple-500 cursor-pointer" />
              <span class="truncate ${b.done ? 'line-through opacity-60' : 'font-medium'}">${escapeHtml(b.title)}</span>
            </label>
            <button type="button" onclick="deleteBook('${b.id}')" class="text-xs text-muted hover:text-rose-500 shrink-0">✕</button>
          </div>`).join('') : '<p class="text-xs text-muted py-3 text-center">No books yet.</p>';
      }

      if (journalEl) {
        journalEl.innerHTML = journal.length ? journal.map((j) => `
          <div class="p-3.5 rounded-2xl bg-black/5 space-y-1">
            <div class="flex items-center justify-between text-[11px] text-muted">
              <span class="font-semibold">${escapeHtml(j.date || '')}</span>
              <button type="button" onclick="deleteJournalEntry('${j.id}')" class="hover:text-rose-500">✕</button>
            </div>
            <p class="text-sm leading-relaxed whitespace-pre-line">${escapeHtml(j.text)}</p>
          </div>`).join('') : '<p class="text-xs text-muted py-3 text-center">No journal entries yet.</p>';
      }
    }

    function resetAllLocalData() {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(OLD_STORAGE_KEY);
      state = structuredClone(DEFAULT_STATE);
      renderAll();
      showToast('Planner data reset to defaults');
    }

    function buildStarsAndFireflies() {
      const layer = document.getElementById('sparkle-layer');
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 36; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = (Math.random() * 2.5 + 1.5).toFixed(1);
        star.style.width = `${size}px`; star.style.height = `${size}px`;
        star.style.top = `${(Math.random() * 88).toFixed(1)}%`; star.style.left = `${(Math.random() * 98).toFixed(1)}%`;
        star.style.animationDelay = `${(Math.random() * 3.5).toFixed(2)}s`;
        frag.appendChild(star);
      }
      layer.appendChild(frag);
    }

    function renderAll() {
      applySidebarCollapsed(Boolean(state.sidebarCollapsed));
      const scratchpadEl = document.getElementById('scratchpad-input');
      if (scratchpadEl) scratchpadEl.value = state.scratchpad || '';
      updateOverlayOpacity(state.overlayOpacity ?? 25);
      renderTodayDashboard(); renderPriorities(); renderSchedule(); renderCalendar(); renderTasks();
      renderHabits(); renderGym(); renderPeriodTracker(); renderKitchen(); renderInventory(); renderWealth(); renderVault();
    }

    /* ======================================================
       INDIAN HINDU FESTIVALS, BIRTHDAYS & AMBIENT ANIMATIONS
    ====================================================== */
    const INDIAN_FESTIVALS_CALENDAR = [
      { id: 'fest_2026_12_25', date: '2026-12-25', title: 'Christmas', tag: 'holiday', emoji: '🎄', hour: 'all-day', festKey: 'christmas' },
      { id: 'fest_2027_01_01', date: '2027-01-01', title: "New Year's Day", tag: 'holiday', emoji: '🎆', hour: 'all-day', festKey: 'newyear' },
      { id: 'fest_2027_01_14', date: '2027-01-14', title: 'Bhogi / Makar Sankranti', tag: 'holiday', emoji: '🔥', hour: 'all-day', festKey: 'pongal' },
      { id: 'fest_2027_01_15', date: '2027-01-15', title: 'Pongal / Sankranti', tag: 'holiday', emoji: '🌾', hour: 'all-day', festKey: 'pongal' },
      { id: 'fest_2027_01_26', date: '2027-01-26', title: 'Republic Day', tag: 'holiday', emoji: '🇮🇳', hour: 'all-day', festKey: 'republic' },
      { id: 'fest_2027_03_06', date: '2027-03-06', title: 'Maha Shivratri', tag: 'holiday', emoji: '🔱', hour: 'all-day', festKey: 'shivratri' },
      { id: 'fest_2027_03_22', date: '2027-03-22', title: 'Holi', tag: 'holiday', emoji: '🎨', hour: 'all-day', festKey: 'holi' },
      { id: 'fest_2027_04_07', date: '2027-04-07', title: 'Ugadi / Gudi Padwa', tag: 'holiday', emoji: '🌸', hour: 'all-day', festKey: 'ugadi' },
      { id: 'fest_2027_04_15', date: '2027-04-15', title: 'Sri Rama Navami', tag: 'holiday', emoji: '🏹', hour: 'all-day', festKey: 'navami' },
      { id: 'fest_2027_08_15', date: '2027-08-15', title: 'Independence Day', tag: 'holiday', emoji: '🇮🇳', hour: 'all-day', festKey: 'republic' },
      { id: 'fest_2027_08_17', date: '2027-08-17', title: 'Raksha Bandhan', tag: 'special', emoji: '🧵', hour: 'all-day', festKey: 'rakhi' },
      { id: 'fest_2027_08_25', date: '2027-08-25', title: 'Janmashtami', tag: 'holiday', emoji: '🦚', hour: 'all-day', festKey: 'janmashtami' },
      { id: 'fest_2027_09_04', date: '2027-09-04', title: 'Ganesh Chaturthi', tag: 'holiday', emoji: '🐘', hour: 'all-day', festKey: 'ganesh' },
      { id: 'fest_2027_10_10', date: '2027-10-10', title: 'Dussehra / Vijayadashami', tag: 'holiday', emoji: '🏹', hour: 'all-day', festKey: 'dussehra' },
      { id: 'fest_2027_10_29', date: '2027-10-29', title: 'Diwali / Deepavali', tag: 'holiday', emoji: '🪔', hour: 'all-day', festKey: 'diwali' },
      { id: 'fest_2027_12_25', date: '2027-12-25', title: 'Christmas', tag: 'holiday', emoji: '🎄', hour: 'all-day', festKey: 'christmas' },
    ];

    INDIAN_FESTIVALS_CALENDAR.push(
      { id: 'fest_2027_02_07', date: '2027-02-07', title: 'Lunar New Year (Seollal)', tag: 'holiday', emoji: '🧧', hour: 'all-day', festKey: 'lunarnewyear' },
      { id: 'fest_2027_03_01', date: '2027-03-01', title: 'Korean Independence Movement Day', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day', festKey: 'samil' },
      { id: 'fest_2027_09_15', date: '2027-09-15', title: 'Chuseok', tag: 'holiday', emoji: '🌕', hour: 'all-day', festKey: 'chuseok' },
    );

    // Korean, French and BTS ARMY dates
    INDIAN_FESTIVALS_CALENDAR.push(
      { id: 'kr_2027_02_20', date: '2027-02-20', title: 'Jeongwol Daeboreum', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_05_05', date: '2027-05-05', title: 'Children\'s Day (Korea)', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_05_13', date: '2027-05-13', title: 'Buddha\'s Day (Korea)', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_06_06', date: '2027-06-06', title: 'Memorial Day (Korea)', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_06_09', date: '2027-06-09', title: 'Dano Festival', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_07_17', date: '2027-07-17', title: 'Constitution Day (Korea)', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_08_15', date: '2027-08-15', title: 'Gwangbokjeol (Liberation Day)', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_10_03', date: '2027-10-03', title: 'National Foundation Day (Korea)', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'kr_2027_10_09', date: '2027-10-09', title: 'Hangeul Day', tag: 'holiday', emoji: '🇰🇷', hour: 'all-day' },
      { id: 'fr_2027_01_06', date: '2027-01-06', title: 'Épiphanie', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_02_02', date: '2027-02-02', title: 'La Chandeleur', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_03_28', date: '2027-03-28', title: 'Pâques (Easter Sunday)', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_03_29', date: '2027-03-29', title: 'Lundi de Pâques', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_05_01', date: '2027-05-01', title: 'Fête du Travail', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_05_06', date: '2027-05-06', title: 'Ascension', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_05_08', date: '2027-05-08', title: 'Victoire 1945', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_05_16', date: '2027-05-16', title: 'Pentecôte', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_05_17', date: '2027-05-17', title: 'Lundi de Pentecôte', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_05_30', date: '2027-05-30', title: 'Fête des Mères', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_06_21', date: '2027-06-21', title: 'Fête de la Musique', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_07_14', date: '2027-07-14', title: 'Fête Nationale', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_08_15', date: '2027-08-15', title: 'Assomption', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_11_01', date: '2027-11-01', title: 'La Toussaint', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'fr_2027_11_11', date: '2027-11-11', title: 'Armistice', tag: 'holiday', emoji: '🇫🇷', hour: 'all-day' },
      { id: 'army_2027_02_18', date: '2027-02-18', title: 'Hobi Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_03_09', date: '2027-03-09', title: 'Yoongi Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_05_15', date: '2027-05-15', title: 'Jimin Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_06_01', date: '2027-06-01', title: 'Festa Fortnight', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_06_03', date: '2027-06-03', title: 'Jungkook Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_06_13', date: '2027-06-13', title: 'Festa', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_07_09', date: '2027-07-09', title: 'ARMY Name Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_07_29', date: '2027-07-29', title: 'Jin Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_08_14', date: '2027-08-14', title: 'Namjoon Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_09_01', date: '2027-09-01', title: 'Kookie Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_09_03', date: '2027-09-03', title: 'Taehyung Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_09_07', date: '2027-09-07', title: 'Yeontan Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_09_12', date: '2027-09-12', title: 'Namjoon Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_10_13', date: '2027-10-13', title: 'Jimin Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_10_14', date: '2027-10-14', title: 'ARMY Independence Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_11_07', date: '2027-11-07', title: 'Yoongi Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_12_04', date: '2027-12-04', title: 'Seokjinnie Day', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_12_24', date: '2027-12-24', title: 'Hoseok Dorm Anniversary', tag: 'special', emoji: '💜', hour: 'all-day' },
      { id: 'army_2027_12_30', date: '2027-12-30', title: 'Taehyung Day', tag: 'special', emoji: '💜', hour: 'all-day' },
    );

    const FESTIVAL_THEMES = {
      lunarnewyear: { emoji: '🧧', badge: '🧧 Lunar New Year', tag: 'Seollal', title: 'Happy Lunar New Year!', message: 'Wishing you a bright and lucky year.' },
      samil: { emoji: '🇰🇷', badge: '🇰🇷 Independence Movement Day', tag: 'Samiljeol', title: 'Independence Movement Day', message: 'A day to remember courage and freedom.' },
      chuseok: { emoji: '🌕', badge: '🌕 Chuseok', tag: 'Harvest moon', title: 'Happy Chuseok!', message: 'Wishing you a full moon and a full table.' },
      newyear: {
        badge: '🎆 Happy New Year!',
        tag: 'New Year Celebration',
        emoji: '🎆',
        title: 'Happy New Year, Ria!',
        message: 'A brand new chapter begins. Wishing you sparkling health, calm mornings, joyful wins, and dreams coming true all year long!',
        particles: ['✨', '🎊', '🎉', '⭐', '💫'],
        mode: 'fall',
        leftDeco: '🥂',
        rightDeco: '🎆',
      },
      christmas: {
        badge: '🎄 Merry Christmas!',
        tag: 'Winter Magic',
        emoji: '🎄',
        title: 'Merry Christmas, Ria!',
        message: 'May your home be wrapped in warm lights, cozy cocoa, soft snowfall, and endless joy this festive season ♡',
        particles: ['❄️', '❅', '✨', '❄️', '⭐'],
        mode: 'fall',
        santa: true,
        leftDeco: '🎄',
        rightDeco: '🎁',
      },
      diwali: {
        badge: '🪔 Happy Diwali!',
        tag: 'Festival of Lights',
        emoji: '🪔',
        title: 'Happy Diwali, Ria!',
        message: 'May the warm glow of diyas brighten your home with peace, prosperity, laughter, and sparkling new beginnings.',
        particles: ['🪔', '✨', '🌼', '💫', '🎆'],
        mode: 'float',
        leftDeco: '🪔',
        rightDeco: '🪔',
      },
      holi: {
        badge: '🎨 Happy Holi!',
        tag: 'Festival of Colors',
        emoji: '🎨',
        title: 'Happy Holi, Ria!',
        message: 'Wishing you a day bursting with vibrant colors, sweet treats, sunshine, and pure happiness!',
        particles: ['🩷', '💛', '💚', '💙', '💜'],
        mode: 'fall',
        leftDeco: '🎨',
        rightDeco: '🌸',
      },
      pongal: {
        badge: '🌾 Happy Sankranti!',
        tag: 'Harvest Festival',
        emoji: '🌾',
        title: 'Happy Makar Sankranti & Pongal!',
        message: 'Wishing you warmth, abundance, soaring kites, and a sweet harvest of joyful moments ahead.',
        particles: ['🪁', '🌾', '🌼', '✨', '☀️'],
        mode: 'float',
        leftDeco: '🌾',
        rightDeco: '🪁',
      },
      ugadi: {
        badge: '🌸 Happy Ugadi!',
        tag: 'New Beginnings',
        emoji: '🌸',
        title: 'Happy Ugadi, Ria!',
        message: 'May this Telugu New Year bring sweet moments, fresh energy, good health, and prosperity to you and your loved ones.',
        particles: ['🌸', '🌼', '🍃', '✨'],
        mode: 'fall',
        leftDeco: '🌸',
        rightDeco: '🥭',
      },
      shivratri: {
        badge: '🔱 Maha Shivratri',
        tag: 'Sacred Night',
        emoji: '🔱',
        title: 'Shubh Maha Shivratri!',
        message: 'Wishing you deep inner peace, clarity, strength, and divine blessings today.',
        particles: ['✨', '🌙', '🌼', '💫'],
        mode: 'float',
        leftDeco: '🪔',
        rightDeco: '🌙',
      },
      janmashtami: {
        badge: '🦚 Happy Janmashtami!',
        tag: 'Divine Joy',
        emoji: '🦚',
        title: 'Happy Janmashtami!',
        message: 'May your days be filled with melody, love, grace, and playful joy.',
        particles: ['🦚', '✨', '🌼', '💙'],
        mode: 'fall',
        leftDeco: '🦚',
        rightDeco: '🪈',
      },
      ganesh: {
        badge: '🐘 Ganesh Chaturthi!',
        tag: 'Auspicious Start',
        emoji: '🐘',
        title: 'Happy Ganesh Chaturthi!',
        message: 'Wishing you wisdom, smooth paths, happiness, and blessed new beginnings.',
        particles: ['🌼', '✨', '🌺', '💫'],
        mode: 'fall',
        leftDeco: '🪔',
        rightDeco: '🌺',
      },
      dussehra: {
        badge: '🏹 Happy Dussehra!',
        tag: 'Victory of Light',
        emoji: '🏹',
        title: 'Happy Dussehra!',
        message: 'May goodness, courage, and bright energy always triumph in your life.',
        particles: ['🌼', '✨', '🔥', '💫'],
        mode: 'fall',
        leftDeco: '🌼',
        rightDeco: '🪔',
      },
      republic: {
        badge: '🇮🇳 Jai Hind!',
        tag: 'National Celebration',
        emoji: '🇮🇳',
        title: 'Warm Festive Wishes!',
        message: 'Celebrating unity, pride, and bright hopes for tomorrow.',
        particles: ['🧡', '🤍', '💚', '✨'],
        mode: 'fall',
        leftDeco: '🇮🇳',
        rightDeco: '✨',
      },
      navami: {
        badge: '🏹 Sri Rama Navami',
        tag: 'Sacred Festival',
        emoji: '🏹',
        title: 'Happy Sri Rama Navami!',
        message: 'Wishing you harmony, kindness, and peaceful blessings.',
        particles: ['🌼', '🌸', '✨'],
        mode: 'fall',
        leftDeco: '🪔',
        rightDeco: '🌸',
      },
      rakhi: {
        badge: '🧵 Happy Raksha Bandhan!',
        tag: 'Bond of Love',
        emoji: '🧵',
        title: 'Happy Raksha Bandhan!',
        message: 'Celebrating warmth, laughter, and lifelong bonds today ♡',
        particles: ['✨', '🌸', '💛', '💖'],
        mode: 'fall',
        leftDeco: '🧵',
        rightDeco: '🎁',
      },
      birthday: {
        badge: '🎂 Happy Birthday!',
        tag: 'Birthday Wishes',
        emoji: '🎂',
        title: 'Happy Birthday!',
        message: 'Wishing you the sweetest day filled with cake, smiles, love, and magical surprises!',
        particles: ['🎈', '🎉', '🎊', '✨', '💖'],
        mode: 'float',
        leftDeco: '🎂',
        rightDeco: '🎈',
      },
    };

    let currentActiveFestKey = null;

    function seedIndianFestivalsToCalendar() {
      if (!state.calendar) state.calendar = { mode: 'week', anchorDate: toIsoDate(new Date()), events: [] };
      if (!Array.isArray(state.calendar.events)) state.calendar.events = [];
      let added = false;
      INDIAN_FESTIVALS_CALENDAR.forEach((fest) => {
        if (!state.calendar.events.some((e) => e.id === fest.id || (e.date === fest.date && e.title === fest.title))) {
          state.calendar.events.push({
            id: fest.id,
            title: fest.title,
            date: fest.date,
            hour: fest.hour,
            time: '',
            tag: fest.tag,
            emoji: fest.emoji,
            ...(fest.festKey && { festKey: fest.festKey }),
          });
          added = true;
        }
      });
      if (added) saveState();
    }

    function detectTodaysFestival(date = new Date()) {
      const todayIso = toIsoDate(date);
      const events = state.calendar?.events || [];
      const bday = events.find((e) => e.date === todayIso && /birthday|bday/i.test(e.title || ''));
      if (bday) return { key: 'birthday', title: bday.title };
      const festEv = events.find((e) => e.date === todayIso && e.festKey && FESTIVAL_THEMES[e.festKey]);
      if (festEv) return { key: festEv.festKey, title: festEv.title };
      const staticFest = INDIAN_FESTIVALS_CALENDAR.find((f) => f.date === todayIso && f.festKey);
      if (staticFest) return { key: staticFest.festKey, title: staticFest.title };
      return null;
    }

    function renderFestivalAmbient(festKey) {
      const layer = document.getElementById('festival-ambient-layer');
      const badge = document.getElementById('festival-header-badge');
      if (!layer) return;
      layer.innerHTML = '';
      if (badge) { badge.classList.add('hidden'); badge.textContent = ''; }
      if (!festKey || !FESTIVAL_THEMES[festKey]) return;

      const theme = FESTIVAL_THEMES[festKey];
      currentActiveFestKey = festKey;

      if (badge) {
        badge.textContent = theme.badge;
        badge.classList.remove('hidden');
      }

    }

    function openFestivalWishModal(festKey, customTitle = '') {
      const theme = FESTIVAL_THEMES[festKey];
      const modal = document.getElementById('festival-wish-modal');
      if (!theme || !modal) return;
      document.getElementById('fest-wish-emoji').textContent = theme.emoji;
      document.getElementById('fest-wish-tag').textContent = theme.tag;
      document.getElementById('fest-wish-title').textContent = customTitle && festKey === 'birthday' ? `Happy ${customTitle}!` : theme.title;
      document.getElementById('fest-wish-message').textContent = theme.message;
      modal.classList.add('is-open');
    }

    function closeFestivalWishModal() {
      const modal = document.getElementById('festival-wish-modal');
      if (modal) modal.classList.remove('is-open');
      if (currentActiveFestKey) {
        localStorage.setItem(`hh_wish_dismissed_${toIsoDate(new Date())}_${currentActiveFestKey}`, '1');
      }
    }

    function previewFestival(festKey) {
      closeSettingsDrawer();
      renderFestivalAmbient(festKey);
      openFestivalWishModal(festKey);
    }

    function clearFestivalPreview() {
      const todayFest = detectTodaysFestival();
      renderFestivalAmbient(todayFest ? todayFest.key : null);
      showToast(todayFest ? `Showing today's celebration: ${todayFest.title}` : 'No festival today — ambient layer cleared');
    }

    let isGuidePanning = false;
    let guidePanX = 0;
    let guidePanY = 0;
    let guidePanStartX = 0;
    let guidePanStartY = 0;
    let guideZoom = 1;

    function applyGuideTransform() {
      const img = document.getElementById('guide-lightbox-img');
      if (img) img.style.transform = `translate(${guidePanX}px, ${guidePanY}px) scale(${guideZoom})`;
    }

    // Keep settings changed on the Library and Theatre pages
    window.addEventListener('storage', (e) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try {
        const other = JSON.parse(e.newValue);
        if (other.mediaUrls) state.mediaUrls = other.mediaUrls;
        if (typeof other.overlayOpacity === 'number') {
          state.overlayOpacity = other.overlayOpacity;
          document.documentElement.style.setProperty('--overlay-opacity', (other.overlayOpacity / 100).toFixed(2));
        }
      } catch (_err) {}
    });

    // Move to the next time slot (and festival image) while the page stays open
    setInterval(() => {
      if (resetHydrationIfNewDay()) { saveState(); renderAll(); }
      const theme = state.autoSyncBackground !== false ? detectTimeOfDay() : document.body.getAttribute('data-theme');
      if (theme !== document.body.getAttribute('data-theme')) setTheme(theme, false);
      else applyBackgroundForTheme(theme);
    }, 60000);

    window.addEventListener('DOMContentLoaded', async () => {
      buildStarsAndFireflies();

      // Clicking anywhere on a date, time, or datetime-local input opens its native picker
      document.addEventListener('click', (e) => {
        const dtWrapper = document.getElementById('cal-dt-wrapper');
        if (dtWrapper && !dtWrapper.contains(e.target)) closeCalDtPopover();

        // Subtle tactile ripple on button clicks
        const rippleBtn = e.target.closest('button');
        if (rippleBtn && !rippleBtn.disabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const rect = rippleBtn.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          const span = document.createElement('span');
          span.className = 'click-ripple';
          span.style.width = `${size}px`;
          span.style.height = `${size}px`;
          span.style.left = `${e.clientX - rect.left - size / 2}px`;
          span.style.top = `${e.clientY - rect.top - size / 2}px`;
          rippleBtn.appendChild(span);
          setTimeout(() => span.remove(), 480);
        }

        const el = e.target;
        if (el && el.tagName === 'INPUT' && (el.type === 'date' || el.type === 'time' || el.type === 'datetime-local') && typeof el.showPicker === 'function') {
          try { el.showPicker(); } catch (_err) {}
        }
      });

      document.addEventListener('mousemove', (e) => {
        if (!isGuidePanning) return;
        guidePanX = e.clientX - guidePanStartX;
        guidePanY = e.clientY - guidePanStartY;
        applyGuideTransform();
      });
      document.addEventListener('mouseup', () => { isGuidePanning = false; });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!document.getElementById('video-modal-backdrop').classList.contains('hidden')) closeVideoModal();
          else if (!document.getElementById('guide-lightbox-backdrop').classList.contains('hidden')) closeGuideLightbox();
          else if (doAlongModalOpen) closeDoAlongModal();
          else if (exerciseModalName) closeExerciseModal();
          else if (recipeModalMode) closeRecipeModal();
        }
      });

      document.getElementById('date-text').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      });

      const shouldAutoSync = state.autoSyncBackground !== false;
      setTheme(shouldAutoSync ? detectTimeOfDay() : (state.theme || detectTimeOfDay()), false);

      updateCalDtDisplay();
      seedIndianFestivalsToCalendar();
      renderAll();

      // Launch all-day festival/birthday ambient UI & once-per-day full-screen wishes popup
      const todaysFest = detectTodaysFestival();
      if (todaysFest) {
        renderFestivalAmbient(todaysFest.key);
        const dismissKey = `hh_wish_dismissed_${toIsoDate(new Date())}_${todaysFest.key}`;
        if (!localStorage.getItem(dismissKey)) {
          setTimeout(() => openFestivalWishModal(todaysFest.key, todaysFest.title), 700);
        }
      }

      // Warm welcome toast if there is a calendar event or special occasion today
      const todayIsoForToast = toIsoDate(new Date());
      const todaysOccasions = (state.calendar?.events || []).filter((e) => e.date === todayIsoForToast);
      if (todaysOccasions.length > 0) {
        const first = todaysOccasions[0];
        setTimeout(() => {
          showToast(`${first.emoji || '✨'} Reminder: "${first.title}" is today!${todaysOccasions.length > 1 ? ` (+${todaysOccasions.length - 1} more)` : ''}`);
        }, 900);
      }

      await openIndexedDb();
      await hydrateBackgroundUrls();
      await hydrateGuideImages();
      await hydrateVideoGuides();
      initFirebase();
    });
