(() => {
  const DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const DAY_FULL = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const PROFILES = {
    ahmet: { name: 'Ahmet', sex: 'Erkek', birth: '1996-03-03', emoji: '🧔', hash: 'f0e264f5cba40e060332bcd1df862f98bcaae6e4749f288d28998624508fe0b1' },
    beata: { name: 'Beata', sex: 'Kadın', birth: '1995-01-29', emoji: '👩', hash: '618d663af0f1ec88a5a19defa65a2f80d06582a832510b12f475d80870bdb3ab' }
  };
  const AVATARS = ['🦁','🦊','🐼','🐯','🐻','🦅','🐺','🦄','🐲','🔥','⚡','🚀','🌸','🌟','🏆','🎯','🥊','🏋️','🧘','🏃','🚴','💎','🌈','🦋'];
  const COLORS = ['#ef4444','#f59e0b','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#14b8a6'];
  const DEF_AV = { ahmet: '🦁', beata: '🦊' };
  const getAv = id => load(`egz.${id}.avatar`, DEF_AV[id]);
  const avBg = e => COLORS[Math.max(0, AVATARS.indexOf(e)) % COLORS.length];
  const avHtml = (id, cls = '') => { const e = getAv(id); return `<span class="av ${cls}" style="background:${avBg(e)}">${e}</span>`; };
  let editMode = false;
  const KEY_SESSION = 'egz.session.v1';
  let me = null, KEY_PLAN = '', KEY_LOG = '';
  const ageOf = b => { const d = new Date(b), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  async function sha(s) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // name, sets, reps (text), rest seconds
  const DEFAULT_PLAN = [
    { name: 'Üst Vücut', ex: [['Şınav', 3, '10-15'], ['Dumbbell press', 3, '10'], ['Omuz press', 3, '10'], ['Triceps dips', 3, '12']] },
    { name: 'Alt Vücut', ex: [['Squat', 4, '12'], ['Lunge', 3, '10/bacak'], ['Glute bridge', 3, '15'], ['Baldır kaldırma', 3, '15']] },
    { name: 'Dinlenme', ex: [] },
    { name: 'Sırt + Karın', ex: [['Barfiks / Row', 3, '8-10'], ['Superman', 3, '12'], ['Plank', 3, '40sn'], ['Bacak kaldırma', 3, '12']] },
    { name: 'Tüm Vücut', ex: [['Burpee', 3, '10'], ['Squat', 3, '15'], ['Şınav', 3, '12'], ['Mountain climber', 3, '30sn']] },
    { name: 'Kardiyo', ex: [['Tempolu yürüyüş / koşu', 1, '30dk']] },
    { name: 'Dinlenme', ex: [] }
  ].map(d => ({ name: d.name, ex: d.ex.map(([n, s, r]) => ({ n, s, r })) }));

  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  let plan = DEFAULT_PLAN;
  let log = {}; // { 'YYYY-MM-DD': { 'exIndex': setsDone } }
  const todayIdx = () => (new Date().getDay() + 6) % 7;
  let sel = todayIdx();

  const dateKey = d => {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  };
  // date of the selected weekday in the current week
  const dateOfSel = () => {
    const t = new Date();
    t.setDate(t.getDate() - todayIdx() + sel);
    return dateKey(t);
  };

  const dayDone = (key, idx) => {
    const day = plan[idx];
    if (!day || !day.ex.length) return false;
    const l = log[key] || {};
    return day.ex.every((e, i) => (l[i] || 0) >= e.s);
  };

  function weekKeys() {
    const t = new Date();
    return DAYS.map((_, i) => { const x = new Date(t); x.setDate(t.getDate() - todayIdx() + i); return dateKey(x); });
  }

  function streak() {
    let n = 0;
    const d = new Date();
    for (let i = 0; i < 400; i++) {
      const idx = (d.getDay() + 6) % 7;
      const k = dateKey(d);
      const day = plan[idx];
      if (!day.ex.length) { d.setDate(d.getDate() - 1); continue; } // rest day doesn't break
      if (dayDone(k, idx)) n++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function renderNav() {
    const keys = weekKeys();
    $('#days').innerHTML = DAYS.map((d, i) =>
      `<button class="${i === sel ? 'sel' : ''} ${i === todayIdx() ? 'today' : ''}" data-i="${i}">${d}<span class="dot">${dayDone(keys[i], i) ? '●' : ''}</span></button>`
    ).join('');
    $('#days').querySelectorAll('button').forEach(b => b.onclick = () => { sel = +b.dataset.i; render(); });
    const s = streak();
    $('#streak').textContent = s ? `🔥 ${s} gün` : '';
  }

  function renderView() {
    const day = plan[sel];
    const key = dateOfSel();
    const l = log[key] || {};
    const total = day.ex.reduce((a, e) => a + e.s, 0);
    const done = day.ex.reduce((a, e, i) => a + Math.min(l[i] || 0, e.s), 0);
    const pct = total ? Math.round(done / total * 100) : 0;

    let h = `<div class="title"><h2>${DAY_FULL[sel]} · ${day.name}</h2><small>${total ? pct + '%' : ''}</small></div>`;
    if (!day.ex.length) {
      h += `<div class="rest"><b>😴</b>Dinlenme günü. Toparlan, bol su iç.</div>`;
    } else {
      h += `<div class="bar"><i style="width:${pct}%"></i></div>`;
      day.ex.forEach((e, i) => {
        const c = Math.min(l[i] || 0, e.s);
        h += `<div class="ex ${c >= e.s ? 'done' : ''}"><h3>${esc(e.n)}</h3><p>${e.s} set × ${esc(e.r)}</p><div class="sets">` +
          Array.from({ length: e.s }, (_, k) => `<button class="set ${k < c ? 'on' : ''}" data-e="${i}" data-s="${k}">${k + 1}<small>${k < c ? '✓' : 'set'}</small></button>`).join('') +
          `</div></div>`;
      });
      h += `<div class="row"><button class="btn" id="rst">Bugünü sıfırla</button></div>`;
    }
    h += `<div class="row"><button class="btn" id="edit">✏️ Planı düzenle</button><button class="btn" id="hist">📅 Geçmiş</button></div>`;
    $('#view').innerHTML = h;

    $('#view').querySelectorAll('.set').forEach(b => b.onclick = () => {
      const e = +b.dataset.e, k = +b.dataset.s;
      const cur = (log[key] ||= {})[e] || 0;
      if (k < cur) log[key][e] = k; else { log[key][e] = k + 1; startTimer(60); }
      save(KEY_LOG, log); render();
    });
    const r = $('#rst'); if (r) r.onclick = () => { delete log[key]; save(KEY_LOG, log); render(); };
    $('#edit').onclick = openEditor;
    $('#hist').onclick = openHistory;
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function render() { renderNav(); renderView(); }

  // ---- rest timer ----
  let tInt = null, tEnd = 0;
  function startTimer(sec) {
    clearInterval(tInt);
    tEnd = Date.now() + sec * 1000;
    $('#timer').classList.remove('hidden');
    const tick = () => {
      const left = Math.max(0, Math.ceil((tEnd - Date.now()) / 1000));
      $('#timerText').textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
      if (left <= 0) { clearInterval(tInt); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch {} setTimeout(() => $('#timer').classList.add('hidden'), 1500); }
    };
    tick(); tInt = setInterval(tick, 250);
  }
  $('#timerStop').onclick = () => { clearInterval(tInt); $('#timer').classList.add('hidden'); };

  // ---- sheets ----
  const sheet = $('#sheet');
  const closeSheet = () => sheet.classList.add('hidden');
  sheet.onclick = e => { if (e.target === sheet) closeSheet(); };

  function openEditor() {
    const draft = JSON.parse(JSON.stringify(plan[sel]));
    const paint = () => {
      sheet.innerHTML = `<div><h2>${DAY_FULL[sel]} planı</h2>
        <label>Gün adı</label><input id="dn" value="${esc(draft.name)}">
        <label>Egzersizler (ad · set · tekrar)</label>
        ${draft.ex.map((e, i) => `<div class="edrow"><input data-f="n" data-i="${i}" value="${esc(e.n)}"><input data-f="s" data-i="${i}" type="number" min="1" value="${e.s}"><input data-f="r" data-i="${i}" value="${esc(e.r)}"><button data-del="${i}">✕</button></div>`).join('')}
        <div class="row"><button class="btn" id="add">+ Egzersiz ekle</button></div>
        <div class="row"><button class="btn" id="cancel">İptal</button><button class="btn pri" id="ok">Kaydet</button></div></div>`;
      sheet.querySelectorAll('.edrow input').forEach(inp => inp.oninput = () => { const e = draft.ex[+inp.dataset.i]; e[inp.dataset.f] = inp.dataset.f === 's' ? Math.max(1, +inp.value || 1) : inp.value; });
      sheet.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { draft.ex.splice(+b.dataset.del, 1); paint(); });
      $('#dn').oninput = e => draft.name = e.target.value;
      $('#add').onclick = () => { draft.ex.push({ n: 'Yeni egzersiz', s: 3, r: '10' }); paint(); };
      $('#cancel').onclick = closeSheet;
      $('#ok').onclick = () => { plan[sel] = draft; save(KEY_PLAN, plan); closeSheet(); render(); };
    };
    paint(); sheet.classList.remove('hidden');
  }

  function openHistory() {
    const cells = [];
    const t = new Date();
    const start = new Date(t); start.setDate(t.getDate() - todayIdx() - 7 * 5);
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const idx = (d.getDay() + 6) % 7;
      cells.push(`<div class="${dayDone(dateKey(d), idx) ? 'ok' : ''}">${d.getDate()}</div>`);
    }
    sheet.innerHTML = `<div><h2>Son 6 hafta</h2><div class="hist">${DAYS.map(d => `<div style="background:none">${d}</div>`).join('')}${cells.join('')}</div>
      <p style="color:var(--mut);font-size:13px">Yeşil = o günün planı tamamlandı.</p>
      <div class="row"><button class="btn dng" id="reset">Planı varsayılana döndür</button><button class="btn" id="close">Kapat</button></div></div>`;
    $('#close').onclick = closeSheet;
    $('#reset').onclick = () => { if (confirm('Plan varsayılana dönsün mü?')) { plan = JSON.parse(JSON.stringify(DEFAULT_PLAN)); save(KEY_PLAN, plan); closeSheet(); render(); } };
    sheet.classList.remove('hidden');
  }

  function openAvatar(id, after) {
    const cur = getAv(id);
    sheet.innerHTML = `<div><h2>${PROFILES[id].name} için ikon seç</h2><div class="avgrid">` +
      AVATARS.map(e => `<button class="av pick ${e === cur ? 'cur' : ''}" data-e="${e}" style="background:${avBg(e)}">${e}</button>`).join('') +
      `</div><div class="row"><button class="btn" id="avc">Kapat</button></div></div>`;
    sheet.querySelectorAll('.pick').forEach(b => b.onclick = () => { save(`egz.${id}.avatar`, b.dataset.e); closeSheet(); after && after(); });
    $('#avc').onclick = closeSheet;
    sheet.classList.remove('hidden');
  }

  // ---- login ----
  function showLogin() {
    clearInterval(tInt); $('#timer').classList.add('hidden'); closeSheet();
    me = null;
    $('#app').classList.add('hidden');
    const L = $('#login');
    L.classList.remove('hidden');
    L.innerHTML = `<h1>💪 Be Stronger</h1><p class="sub">${editMode ? 'Düzenlemek istediğin profili seç' : 'Profilini seç'}</p><div class="profiles">` +
      Object.entries(PROFILES).map(([id, p]) => `<button class="prof ${editMode ? 'ed' : ''}" data-id="${id}">${avHtml(id)}<b>${p.name}</b>${editMode ? '<i class="pen">✏️</i>' : ''}</button>`).join('') +
      `</div><button class="link" id="mng">${editMode ? 'Bitti' : '✏️ Profilleri düzenle'}</button><form id="pw" class="pw hidden" autocomplete="off"><label id="pwl"></label><input id="pwi" type="password" inputmode="text" autocomplete="off" autocapitalize="off" placeholder="Şifre"><div id="pwe" class="err"></div><div class="row"><button type="button" class="btn" id="pwc">Geri</button><button class="btn pri" type="submit">Giriş</button></div></form>`;
    $('#mng').onclick = () => { editMode = !editMode; showLogin(); };
    let pick = null;
    L.querySelectorAll('.prof').forEach(b => b.onclick = () => {
      if (editMode) { openAvatar(b.dataset.id, showLogin); return; }
      pick = b.dataset.id;
      L.querySelectorAll('.prof').forEach(x => x.classList.toggle('sel', x === b));
      $('#pw').classList.remove('hidden');
      $('#pwl').textContent = `${PROFILES[pick].name} için şifre`;
      $('#pwe').textContent = ''; $('#pwi').value = ''; $('#pwi').focus();
    });
    $('#pwc').onclick = () => { $('#pw').classList.add('hidden'); L.querySelectorAll('.prof').forEach(x => x.classList.remove('sel')); pick = null; };
    $('#pw').onsubmit = async e => {
      e.preventDefault();
      if (!pick) return;
      let ok = false;
      try { ok = (await sha($('#pwi').value.trim().toLowerCase())) === PROFILES[pick].hash; } catch {}
      if (ok) { save(KEY_SESSION, pick); start(pick); }
      else { $('#pwe').textContent = 'Şifre yanlış'; $('#pwi').value = ''; $('#pw').classList.remove('shake'); void $('#pw').offsetWidth; $('#pw').classList.add('shake'); }
    };
  }

  function start(id) {
    me = id;
    KEY_PLAN = `egz.${id}.plan.v1`;
    KEY_LOG = `egz.${id}.log.v1`;
    plan = load(KEY_PLAN, JSON.parse(JSON.stringify(DEFAULT_PLAN)));
    log = load(KEY_LOG, {});
    sel = todayIdx();
    $('#login').classList.add('hidden');
    $('#app').classList.remove('hidden');
    const p = PROFILES[id];
    $('#who').innerHTML = `${avHtml(id, 'sm')}<span>${p.name}</span>`;
    $('#who').onclick = () => openAvatar(id, () => { $('#who').innerHTML = `${avHtml(id, 'sm')}<span>${p.name}</span>`; });
    $('#logout').onclick = () => { try { localStorage.removeItem(KEY_SESSION); } catch {} showLogin(); };
    render();
  }

  const saved = load(KEY_SESSION, null);
  if (saved && PROFILES[saved]) start(saved); else showLogin();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && me) render(); });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
