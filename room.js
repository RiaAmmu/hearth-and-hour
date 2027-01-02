(() => {
  const room = document.body.dataset.room;
  const key = `bora_and_seine_${room}_v1`;
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) || fallback; } catch (_e) { return fallback; } };
  let items = read(key, []);

  // Backgrounds use the planner's own layers, settings and image database
  const STATE = 'bora_and_seine_state_v1';
  const PREF = `bora_and_seine_${room}_bg`;
  const $ = (id) => document.getElementById(id);
  let pref = read(PREF, { auto: true, part: 'day' });
  let blobUrl = null;
  const note = (text) => { $('note').textContent = text; };
  const currentPart = () => { const h = new Date().getHours(); return pref.auto ? (h >= 7 && h < 17 ? 'day' : 'night') : pref.part; };
  const slotName = () => `room-${room}-${currentPart()}`;
  const updatePlanner = (change) => { const s = read(STATE, {}); change(s); localStorage.setItem(STATE, JSON.stringify(s)); };
  const setUrl = (s, slot, url) => { s.mediaUrls = s.mediaUrls || {}; s.mediaUrls.backgrounds = { ...s.mediaUrls.backgrounds, [slot]: url }; };

  function idb(mode, action) {
    return new Promise((resolve) => {
      const open = indexedDB.open('bora_and_seine_bg_db', 1);
      open.onupgradeneeded = () => open.result.createObjectStore('backgrounds', { keyPath: 'slot' });
      open.onerror = () => resolve(null);
      open.onsuccess = () => {
        const req = action(open.result.transaction('backgrounds', mode).objectStore('backgrounds'));
        req.onsuccess = () => { open.result.close(); resolve(req.result); };
        req.onerror = () => { open.result.close(); resolve(null); };
      };
    });
  }

  async function applyBackground() {
    const planner = read(STATE, {});
    const h = new Date().getHours();
    const time = h >= 4 && h < 7 ? 'early-morning' : h >= 7 && h < 12 ? 'morning' : h >= 12 && h < 17 ? 'afternoon' : h >= 17 && h < 20 ? 'evening' : 'night';
    document.body.dataset.theme = !pref.auto ? (pref.part === 'day' ? 'afternoon' : 'night') : time;
    const opacity = planner.overlayOpacity ?? 25;
    document.documentElement.style.setProperty('--overlay-opacity', (opacity / 100).toFixed(2));
    $('opacity').value = opacity;
    $('pct').textContent = `${opacity}%`;
    $('auto').checked = pref.auto;
    $('part').value = currentPart();
    $('part').disabled = pref.auto;
    const slot = slotName();
    const stored = await idb('readonly', (store) => store.get(slot));
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl = stored?.blob ? URL.createObjectURL(stored.blob) : null;
    const drive = planner.mediaUrls?.backgrounds?.[slot];
    const local = `url("assets/${room}-${currentPart()}.jpg")`;
    document.querySelector('.custom-bg-layer').style.backgroundImage = blobUrl ? `url("${blobUrl}")` : drive ? `url("${drive}=s0"), ${local}` : local;
    document.body.classList.add('has-custom-bg');
  }

  async function post(body) {
    const s = read(STATE, {});
    const resp = await fetch(s.gsheetUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...body, token: s.gsheetToken || '' }) });
    return resp.json();
  }

  $('gear').onclick = () => $('settings').classList.toggle('hidden');
  $('auto').onchange = (e) => { pref = { auto: e.target.checked, part: currentPart() }; localStorage.setItem(PREF, JSON.stringify(pref)); applyBackground(); };
  $('part').onchange = (e) => { pref.part = e.target.value; localStorage.setItem(PREF, JSON.stringify(pref)); applyBackground(); };
  $('opacity').oninput = (e) => { updatePlanner((s) => { s.overlayOpacity = Number(e.target.value); }); applyBackground(); };
  $('reset').onclick = async () => {
    const slot = slotName();
    await idb('readwrite', (store) => store.delete(slot));
    updatePlanner((s) => { delete s.mediaUrls?.backgrounds?.[slot]; });
    applyBackground();
  };
  $('upload').onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const slot = slotName();
    await idb('readwrite', (store) => store.put({ slot, blob: file, name: file.name, updatedAt: Date.now() }));
    applyBackground();
    if (!read(STATE, {}).gsheetUrl) { note('Saved in this browser only.'); return; }
    note('Uploading to Drive…');
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = await post({ type: 'upload_media', category: 'backgrounds', slot, mimeType: file.type, base64: reader.result.split(',')[1] });
        if (!data.ok) throw new Error(data.error);
        updatePlanner((s) => setUrl(s, slot, data.url));
        note('Saved to Drive.');
      } catch (_err) { note('Saved here, but the Drive upload failed.'); }
    };
    reader.readAsDataURL(file);
  };
  $('drive').onclick = async () => {
    if (!read(STATE, {}).gsheetUrl) { note('Save your Apps Script URL in the planner first.'); return; }
    note('Reading Drive…');
    try {
      const data = await post({ type: 'list_backgrounds' });
      if (!data.ok) throw new Error(data.error);
      const names = { librarybg: 'library-day', librarynight: 'library-night', theaterday: 'theatre-day', theaternight: 'theatre-night' };
      let done = 0;
      for (const file of data.files) {
        const match = names[file.name.replace(/\.[^.]+$/, '').toLowerCase()];
        if (!match || !match.startsWith(room)) continue;
        await idb('readwrite', (store) => store.delete(`room-${match}`));
        updatePlanner((s) => setUrl(s, `room-${match}`, file.url));
        done += 1;
      }
      note(`Loaded ${done} picture(s).`);
      applyBackground();
    } catch (_err) { note('Could not read the Drive folder.'); }
  };

  function save() { localStorage.setItem(key, JSON.stringify(items)); render(); }

  function render() {
    const list = document.getElementById('list');
    list.textContent = items.length ? '' : 'Nothing here yet.';
    items.forEach((item, i) => {
      const row = document.createElement('li');
      row.className = 'flex items-center justify-between gap-3 p-3 rounded-2xl bg-black/5 text-sm';
      const text = document.createElement('span');
      text.textContent = [item.name, item.extra, item.status].filter(Boolean).join(' · ');
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `Remove ${item.name}`);
      remove.onclick = () => { items.splice(i, 1); save(); };
      row.append(text, remove);
      list.appendChild(row);
    });
  }

  const value = (id) => document.getElementById(id).value.trim();
  document.getElementById('add').onsubmit = (e) => {
    e.preventDefault();
    if (!value('name')) return;
    items.unshift({ name: value('name'), extra: value('extra'), status: value('status') });
    e.target.reset();
    save();
  };
  document.getElementById('view').onclick = (e) => {
    const hidden = document.getElementById('panel').classList.toggle('hidden');
    e.target.textContent = hidden ? 'Show panel' : 'Hide panel';
  };
  applyBackground();
  setInterval(applyBackground, 60000);
  window.addEventListener('storage', (e) => { if (e.key === STATE) applyBackground(); });
  render();
})();
