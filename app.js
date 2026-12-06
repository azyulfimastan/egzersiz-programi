(() => {
  // ---------- helpers ----------
  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- language ----------
  const KEY_LANG = 'egz.lang.v1';
  const defLang = () => ((navigator.language || '').toLowerCase().startsWith('pl') ? 'pl' : 'tr');
  let lang = load(KEY_LANG, null);
  if (lang !== 'tr' && lang !== 'pl') lang = defLang();

  const I18N = {
    tr: {
      days: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
      daysFull: ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'],
      pickProfile: 'Profilini seç', pickEdit: 'Düzenlemek istediğin profili seç',
      editProfiles: '✏️ Profilleri düzenle', done: 'Bitti',
      pwFor: n => `${n} için şifre`, pwPh: 'Şifre', back: 'Geri', login: 'Giriş', pwWrong: 'Şifre yanlış',
      logout: 'Çıkış', streak: n => `🔥 ${n} gün`,
      restDay: 'Dinlenme günü. Toparlan, bol su iç.',
      setW: () => 'set', setsOf: (n, r) => `${n} set × ${r}`,
      resetToday: 'Bugünü sıfırla', editPlan: '✏️ Planı düzenle', history: '📅 Geçmiş',
      planOf: d => `${d} planı`, dayName: 'Gün adı', exHead: 'Egzersizler (ad · set · tekrar)',
      addEx: '+ Egzersiz ekle', cancel: 'İptal', save: 'Kaydet', newEx: 'Yeni egzersiz',
      last6: 'Son 6 hafta', legend: 'Yeşil = o günün planı tamamlandı.',
      resetDef: 'Planı varsayılana döndür', close: 'Kapat', confirmReset: 'Plan varsayılana dönsün mü?',
      iconFor: n => `${n} için ikon seç`, changeIcon: 'İkonu değiştir'
    },
    pl: {
      days: ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'],
      daysFull: ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'],
      pickProfile: 'Wybierz profil', pickEdit: 'Wybierz profil do edycji',
      editProfiles: '✏️ Edytuj profile', done: 'Gotowe',
      pwFor: n => `Hasło dla: ${n}`, pwPh: 'Hasło', back: 'Wstecz', login: 'Zaloguj', pwWrong: 'Złe hasło',
      logout: 'Wyloguj', streak: n => `🔥 ${n} ${n === 1 ? 'dzień' : 'dni'}`,
      restDay: 'Dzień odpoczynku. Zregeneruj się, pij dużo wody.',
      setW: n => (n === 1 ? 'seria' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'serie' : 'serii'),
      setsOf: (n, r) => `${n} ${n === 1 ? 'seria' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)) ? 'serie' : 'serii'} × ${r}`,
      resetToday: 'Wyzeruj dzisiaj', editPlan: '✏️ Edytuj plan', history: '📅 Historia',
      planOf: d => `Plan: ${d}`, dayName: 'Nazwa dnia', exHead: 'Ćwiczenia (nazwa · serie · powtórzenia)',
      addEx: '+ Dodaj ćwiczenie', cancel: 'Anuluj', save: 'Zapisz', newEx: 'Nowe ćwiczenie',
      last6: 'Ostatnie 6 tygodni', legend: 'Zielony = plan dnia ukończony.',
      resetDef: 'Przywróć plan domyślny', close: 'Zamknij', confirmReset: 'Przywrócić plan domyślny?',
      iconFor: n => `Wybierz ikonę: ${n}`, changeIcon: 'Zmień ikonę'
    }
  };
  const t = () => I18N[lang];

  // name, [exercise, sets, reps]
  const PLANS = {
    tr: [
      ['Üst Vücut', [['Şınav', 3, '10-15'], ['Dumbbell press', 3, '10'], ['Omuz press', 3, '10'], ['Triceps dips', 3, '12']]],
      ['Alt Vücut', [['Squat', 4, '12'], ['Lunge', 3, '10/bacak'], ['Glute bridge', 3, '15'], ['Baldır kaldırma', 3, '15']]],
      ['Dinlenme', []],
      ['Sırt + Karın', [['Barfiks / Row', 3, '8-10'], ['Superman', 3, '12'], ['Plank', 3, '40sn'], ['Bacak kaldırma', 3, '12']]],
      ['Tüm Vücut', [['Burpee', 3, '10'], ['Squat', 3, '15'], ['Şınav', 3, '12'], ['Mountain climber', 3, '30sn']]],
      ['Kardiyo', [['Tempolu yürüyüş / koşu', 1, '30dk']]],
      ['Dinlenme', []]
    ],
    pl: [
      ['Górna część ciała', [['Pompki', 3, '10-15'], ['Wyciskanie hantli', 3, '10'], ['Wyciskanie nad głowę', 3, '10'], ['Dipy na triceps', 3, '12']]],
      ['Dolna część ciała', [['Przysiady', 4, '12'], ['Wykroki', 3, '10/nogę'], ['Mostek biodrowy', 3, '15'], ['Wspięcia na palce', 3, '15']]],
      ['Odpoczynek', []],
      ['Plecy + brzuch', [['Podciąganie / wiosłowanie', 3, '8-10'], ['Superman', 3, '12'], ['Plank', 3, '40 s'], ['Unoszenie nóg', 3, '12']]],
      ['Całe ciało', [['Burpees', 3, '10'], ['Przysiady', 3, '15'], ['Pompki', 3, '12'], ['Mountain climbers', 3, '30 s']]],
      ['Cardio', [['Szybki marsz / bieg', 1, '30 min']]],
      ['Odpoczynek', []]
    ]
  };
  const defaultPlan = () => PLANS[lang].map(([name, ex]) => ({ name, ex: ex.map(([n, s, r]) => ({ n, s, r })) }));

  // ---------- profiles ----------
  const PROFILES = {
    ahmet: { name: 'Ahmet', hash: 'f0e264f5cba40e060332bcd1df862f98bcaae6e4749f288d28998624508fe0b1' },
    beata: { name: 'Beata', hash: '618d663af0f1ec88a5a19defa65a2f80d06582a832510b12f475d80870bdb3ab' }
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
  async function sha(s) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // ---------- state ----------
  let custom = {}; // { dayIndex: {name, ex} } — user edits; the rest follow the default plan of the current language
  let plan = defaultPlan();
  let log = {}; // { 'YYYY-MM-DD': { 'exIndex': setsDone } }
  const todayIdx = () => (new Date().getDay() + 6) % 7;
  let sel = todayIdx();
  const buildPlan = () => { plan = defaultPlan().map((d, i) => custom[i] || d); };

  const dateKey = d => {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  };
  const dateOfSel = () => { const x = new Date(); x.setDate(x.getDate() - todayIdx() + sel); return dateKey(x); };

  const dayDone = (key, idx) => {
    const day = plan[idx];
    if (!day || !day.ex.length) return false;
    const l = log[key] || {};
    return day.ex.every((e, i) => (l[i] || 0) >= e.s);
  };
  const weekKeys = () => { const x0 = new Date(); return Array.from({ length: 7 }, (_, i) => { const x = new Date(x0); x.setDate(x0.getDate() - todayIdx() + i); return dateKey(x); }); };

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

  // ---------- language pill ----------
  const langPill = () => `<div class="lang"><button data-l="tr" class="${lang === 'tr' ? 'on' : ''}">TR</button><button data-l="pl" class="${lang === 'pl' ? 'on' : ''}">PL</button></div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('.lang button');
    if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l; save(KEY_LANG, lang);
    document.documentElement.lang = lang;
    if (me) { buildPlan(); closeSheet(); renderApp(); } else showLogin();
  });
  document.documentElement.lang = lang;

  // ---------- main view ----------
  function renderApp() {
    const p = PROFILES[me];
    $('#who').innerHTML = `${avHtml(me, 'sm')}<span>${p.name}</span>`;
    $('#who').setAttribute('aria-label', t().changeIcon);
    $('#langslot').innerHTML = langPill();
    $('#logout').textContent = t().logout;
    render();
  }

  function renderNav() {
    const keys = weekKeys(), T = t();
    $('#days').innerHTML = T.days.map((d, i) =>
      `<button class="${i === sel ? 'sel' : ''} ${i === todayIdx() ? 'today' : ''}" data-i="${i}">${d}<span class="dot">${dayDone(keys[i], i) ? '●' : ''}</span></button>`
    ).join('');
    $('#days').querySelectorAll('button').forEach(b => b.onclick = () => { sel = +b.dataset.i; render(); });
    const s = streak();
    $('#streak').textContent = s ? T.streak(s) : '';
  }

  function renderView() {
    const T = t();
    const day = plan[sel];
    const key = dateOfSel();
    const l = log[key] || {};
    const total = day.ex.reduce((a, e) => a + e.s, 0);
    const done = day.ex.reduce((a, e, i) => a + Math.min(l[i] || 0, e.s), 0);
    const pct = total ? Math.round(done / total * 100) : 0;

    let h = `<div class="title"><h2>${T.daysFull[sel]} · ${esc(day.name)}</h2><small>${total ? pct + '%' : ''}</small></div>`;
    if (!day.ex.length) {
      h += `<div class="rest"><b>😴</b>${T.restDay}</div>`;
    } else {
      h += `<div class="bar"><i style="width:${pct}%"></i></div>`;
      day.ex.forEach((e, i) => {
        const c = Math.min(l[i] || 0, e.s);
        h += `<div class="ex ${c >= e.s ? 'done' : ''}"><h3>${esc(e.n)}</h3><p>${T.setsOf(e.s, esc(e.r))}</p><div class="sets">` +
          Array.from({ length: e.s }, (_, k) => `<button class="set ${k < c ? 'on' : ''}" data-e="${i}" data-s="${k}">${k + 1}<small>${k < c ? '✓' : T.setW(1)}</small></button>`).join('') +
          `</div></div>`;
      });
      h += `<div class="row"><button class="btn" id="rst">${T.resetToday}</button></div>`;
    }
    h += `<div class="row"><button class="btn" id="edit">${T.editPlan}</button><button class="btn" id="hist">${T.history}</button></div>`;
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

  function render() { renderNav(); renderView(); }

  // ---------- rest timer ----------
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

  // ---------- sheets ----------
  const sheet = $('#sheet');
  function closeSheet() { sheet.classList.add('hidden'); }
  sheet.onclick = e => { if (e.target === sheet) closeSheet(); };

  function openEditor() {
    const T = t();
    const idx = sel;
    const draft = JSON.parse(JSON.stringify(plan[idx]));
    const paint = () => {
      sheet.innerHTML = `<div><h2>${esc(T.planOf(T.daysFull[idx]))}</h2>
        <label>${T.dayName}</label><input id="dn" value="${esc(draft.name)}">
        <label>${T.exHead}</label>
        ${draft.ex.map((e, i) => `<div class="edrow"><input data-f="n" data-i="${i}" value="${esc(e.n)}"><input data-f="s" data-i="${i}" type="number" min="1" value="${e.s}"><input data-f="r" data-i="${i}" value="${esc(e.r)}"><button data-del="${i}">✕</button></div>`).join('')}
        <div class="row"><button class="btn" id="add">${T.addEx}</button></div>
        <div class="row"><button class="btn" id="cancel">${T.cancel}</button><button class="btn pri" id="ok">${T.save}</button></div></div>`;
      sheet.querySelectorAll('.edrow input').forEach(inp => inp.oninput = () => { const e = draft.ex[+inp.dataset.i]; e[inp.dataset.f] = inp.dataset.f === 's' ? Math.max(1, +inp.value || 1) : inp.value; });
      sheet.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { draft.ex.splice(+b.dataset.del, 1); paint(); });
      $('#dn').oninput = e => draft.name = e.target.value;
      $('#add').onclick = () => { draft.ex.push({ n: T.newEx, s: 3, r: '10' }); paint(); };
      $('#cancel').onclick = closeSheet;
      $('#ok').onclick = () => { custom[idx] = draft; save(KEY_PLAN, custom); buildPlan(); closeSheet(); render(); };
    };
    paint(); sheet.classList.remove('hidden');
  }

  function openHistory() {
    const T = t();
    const cells = [];
    const t0 = new Date();
    const start = new Date(t0); start.setDate(t0.getDate() - todayIdx() - 7 * 5);
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const idx = (d.getDay() + 6) % 7;
      cells.push(`<div class="${dayDone(dateKey(d), idx) ? 'ok' : ''}">${d.getDate()}</div>`);
    }
    sheet.innerHTML = `<div><h2>${T.last6}</h2><div class="hist">${T.days.map(d => `<div style="background:none">${d}</div>`).join('')}${cells.join('')}</div>
      <p style="color:var(--mut);font-size:13px">${T.legend}</p>
      <div class="row"><button class="btn dng" id="reset">${T.resetDef}</button><button class="btn" id="close">${T.close}</button></div></div>`;
    $('#close').onclick = closeSheet;
    $('#reset').onclick = () => { if (confirm(T.confirmReset)) { custom = {}; save(KEY_PLAN, custom); buildPlan(); closeSheet(); render(); } };
    sheet.classList.remove('hidden');
  }

  function openAvatar(id, after) {
    const T = t();
    const cur = getAv(id);
    sheet.innerHTML = `<div><h2>${esc(T.iconFor(PROFILES[id].name))}</h2><div class="avgrid">` +
      AVATARS.map(e => `<button class="av pick ${e === cur ? 'cur' : ''}" data-e="${e}" style="background:${avBg(e)}">${e}</button>`).join('') +
      `</div><div class="row"><button class="btn" id="avc">${T.close}</button></div></div>`;
    sheet.querySelectorAll('.pick').forEach(b => b.onclick = () => { save(`egz.${id}.avatar`, b.dataset.e); closeSheet(); after && after(); });
    $('#avc').onclick = closeSheet;
    sheet.classList.remove('hidden');
  }

  // ---------- login ----------
  function showLogin() {
    const T = t();
    clearInterval(tInt); $('#timer').classList.add('hidden'); closeSheet();
    me = null;
    $('#app').classList.add('hidden');
    const L = $('#login');
    L.classList.remove('hidden');
    L.innerHTML = `<div class="logintop">${langPill()}</div><h1>💪 Be Stronger</h1><p class="sub">${editMode ? T.pickEdit : T.pickProfile}</p><div class="profiles">` +
      Object.entries(PROFILES).map(([id, p]) => `<button class="prof ${editMode ? 'ed' : ''}" data-id="${id}">${avHtml(id)}<b>${p.name}</b>${editMode ? '<i class="pen">✏️</i>' : ''}</button>`).join('') +
      `</div><button class="link" id="mng">${editMode ? T.done : T.editProfiles}</button><form id="pw" class="pw hidden" autocomplete="off"><label id="pwl"></label><input id="pwi" type="password" inputmode="text" autocomplete="off" autocapitalize="off" placeholder="${T.pwPh}"><div id="pwe" class="err"></div><div class="row"><button type="button" class="btn" id="pwc">${T.back}</button><button class="btn pri" type="submit">${T.login}</button></div></form>`;
    $('#mng').onclick = () => { editMode = !editMode; showLogin(); };
    let pick = null;
    L.querySelectorAll('.prof').forEach(b => b.onclick = () => {
      if (editMode) { openAvatar(b.dataset.id, showLogin); return; }
      pick = b.dataset.id;
      L.querySelectorAll('.prof').forEach(x => x.classList.toggle('sel', x === b));
      $('#pw').classList.remove('hidden');
      $('#pwl').textContent = T.pwFor(PROFILES[pick].name);
      $('#pwe').textContent = ''; $('#pwi').value = ''; $('#pwi').focus();
    });
    $('#pwc').onclick = () => { $('#pw').classList.add('hidden'); L.querySelectorAll('.prof').forEach(x => x.classList.remove('sel')); pick = null; };
    $('#pw').onsubmit = async e => {
      e.preventDefault();
      if (!pick) return;
      let ok = false;
      try { ok = (await sha($('#pwi').value.trim().toLowerCase())) === PROFILES[pick].hash; } catch {}
      if (ok) { save(KEY_SESSION, pick); start(pick); }
      else { $('#pwe').textContent = T.pwWrong; $('#pwi').value = ''; $('#pw').classList.remove('shake'); void $('#pw').offsetWidth; $('#pw').classList.add('shake'); }
    };
  }

  function start(id) {
    me = id;
    KEY_PLAN = `egz.${id}.plan.v1`;
    KEY_LOG = `egz.${id}.log.v1`;
    let stored = load(KEY_PLAN, {});
    if (Array.isArray(stored)) { // older versions saved the whole plan
      const o = {}; stored.forEach((d, i) => { if (d) o[i] = d; }); stored = o;
    }
    custom = stored;
    buildPlan();
    log = load(KEY_LOG, {});
    sel = todayIdx();
    $('#login').classList.add('hidden');
    $('#app').classList.remove('hidden');
    $('#who').onclick = () => openAvatar(id, renderApp);
    $('#logout').onclick = () => { try { localStorage.removeItem(KEY_SESSION); } catch {} showLogin(); };
    renderApp();
  }

  const saved = load(KEY_SESSION, null);
  if (saved && PROFILES[saved]) start(saved); else showLogin();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && me) render(); });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
