(() => {
  // ---------- helpers ----------
  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // ---------- language ----------
  const KEY_LANG = 'egz.lang.v1';
  let lang = load(KEY_LANG, null);
  if (lang !== 'tr' && lang !== 'pl') lang = (navigator.language || '').toLowerCase().startsWith('pl') ? 'pl' : 'tr';

  const I18N = {
    tr: {
      days: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
      daysFull: ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'],
      pickProfile: 'Profilini seç', pickEdit: 'Düzenlemek istediğin profili seç',
      editProfiles: '✏️ Profilleri düzenle', done: 'Bitti',
      pwFor: n => `${n} için şifre`, pwPh: 'Şifre', back: 'Geri', login: 'Giriş', pwWrong: 'Şifre yanlış',
      logout: 'Çıkış', streak: n => `🔥 ${n}`,
      restTitle: 'Dinlenme günü', restText: 'Kaslar dinlenirken güçlenir. İstersen 20-30 dk hafif yürüyüş yap.',
      summary: '4 hareket · 4 tur · 40 sn çalış / 20 sn dinlen', extra: '+ 2 dk ısınma, 2 dk esneme = 20 dk',
      level: 'Seviye', chooseLevel: 'Seviye seç', howTo: 'Nasıl yapılır',
      start: '▶ Antrenmanı başlat · 20 dk', completed: '✓ Bu antrenman tamamlandı',
      tapTip: 'Harekete dokun, nasıl yapıldığını gör.', safety: 'Ağrı olursa dur.',
      history: '📅 Geçmiş', last6: 'Son 6 hafta', legend: 'Yeşil = antrenman tamamlandı.', close: 'Kapat',
      iconFor: n => `${n} için ikon seç`, changeIcon: 'İkonu değiştir',
      prep: 'Hazırlan', warm: 'Isınma', cool: 'Esneme', round: (r, n) => `Tur ${r}/${n}`, rest: 'Dinlen', next: 'Sıradaki',
      quit: 'Antrenman bitsin mi? Kaydedilmeyecek.', finTitle: 'Tebrikler!', finText: '20 dakikalık antrenman tamamlandı.',
      sayDone: 'Tebrikler, antrenman bitti', weekPlan: 'Haftalık plan: Pzt, Sal, Per, Cmt'
    },
    pl: {
      days: ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Nd'],
      daysFull: ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'],
      pickProfile: 'Wybierz profil', pickEdit: 'Wybierz profil do edycji',
      editProfiles: '✏️ Edytuj profile', done: 'Gotowe',
      pwFor: n => `Hasło dla: ${n}`, pwPh: 'Hasło', back: 'Wstecz', login: 'Zaloguj', pwWrong: 'Złe hasło',
      logout: 'Wyloguj', streak: n => `🔥 ${n}`,
      restTitle: 'Dzień odpoczynku', restText: 'Mięśnie rosną podczas odpoczynku. Możesz iść na spokojny spacer (20-30 min).',
      summary: '4 ćwiczenia · 4 rundy · 40 s pracy / 20 s przerwy', extra: '+ 2 min rozgrzewki, 2 min rozciągania = 20 min',
      level: 'Poziom', chooseLevel: 'Wybierz poziom', howTo: 'Jak wykonać',
      start: '▶ Rozpocznij trening · 20 min', completed: '✓ Trening ukończony',
      tapTip: 'Dotknij ćwiczenia, aby zobaczyć, jak je wykonać.', safety: 'Przerwij przy bólu.',
      history: '📅 Historia', last6: 'Ostatnie 6 tygodni', legend: 'Zielony = trening ukończony.', close: 'Zamknij',
      iconFor: n => `Wybierz ikonę: ${n}`, changeIcon: 'Zmień ikonę',
      prep: 'Przygotuj się', warm: 'Rozgrzewka', cool: 'Rozciąganie', round: (r, n) => `Runda ${r}/${n}`, rest: 'Odpoczynek', next: 'Następne',
      quit: 'Zakończyć trening? Nie zostanie zapisany.', finTitle: 'Brawo!', finText: '20-minutowy trening ukończony.',
      sayDone: 'Brawo, trening skończony', weekPlan: 'Plan tygodnia: Pon, Wt, Czw, Sob'
    }
  };
  const t = () => I18N[lang];

  // ---------- exercises ----------
  const EX = {
    march: { anim: 'march', n: { tr: 'Yerinde yürüyüş', pl: 'Marsz w miejscu' },
      tip: { tr: ['Dizlerini kalça hizasına doğru kaldır.', 'Kollarını ritimle salla.', 'Rahat nefes al.'],
             pl: ['Unoś kolana do wysokości bioder.', 'Pracuj rękami w rytmie.', 'Oddychaj spokojnie.'] } },
    jacks: { anim: 'jacks', n: { tr: 'Jumping jack', pl: 'Pajacyki' },
      tip: { tr: ['Bacakları açarken kolları başın üstüne kaldır.', 'Dizler hafif bükük.', 'Zıplamak zorsa yana adım at.'],
             pl: ['Rozstawiając nogi, unieś ręce nad głowę.', 'Kolana lekko ugięte.', 'Jeśli skakanie jest trudne, rób krok w bok.'] } },
    squat: { anim: 'squat', n: { tr: 'Squat', pl: 'Przysiad' },
      tip: { tr: ['Ayaklar omuz genişliğinde.', 'Kalçayı geriye, sandalyeye oturur gibi indir.', 'Topuklar yerde, göğüs dik.'],
             pl: ['Stopy na szerokość barków.', 'Cofnij biodra, jakbyś siadał(a) na krześle.', 'Pięty na ziemi, klatka wyprostowana.'] } },
    squat_slow: { anim: 'squat', sp: 2.2, n: { tr: 'Yavaş squat (3 sn iniş)', pl: 'Wolny przysiad (3 s w dół)' },
      tip: { tr: ['3 saniyede in, 1 saniye bekle, kalk.', 'Yavaş tempo kası daha çok çalıştırır.', 'Topuklar yerde, göğüs dik.'],
             pl: ['Schodź 3 sekundy, zatrzymaj się 1 s, wstań.', 'Wolne tempo mocniej angażuje mięśnie.', 'Pięty na ziemi, klatka wyprostowana.'] } },
    lunge: { anim: 'lunge', n: { tr: 'Geri lunge', pl: 'Wykrok w tył' },
      tip: { tr: ['Bir ayakla geri adım at, iki diz de 90°.', 'Ön diz ayak ucunu geçmesin.', 'Her tekrarda bacak değiştir.'],
             pl: ['Zrób krok w tył, oba kolana pod kątem 90°.', 'Przednie kolano nie wychodzi przed palce.', 'Zmieniaj nogę co powtórzenie.'] } },
    bridge: { anim: 'bridge', n: { tr: 'Kalça köprüsü', pl: 'Mostek biodrowy' },
      tip: { tr: ['Sırtüstü yat, dizler bükülü.', 'Topuklardan iterek kalçayı kaldır.', 'Üstte kalçanı 1 sn sık.'],
             pl: ['Połóż się na plecach, kolana ugięte.', 'Unieś biodra, dociskając pięty.', 'Na górze napnij pośladki na 1 s.'] } },
    bridge1: { anim: 'bridge1', n: { tr: 'Tek bacak köprü', pl: 'Mostek na jednej nodze' },
      tip: { tr: ['Bir bacağını düz uzat.', 'Diğer topuktan iterek kalçayı kaldır.', 'Her turda bacak değiştir.'],
             pl: ['Wyprostuj jedną nogę.', 'Unieś biodra, odpychając się drugą piętą.', 'Zmieniaj nogę co rundę.'] } },
    pushupk: { anim: 'pushupk', n: { tr: 'Dizden şınav', pl: 'Pompki na kolanach' },
      tip: { tr: ['Dizler yerde, gövde düz bir çizgi.', 'Göğsü yere yaklaştır, dirsekler 45°.', 'Karnını sıkı tut.'],
             pl: ['Kolana na ziemi, tułów w linii prostej.', 'Opuść klatkę do podłogi, łokcie pod kątem 45°.', 'Napnij brzuch.'] } },
    pushup: { anim: 'pushup', n: { tr: 'Şınav', pl: 'Pompki' },
      tip: { tr: ['Vücut baştan topuğa düz.', 'Göğüs yere yaklaşana kadar in.', 'Kalça düşmesin.'],
             pl: ['Ciało w linii od głowy do pięt.', 'Opuść się, aż klatka będzie blisko podłogi.', 'Nie opuszczaj bioder.'] } },
    pushup_slow: { anim: 'pushup', sp: 2.2, n: { tr: 'Yavaş şınav (3 sn iniş)', pl: 'Wolne pompki (3 s w dół)' },
      tip: { tr: ['3 saniyede in, güçlü it.', 'Vücut baştan topuğa düz.', 'Kalça düşmesin.'],
             pl: ['Opuszczaj się 3 sekundy, wypychaj mocno.', 'Ciało w linii od głowy do pięt.', 'Nie opuszczaj bioder.'] } },
    pike: { anim: 'pike', n: { tr: 'Pike şınav (omuz)', pl: 'Pompki pike (barki)' },
      tip: { tr: ['Kalçayı kaldır, ters V ol.', 'Başını ellerin önüne doğru indir.', 'Omuzlarınla geri it.'],
             pl: ['Unieś biodra, utwórz odwrócone V.', 'Opuść głowę przed dłonie.', 'Wypchnij się barkami.'] } },
    superman: { anim: 'superman', n: { tr: 'Superman (sırt)', pl: 'Superman (plecy)' },
      tip: { tr: ['Yüzüstü yat, kollar önde.', 'Kolları ve bacakları aynı anda kaldır.', 'Üstte 2 sn tut, boynunu zorlama.'],
             pl: ['Połóż się na brzuchu, ręce z przodu.', 'Unieś jednocześnie ręce i nogi.', 'Przytrzymaj 2 s, nie odchylaj szyi.'] } },
    plank: { anim: 'plank', n: { tr: 'Plank', pl: 'Deska (plank)' },
      tip: { tr: ['Dirsekler omuzların altında.', 'Baştan topuğa düz çizgi.', 'Karın ve kalça sıkı, nefesini tutma.'],
             pl: ['Łokcie pod barkami.', 'Linia prosta od głowy do pięt.', 'Napnij brzuch i pośladki, oddychaj.'] } },
    deadbug: { anim: 'deadbug', n: { tr: 'Dead bug (karın)', pl: 'Dead bug (brzuch)' },
      tip: { tr: ['Sırtüstü, kollar yukarı, dizler 90°.', 'Karşı kol ve bacağı yavaşça uzat.', 'Bel yere yapışık kalsın.'],
             pl: ['Na plecach, ręce w górze, kolana 90°.', 'Powoli prostuj przeciwną rękę i nogę.', 'Lędźwie przyklejone do podłogi.'] } },
    climber: { anim: 'climber', n: { tr: 'Mountain climber', pl: 'Mountain climbers' },
      tip: { tr: ['Şınav pozisyonunda başla.', 'Dizleri sırayla göğse çek.', 'Kalça yukarı kalkmasın.'],
             pl: ['Zacznij w pozycji pompki.', 'Przyciągaj kolana na zmianę do klatki.', 'Biodra nisko.'] } },
    fold: { anim: 'fold', n: { tr: 'Öne eğilme esnemesi', pl: 'Skłon w przód' },
      tip: { tr: ['Dizler hafif bükük, öne eğil.', 'Ellerini bacaklarından aşağı kaydır.', 'Derin nefes al, zorlama.'],
             pl: ['Kolana lekko ugięte, pochyl się.', 'Przesuń dłonie wzdłuż nóg w dół.', 'Oddychaj głęboko, bez forsowania.'] } },
    breath: { anim: 'breath', n: { tr: 'Nefes + uzanma', pl: 'Oddech + wyciągnięcie' },
      tip: { tr: ['Kolları kaldırırken burnundan nefes al.', 'İndirirken ağızdan ver.', 'Omuzları gevşet.'],
             pl: ['Wdech nosem, unosząc ręce.', 'Wydech ustami, opuszczając.', 'Rozluźnij barki.'] } }
  };

  // progressions: easy → hard
  const SLOTS = {
    push: ['pushupk', 'pushup', 'pushup_slow'], squat: ['squat', 'squat_slow'], bridge: ['bridge', 'bridge1'],
    lunge: ['lunge'], pike: ['pike'], superman: ['superman'], plank: ['plank'], deadbug: ['deadbug'], climber: ['climber']
  };
  // Mon, Tue, Wed, Thu, Fri, Sat, Sun
  const PROG = [
    { title: { tr: 'Üst Vücut + Karın', pl: 'Góra ciała + brzuch' }, slots: ['push', 'superman', 'pike', 'plank'] },
    { title: { tr: 'Alt Vücut', pl: 'Dół ciała' }, slots: ['squat', 'lunge', 'bridge', 'deadbug'] },
    null,
    { title: { tr: 'Üst Vücut + Kondisyon', pl: 'Góra ciała + kondycja' }, slots: ['push', 'pike', 'superman', 'climber'] },
    null,
    { title: { tr: 'Alt Vücut + Karın', pl: 'Dół ciała + brzuch' }, slots: ['squat', 'bridge', 'lunge', 'plank'] },
    null
  ];
  const ROUNDS = 4, WORK = 40, REST = 20;

  // ---------- profiles ----------
  const PROFILES = {
    ahmet: { name: 'Ahmet', hash: 'f0e264f5cba40e060332bcd1df862f98bcaae6e4749f288d28998624508fe0b1', lv: { push: 1 } },
    beata: { name: 'Beata', hash: '618d663af0f1ec88a5a19defa65a2f80d06582a832510b12f475d80870bdb3ab', lv: { push: 0 } }
  };
  const AVATARS = ['🦁','🦊','🐼','🐯','🐻','🦅','🐺','🦄','🐲','🔥','⚡','🚀','🌸','🌟','🏆','🎯','🥊','🏋️','🧘','🏃','🚴','💎','🌈','🦋'];
  const COLORS = ['#ef4444','#f59e0b','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#14b8a6'];
  const DEF_AV = { ahmet: '🦁', beata: '🦊' };
  const getAv = id => load(`egz.${id}.avatar`, DEF_AV[id]);
  const avBg = e => COLORS[Math.max(0, AVATARS.indexOf(e)) % COLORS.length];
  const avHtml = (id, cls = '') => { const e = getAv(id); return `<span class="av ${cls}" style="background:${avBg(e)}">${e}</span>`; };
  let editMode = false;
  const KEY_SESSION = 'egz.session.v1';
  let me = null, KEY_LOG = '', KEY_LV = '';
  async function sha(s) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // ---------- state ----------
  let log = {};   // { 'YYYY-MM-DD': { done: true, day: idx } }
  let lv = {};    // { slot: levelIndex }
  const todayIdx = () => (new Date().getDay() + 6) % 7;
  let sel = todayIdx();
  const exOf = slot => { const L = SLOTS[slot]; return L[Math.min(lv[slot] || 0, L.length - 1)]; };

  const dateKey = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
  const dateOfIdx = i => { const x = new Date(); x.setDate(x.getDate() - todayIdx() + i); return dateKey(x); };
  const isDone = key => !!(log[key] && log[key].done);

  function streak() {
    let n = 0;
    const d = new Date();
    for (let i = 0; i < 400; i++) {
      const k = dateKey(d), idx = (d.getDay() + 6) % 7;
      if (isDone(k)) n++;
      else if (PROG[idx] && i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  // ---------- figures ----------
  function mountFigs(root) {
    root.querySelectorAll('.fig[data-ex]:not(.m)').forEach(el => {
      el.classList.add('m');
      const ex = EX[el.dataset.ex];
      window.BSFig.mount(el, ex.anim, ex.sp || 1);
    });
  }
  const figHtml = (id, cls = '') => `<div class="fig ${cls}" data-ex="${id}"></div>`;

  // ---------- language pill ----------
  const langPill = () => `<div class="lang"><button data-l="tr" class="${lang === 'tr' ? 'on' : ''}">TR</button><button data-l="pl" class="${lang === 'pl' ? 'on' : ''}">PL</button></div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('.lang button');
    if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l; save(KEY_LANG, lang);
    document.documentElement.lang = lang;
    if (me) { closeSheet(); renderApp(); } else showLogin();
  });
  document.documentElement.lang = lang;

  // ---------- main view ----------
  function renderApp() {
    const p = PROFILES[me];
    document.body.style.setProperty('--shirt', avBg(getAv(me)));
    $('#who').innerHTML = `${avHtml(me, 'sm')}<span>${p.name}</span>`;
    $('#who').setAttribute('aria-label', t().changeIcon);
    $('#langslot').innerHTML = langPill();
    $('#logout').textContent = t().logout;
    render();
  }

  function renderNav() {
    const T = t();
    $('#days').innerHTML = T.days.map((d, i) =>
      `<button class="${i === sel ? 'sel' : ''} ${i === todayIdx() ? 'today' : ''} ${PROG[i] ? '' : 'off'}" data-i="${i}">${d}<span class="dot">${isDone(dateOfIdx(i)) ? '●' : ''}</span></button>`
    ).join('');
    $('#days').querySelectorAll('button').forEach(b => b.onclick = () => { sel = +b.dataset.i; render(); });
    const s = streak();
    $('#streak').textContent = s ? T.streak(s) : '';
  }

  function renderView() {
    const T = t(), D = PROG[sel];
    let h = '';
    if (!D) {
      h = `<div class="title"><h2>${T.daysFull[sel]} · ${T.restTitle}</h2></div>
        <div class="restcard">${figHtml('breath', 'mid')}<p>${T.restText}</p><small>${T.weekPlan}</small></div>`;
    } else {
      h = `<div class="title"><h2>${T.daysFull[sel]} · ${D.title[lang]}</h2></div><p class="meta">${T.summary}<br>${T.extra}</p>`;
      if (isDone(dateOfIdx(sel))) h += `<div class="donebadge">${T.completed}</div>`;
      D.slots.forEach(slot => {
        const id = exOf(slot), n = SLOTS[slot].length, l = Math.min(lv[slot] || 0, n - 1);
        h += `<button class="excard" data-slot="${slot}">${figHtml(id, 'sm')}<div class="exinfo"><b>${esc(EX[id].n[lang])}</b>` +
          (n > 1 ? `<small>${T.level} ${l + 1}/${n}</small>` : '') + `</div><span class="chev">›</span></button>`;
      });
      h += `<p class="hint">${T.tapTip} ${T.safety}</p><button class="startbtn" id="go">${T.start}</button>`;
    }
    h += `<div class="row"><button class="btn" id="hist">${T.history}</button></div>`;
    $('#view').innerHTML = h;
    mountFigs($('#view'));
    $('#view').querySelectorAll('.excard').forEach(b => b.onclick = () => openExercise(b.dataset.slot));
    const go = $('#go'); if (go) go.onclick = () => startSession(sel);
    $('#hist').onclick = openHistory;
  }

  function render() { renderNav(); renderView(); }

  // ---------- sheets ----------
  const sheet = $('#sheet');
  function closeSheet() { sheet.classList.add('hidden'); sheet.innerHTML = ''; }
  sheet.onclick = e => { if (e.target === sheet) closeSheet(); };

  function openExercise(slot) {
    const T = t();
    const paint = () => {
      const id = exOf(slot), ex = EX[id], L = SLOTS[slot];
      let h = `<div><div class="figbig">${figHtml(id, 'big')}</div><h2>${esc(ex.n[lang])}</h2>
        <h4>${T.howTo}</h4><ol class="tips">${ex.tip[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
      if (L.length > 1) {
        h += `<h4>${T.chooseLevel}</h4><div class="levels">` + L.map((eid, i) =>
          `<button class="lvl ${eid === id ? 'on' : ''}" data-i="${i}">${figHtml(eid, 'xs')}<span><small>${T.level} ${i + 1}</small><b>${esc(EX[eid].n[lang])}</b></span></button>`).join('') + `</div>`;
      }
      h += `<div class="row"><button class="btn" id="exc">${T.close}</button></div></div>`;
      sheet.innerHTML = h;
      mountFigs(sheet);
      sheet.querySelectorAll('.lvl').forEach(b => b.onclick = () => { lv[slot] = +b.dataset.i; save(KEY_LV, lv); paint(); render(); });
      $('#exc').onclick = closeSheet;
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
      cells.push(`<div class="${isDone(dateKey(d)) ? 'ok' : ''}">${d.getDate()}</div>`);
    }
    sheet.innerHTML = `<div><h2>${T.last6}</h2><div class="hist">${T.days.map(d => `<div style="background:none">${d}</div>`).join('')}${cells.join('')}</div>
      <p style="color:var(--mut);font-size:13px">${T.legend}</p>
      <div class="row"><button class="btn" id="close">${T.close}</button></div></div>`;
    $('#close').onclick = closeSheet;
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

  // ---------- workout player ----------
  const PL = { steps: [], i: 0, end: 0, paused: false, rem: 0, int: null, lastBeep: -1, day: 0, figT: 0, figBase: 0, figAt: 0 };
  let actx = null, wake = null, sound = load('egz.sound.v1', true);

  function beep(freq = 880, ms = 120, vol = 0.25) {
    if (!sound || !actx) return;
    try {
      const o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = freq; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(vol, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + ms / 1000);
      o.start(); o.stop(actx.currentTime + ms / 1000);
    } catch {}
  }
  function say(text) {
    if (!sound || !('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'pl' ? 'pl-PL' : 'tr-TR';
      speechSynthesis.speak(u);
    } catch {}
  }
  async function keepAwake() { try { if ('wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); } catch {} }

  function buildSteps(dayIdx) {
    const ids = PROG[dayIdx].slots.map(exOf);
    const s = [{ ph: 'prep', sec: 5, nx: 'march' }, { ph: 'warm', id: 'march', sec: 60 }, { ph: 'warm', id: 'jacks', sec: 60 }];
    for (let r = 1; r <= ROUNDS; r++) {
      ids.forEach((id, j) => {
        s.push({ ph: 'work', id, sec: WORK, r });
        const last = r === ROUNDS && j === ids.length - 1;
        if (!last) s.push({ ph: 'rest', sec: REST, r: j === ids.length - 1 ? r + 1 : r, nx: ids[(j + 1) % ids.length] });
      });
    }
    s.push({ ph: 'cool', id: 'fold', sec: 60 }, { ph: 'cool', id: 'breath', sec: 60 });
    return s;
  }

  const figClock = () => (PL.paused ? PL.figBase : PL.figBase + (performance.now() - PL.figAt));

  function startSession(dayIdx) {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume && actx.resume(); } catch {}
    keepAwake();
    PL.steps = buildSteps(dayIdx); PL.day = dayIdx; PL.paused = false;
    PL.total = PL.steps.reduce((a, s) => a + s.sec, 0);
    $('#player').classList.remove('hidden', 'fin');
    $('#pSnd').textContent = sound ? '🔊' : '🔇';
    $('#pPlay').textContent = '⏸';
    go(0);
    clearInterval(PL.int); PL.int = setInterval(tick, 200);
  }

  function go(i) {
    PL.i = i;
    if (i >= PL.steps.length) return finish();
    const s = PL.steps[i], T = t();
    PL.end = Date.now() + s.sec * 1000; PL.rem = s.sec * 1000; PL.lastBeep = -1;
    const pl = $('#player');
    pl.className = 'player ph-' + s.ph;
    const showId = s.id || s.nx;
    const phase = s.ph === 'prep' ? T.prep : s.ph === 'warm' ? T.warm : s.ph === 'cool' ? T.cool : T.round(s.r, ROUNDS);
    $('#pPhase').textContent = phase;
    $('#pName').textContent = s.id ? EX[s.id].n[lang] : (s.ph === 'rest' ? T.rest : T.prep);
    $('#pSub').textContent = s.id ? EX[s.id].tip[lang][0] : `${T.next}: ${EX[showId].n[lang]}`;
    let nextTxt = '';
    if (s.id) { const n = PL.steps.slice(i + 1).find(x => x.id); if (n) nextTxt = `${T.next}: ${EX[n.id].n[lang]}`; }
    $('#pNext').textContent = nextTxt;
    PL.figBase = 0; PL.figAt = performance.now();
    const f = $('#pFig'); f.className = 'fig big'; f.removeAttribute('data-ex');
    const ex = EX[showId];
    window.BSFig.mount(f, ex.anim, ex.sp || 1, figClock);
    if (i > 0) beep(s.ph === 'rest' ? 520 : 990, 320);
    if (s.ph === 'work' || s.ph === 'warm' || s.ph === 'cool') say(EX[s.id].n[lang]);
    else if (s.ph === 'rest') say(`${T.rest}. ${T.next}: ${EX[s.nx].n[lang]}`);
    else say(`${T.prep}. ${EX[s.nx].n[lang]}`);
    paintTime();
  }

  function paintTime() {
    const left = PL.paused ? Math.ceil(PL.rem / 1000) : Math.max(0, Math.ceil((PL.end - Date.now()) / 1000));
    $('#pTime').textContent = mmss(left);
    const s = PL.steps[PL.i];
    const doneSec = PL.steps.slice(0, PL.i).reduce((a, x) => a + x.sec, 0) + (s ? s.sec - left : 0);
    $('#pProg').style.width = (doneSec / PL.total * 100).toFixed(1) + '%';
    $('#pLeft').textContent = mmss(Math.max(0, PL.total - doneSec));
    return left;
  }

  function tick() {
    if (PL.paused) return;
    let guard = 0;
    while (Date.now() >= PL.end && PL.i < PL.steps.length && guard++ < 200) {
      const over = Date.now() - PL.end;
      go(PL.i + 1);
      if (PL.i < PL.steps.length) PL.end -= over;
    }
    if (PL.i >= PL.steps.length) return;
    const left = paintTime();
    if (left <= 3 && left >= 1 && left !== PL.lastBeep) { PL.lastBeep = left; beep(660, 110); }
  }

  function togglePause() {
    if (PL.paused) {
      PL.paused = false; PL.end = Date.now() + PL.rem; PL.figAt = performance.now();
      $('#pPlay').textContent = '⏸'; keepAwake();
    } else {
      PL.paused = true; PL.rem = Math.max(0, PL.end - Date.now()); PL.figBase = figClock();
      $('#pPlay').textContent = '▶';
    }
  }

  function stopPlayer() {
    clearInterval(PL.int); PL.int = null;
    try { speechSynthesis.cancel(); } catch {}
    try { wake && wake.release(); } catch {} wake = null;
    $('#player').classList.add('hidden');
    $('#pFig').innerHTML = '';
  }

  function finish() {
    clearInterval(PL.int); PL.int = null;
    const T = t();
    log[dateKey(new Date())] = { done: true, day: PL.day };
    save(KEY_LOG, log);
    beep(990, 200); setTimeout(() => beep(1320, 350), 220);
    say(T.sayDone);
    $('#player').className = 'player fin';
    $('#pFinT').textContent = T.finTitle; $('#pFinX').textContent = T.finText; $('#pFinB').textContent = T.close;
    try { wake && wake.release(); } catch {} wake = null;
    render();
  }

  $('#pPlay').onclick = togglePause;
  $('#pSkip').onclick = () => { if (PL.i < PL.steps.length) { PL.paused = false; $('#pPlay').textContent = '⏸'; go(PL.i + 1); } };
  $('#pX').onclick = () => { if (!PL.paused) togglePause(); if (confirm(t().quit)) stopPlayer(); else togglePause(); };
  $('#pSnd').onclick = () => { sound = !sound; save('egz.sound.v1', sound); $('#pSnd').textContent = sound ? '🔊' : '🔇'; if (!sound) try { speechSynthesis.cancel(); } catch {} };
  $('#pFinB').onclick = stopPlayer;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (PL.int && !PL.paused) { keepAwake(); tick(); }
    else if (me && !PL.int) render();
  });

  // ---------- login ----------
  function showLogin() {
    const T = t();
    closeSheet();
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
    KEY_LOG = `egz.${id}.log.v2`;
    KEY_LV = `egz.${id}.lv.v1`;
    log = load(KEY_LOG, {});
    lv = Object.assign({}, PROFILES[id].lv, load(KEY_LV, {}));
    sel = todayIdx();
    $('#login').classList.add('hidden');
    $('#app').classList.remove('hidden');
    $('#who').onclick = () => openAvatar(id, renderApp);
    $('#logout').onclick = () => { try { localStorage.removeItem(KEY_SESSION); } catch {} showLogin(); };
    renderApp();
  }

  const saved = load(KEY_SESSION, null);
  if (saved && PROFILES[saved]) start(saved); else showLogin();

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
