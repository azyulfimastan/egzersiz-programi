(() => {
  // ---------- helpers ----------
  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // ---------- no zoom (pinch / double-tap) ----------
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
  document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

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
      history: '📅 Geçmiş', last6: 'Son 6 hafta', legend: 'Yeşil = antrenman tamamlandı. Silmek için yeşil güne dokun.', close: 'Kapat',
      iconFor: n => `${n} için ikon seç`, changeIcon: 'İkonu değiştir',
      prep: 'Hazırlan', warm: 'Isınma', cool: 'Esneme', round: (r, n) => `Tur ${r}/${n}`, rest: 'Dinlen', breathT: 'Nefes al, nefes ver', next: 'Sıradaki',
      quit: 'Antrenman bitsin mi? Kaydedilmeyecek.', finTitle: 'Tebrikler!', finText: '20 dakikalık antrenman tamamlandı.',
      sayDone: 'Tebrikler, antrenman bitti', weekPlan: 'Haftalık plan: Pzt, Sal, Per, Cmt',
      fbQ: 'Bugünkü antrenman nasıldı?', fb: { h: 'Zor 😅', g: 'İyi 🙂', e: 'Kolay 😎' }, fbThanks: 'Kaydedildi ✓',
      upTitle: '📈 Seviye atlama zamanı!', upText: (a, b) => `Son 2 antrenman kolay geldi: ${a} → ${b}`,
      downTitle: '🫶 Biraz hafifletelim mi?', downText: (a, b) => `Son 2 antrenman zor geldi: ${a} → ${b}`,
      apply: 'Değiştir', later: 'Sonra',
      bodyT: 'Vücut ölçüleri', addM: '+ Ölçü ekle', mW: 'Kilo', mWaist: 'Bel', mArm: 'Kol', noData: 'Henüz ölçü yok',
      mTip: 'Haftada bir, sabah aç karnına ölç. Beli göbek hizasından ölç.', save: 'Kaydet', cancel: 'İptal', since: 'başlangıçtan beri',
      remT: '⏰ Hatırlatma', remText: 'Pzt, Sal, Per ve Cmt günleri bu saatte telefon takvimine hatırlatma eklenir.', remBtn: '📅 Takvime ekle',
      cloudT: '☁️ Bulut yedeği', cloudOk: x => `Açık · son yedek ${x}`, cloudWait: 'Yedekleniyor…', cloudErr: 'Bağlantı yok, sonra tekrar denenecek', cloudNeed: 'Açmak için çıkış yapıp tekrar giriş yap', syncNow: 'Şimdi yedekle',
      gTitle: '🩺 Hafif mod (doktor önerisi)', gOn: 'Açık: sadece yürüyüş ve hafif egzersiz.', gOffQ: 'Doktorun yoğun egzersize onay verdi mi?',
      gSummary: '5 hareket · 2 tur · 30 sn çalış / 40 sn dinlen', gExtra: '+ 2 dk ısınma, 2 dk yavaş bitiş · yaklaşık 15 dk', gChips: ['⏱ 15 dk', '🩺 Hafif', '🗣 Konuşabileceğin tempo'],
      walkText: 'Bugün 20-30 dakika, konuşabileceğin tempoda sakin bir yürüyüş yap.', walkDone: '✓ Yürüyüşü tamamladım', walkOk: '✓ Yürüyüş tamamlandı',
      chkT: 'Başlamadan önce', chk: ['Çarpıntı veya göğüs ağrısı var mı?', 'Baş dönmesi veya aşırı halsizlik var mı?', 'Ateş veya boğaz ağrısı var mı?'],
      chkFood: 'Son 2-3 saatte bir şey yedim', chkStop: 'Bugün antrenman yapma, dinlen. Şikayet sürerse doktoruna danış.', chkFever: 'Ateş veya boğaz ağrısında doktoruna hemen haber ver.',
      chkEat: 'Aç karnına başlama, önce hafif bir şey ye.', chkGo: '▶ Başla', yes: 'Evet', no: 'Hayır',
      safeLine: 'Göğüs ağrısı, çarpıntı, nefes darlığı veya baş dönmesinde DUR.',
      mRemT: '📏 Haftalık ölçüm zamanı', mRemX: 'Belini ve kilonu ölç. İlerlemeyi en iyi bel ölçüsü gösterir.', mRemB: 'Ölç',
      nutT: '🥗 Beslenme ipucu', nut: ['Her öğünde bir protein kaynağı olsun: yumurta, et, balık, yoğurt, lor, baklagil.', 'Aç karnına antrenman yapma; 1-2 saat önce hafif bir şey ye.', 'Gün boyu su iç; antrenmandan sonra bir bardak fazladan.', 'Antrenmandan sonra protein içeren bir öğün kasların toparlanmasına yardım eder.', 'Şekerli içecekler ve beyaz unlu ürünler yerine sebze ve tam tahıl seç.'],
      gPlan: 'Pzt, Çar, Cum hafif güç · Sal, Per, Cmt yürüyüş', gRem: 'Pazar hariç her gün bu saatte telefon takvimine hatırlatma eklenir.',
      undo: '↺ Geri al', undoQ: 'Bu günün kaydı silinsin mi?', notSaved: 'Antrenmanın çoğu atlandığı için kaydedilmedi.', preM: 'Başlamadan önce: kilo ve bel', skip: 'Atla',
      protT: '🥩 Bugünkü protein', protOf: 'hedef', protOther: '+ Listede yok, elle ekle', foodSearch: 'Yiyecek ara…', foodFreq: 'Sık', foodAll: 'Hepsi', foodNone: 'Bulunamadı. Aşağıdan elle ekleyebilirsin.', foodNote: 'Değerler ortalama besin tablosu değerleridir; paket etiketi markaya göre biraz değişebilir.', perUnit: (n, p) => `1 ${n} ≈ ${p} g protein`, per100: p => `100 g’da ${String(p).replace('.', ',')} g protein`, unitG: 'Gram', amtProt: 'Bu miktarda protein', add: 'Ekle', protNone: 'Henüz bir şey eklenmedi.', protDel: 'Bu kayıt silinsin mi?', protG: 'Protein (g)', protName: 'Ne yedin? (isteğe bağlı)', protGoalL: 'Günlük hedef (g)', protTip: 'Değerler yaklaşık. Hedef: kilo başına 1,8 g.', protHist: 'Protein, son 7 gün', protHit: 'Hedefi tutturdun 💪', protAddT: 'Protein ekle', protGoalT: 'Protein hedefi',
      foods: [['🥚 Yumurta', 6], ['🍗 Tavuk 100 g', 31], ['🐟 Ton balığı kutu', 25], ['🥛 Yoğurt 200 g', 8], ['🧀 Süzme peynir 100 g', 11], ['🥛 Süt bardak', 8], ['🥤 Protein tozu', 24], ['🫘 Mercimek/nohut kase', 13]],
      testT: '💪 Güç testi', testGo: 'Testi gir', testNone: 'Henüz test yapılmadı. Dinlenmiş halde yap, sonucu yaz, 4 haftada bir tekrarla.', testRemT: 'Güç testi zamanı', testRemX: 'Şınav, plank ve squat testini yap. Kas durumunu böyle izleriz.', tPush: 'Şınav (dinlenmeden, adet)', amT: 'Sabah rutini', amSub: '5 dk · sırt, kalça ve omuz açma', amDone: 'Güne hazırsın ☀️', sPush: 'Şınav', tChair: 'Sandalyeden kalkma (30 sn, adet)', sChair: 'Sandalye (30 sn)', tWall: 'Duvar şınavı (adet)', sWall: 'Duvar şınavı', protTipG: 'Değerler yaklaşık. Hedef: kilo başına 1,4 g. Doktorun veya diyetisyeninle kontrol et.', testHowG: 'Sakin tempoda yap, zorlanırsan dur. Çarpıntı veya baş dönmesinde bırak.', testNoneG: 'Henüz test yapılmadı. Sakin tempoda yap, 4 haftada bir tekrarla.', testRemXG: 'Sandalyeden kalkma ve duvar şınavı testini sakin tempoda yap.', sPlank: 'Plank (sn)', sSquat: 'Squat (60 sn)', tPlank: 'Plank (en uzun, sn)', tSquat: 'Squat (60 sn, adet)', testHow: 'Dinlenmiş halde, sırayla yap. Her biri arasında 2-3 dk dinlen.',
      drawSw: 'Çizim', photoSw: 'Fotoğraf', realT: 'Gerçek görüntü (başlangıç → bitiş)', realCredit: 'Fotoğraflar: Free Exercise DB (kamu malı)', musN: { chest: 'Göğüs', shoulders: 'Omuz', arms: 'Kol', back: 'Sırt', core: 'Karın', glutes: 'Kalça', legs: 'Bacak', calves: 'Baldır', hips: 'Kalça önü' }, tabToday: 'Bugün', tabPlan: 'Program', tabFood: 'Beslenme',
      todoT: 'Bugünün listesi', todoTrain: 'Antrenman', todoWalk: 'Yürüyüş', todoProt: 'Protein', todoAll: 'Bugünkü her şey tamam 🎉',
      chipLine: '20 dk · 4 hareket · 4 tur', gChipLine: '15 dk · hafif · konuşabileceğin tempo',
      left: n => `${n} g kaldı`, quickT: 'Hızlı ekle', quick: 'Sık kullandıkların en üstte', need2: 'Grafik için en az 2 ölçüm gerekli', todayList: 'Bugün yediklerin', deleted: 'Silindi', undoT: 'Geri al',
      subBody: 'Vücut', subPower: 'Güç', subHist: 'Geçmiş', see: 'Gör', ok: 'Tamam', del: 'Sil', yesStop: 'Bitir', goOn: 'Devam et',
      finSum: (m, n) => `${m} dk · ${n} hareket`, finProt: n => `Protein hedefine ${n} g kaldı 🥩`, finProtOk: 'Protein hedefi bugün tamam ✓',
      tour: [['☀️ Bugün', 'Günün listesi burada: sabah rutini, antrenman ve protein. Tek dokunuşla başla.'], ['📋 Program · 🥩 Beslenme', 'Program: haftalık plan ve hareketler. Beslenme: proteinini tek dokunuşla ekle.'], ['📈 İlerleme · 👤 Profil', 'İlerleme: ölçüler, güç testi, geçmiş. Profil ve ayarlar için sol üstteki resmine dokun.']],
      next2: 'İleri', letsGo: 'Hadi başlayalım', advT: 'Seviye önerisi var', noTest: 'Henüz test yok.',
      hello: 'Merhaba,', today: 'BUGÜN', thisWeek: (d, n) => `Bu hafta ${d}/${n}`, moves: 'Hareketler',
      chips: ['⏱ 20 dk', '💪 4 hareket', '🔁 4 tur'], go: 'Antrenmanı başlat',
      nextTrain: (d, x) => `Sıradaki antrenman: ${d} · ${x}`,
      tabTrain: 'Antrenman', tabProg: 'İlerleme', tabProf: 'Profil',
      stTotal: 'Antrenman', stStreak: 'Seri', stWeek: 'Bu hafta', stMin: 'Dakika', levels: 'Seviyelerin',
      language: 'Dil', soundL: 'Sesli anons', on: 'Açık', off: 'Kapalı', logoutL: 'Çıkış yap',
      quotes: ['Her tekrar seni daha güçlü yapar.', 'Bugün yaptığını yarın hissedeceksin.', 'Disiplin motivasyondan güçlüdür.', '20 dakika. Bahane yok.', 'Kas sabırla inşa edilir.', 'Birlikte daha güçlüyüz.']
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
      history: '📅 Historia', last6: 'Ostatnie 6 tygodni', legend: 'Zielony = trening ukończony. Dotknij zielonego dnia, aby usunąć.', close: 'Zamknij',
      iconFor: n => `Wybierz ikonę: ${n}`, changeIcon: 'Zmień ikonę',
      prep: 'Przygotuj się', warm: 'Rozgrzewka', cool: 'Rozciąganie', round: (r, n) => `Runda ${r}/${n}`, rest: 'Odpoczynek', breathT: 'Wdech, wydech', next: 'Następne',
      quit: 'Zakończyć trening? Nie zostanie zapisany.', finTitle: 'Brawo!', finText: '20-minutowy trening ukończony.',
      sayDone: 'Brawo, trening skończony', weekPlan: 'Plan tygodnia: Pon, Wt, Czw, Sob',
      fbQ: 'Jak poszedł dzisiejszy trening?', fb: { h: 'Ciężki 😅', g: 'Dobry 🙂', e: 'Łatwy 😎' }, fbThanks: 'Zapisano ✓',
      upTitle: '📈 Czas na wyższy poziom!', upText: (a, b) => `Ostatnie 2 treningi były łatwe: ${a} → ${b}`,
      downTitle: '🫶 Może trochę lżej?', downText: (a, b) => `Ostatnie 2 treningi były ciężkie: ${a} → ${b}`,
      apply: 'Zmień', later: 'Później',
      bodyT: 'Pomiary ciała', addM: '+ Dodaj pomiar', mW: 'Waga', mWaist: 'Talia', mArm: 'Ramię', noData: 'Brak pomiarów',
      mTip: 'Mierz raz w tygodniu, rano na czczo. Talię na wysokości pępka.', save: 'Zapisz', cancel: 'Anuluj', since: 'od początku',
      remT: '⏰ Przypomnienie', remText: 'Przypomnienie w kalendarzu telefonu w pon, wt, czw i sob o tej godzinie.', remBtn: '📅 Dodaj do kalendarza',
      cloudT: '☁️ Kopia w chmurze', cloudOk: x => `Włączona · ostatnio ${x}`, cloudWait: 'Zapisywanie…', cloudErr: 'Brak połączenia, spróbuję później', cloudNeed: 'Aby włączyć, wyloguj się i zaloguj ponownie', syncNow: 'Zapisz teraz',
      gTitle: '🩺 Tryb łagodny (zalecenie lekarza)', gOn: 'Włączony: tylko spacery i lekkie ćwiczenia.', gOffQ: 'Czy lekarz pozwolił na intensywny wysiłek?',
      gSummary: '5 ćwiczeń · 2 rundy · 30 s pracy / 40 s przerwy', gExtra: '+ 2 min rozgrzewki, 2 min spokojnego zakończenia · ok. 15 min', gChips: ['⏱ 15 min', '🩺 Łagodnie', '🗣 Tempo rozmowy'],
      walkText: 'Dziś 20-30 minut spokojnego spaceru w tempie, w którym możesz rozmawiać.', walkDone: '✓ Spacer zrobiony', walkOk: '✓ Spacer ukończony',
      chkT: 'Przed startem', chk: ['Czy masz kołatanie serca lub ból w klatce?', 'Czy masz zawroty głowy lub silne osłabienie?', 'Czy masz gorączkę lub ból gardła?'],
      chkFood: 'Jadłam coś w ciągu ostatnich 2-3 godzin', chkStop: 'Dziś nie ćwicz, odpocznij. Jeśli objawy trwają, skontaktuj się z lekarzem.', chkFever: 'Przy gorączce lub bólu gardła od razu skontaktuj się z lekarzem.',
      chkEat: 'Nie ćwicz na czczo, najpierw zjedz coś lekkiego.', chkGo: '▶ Start', yes: 'Tak', no: 'Nie',
      safeLine: 'Przy bólu w klatce, kołataniu, duszności lub zawrotach głowy PRZERWIJ.',
      mRemT: '📏 Czas na cotygodniowy pomiar', mRemX: 'Zmierz talię i wagę. Postępy najlepiej pokazuje obwód talii.', mRemB: 'Zmierz',
      nutT: '🥗 Wskazówka żywieniowa', nut: ['W każdym posiłku miej źródło białka: jajka, mięso, ryby, jogurt, twaróg, strączki.', 'Nie ćwicz na czczo; zjedz coś lekkiego 1-2 godziny wcześniej.', 'Pij wodę przez cały dzień; po treningu jedną szklankę więcej.', 'Posiłek z białkiem po treningu pomaga mięśniom się zregenerować.', 'Zamiast słodkich napojów i białej mąki wybieraj warzywa i produkty pełnoziarniste.'],
      gPlan: 'Pon, Śr, Pt lekka siła · Wt, Czw, Sob spacer', gRem: 'Przypomnienie w kalendarzu codziennie oprócz niedzieli o tej godzinie.',
      undo: '↺ Cofnij', undoQ: 'Usunąć zapis z tego dnia?', notSaved: 'Trening nie został zapisany, bo większość pominięto.', preM: 'Przed startem: waga i talia', skip: 'Pomiń',
      protT: '🥩 Białko dzisiaj', protOf: 'cel', protOther: '+ Brak na liście, dodaj ręcznie', foodSearch: 'Szukaj produktu…', foodFreq: 'Częste', foodAll: 'Wszystkie', foodNone: 'Nie znaleziono. Dodaj ręcznie poniżej.', foodNote: 'Wartości to średnie z tabel żywieniowych; etykiety mogą się nieco różnić.', perUnit: (n, p) => `1 ${n} ≈ ${p} g białka`, per100: p => `${String(p).replace('.', ',')} g białka w 100 g`, unitG: 'Gramy', amtProt: 'Białko w tej ilości', add: 'Dodaj', protNone: 'Nic jeszcze nie dodano.', protDel: 'Usunąć ten wpis?', protG: 'Białko (g)', protName: 'Co zjadłeś? (opcjonalnie)', protGoalL: 'Dzienny cel (g)', protTip: 'Wartości przybliżone. Cel: 1,8 g na kg.', protHist: 'Białko, ostatnie 7 dni', protHit: 'Cel osiągnięty 💪', protAddT: 'Dodaj białko', protGoalT: 'Cel białka',
      foods: [['🥚 Jajko', 6], ['🍗 Kurczak 100 g', 31], ['🐟 Tuńczyk (puszka)', 25], ['🥛 Jogurt 200 g', 8], ['🧀 Twaróg 100 g', 11], ['🥛 Mleko szklanka', 8], ['🥤 Odżywka białkowa', 24], ['🫘 Soczewica/ciecierzyca miska', 13]],
      testT: '💪 Test siły', testGo: 'Wpisz test', testNone: 'Brak testu. Zrób na wypoczętych mięśniach, wpisz wynik, powtarzaj co 4 tygodnie.', testRemT: 'Czas na test siły', testRemX: 'Zrób test pompek, deski i przysiadów. Tak śledzimy mięśnie.', tPush: 'Pompki (bez przerwy, ilość)', amT: 'Poranna rutyna', amSub: '5 min · plecy, biodra i barki', amDone: 'Gotowy na dzień ☀️', sPush: 'Pompki', tChair: 'Wstawanie z krzesła (30 s, ilość)', sChair: 'Krzesło (30 s)', tWall: 'Pompki przy ścianie (ilość)', sWall: 'Pompki przy ścianie', protTipG: 'Wartości przybliżone. Cel: 1,4 g na kg. Skonsultuj z lekarzem lub dietetykiem.', testHowG: 'Rób spokojnie, przerwij przy trudności. Przy kołataniu serca lub zawrotach głowy przestań.', testNoneG: 'Brak testu. Rób spokojnie, powtarzaj co 4 tygodnie.', testRemXG: 'Zrób test wstawania z krzesła i pompek przy ścianie, spokojnie.', sPlank: 'Deska (s)', sSquat: 'Przysiady (60 s)', tPlank: 'Deska (najdłużej, s)', tSquat: 'Przysiady (60 s, ilość)', testHow: 'Na wypoczętych mięśniach, po kolei. Między próbami odpocznij 2-3 min.',
      drawSw: 'Rysunek', photoSw: 'Zdjęcie', realT: 'Prawdziwe zdjęcia (start → koniec)', realCredit: 'Zdjęcia: Free Exercise DB (domena publiczna)', musN: { chest: 'Klatka', shoulders: 'Barki', arms: 'Ramiona', back: 'Plecy', core: 'Brzuch', glutes: 'Pośladki', legs: 'Nogi', calves: 'Łydki', hips: 'Zginacze bioder' }, tabToday: 'Dziś', tabPlan: 'Plan', tabFood: 'Odżywianie',
      todoT: 'Lista na dziś', todoTrain: 'Trening', todoWalk: 'Spacer', todoProt: 'Białko', todoAll: 'Wszystko na dziś zrobione 🎉',
      chipLine: '20 min · 4 ćwiczenia · 4 rundy', gChipLine: '15 min · lekko · tempo rozmowy',
      left: n => `zostało ${n} g`, quickT: 'Szybko dodaj', quick: 'Najczęstsze na górze', need2: 'Wykres pojawi się po 2 pomiarach', todayList: 'Zjedzone dziś', deleted: 'Usunięto', undoT: 'Cofnij',
      subBody: 'Ciało', subPower: 'Siła', subHist: 'Historia', see: 'Zobacz', ok: 'OK', del: 'Usuń', yesStop: 'Zakończ', goOn: 'Kontynuuj',
      finSum: (m, n) => `${m} min · ${n} ćwiczeń`, finProt: n => `Do celu białka brakuje ${n} g 🥩`, finProtOk: 'Cel białka na dziś osiągnięty ✓',
      tour: [['☀️ Dziś', 'Tu jest lista dnia: poranna rutyna, trening i białko. Start jednym dotknięciem.'], ['📋 Plan · 🥩 Odżywianie', 'Plan: tygodniowy plan i ćwiczenia. Odżywianie: dodawaj białko jednym dotknięciem.'], ['📈 Postępy · 👤 Profil', 'Postępy: pomiary, test siły, historia. Profil i ustawienia: dotknij zdjęcia w lewym górnym rogu.']],
      next2: 'Dalej', letsGo: 'Zaczynamy', advT: 'Jest propozycja poziomu', noTest: 'Brak testu.',
      hello: 'Cześć,', today: 'DZISIAJ', thisWeek: (d, n) => `W tym tygodniu ${d}/${n}`, moves: 'Ćwiczenia',
      chips: ['⏱ 20 min', '💪 4 ćwiczenia', '🔁 4 rundy'], go: 'Rozpocznij trening',
      nextTrain: (d, x) => `Następny trening: ${d} · ${x}`,
      tabTrain: 'Trening', tabProg: 'Postępy', tabProf: 'Profil',
      stTotal: 'Treningi', stStreak: 'Seria', stWeek: 'Ten tydzień', stMin: 'Minuty', levels: 'Twoje poziomy',
      language: 'Język', soundL: 'Komunikaty głosowe', on: 'Wł.', off: 'Wył.', logoutL: 'Wyloguj się',
      quotes: ['Każde powtórzenie czyni cię silniejszym.', 'To, co zrobisz dziś, poczujesz jutro.', 'Dyscyplina jest silniejsza niż motywacja.', '20 minut. Bez wymówek.', 'Mięśnie buduje się cierpliwością.', 'Razem jesteśmy silniejsi.']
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
      tip: { tr: ['Yüzüstü yat, kollar önde.', 'Kolları ve bacakları aynı anda kaldır.', 'Hafif kaldır, belini aşırı kıvırma. Üstte 2 sn tut, boynunu zorlama.'],
             pl: ['Połóż się na brzuchu, ręce z przodu.', 'Unieś jednocześnie ręce i nogi.', 'Unoś lekko, nie wyginaj lędźwi. Przytrzymaj 2 s, nie odchylaj szyi.'] } },
    plank: { anim: 'plank', n: { tr: 'Plank', pl: 'Deska (plank)' },
      tip: { tr: ['Dirsekler omuzların altında.', 'Baştan topuğa düz çizgi.', 'Karın ve kalça sıkı, nefesini tutma.'],
             pl: ['Łokcie pod barkami.', 'Linia prosta od głowy do pięt.', 'Napnij brzuch i pośladki, oddychaj.'] } },
    deadbug: { anim: 'deadbug', n: { tr: 'Dead bug (karın)', pl: 'Dead bug (brzuch)' },
      tip: { tr: ['Sırtüstü, kollar yukarı, dizler 90°.', 'Karşı kol ve bacağı yavaşça uzat.', 'Belini yere bastır, kalkarsa bacağı daha az uzat.'],
             pl: ['Na plecach, ręce w górze, kolana 90°.', 'Powoli prostuj przeciwną rękę i nogę.', 'Lędźwie przyklejone do podłogi.'] } },
    climber: { anim: 'climber', n: { tr: 'Mountain climber', pl: 'Mountain climbers' },
      tip: { tr: ['Şınav pozisyonunda başla.', 'Dizleri sırayla göğse çek.', 'Kalça yukarı kalkmasın.'],
             pl: ['Zacznij w pozycji pompki.', 'Przyciągaj kolana na zmianę do klatki.', 'Biodra nisko.'] } },
    wallpush: { anim: 'wallpush', n: { tr: 'Duvar şınavı', pl: 'Pompki przy ścianie' },
      tip: { tr: ['Duvardan bir kol boyu uzakta dur, eller omuz hizasında.', 'Göğsü yavaşça duvara yaklaştır, sonra it.', 'Acele etme, nefesini tutma.'],
             pl: ['Stań na długość ręki od ściany, dłonie na wysokości barków.', 'Powoli zbliż klatkę do ściany, potem odepchnij.', 'Bez pośpiechu, nie wstrzymuj oddechu.'] } },
    chair: { anim: 'chairsit', n: { tr: 'Sandalyeye otur-kalk', pl: 'Siad i wstawanie z krzesła' },
      tip: { tr: ['Sağlam bir sandalyenin önünde dur.', 'Yavaşça otur, ellerini kullanmadan kalk.', 'Baş dönerse dur ve otur.'],
             pl: ['Stań przed stabilnym krzesłem.', 'Powoli usiądź i wstań bez pomocy rąk.', 'Jeśli kręci się w głowie, przerwij i usiądź.'] } },
    birddog: { anim: 'birddog', n: { tr: 'Bird dog (denge)', pl: 'Bird dog (równowaga)' },
      tip: { tr: ['Eller ve dizler yerde, sırt düz.', 'Karşı kol ve bacağı yavaşça uzat, 2 sn tut.', 'Her tekrarda taraf değiştir.'],
             pl: ['Dłonie i kolana na podłodze, plecy proste.', 'Powoli wyprostuj przeciwną rękę i nogę, przytrzymaj 2 s.', 'Zmieniaj stronę co powtórzenie.'] } },
    legraise: { anim: 'legraise', n: { tr: 'Bacak kaldırma (alt karın)', pl: 'Unoszenie nóg (dolny brzuch)' },
      tip: { tr: ['Sırtüstü yat, eller kalçanın yanında.', 'Düz bacakları yavaşça yukarı kaldır, yavaşça indir.', 'Bel yerden kalkıyorsa dizleri bük ve daha az indir.'],
             pl: ['Połóż się na plecach, ręce przy biodrach.', 'Powoli unieś proste nogi i opuść.', 'Jeśli lędźwie odrywają się od podłogi, ugnij kolana i opuszczaj mniej.'] } },
    bicycle: { anim: 'bicycle', n: { tr: 'Bisiklet crunch (yan karın)', pl: 'Rowerek (boczny brzuch)' },
      tip: { tr: ['Eller kafanın arkasında, belin yerde, omuzlar yerden hafif kalkık.', 'Sağ dirsek sol dize, sonra sol dirsek sağ dize.', 'Yavaş ve kontrollü, boynunu çekme.'],
             pl: ['Ręce za głową, barki lekko uniesione.', 'Prawy łokieć do lewego kolana, potem odwrotnie.', 'Powoli i kontrolowanie, nie ciągnij szyi.'] } },
    sideplank: { anim: 'sideplank', n: { tr: 'Yan plank (bel/yan)', pl: 'Deska boczna (talia)' },
      tip: { tr: ['Yan yat, dirsek omuzun altında, kalçayı kaldır.', 'Baştan ayağa düz çizgi, kalça düşmesin.', 'Süre sonunda tarafı değiştir.'],
             pl: ['Połóż się na boku, łokieć pod barkiem, unieś biodra.', 'Linia prosta od głowy do stóp.', 'Po czasie zmień stronę.'] } },
    pushdec: { anim: 'pushdec', n: { tr: 'Ayak yüksek şınav', pl: 'Pompki ze stopami na podwyższeniu' },
      tip: { tr: ['Ayaklarını sandalye/koltuğa koy, eller yerde.', 'Vücut düz çizgi, karın sıkı.', 'Göğsü yere yaklaştır, güçlü it.'],
             pl: ['Stopy na krześle lub sofie, dłonie na ziemi.', 'Ciało w linii prostej, brzuch napięty.', 'Opuść klatkę blisko podłogi, mocno wypchnij.'] } },
    squat_hold: { anim: 'squathold', n: { tr: 'Squat + dipte bekle (2 sn)', pl: 'Przysiad + pauza (2 s)' },
      tip: { tr: ['Aşağıda 2 saniye bekle, sonra güçlü kalk.', 'Topuklar yerde, göğüs dik.', 'Dizler ayak ucu yönünde.'],
             pl: ['Zatrzymaj się na dole 2 s, potem mocno wstań.', 'Pięty na ziemi, klatka wyprostowana.', 'Kolana w kierunku palców stóp.'] } },
    bridge1_slow: { anim: 'bridge1', sp: 2.2, n: { tr: 'Yavaş tek bacak köprü', pl: 'Wolny mostek na jednej nodze' },
      tip: { tr: ['3 saniyede kaldır, üstte 1 sn sık, 3 saniyede in.', 'Kalça düşmesin.', 'Her turda bacak değiştir.'],
             pl: ['Unoś 3 s, na górze 1 s napnij, opuszczaj 3 s.', 'Biodra nie opadają.', 'Zmieniaj nogę co rundę.'] } },
    curl: { anim: 'curl', n: { tr: 'Çanta curl (ön kol)', pl: 'Uginanie z plecakiem (biceps)' },
      tip: { tr: ['Sırt çantasına kitap veya su şişesi koy, iki elinle sapından tut.', 'Dirsekler gövdeye yakın, çantayı göğse doğru kıvır.', 'Yavaş indir, omuzları oynatma.'],
             pl: ['Włóż do plecaka książki lub butelki z wodą, trzymaj za uchwyt oburącz.', 'Łokcie przy tułowiu, unieś plecak do klatki.', 'Opuszczaj wolno, nie ruszaj barkami.'] } },
    dips: { anim: 'dips', n: { tr: 'Sandalye dips (arka kol)', pl: 'Dipsy na krześle (triceps)' },
      tip: { tr: ['Sağlam sandalyeye sırtını dön, elleri kenarına koy, ayaklar önde.', 'Dirsekleri geriye bükerek in, güçlü it.', 'Omuzlar kulağa çıkmasın. Sandalye kaymayacak yerde olsun.'],
             pl: ['Plecami do stabilnego krzesła, dłonie na krawędzi, stopy z przodu.', 'Zginaj łokcie do tyłu, opuść się i mocno wypchnij.', 'Barki nie przy uszach. Krzesło ma się nie przesuwać.'] } },
    catcow: { anim: 'catcow', n: { tr: 'Kedi-deve (sırt)', pl: 'Kot-krowa (plecy)' },
      tip: { tr: ['Eller ve dizler yerde. Nefes alırken sırtı çukurlaştır, başı kaldır.', 'Nefes verirken sırtı yuvarla, çeneyi göğse yaklaştır.', 'Yavaş ve rahat, ağrıyı zorlama.'],
             pl: ['Dłonie i kolana na podłodze. Wdech: wygnij plecy, unieś głowę.', 'Wydech: zaokrąglij plecy, broda do klatki.', 'Powoli i spokojnie, nie forsuj bólu.'] } },
    chestopen: { anim: 'chestopen', n: { tr: 'Göğüs açma', pl: 'Otwieranie klatki' },
      tip: { tr: ['Ayakta, ellerini arkada birleştir.', 'Kolları geriye ve yukarı çek, göğsü aç.', 'Omuzlar kulaklardan uzak, nefes al.'],
             pl: ['Stań, złącz dłonie za plecami.', 'Odciągnij ręce do tyłu i w górę, otwórz klatkę.', 'Barki z dala od uszu, oddychaj.'] } },
    wallangel: { anim: 'wallangel', n: { tr: 'Duvar melekleri', pl: 'Anioły przy ścianie' },
      tip: { tr: ['Sırtın, kalçan ve başın duvara değsin.', 'Kollarını duvar boyunca yukarı kaydır, sonra indir.', 'Bel duvardan çok kopmasın, yavaş yap.'],
             pl: ['Plecy, biodra i głowa przy ścianie.', 'Przesuwaj ręce po ścianie w górę i w dół.', 'Lędźwie nie odrywają się mocno, rób powoli.'] } },
    childpose: { anim: 'childpose', n: { tr: 'Çocuk pozu', pl: 'Poza dziecka' },
      tip: { tr: ['Dizlerin üstüne otur, kollarını öne uzat.', 'Kalçayı topuklara doğru bırak.', 'Derin nefes al, sırtın gevşesin.'],
             pl: ['Usiądź na piętach, wyciągnij ręce do przodu.', 'Biodra opuść w stronę pięt.', 'Oddychaj głęboko, rozluźnij plecy.'] } },
    yraise: { anim: 'yraise', n: { tr: 'Y kaldırma (kürek arası)', pl: 'Unoszenie Y (łopatki)' },
      tip: { tr: ['Yüzüstü yat, kollar önde Y şeklinde, başparmaklar yukarı.', 'Kolları kürek kemiklerini sıkarak kaldır, 2 sn tut.', 'Boynunu zorlama, yavaş indir.'],
             pl: ['Połóż się na brzuchu, ręce w kształcie Y, kciuki w górę.', 'Unieś ręce, ściągając łopatki, przytrzymaj 2 s.', 'Nie forsuj szyi, opuść powoli.'] } },
    bagrow: { anim: 'bagrow', n: { tr: 'Çantalı kürek çekme', pl: 'Wiosłowanie z plecakiem' },
      tip: { tr: ['Çantaya kitap veya su şişesi koy, öne eğil, sırt düz.', 'Dirsekleri geriye çek, kürek kemiklerini sık.', 'Yavaş indir, bel yuvarlanmasın.'],
             pl: ['Włóż książki lub butelki do plecaka, pochyl się, plecy proste.', 'Pociągnij łokcie do tyłu, ściągnij łopatki.', 'Opuszczaj wolno, nie zaokrąglaj lędźwi.'] } },
    hipflex: { anim: 'hipflex', n: { tr: 'Kalça önü esnetme', pl: 'Rozciąganie zginaczy biodra' },
      tip: { tr: ['Bir dizin üstünde diz çök, diğer ayak önde.', 'Karnını sık, kalçanı hafifçe öne it. Bel kıvrılmasın.', 'Arka bacağın kalça önünde esneme hisset, yarısında taraf değiştir.'],
             pl: ['Uklęknij na jednym kolanie, druga stopa z przodu.', 'Napnij brzuch, lekko przesuń biodra w przód. Nie wyginaj lędźwi.', 'Poczuj rozciąganie z przodu biodra, w połowie zmień nogę.'] } },
    pelvtilt: { anim: 'pelvtilt', n: { tr: 'Pelvik tilt (bel yere)', pl: 'Przechył miednicy (lędźwie do podłogi)' },
      tip: { tr: ['Sırtüstü yat, dizler bükülü.', 'Karnını sıkıp belini yere bastır, kalçan hafif kalksın.', '3 sn tut, gevşet. Nefesini tutma.'],
             pl: ['Połóż się na plecach, kolana ugięte.', 'Napnij brzuch, dociśnij lędźwie do podłogi, miednica lekko się unosi.', 'Przytrzymaj 3 s, rozluźnij. Oddychaj.'] } },
    walk: { anim: 'march', sp: 1.3, n: { tr: 'Sakin yürüyüş', pl: 'Spokojny spacer' },
      tip: { tr: ['20-30 dk, konuşabileceğin tempoda yürü.', 'Su iç, sıcakta yürüme.', 'Çarpıntı veya baş dönmesinde dur.'],
             pl: ['20-30 min w tempie, w którym możesz rozmawiać.', 'Pij wodę, unikaj upału.', 'Przerwij przy kołataniu serca lub zawrotach głowy.'] } },
    fold: { anim: 'fold', n: { tr: 'Öne eğilme esnemesi', pl: 'Skłon w przód' },
      tip: { tr: ['Dizler hafif bükük, öne eğil.', 'Ellerini bacaklarından aşağı kaydır.', 'Derin nefes al, zorlama.'],
             pl: ['Kolana lekko ugięte, pochyl się.', 'Przesuń dłonie wzdłuż nóg w dół.', 'Oddychaj głęboko, bez forsowania.'] } },
    armcirc: { anim: 'armcirc', n: { tr: 'Kol çemberleri (ayakta)', pl: 'Krążenia ramion (stojąc)' },
      tip: { tr: ['Ayakta, ayaklar omuz genişliğinde, kollar yanlara düz.', 'Kolları öne, yukarı, arkaya doğru küçük çemberlerle yavaşça döndür.', 'Yarıda yön değiştir. Omuzlar kulaktan uzak, boynu gevşek tut.'],
             pl: ['Stań w rozkroku na szerokość barków, ręce proste.', 'Powoli kreśl małe koła rękami do przodu, w górę i do tyłu.', 'W połowie zmień kierunek. Barki z dala od uszu, szyja luźna.'] } },
    sidebend: { anim: 'sidebend', n: { tr: 'Kollar yukarıda yan eğilme', pl: 'Skłony boczne z rękami w górze' },
      tip: { tr: ['Ayakta, kolları başın üstüne kaldır, avuçlar birleşik.', 'Yavaşça sağa, sonra sola uzan; gövde öne arkaya eğilmesin.', 'Yan karnında hafif esneme hisset, nefesini serbest bırak.'],
             pl: ['Stań, unieś ręce nad głowę, dłonie złączone.', 'Powoli wyciągaj się w prawo, potem w lewo; tułów nie pochyla się do przodu ani do tyłu.', 'Poczuj lekkie rozciągnięcie boku, oddychaj swobodnie.'] } },
    sqlight: { anim: 'sqlight', n: { tr: 'Hafif squat (ayakta)', pl: 'Lekki przysiad' },
      tip: { tr: ['Ayaklar omuz genişliğinde, kollar öne.', 'Yarım otur gibi dizleri bük, kalça geriye gitsin.', 'Topuklar yerde. Baş dönerse dur, yanında sandalye veya duvar olsun.'],
             pl: ['Stopy na szerokość barków, ręce wyciągnięte do przodu.', 'Ugnij kolana jak do półprzysiadu, biodra do tyłu.', 'Pięty na ziemi. Przy zawrotach głowy przerwij, miej obok krzesło lub ścianę.'] } },
    hipsway: { anim: 'hipsway', n: { tr: 'Kalça salınımı (ayakta)', pl: 'Kołysanie biodrami (stojąc)' },
      tip: { tr: ['Eller belde, ayaklar omuz genişliğinde, dizler hafif bükük.', 'Kalçayı yavaşça sağa sonra sola kaydır, ayaklar yerinde kalsın.', 'Ritmik, rahat ve yumuşak yap; omuzlar gevşek.'],
             pl: ['Dłonie na biodrach, stopy na szerokość barków, kolana lekko ugięte.', 'Powoli przesuwaj biodra w prawo, potem w lewo, stopy zostają na miejscu.', 'Rytmicznie, miękko i spokojnie; barki rozluźnione.'] } },
    tree: { anim: 'tree', n: { tr: 'Ağaç duruşu', pl: 'Poza drzewa' },
      tip: { tr: ['Bir ayağın üstünde dur, diğer ayağı iç bacağına yasla (dize değil).', 'Elleri önce göğüste birleştir, sonra yavaşça başın üstüne uzat.', 'Bir noktaya bak, dengen için duvar yanında olsun. Yarıda ayak değiştir.'],
             pl: ['Stań na jednej nodze, drugą stopę oprzyj o wewnętrzną stronę uda (nie o kolano).', 'Dłonie złącz przy klatce, potem powoli wyciągnij nad głowę.', 'Patrz w jeden punkt, ściana niech będzie blisko. W połowie zmień nogę.'] } },
    sway: { anim: 'sway', n: { tr: 'Gövde sallama (ayakta bükülme)', pl: 'Skręty tułowia (luźne)' },
      tip: { tr: ['Ayaklar omuz genişliğinde, kollar gevşek.', 'Gövdeyi sağa sola yavaşça çevir, kollar kendiliğinden savrulsun.', 'Kalça ve ayaklar hemen hemen yerinde kalsın, hareket sakin olsun.'],
             pl: ['Stopy na szerokość barków, ręce luźno.', 'Powoli skręcaj tułów w prawo i w lewo, ręce same się kołyszą.', 'Biodra i stopy prawie w miejscu, ruch spokojny.'] } },
    standcc: { anim: 'standcc', n: { tr: 'Ayakta kedi-deve', pl: 'Kot-krowa stojąc' },
      tip: { tr: ['Dizler hafif bükük, elleri dizlerine koy, gövde öne eğik.', 'Nefes alırken göğsü aç, başı kaldır. Nefes verirken sırtı yuvarla.', 'Yavaş ve rahat yap, ağrıyı zorlama.'],
             pl: ['Kolana lekko ugięte, dłonie na kolanach, tułów pochylony.', 'Wdech: otwórz klatkę, unieś głowę. Wydech: zaokrąglij plecy.', 'Powoli i spokojnie, nie forsuj bólu.'] } },
    stork: { anim: 'stork', n: { tr: 'Tek bacak denge (diz kaldırma)', pl: 'Równowaga na jednej nodze' },
      tip: { tr: ['Ellerini göğüste birleştir, bir dizini yavaşça kalça hizasına kaldır.', 'Birkaç saniye dengede kal, ayağı yavaşça indir.', 'Diğer bacakla tekrarla. Dengeyi kaybedersen duvara tutun.'],
             pl: ['Złącz dłonie przy klatce, powoli unieś kolano do wysokości biodra.', 'Zostań kilka sekund w równowadze, powoli opuść stopę.', 'Powtórz drugą nogą. Gdy tracisz równowagę, przytrzymaj się ściany.'] } },
    armopen: { anim: 'armopen', n: { tr: 'Kol açma ve kaldırma', pl: 'Otwieranie i unoszenie rąk' },
      tip: { tr: ['Kollar yanda başla. Yanlara aç, sonra yavaşça başın üstüne kaldır.', 'Avuçlar yukarı bakar, göğsün açılsın.', 'Aynı yoldan yavaşça indir. Acele etme, omuzları gevşek bırak.'],
             pl: ['Zacznij z rękami wzdłuż ciała. Otwórz na boki, potem powoli unieś nad głowę.', 'Dłonie skierowane do góry, otwieraj klatkę.', 'Wróć tą samą drogą, bez pośpiechu, barki rozluźnione.'] } },
    legside: { anim: 'legside', n: { tr: 'Ayakta yana bacak kaldırma', pl: 'Odwodzenie nogi w bok (stojąc)' },
      tip: { tr: ['Ellerini beline koy, dik dur.', 'Bir bacağı yavaşça yana kaldır, geri indir.', 'Gövde yana eğilmesin, her turda bacak değiştir.'],
             pl: ['Dłonie na biodra, stań prosto.', 'Powoli unieś jedną nogę w bok i opuść.', 'Tułów się nie przechyla, zmieniaj nogę co powtórzenie.'] } },
    breath: { anim: 'breath', n: { tr: 'Nefes + uzanma', pl: 'Oddech + wyciągnięcie' },
      tip: { tr: ['Kolları kaldırırken burnundan nefes al.', 'İndirirken ağızdan ver.', 'Omuzları gevşet.'],
             pl: ['Wdech nosem, unosząc ręce.', 'Wydech ustami, opuszczając.', 'Rozluźnij barki.'] } }
  };

  const MUSM = { march: ['legs'], jacks: ['legs', 'shoulders'], squat: ['legs', 'glutes'], squat_slow: ['legs', 'glutes'], squat_hold: ['legs', 'glutes'], chair: ['legs', 'glutes'],
    lunge: ['legs', 'glutes'], bridge: ['glutes', 'legs'], bridge1: ['glutes', 'legs'], bridge1_slow: ['glutes', 'legs'], pushupk: ['chest', 'arms', 'shoulders'], pushup: ['chest', 'arms', 'shoulders'],
    pushup_slow: ['chest', 'arms', 'shoulders'], pushdec: ['chest', 'shoulders', 'arms'], wallpush: ['chest', 'arms'], pike: ['shoulders', 'arms'], superman: ['back', 'glutes'], plank: ['core', 'shoulders'],
    deadbug: ['core'], climber: ['core', 'hips', 'shoulders'], birddog: ['core', 'back'], walk: ['legs'], legraise: ['core', 'hips'], bicycle: ['core'], sideplank: ['core'], curl: ['arms'], dips: ['arms', 'chest'],
    catcow: ['back'], chestopen: ['chest', 'shoulders'], wallangel: ['shoulders', 'back'], childpose: ['back'], yraise: ['back', 'shoulders'], bagrow: ['back', 'arms'], hipflex: ['hips'], pelvtilt: ['core', 'glutes'], fold: ['legs', 'back'], breath: [],
    armcirc: ['shoulders'], sidebend: ['core'], sqlight: ['legs', 'glutes'], hipsway: ['hips'], tree: ['legs', 'core'], sway: ['core', 'back'], standcc: ['back'], stork: ['legs', 'core'], armopen: ['shoulders', 'chest'], legside: ['glutes', 'hips'] };
  const PHOTO = { bicycle: 'bicycle', dips: 'dips', squat: 'squat', squat_slow: 'squat', squat_hold: 'squat', bridge: 'bridge', catcow: 'catcow', childpose: 'childpose', lunge: 'lunge', deadbug: 'deadbug', hipflex: 'hipflex', climber: 'climber', pelvtilt: 'pelvtilt', pushdec: 'pushdec', pushup: 'pushup', pushup_slow: 'pushup', sideplank: 'sideplank', bridge1: 'bridge1', bridge1_slow: 'bridge1', superman: 'superman', march: 'march', jacks: 'jacks', pushupk: 'pushupk', wallpush: 'wallpush', pike: 'pike', plank: 'plank', chair: 'chair', legraise: 'legraise', chestopen: 'chestopen', wallangel: 'wallangel', curl: 'curl', yraise: 'yraise', bagrow: 'bagrow', walk: 'walk', fold: 'fold', birddog: 'birddog', breath: 'breath' };
  const photoBlock = id => PHOTO[id] ? `<h4>${t().realT}</h4><div class="rphotos"><img src="img/ex/${PHOTO[id]}-0.jpg" alt="" loading="lazy"><img src="img/ex/${PHOTO[id]}-1.jpg" alt="" loading="lazy"></div><small class="mut">${t().realCredit}</small>` : '';
  function paintFig() {
    const f = $('#pFig'), id = PL.showId, ex = EX[id], T = t();
    f.removeAttribute('data-ex'); window.BSFig.unmount(f);
    if (PL.rest) { f.className = 'fig big rest'; f.innerHTML = `<div class="rbreath"><i></i><span>${T.breathT}</span></div>`; f.onclick = null; return; }
    if (USE_PHOTO && PHOTO[id]) {
      f.className = 'fig big ph';
      f.innerHTML = `<div class="rph"><img src="img/ex/${PHOTO[id]}-0.jpg" alt=""><img class="b" src="img/ex/${PHOTO[id]}-1.jpg" alt=""></div>`;
    } else {
      f.className = 'fig big';
      window.BSFig.mount(f, ex.anim, ex.sp || 1, figClock, MUSM[id]);
    }
    f.onclick = null;
  }
  const musChips = id => (MUSM[id] || []).length ? `<div class="mus">${MUSM[id].map(m => `<span>${t().musN[m]}</span>`).join('')}</div>` : '';

  // progressions: easy → hard
  const SLOTS = {
    push: ['pushupk', 'pushup', 'pushup_slow', 'pushdec'], squat: ['squat', 'squat_slow', 'squat_hold'], bridge: ['bridge', 'bridge1', 'bridge1_slow'],
    core: ['deadbug', 'legraise'], bike: ['bicycle'], side: ['sideplank'], curl: ['curl'], dips: ['dips'], yt: ['yraise'], row: ['bagrow'],
    lunge: ['lunge'], pike: ['pike'], gwall: ['wallpush'], gchair: ['chair'], gsq: ['sqlight'], glegside: ['legside'], garmcirc: ['armcirc'], gstork: ['stork'], gchest: ['chestopen'], gsidebend: ['sidebend'], gsway: ['sway'], gstandcc: ['standcc'], gtree: ['tree'], garmopen: ['armopen'], gbridge: ['bridge'], gdead: ['deadbug'], gbird: ['birddog'], superman: ['superman'], plank: ['plank'], deadbug: ['deadbug'], climber: ['climber']
  };
  // Mon, Tue, Wed, Thu, Fri, Sat, Sun
  const PROG_N = [
    { title: { tr: 'Üst Vücut + Karın', pl: 'Góra ciała + brzuch' }, slots: ['push', 'yt', 'side', 'curl'] },
    { title: { tr: 'Alt Vücut + Alt Karın', pl: 'Dół ciała + dolny brzuch' }, slots: ['squat', 'lunge', 'bridge', 'core'] },
    null,
    { title: { tr: 'Üst Vücut + Yan Karın', pl: 'Góra ciała + boczny brzuch' }, slots: ['push', 'row', 'climber', 'bike'] },
    null,
    { title: { tr: 'Alt Vücut + Sırt + Karın', pl: 'Dół ciała + plecy + brzuch' }, slots: ['squat', 'bridge', 'superman', 'side'] },
    null
  ];
  const GA = { title: { tr: 'Hafif Güç (ayakta)', pl: 'Lekka siła (stojąc)' }, slots: ['gchair', 'glegside', 'gstork', 'garmcirc', 'gchest'] };
  const GB = { title: { tr: 'Kundalini Akışı', pl: 'Przepływ w stylu kundalini' }, slots: ['gsidebend', 'gsway', 'gstandcc', 'gtree', 'garmopen'] };
  const GC = { title: { tr: 'Denge + Akış', pl: 'Równowaga + przepływ' }, slots: ['gsq', 'gtree', 'gstandcc', 'garmcirc', 'gsway'] };
  const GW = { walk: true, title: { tr: 'Sakin yürüyüş', pl: 'Spokojny spacer' }, slots: [] };
  const PROG_G = [GA, GW, GB, GW, GC, GW, null];
  const gentle = () => me === 'beata' && meta.gentle !== false;
  const prog = () => (gentle() ? PROG_G : PROG_N);
  const CFG = () => (gentle() ? { rounds: 2, work: 30, rest: 40, target: 6 } : { rounds: 4, work: 40, rest: 20, target: 4 });

  // photos: Pexels (free license) — loaded from the Pexels image CDN
  const PX = (id, w = 900) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const DAY_PHOTO = ['4162491', '8032754', null, '6389889', null, '4662340', null];
  const DAY_POS = ['center 45%', 'center 78%', null, 'center 62%', null, 'center 55%', null];
  const REST_PHOTO = '9004779', REST_POS = 'center 92%';
  const LOGIN_PHOTOS = ['14139779', '13219899', '6389889', '4162491'];

  // ---------- profiles ----------
  const PROFILES = {
    ahmet: { name: 'Ahmet', hash: 'f0e264f5cba40e060332bcd1df862f98bcaae6e4749f288d28998624508fe0b1', lv: { push: 1 }, w: 70, h: 170 },
    beata: { name: 'Beata', hash: '618d663af0f1ec88a5a19defa65a2f80d06582a832510b12f475d80870bdb3ab', lv: { push: 0 }, w: 68, h: 160 }
  };
  const AVATARS = ['🦁','🦊','🐼','🐯','🐻','🦅','🐺','🦄','🐲','🔥','⚡','🚀','🌸','🌟','🏆','🎯','🥊','🏋️','🧘','🏃','🚴','💎','🌈','🦋'];
  const COLORS = ['#ef4444','#f59e0b','#22c55e','#06b6d4','#3b82f6','#8b5cf6','#ec4899','#14b8a6'];
  const DEF_AV = { ahmet: '🦁', beata: '🦊' };
  const getAv = id => load(`egz.${id}.avatar`, DEF_AV[id]);
  const avBg = e => COLORS[Math.max(0, AVATARS.indexOf(e)) % COLORS.length];
  const avHtml = (id, cls = '') => { const e = getAv(id); return `<span class="av ${cls}" style="background:${avBg(e)}">${e}</span>`; };
  let editMode = false;
  const KEY_SESSION = 'egz.session.v1';
  let me = null, KEY_LOG = '', KEY_LV = '', KEY_BODY = '', KEY_META = '', KEY_PROT = '', KEY_TEST = '';
  let prot = [], tests = [];
  let body = [], meta = {}, bodyM = 'w';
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
      else if (prog()[idx] && !prog()[idx].walk && i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  // ---------- persistence + cloud backup ----------
  const pwOf = id => load(`egz.${id}.pw`, null);
  let syncSt = 'off', pushT = null;
  function persist() {
    save(KEY_LOG, log); save(KEY_LV, lv); save(KEY_BODY, body); save(KEY_META, meta); save(KEY_PROT, prot); save(KEY_TEST, tests);
    schedulePush();
  }
  const bundle = () => ({ v: 1, log, lv, body, meta, prot, tests, avatar: getAv(me) });
  function merge(d) {
    if (!d || !d.v) return;
    Object.entries(d.log || {}).forEach(([k, e]) => {
      const st = x => (x && (x.del || x.ts)) || 0;
      if (!log[k] || st(e) > st(log[k])) log[k] = e;
      else if (log[k].done && !log[k].fb && e && e.fb) log[k].fb = e.fb;
    });
    const map = {}; (d.body || []).forEach(x => map[x.d] = x);
    (d.body && d.body.length ? body.filter(x => !x.seed) : body).forEach(x => map[x.d] = Object.assign({}, map[x.d], x));
    body = Object.values(map).sort((a, b) => a.d.localeCompare(b.d));
    const pm = {}; prot.concat(d.prot || []).forEach(x => { const st = y => (y.del || y.ts || 0); if (!pm[x.id] || st(x) > st(pm[x.id])) pm[x.id] = x; });
    prot = Object.values(pm).filter(x => !x.del || Date.now() - x.del < 30 * 864e5);
    const tm = {}; (d.tests || []).forEach(x => tm[x.d] = x); tests.forEach(x => tm[x.d] = Object.assign({}, tm[x.d], x));
    tests = Object.values(tm).sort((a, b) => a.d.localeCompare(b.d));
    const rm = d.meta || {};
    if ((rm.pgT || 0) > (meta.pgT || 0)) { meta.pg = rm.pg; meta.pgT = rm.pgT; }
    if ((rm.lvT || 0) > (meta.lvT || 0)) { lv = Object.assign({}, PROFILES[me].lv, d.lv); meta.lvT = rm.lvT; }
    if ((rm.gT || 0) > (meta.gT || 0)) { meta.gentle = rm.gentle; meta.gT = rm.gT; }
    if ((rm.avT || 0) > (meta.avT || 0) && d.avatar) { save(`egz.${me}.avatar`, d.avatar); meta.avT = rm.avT; }
  }
  async function pull() {
    const who = me, pw = pwOf(who);
    if (!pw) { syncSt = 'off'; return; }
    try {
      const r = await fetch(`/api/sync?p=${who}`, { headers: { 'x-pw': pw }, cache: 'no-store' });
      if (!r.ok) throw 0;
      const d = await r.json();
      if (me !== who) return;
      merge(d);
      save(KEY_LOG, log); save(KEY_LV, lv); save(KEY_BODY, body); save(KEY_META, meta); save(KEY_PROT, prot); save(KEY_TEST, tests);
      if (!PL.int) renderApp();
      push();
    } catch { syncSt = 'err'; paintSync(); }
  }
  function schedulePush() { clearTimeout(pushT); pushT = setTimeout(push, 1200); }
  async function push() {
    const who = me, pw = pwOf(who);
    if (!who || !pw) return;
    syncSt = 'wait'; paintSync();
    try {
      const r = await fetch(`/api/sync?p=${who}`, { method: 'PUT', headers: { 'x-pw': pw, 'Content-Type': 'application/json' }, body: JSON.stringify(bundle()) });
      if (!r.ok) throw 0;
      save(`egz.${who}.synct`, Date.now()); syncSt = 'ok';
    } catch { syncSt = 'err'; }
    paintSync();
  }
  function syncText() {
    const T = t();
    if (!pwOf(me)) return T.cloudNeed;
    if (syncSt === 'wait') return T.cloudWait;
    if (syncSt === 'err') return T.cloudErr;
    const ts = load(`egz.${me}.synct`, 0);
    return ts ? T.cloudOk(new Date(ts).toLocaleString(lang === 'pl' ? 'pl-PL' : 'tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) : T.cloudWait;
  }
  function paintSync() { const el = $('#syncst'); if (el) { el.textContent = syncText(); el.className = 'syncst ' + syncSt; } }
  window.addEventListener('online', () => { if (me) push(); });

  // ---------- level advice ----------
  const dismissed = () => load(`egz.${me}.dism`, []);
  function levelAdvice(slot) {
    const L = SLOTS[slot];
    if (L.length < 2) return null;
    const cur = Math.min(lv[slot] || 0, L.length - 1);
    const ent = Object.keys(log).sort().reverse().map(k => [k, log[k]])
      .filter(([, e]) => e && e.fb && e.slots && e.slots[slot] === cur).slice(0, 2);
    if (ent.length < 2) return null;
    const key = `${slot}:${cur}:${ent[0][0]}`;
    if (dismissed().includes(key)) return null;
    if (ent.every(([, e]) => e.fb === 'e') && cur < L.length - 1) return { slot, to: cur + 1, cur, key };
    if (ent.every(([, e]) => e.fb === 'h') && cur > 0) return { slot, to: cur - 1, cur, key };
    return null;
  }
  function setLevel(slot, i) { lv[slot] = i; meta.lvT = Date.now(); persist(); }

  // ---------- figures ----------
  function mountFigs(root) {
    root.querySelectorAll('.fig[data-ex]:not(.m)').forEach(el => {
      el.classList.add('m');
      const ex = EX[el.dataset.ex];
      window.BSFig.mount(el, ex.anim, ex.sp || 1, null, el.classList.contains('big') ? MUSM[el.dataset.ex] : null);
    });
  }
  const USE_PHOTO = false;
  const figHtml = (id, cls = '', style = '') => USE_PHOTO && PHOTO[id]
    ? `<div class="fig ${cls} ph"><div class="rph"><img src="img/ex/${PHOTO[id]}-0.jpg" alt="" loading="lazy"><img class="b" src="img/ex/${PHOTO[id]}-1.jpg" alt="" loading="lazy"></div></div>`
    : `<div class="fig ${cls}" data-ex="${id}"${style ? ` style="${style}"` : ''}></div>`;
  const ICON = {
    today: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    food: '<svg viewBox="0 0 24 24"><path d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/></svg>',
    train: '<svg viewBox="0 0 24 24"><path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/></svg>',
    prog: '<svg viewBox="0 0 24 24"><path d="M5 20v-7M12 20V5M19 20v-11M3 20h18"/></svg>',
    prof: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>'
  };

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
  let tab = 'today', lastTab = '', psub = 'body';
  const weekDone = () => [0, 1, 2, 3, 4, 5, 6].filter(i => isDone(dateOfIdx(i))).length;

  function renderApp() {
    const p = PROFILES[me], T = t();
    document.body.style.setProperty('--shirt', avBg(getAv(me)));
    $('#who').innerHTML = `${avHtml(me, 'sm')}<span class="hi"><small>${T.hello}</small>${p.name}</span>`;
    $('#who').setAttribute('aria-label', T.changeIcon);
    $('#tabs').innerHTML = [['today', T.tabToday], ['train', T.tabPlan], ['food', T.tabFood], ['prog', T.tabProg]].map(([k, l]) =>
      `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${ICON[k]}<span>${l}</span></button>`).join('');
    $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => { tab = b.dataset.t; window.scrollTo(0, 0); renderApp(); });
    render();
    maybeTour();
  }
  const goTab = k => { tab = k; window.scrollTo(0, 0); renderApp(); };

  function render() {
    const s = streak();
    $('#streak').innerHTML = s ? `🔥 <b>${s}</b>` : '';
    $('#streak').classList.toggle('hidden', !s);
    const v = $('#view');
    if (tab !== lastTab) { v.classList.remove('vin'); void v.offsetWidth; v.classList.add('vin'); lastTab = tab; }
    if (tab === 'prog') return renderProgress();
    if (tab === 'prof') return renderProfile();
    if (tab === 'food') return renderFood();
    if (tab === 'today') return renderToday();
    renderTrain();
  }

  // ---------- dialogs, toast, tour ----------
  function ask(msg, okL, danger) {
    const T = t(), d = $('#dlg');
    d.innerHTML = `<div class="dbox"><p>${esc(msg).replace(/\n/g, '<br>')}</p><div class="row"><button class="btn" id="dlgNo">${T.cancel}</button><button class="btn ${danger ? 'dngf' : 'pri'}" id="dlgOk">${okL || T.ok}</button></div></div>`;
    d.classList.remove('hidden');
    return new Promise(res => {
      const end = v => { d.classList.add('hidden'); d.innerHTML = ''; res(v); };
      $('#dlgOk').onclick = () => end(true); $('#dlgNo').onclick = () => end(false);
      d.onclick = e => { if (e.target === d) end(false); };
    });
  }
  let toastT = null;
  function toast(msg, undo) {
    const el = $('#toast');
    el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button id="toastU">${t().undoT}</button>` : ''}`;
    el.classList.remove('hidden'); el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => { el.classList.remove('show'); el.classList.add('hidden'); }, 4500);
    const u = $('#toastU'); if (u) u.onclick = () => { clearTimeout(toastT); el.classList.add('hidden'); el.classList.remove('show'); undo(); };
  }
  function maybeTour() {
    if (load(`egz.${me}.tour1`, false) || !$('#dlg').classList.contains('hidden')) return;
    const T = t(), d = $('#dlg');
    let i = 0;
    const paint = () => {
      const [h, x] = T.tour[i], last = i === T.tour.length - 1;
      d.innerHTML = `<div class="dbox tour"><div class="tdots">${T.tour.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div><h3>${h}</h3><p>${x}</p><div class="row"><button class="btn pri" id="tourNext">${last ? T.letsGo : T.next2}</button></div></div>`;
      $('#tourNext').onclick = () => { if (last) { save(`egz.${me}.tour1`, true); d.classList.add('hidden'); d.innerHTML = ''; } else { i++; paint(); } };
    };
    d.onclick = null; d.classList.remove('hidden'); paint();
  }

  function weekStrip() {
    const T = t(), wd = weekDone();
    return `<div class="weekcard"><div class="wtop"><b>${T.thisWeek(wd, CFG().target)}</b><div class="wbar"><i style="width:${Math.min(100, wd / CFG().target * 100)}%"></i></div></div><div class="days">` +
      T.days.map((d, i) => `<button class="${i === sel ? 'sel' : ''} ${i === todayIdx() ? 'today' : ''} ${prog()[i] ? '' : 'off'} ${isDone(dateOfIdx(i)) ? 'ok' : ''}" data-i="${i}"><span>${d}</span><i>${isDone(dateOfIdx(i)) ? '✓' : prog()[i] ? '●' : '·'}</i></button>`).join('') +
      `</div></div>`;
  }

  function needMeasure() {
    const lastW = [...body].reverse().find(x => x.waist != null);
    const today = dateKey(new Date());
    if (load(`egz.${me}.mlater`, '') === today) return false;
    return !lastW || (new Date(today) - new Date(lastW.d)) / 864e5 >= 7;
  }
  function nutCard() {
    const T = t(), d = new Date(), i = (d.getDate() + d.getMonth() * 31) % T.nut.length;
    return `<div class="card nut"><b>${T.nutT}</b><p>${esc(T.nut[i])}</p></div>`;
  }
  function bindTrainExtras() {
    const mb = $('#mrem'); if (mb) mb.onclick = () => openBody();
    const ub = $('#view').querySelector('[data-undo]'); if (ub) ub.onclick = () => undoDay(ub.dataset.undo);
    const tl = $('#tlater'); if (tl) tl.onclick = () => { save(`egz.${me}.tlater`, dateKey(new Date())); render(); };
    const tg = $('#tgo'); if (tg) tg.onclick = () => openTest();
    const ml = $('#mlater'); if (ml) ml.onclick = () => { save(`egz.${me}.mlater`, dateKey(new Date())); render(); };
  }

  // ---------- protein + strength tests (Ahmet) ----------
  const isA = () => !!me;
  const protDay = k => prot.filter(x => x.d === k && !x.del);
  const protSum = k => protDay(k).reduce((a, x) => a + x.g, 0);
  const lastW = () => { const w = body.filter(x => x.w != null); return w.length ? w[w.length - 1].w : PROFILES[me].w; };
  const protGoal = () => meta.pg || Math.max(60, Math.round(lastW() * (me === 'beata' ? 1.4 : 1.8) / 5) * 5);
  function addProt(g, n, ex) {
    const e = Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), d: dateKey(new Date()), g, n, ts: Date.now() }, ex || {});
    prot.push(e); persist(); render();
    toast(`+${g} g${n ? ' · ' + n : ''}`, () => { e.del = Date.now(); persist(); render(); });
  }
  // ---- yemek listesi ----
  const FOODS = window.BS_FOODS || [], CATS = window.BS_CATS || {};
  const fById = id => FOODS.find(f => f.id === id);
  const fName = f => f[lang] || f.tr;
  const norm = s => String(s).toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i').replace(/ł/g, 'l');
  const fProt = (f, a, u) => Math.round(a * (u === 'pc' ? f.u.w : 1) * f.p / 100);
  const sub = f => f.u ? t().perUnit(f.u[lang], fProt(f, 1, 'pc')) : t().per100(f.p);
  const amtTxt = (f, a, u) => (u === 'pc' && f && f.u ? `${a} ${f.u[lang]}` : `${a} g`);
  const STARTERS = ['yumurta', 'tavukg', 'ton', 'yogurt', 'skyr', 'twarog', 'sut', 'toz'];
  let foodTab = 'freq', foodQ = '';
  function foodUse() {
    const cnt = {}, cut = Date.now() - 60 * 864e5;
    prot.filter(x => !x.del && x.f && (x.ts || 0) > cut).forEach(x => { cnt[x.f] = (cnt[x.f] || 0) + 1; });
    return cnt;
  }
  function customFoods() {
    const known = new Set(); FOODS.forEach(f => { known.add(norm(f.tr)); known.add(norm(f.pl)); });
    const c = {};
    prot.filter(x => !x.del && !x.f && x.n && !known.has(norm(x.n))).sort((a, b) => (a.ts || 0) - (b.ts || 0)).forEach(x => { c[x.n] = { custom: true, id: 'c:' + x.n, n: x.n, g: x.g }; });
    return Object.values(c);
  }
  function foodItems() {
    const cnt = foodUse(), q = norm(foodQ.trim());
    const all = FOODS.slice(), cu = [];
    let list;
    if (q) list = all.filter(f => norm(f.tr).includes(q) || norm(f.pl).includes(q)).concat(cu.filter(c => norm(c.n).includes(q)));
    else if (foodTab === 'freq') {
      const used = all.filter(f => cnt[f.id]).sort((a, b) => cnt[b.id] - cnt[a.id]);
      const fill = STARTERS.map(fById).filter(f => f && !cnt[f.id]);
      list = used.concat(cu, fill).slice(0, Math.max(8, used.length + cu.length));
    } else if (foodTab === 'all') list = all.slice().sort((a, b) => (cnt[b.id] || 0) - (cnt[a.id] || 0)).concat(cu);
    else list = all.filter(f => f.cat === foodTab).sort((a, b) => (cnt[b.id] || 0) - (cnt[a.id] || 0));
    return list;
  }
  const foodCard = f => f.custom
    ? `<button class="fc" data-fc="${esc(f.id)}"><span class="ft" style="--tc:#6b7280">⭐</span><span class="fx"><b>${esc(f.n)}</b><small>+${f.g} g</small></span></button>`
    : `<button class="fc" data-fid="${f.id}"><span class="ft" style="--tc:${CATS[f.cat].c}">${f.ph ? `<img src="img/food/${f.id}.jpg" alt="" loading="lazy">` : f.ic}</span><span class="fx"><b>${esc(fName(f))}</b><small>${sub(f)}</small></span></button>`;
  function paintFoods() {
    const g = $('#fgrid'); if (!g) return;
    const T = t(), items = foodItems();
    g.innerHTML = items.length ? items.map(foodCard).join('') : `<p class="mut fnone">${T.foodNone}</p>`;
    g.querySelectorAll('[data-fid]').forEach(b => b.onclick = () => openAmt(fById(b.dataset.fid)));
    g.querySelectorAll('[data-fc]').forEach(b => b.onclick = () => { const c = customFoods().find(x => x.id === b.dataset.fc); if (c) addProt(c.g, c.n); });
    document.querySelectorAll('#ftabs button').forEach(b => b.classList.toggle('on', !foodQ.trim() && b.dataset.tab === foodTab));
  }
  function renderFood() {
    const T = t(), k = dateKey(new Date()), sum = protSum(k), goal = protGoal(), pct = Math.min(1, sum / goal), C = 2 * Math.PI * 52, hit = sum >= goal;
    let h = `<div class="card bigprot"><div class="bring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="pbg"/><circle cx="60" cy="60" r="52" class="pfg ${hit ? 'hit' : ''}" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/></svg><div><b>${sum}</b><small>/ ${goal} g</small></div></div>
      <div class="binfo"><h3>${T.protT}</h3><p class="${hit ? 'okt' : ''}">${hit ? T.protHit : T.left(goal - sum)}</p><button class="plink" id="pgoal">${T.protGoalT}: ${goal} g ✏️</button></div></div>`;
    h += `<div class="card"><h3>${T.todayList}</h3>${protDay(k).length ? `<div class="plist">${protDay(k).slice().reverse().map(x => {
      const f = x.f && fById(x.f), nm = f ? fName(f) : x.n;
      return `<div class="pitem"><span class="pn"><b>${nm ? esc(nm) : T.protG}</b>${x.a ? `<small>${esc(amtTxt(f, x.a, x.u))}</small>` : ''}</span><span class="pg">${x.g} g</span><button data-pdel="${x.id}" aria-label="${T.del}">✕</button></div>`;
    }).join('')}</div>` : `<small class="mut">${T.protNone}</small>`}</div>`;
    h += `<div class="sec"><h3>${T.quickT}</h3></div><div class="fsearch"><input id="fq" type="search" placeholder="${T.foodSearch}" value="${esc(foodQ)}" autocomplete="off"></div>
      <div class="ftabs" id="ftabs"><button data-tab="freq">⭐ ${T.foodFreq}</button><button data-tab="all">${T.foodAll}</button>${Object.entries(CATS).map(([id, c]) => `<button data-tab="${id}">${c.ic} ${c[lang]}</button>`).join('')}</div>
      <div class="fgrid" id="fgrid"></div><button class="pf oth foth" id="poth">${T.protOther}</button><p class="hint">${T.foodNote}</p>`;
    h += protHist() + nutCard() + `<p class="hint">${me === 'beata' ? T.protTipG : T.protTip}</p>`;
    $('#view').innerHTML = h;
    paintFoods();
    bindProt();
  }
  function bindProt() {
    const v = $('#view'), T = t();
    v.querySelectorAll('[data-pdel]').forEach(b => b.onclick = () => {
      const e = prot.find(x => x.id === b.dataset.pdel); if (!e) return;
      e.del = Date.now(); persist(); render();
      toast(T.deleted, () => { delete e.del; e.ts = Date.now(); persist(); render(); });
    });
    v.querySelectorAll('#ftabs button').forEach(b => b.onclick = () => { foodTab = b.dataset.tab; foodQ = ''; const q = $('#fq'); if (q) q.value = ''; paintFoods(); });
    const q = $('#fq'); if (q) q.oninput = () => { foodQ = q.value; paintFoods(); };
    const po = $('#poth'); if (po) po.onclick = () => openProt();
    const pg = $('#pgoal'); if (pg) pg.onclick = () => openGoal();
  }
  function openAmt(f) {
    const tt = $('#toast'); clearTimeout(toastT); tt.classList.remove('show'); tt.classList.add('hidden');
    const T = t(), last = prot.filter(x => !x.del && x.f === f.id && x.a).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
    let u = last ? last.u : (f.u ? 'pc' : 'g'), a = last ? last.a : (u === 'pc' ? 1 : f.pr[1] || f.pr[0]);
    if (!f.u) u = 'g';
    sheet.innerHTML = `<div class="amt"><div class="ahead"><span class="ft big" style="--tc:${CATS[f.cat].c}">${f.ph ? `<img src="img/food/${f.id}.jpg" alt="">` : f.ic}</span><div><h2>${esc(fName(f))}</h2><small class="mut">${sub(f)}</small></div></div>
      ${f.u ? `<div class="seg aseg"><button data-u="g">${T.unitG}</button><button data-u="pc">${esc(f.u[lang])} (~${f.u.w} g)</button></div>` : ''}
      <label class="wide ainp"><input id="a_v" type="number" inputmode="decimal" min="0" step="any"><span id="a_u"></span></label>
      <div class="apre" id="a_pre"></div>
      <div class="aout"><small>${T.amtProt}</small><b id="a_o">0 g</b></div>
      <div class="row"><button class="btn" id="ac">${T.cancel}</button><button class="btn pri" id="as">${T.add}</button></div></div>`;
    sheet.classList.remove('hidden');
    const inp = $('#a_v'), calc = () => { const v = parseFloat(String(inp.value).replace(',', '.')) || 0; return { v, g: fProt(f, v, u) }; };
    const paint = () => {
      $('#a_u').textContent = u === 'pc' ? f.u[lang] : 'g';
      sheet.querySelectorAll('[data-u]').forEach(b => b.classList.toggle('on', b.dataset.u === u));
      const pre = u === 'pc' ? [0.5, 1, 2, 3, 4] : f.pr;
      $('#a_pre').innerHTML = pre.map(x => `<button data-pa="${x}" class="${+inp.value === x ? 'on' : ''}">${u === 'pc' ? x + ' ' + esc(f.u[lang]) : x + ' g'}</button>`).join('');
      $('#a_pre').querySelectorAll('button').forEach(b => b.onclick = () => { inp.value = b.dataset.pa; paint(); });
      const c = calc(); $('#a_o').textContent = `${c.g} g`;
    };
    inp.value = a; paint();
    inp.oninput = paint;
    sheet.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { if (b.dataset.u === u) return; u = b.dataset.u; inp.value = u === 'pc' ? 1 : (f.pr[1] || f.pr[0]); paint(); });
    $('#ac').onclick = closeSheet;
    $('#as').onclick = () => { const c = calc(); if (!(c.v > 0 && c.g > 0 && c.g <= 400)) return; closeSheet(); foodQ = ''; addProt(c.g, fName(f), { f: f.id, a: c.v, u }); };
  }

  // ---------- today ----------
  function startDay(i) {
    const run = () => (gentle() ? openCheck(i) : startSession(i));
    if (needMeasure()) openBody(run); else run();
  }
  function markWalk(k) { log[k] = { done: true, walk: true, min: 25, ts: Date.now() }; persist(); render(); }
  async function undoDay(k) {
    const T = t();
    if (!(await ask(`${k}\n${T.undoQ}`, T.del, true))) return;
    const old = log[k]; log[k] = { done: false, del: Date.now() }; persist(); render();
    toast(T.deleted, () => { log[k] = Object.assign({}, old, { ts: Date.now() }); persist(); render(); });
  }
  const strip = (ic, txt, id, btn, x) => `<div class="strip"><span class="si">${ic}</span><b>${txt}</b><button class="btn pri sm" id="${id}">${btn}</button>${x ? `<button class="sx" id="${x}" aria-label="x">✕</button>` : ''}</div>`;
  function renderToday() {
    const T = t(), ti = todayIdx(), D = prog()[ti], k = dateKey(new Date()), done = isDone(k);
    let h = '';
    if (needMeasure()) h += strip('📏', T.mRemT.replace(/^\S+\s/, ''), 'mrem', T.mRemB, 'mlater');
    else if (needTest()) h += strip('💪', T.testRemT, 'tgo', T.testGo, 'tlater');
    const adv = [...new Set(prog().filter(Boolean).flatMap(d => d.slots))].map(levelAdvice).filter(Boolean);
    if (adv.length) h += strip('📈', T.advT, 'advgo', T.see);
    if (D && D.walk) {
      h += `<div class="hero rest sm ${done ? 'done' : ''}" style="--ph:url('${PX(REST_PHOTO)}');--pp:${REST_POS}"><div class="htext"><small>${T.today}</small><h2>${D.title[lang]}</h2><p>${T.walkText}</p></div>
        ${done ? `<div class="donebadge">${T.walkOk} <button class="undo" data-undo="${k}">${T.undo}</button></div>` : `<button class="startbtn" id="walked">${T.walkDone}</button>`}</div>`;
    } else if (D) {
      h += `<div class="hero sm ${done ? 'done' : ''}" style="--ph:url('${PX(DAY_PHOTO[ti])}');--pp:${DAY_POS[ti]}"><div class="htext"><small>${T.today}</small><h2>${D.title[lang]}</h2><div class="chips"><span class="chip">${gentle() ? T.gChipLine : T.chipLine}</span></div></div>
        ${done ? `<div class="donebadge">${T.completed} <button class="undo" data-undo="${k}">${T.undo}</button></div>` : `<button class="startbtn" id="go">▶ ${T.go}</button>`}</div>`;
    } else {
      let n = 1; while (!prog()[(ti + n) % 7] && n < 7) n++;
      const ni = (ti + n) % 7;
      h += `<div class="hero rest sm" style="--ph:url('${PX(REST_PHOTO)}');--pp:${REST_POS}"><div class="htext"><small>${T.today}</small><h2>${T.restTitle}</h2><p>${T.restText}</p><span class="chip">${esc(T.nextTrain(T.daysFull[ni], prog()[ni].title[lang]))}</span></div></div>`;
    }
    const sum = protSum(k), goal = protGoal(), items = [];
    if (me === 'ahmet') items.push({ id: 't_am', ok: load(`egz.${me}.amdone`, '') === k, l: `🌅 ${T.amT}`, s: T.amSub });
    if (D) items.push({ id: 't_tr', ok: done, l: D.walk ? `🚶 ${T.todoWalk}` : `🏋️ ${T.todoTrain}`, s: D.title[lang] });
    items.push({ id: 't_pr', ok: sum >= goal, l: `🥩 ${T.todoProt}`, s: `${sum} / ${goal} g`, bar: Math.min(1, sum / goal) });
    const all = items.every(x => x.ok);
    h += `<div class="card todo"><div class="ctop"><h3>${T.todoT}</h3><small class="mut">${items.filter(x => x.ok).length}/${items.length}</small></div>${all ? `<p class="okt">${T.todoAll}</p>` : ''}` +
      items.map(x => `<button class="trow ${x.ok ? 'ok' : ''}" id="${x.id}"><span class="tck">${x.ok ? '✓' : ''}</span><span class="tx"><b>${x.l}</b><small>${x.s}</small>${x.bar != null ? `<i class="tbar"><i style="width:${Math.round(x.bar * 100)}%"></i></i>` : ''}</span><span class="chev">›</span></button>`).join('') + `</div>`;
    h += weekStrip();
    $('#view').innerHTML = h;
    bindTrainExtras();
    $('#view').querySelectorAll('.days button').forEach(b => b.onclick = () => { sel = +b.dataset.i; goTab('train'); });
    const go = $('#go'); if (go) go.onclick = () => startDay(ti);
    const wb = $('#walked'); if (wb) wb.onclick = () => markWalk(k);
    const ag = $('#advgo'); if (ag) ag.onclick = () => { const a = adv[0]; const di = prog().findIndex(d => d && d.slots.includes(a.slot)); if (di >= 0) sel = di; goTab('train'); };
    $('#t_pr').onclick = () => goTab('food');
    const am = $('#t_am'); if (am) am.onclick = () => startSession('am');
    const tr = $('#t_tr'); if (tr) tr.onclick = () => { if (done || D.walk) { sel = ti; goTab('train'); } else startDay(ti); };
  }
  function openProt() {
    const T = t();
    sheet.innerHTML = `<div><h2>${T.protAddT}</h2><div class="mform"><label><span>${T.protG}</span><input id="p_g" type="number" inputmode="numeric" min="1" max="200"></label>
      <label class="wide"><span>${T.protName}</span><input id="p_n" type="text" maxlength="30"></label></div>
      <div class="row"><button class="btn" id="pc">${T.cancel}</button><button class="btn pri" id="ps">${T.save}</button></div></div>`;
    sheet.classList.remove('hidden');
    $('#pc').onclick = closeSheet;
    $('#ps').onclick = () => { const g = Math.round(parseFloat(String($('#p_g').value).replace(',', '.'))); if (!(g > 0 && g <= 200)) return; const n = $('#p_n').value.trim(); closeSheet(); addProt(g, n); };
  }
  function openGoal() {
    const T = t();
    sheet.innerHTML = `<div><h2>${T.protGoalT}</h2><div class="mform"><label class="wide"><span>${T.protGoalL}</span><input id="p_goal" type="number" inputmode="numeric" min="40" max="300" value="${protGoal()}"></label></div>
      <p class="mut">${me === 'beata' ? T.protTipG : T.protTip}</p><div class="row"><button class="btn" id="pc">${T.cancel}</button><button class="btn pri" id="ps">${T.save}</button></div></div>`;
    sheet.classList.remove('hidden');
    $('#pc').onclick = closeSheet;
    $('#ps').onclick = () => { const g = Math.round(+$('#p_goal').value); if (!(g >= 40 && g <= 300)) return; meta.pg = g; meta.pgT = Date.now(); persist(); closeSheet(); render(); };
  }
  function protHist() {
    const T = t(), goal = protGoal(), days = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push([d, protSum(dateKey(d))]); }
    const mx = Math.max(goal, ...days.map(x => x[1]));
    return `<div class="card"><h3>${T.protHist}</h3><div class="pbars">${days.map(([d, v]) => `<div class="pb"><small>${v || ''}</small><i class="${v >= goal ? 'ok' : v ? '' : 'z'}" style="height:${Math.max(3, Math.round(v / mx * 70))}px"></i><small>${T.days[(d.getDay() + 6) % 7]}</small></div>`).join('')}</div><small class="mut">${T.protOf}: ${goal} g</small></div>`;
  }
  const needTest = () => {
    if (!isA()) return false;
    if (load(`egz.${me}.tlater`, '') === dateKey(new Date())) return false;
    const D = prog()[todayIdx()]; if (D && !D.walk) return false;
    const l = tests[tests.length - 1];
    return !l || (new Date(dateKey(new Date())) - new Date(l.d)) / 864e5 >= 28;
  };
  const tst = () => (me === 'beata' ? [['chair', 'tChair'], ['wall', 'tWall']] : [['push', 'tPush'], ['plank', 'tPlank'], ['squat', 'tSquat']]);
  function testCard() {
    const T = t(), l = tests[tests.length - 1], f = tests[0];
    let h = `<div class="card"><div class="ctop"><h3>${T.testT}</h3><button class="btn pri sm" id="addt">${T.testGo}</button></div>`;
    if (!l) return h + `<small class="mut">${me === 'beata' ? T.testNoneG : T.testNone}</small></div>`;
    h += `<div class="mvals tst">` + tst().map(([k, lab]) => {
      const dl = tests.length > 1 && l[k] != null && f[k] != null ? l[k] - f[k] : null;
      return `<div class="mchip"><small>${T['s' + lab.slice(1)]}</small><b>${l[k] != null ? l[k] : '–'}</b><span class="${dl == null || dl === 0 ? '' : dl > 0 ? 'good' : 'bad'}">${dl == null ? '&nbsp;' : (dl > 0 ? '+' : '') + dl}</span></div>`;
    }).join('') + `</div><small class="mut">${l.d}</small></div>`;
    return h;
  }
  function openTest() {
    const T = t(), l = tests[tests.length - 1] || {};
    sheet.innerHTML = `<div><h2>${T.testT}</h2><p class="mut">${me === 'beata' ? T.testHowG : T.testHow}</p><div class="mform">` +
      tst().map(([k, lab]) => `<label class="wide"><span>${T[lab]}</span><input id="t_${k}" type="number" inputmode="numeric" min="0" max="999" value="${l[k] != null ? l[k] : ''}"></label>`).join('') +
      `</div><div class="row"><button class="btn" id="tc">${T.cancel}</button><button class="btn pri" id="ts">${T.save}</button></div></div>`;
    sheet.classList.remove('hidden');
    $('#tc').onclick = closeSheet;
    $('#ts').onclick = () => {
      const e = { d: dateKey(new Date()) };
      tst().forEach(([k]) => { const v = Math.round(parseFloat($('#t_' + k).value)); if (v >= 0 && v < 1000 && $('#t_' + k).value !== '') e[k] = v; });
      if (Object.keys(e).length < 2) return;
      tests = tests.filter(x => x.d !== e.d).concat(e).sort((a, b) => a.d.localeCompare(b.d));
      persist(); closeSheet(); if (tab === 'prog') renderProgress(); else render();
    };
  }

  function renderTrain() {
    const T = t(), D = prog()[sel];
    let h = weekStrip();
    if (D && D.walk) {
      const label0 = sel === todayIdx() ? T.today : T.daysFull[sel].toUpperCase(), wd0 = isDone(dateOfIdx(sel));
      h += `<div class="hero rest ${wd0 ? 'done' : ''}" style="--ph:url('${PX(REST_PHOTO)}');--pp:${REST_POS}"><div class="htext"><small>${label0}</small><h2>${D.title[lang]}</h2><p>${T.walkText}</p></div>
        ${wd0 ? `<div class="donebadge">${T.walkOk} <button class="undo" data-undo="${dateOfIdx(sel)}">${T.undo}</button></div>` : sel <= todayIdx() ? `<button class="startbtn" id="walked">${T.walkDone}</button>` : ''}</div>`;
      h += `<div class="sec"><h3>${T.howTo}</h3></div><button class="excard" data-ex="walk">${figHtml('walk', 'sm')}<div class="exinfo"><b>${EX.walk.n[lang]}</b><small>20-30 min</small></div><span class="chev">›</span></button>`;
      h += `<div class="advice down"><b>${T.gTitle}</b><p>${T.safeLine}</p></div>`;
      $('#view').innerHTML = h; mountFigs($('#view')); bindTrainExtras();
      $('#view').querySelectorAll('.days button').forEach(b => b.onclick = () => { sel = +b.dataset.i; render(); });
      $('#view').querySelector('[data-ex=walk]').onclick = () => openExercise('walk');
      const wb = $('#walked'); if (wb) wb.onclick = () => markWalk(dateOfIdx(sel));
      return;
    }
    if (D) {
      [...new Set(D.slots)].map(levelAdvice).filter(Boolean).forEach(a => {
        const L = SLOTS[a.slot], up = a.to > a.cur;
        h += `<div class="advice ${up ? 'up' : 'down'}"><b>${up ? T.upTitle : T.downTitle}</b><p>${esc((up ? T.upText : T.downText)(EX[L[a.cur]].n[lang], EX[L[a.to]].n[lang]))}</p>
          <div class="row"><button class="btn" data-later="${a.key}">${T.later}</button><button class="btn pri" data-apply="${a.slot}" data-to="${a.to}">${T.apply}</button></div></div>`;
      });
    }
    const label = sel === todayIdx() ? T.today : T.daysFull[sel].toUpperCase();
    if (!D) {
      let n = 1; while (!prog()[(sel + n) % 7] && n < 7) n++;
      const ni = (sel + n) % 7;
      h += `<div class="hero rest" style="--ph:url('${PX(REST_PHOTO)}');--pp:${REST_POS}"><div class="htext"><small>${label}</small><h2>${T.restTitle}</h2><p>${T.restText}</p>
        <span class="chip">${esc(T.nextTrain(T.daysFull[ni], prog()[ni].title[lang]))}</span></div></div>`;
    } else {
      const done = isDone(dateOfIdx(sel));
      h += `<div class="hero ${done ? 'done' : ''}" style="--ph:url('${PX(DAY_PHOTO[sel])}');--pp:${DAY_POS[sel]}"><div class="htext"><small>${label}</small><h2>${D.title[lang]}</h2>
        <div class="chips"><span class="chip">${gentle() ? T.gChipLine : T.chipLine}</span></div></div>
        ${done ? `<div class="donebadge">${T.completed} <button class="undo" data-undo="${dateOfIdx(sel)}">${T.undo}</button></div>` : ''}
        <button class="startbtn" id="go">▶ ${T.go}</button></div>`;
      h += `<div class="sec"><h3>${T.moves}</h3><small>${gentle() ? T.gSummary : T.summary}</small></div>`;
      D.slots.forEach((slot, k) => {
        const id = exOf(slot), n = SLOTS[slot].length, l = Math.min(lv[slot] || 0, n - 1);
        h += `<button class="excard" data-slot="${slot}"><span class="num">${k + 1}</span>${figHtml(id, 'sm')}<div class="exinfo"><b>${esc(EX[id].n[lang])}</b>` +
          `<small>${CFG().work} s × ${CFG().rounds}</small>` +
          (n > 1 ? `<span class="lvdots">${SLOTS[slot].map((_, j) => `<i class="${j <= l ? 'on' : ''}"></i>`).join('')}</span>` : '') +
          `</div><span class="chev">›</span></button>`;
      });
      h += `<p class="hint">${T.tapTip} ${gentle() ? T.gExtra : T.extra}. ${gentle() ? T.safeLine : T.safety}</p>`;
    }
    $('#view').innerHTML = h;
    bindTrainExtras();
    mountFigs($('#view'));
    $('#view').querySelectorAll('.days button').forEach(b => b.onclick = () => { sel = +b.dataset.i; render(); });
    $('#view').querySelectorAll('.excard').forEach(b => b.onclick = () => openExercise(b.dataset.slot));
    const go = $('#go'); if (go) go.onclick = () => startDay(sel);
    $('#view').querySelectorAll('[data-apply]').forEach(b => b.onclick = () => { setLevel(b.dataset.apply, +b.dataset.to); render(); });
    $('#view').querySelectorAll('[data-later]').forEach(b => b.onclick = () => { save(`egz.${me}.dism`, [...dismissed(), b.dataset.later].slice(-50)); render(); });
  }

  function renderProgress() {
    const T = t();
    const total = Object.values(log).filter(x => x && x.done).length;
    const stats = [['🏋️', total, T.stTotal], ['🔥', streak(), T.stStreak], ['📅', `${weekDone()}/${CFG().target}`, T.stWeek], ['⏱', Object.values(log).reduce((a, x) => a + (x && x.done ? (x.min || 20) : 0), 0), T.stMin]];
    const cells = [];
    const t0 = new Date(), startD = new Date(t0); startD.setDate(t0.getDate() - todayIdx() - 7 * 5);
    for (let i = 0; i < 42; i++) {
      const d = new Date(startD); d.setDate(startD.getDate() + i);
      const k = dateKey(d);
      cells.push(`<div class="${isDone(k) ? 'ok' : ''} ${k === dateKey(t0) ? 'now' : ''}" ${isDone(k) ? `data-k="${k}"` : ''}>${d.getDate()}</div>`);
    }
    let h = `<div class="seg">${[['body', T.subBody], ['power', T.subPower], ['hist', T.subHist]].map(([k, l]) => `<button data-sub="${k}" class="${psub === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    if (psub === 'body') h += bodyCard();
    else if (psub === 'power') {
      const lvSlots = gentle() ? [] : ['push', 'squat', 'bridge', 'core'];
      h += testCard() + (lvSlots.length ? `<div class="card"><h3>${T.levels}</h3>` : '');
      lvSlots.forEach(slot => {
        const L = SLOTS[slot], l = Math.min(lv[slot] || 0, L.length - 1);
        h += `<button class="lvrow" data-slot="${slot}">${figHtml(L[l], 'xs')}<span><b>${esc(EX[L[l]].n[lang])}</b><small>${T.level} ${l + 1}/${L.length}</small></span><span class="lvdots">${L.map((_, j) => `<i class="${j <= l ? 'on' : ''}"></i>`).join('')}</span></button>`;
      });
      h += lvSlots.length ? `</div>` : '';
    } else {
      h += `<div class="stats">${stats.map(([e, v, l]) => `<div class="stat"><span>${e}</span><b>${v}</b><small>${l}</small></div>`).join('')}</div>
      <div class="card"><h3>${T.last6}</h3><div class="hist">${T.days.map(d => `<div class="hd">${d}</div>`).join('')}${cells.join('')}</div><small class="mut">${T.legend}</small></div>`;
    }
    $('#view').innerHTML = h;
    mountFigs($('#view'));
    $('#view').querySelectorAll('[data-sub]').forEach(b => b.onclick = () => { psub = b.dataset.sub; renderProgress(); });
    $('#view').querySelectorAll('.hist [data-k]').forEach(c => c.onclick = () => undoDay(c.dataset.k));
    $('#view').querySelectorAll('.lvrow').forEach(b => b.onclick = () => openExercise(b.dataset.slot));
    if (bodyM === 'arm') bodyM = 'w';
    $('#view').querySelectorAll('.mchip').forEach(b => b.onclick = () => { bodyM = b.dataset.m; renderProgress(); });
    const am = $('#addm'); if (am) am.onclick = () => openBody();
    const at = $('#addt'); if (at) at.onclick = openTest;
  }

  const MET = [['w', 'mW', 'kg'], ['waist', 'mWaist', 'cm']];
  const fmt = v => (Math.round(v * 10) / 10).toLocaleString(lang === 'pl' ? 'pl-PL' : 'tr-TR');
  function bodyCard() {
    const T = t();
    let h = `<div class="card"><div class="ctop"><h3>${T.bodyT}</h3><button class="btn pri sm" id="addm">${T.addM}</button></div><div class="mvals">`;
    MET.forEach(([k, lab, u]) => {
      const pts = body.filter(x => x[k] != null);
      const last = pts[pts.length - 1], first = pts[0];
      const dlt = last && first && pts.length > 1 ? last[k] - first[k] : null;
      h += `<button class="mchip ${bodyM === k ? 'on' : ''}" data-m="${k}"><small>${T[lab]}</small><b>${last ? fmt(last[k]) : '–'}<i>${last ? u : ''}</i></b>` +
        `<span class="${dlt == null || dlt === 0 ? '' : (dlt > 0) === (k === 'arm') ? 'good' : 'bad'}">${dlt == null ? '&nbsp;' : (dlt > 0 ? '+' : '') + fmt(dlt)}</span></button>`;
    });
    h += `</div>${chart(bodyM)}<small class="mut">${T.mTip}</small></div>`;
    return h;
  }
  function chart(k) {
    const T = t();
    const pts = body.filter(x => x[k] != null);
    if (pts.length < 2) return `<div class="chart empty">${pts.length ? `<span>${T.need2}</span><small>${fmt(pts[0][k])} · ${pts[0].d.split('-').reverse().join('.')}</small>` : T.noData}</div>`;
    const W = 320, H = 120, P = 14;
    const vs = pts.map(x => x[k]), mn = Math.min(...vs), mx = Math.max(...vs), rg = mx - mn || 1;
    const xy = pts.map((x, i) => [P + i * (W - 2 * P) / (pts.length - 1), H - P - (x[k] - mn) / rg * (H - 2 * P)]);
    const line = xy.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
    const area = `${P},${H - P} ${line} ${W - P},${H - P}`;
    return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9f1c" stop-opacity=".45"/><stop offset="1" stop-color="#ff9f1c" stop-opacity="0"/></linearGradient></defs>` +
      `<polygon points="${area}" fill="url(#cg)"/><polyline points="${line}" fill="none" stroke="#ff9f1c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` +
      xy.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#fff"/>`).join('') +
      `<text x="${P}" y="11" class="cl">${fmt(mx)}</text><text x="${P}" y="${H - 2}" class="cl">${fmt(mn)}</text><text x="${W - P}" y="${H - 2}" class="cl" text-anchor="end">${pts[pts.length - 1].d.slice(5).split('-').reverse().join('.')}</text></svg>`;
  }
  function openBody(after) {
    const T = t(), last = body[body.length - 1] || {};
    sheet.innerHTML = `<div><h2>${after ? T.preM : T.bodyT}</h2><p class="mut">${T.mTip}</p><div class="mform">` +
      MET.map(([k, lab, u]) => `<label><span>${T[lab]} (${u})</span><input id="m_${k}" type="number" inputmode="decimal" step="0.1" min="0" value="${last[k] != null ? last[k] : ''}"></label>`).join('') +
      `</div><div class="row"><button class="btn" id="mc">${after ? T.skip : T.cancel}</button><button class="btn pri" id="ms">${T.save}</button></div></div>`;
    sheet.classList.remove('hidden');
    $('#mc').onclick = () => { closeSheet(); if (after) { save(`egz.${me}.mlater`, dateKey(new Date())); after(); } };
    $('#ms').onclick = () => {
      const e = { d: dateKey(new Date()) };
      MET.forEach(([k]) => { const v = parseFloat(String($('#m_' + k).value).replace(',', '.')); if (v > 0 && v < 500) e[k] = v; });
      if (Object.keys(e).length < 2) return;
      body = body.filter(x => x.d !== e.d).concat(e).sort((a, b) => a.d.localeCompare(b.d));
      persist(); closeSheet();
      if (after) { render(); after(); } else if (tab === 'prog') renderProgress(); else render();
    };
  }

  function renderProfile() {
    const T = t(), p = PROFILES[me];
    $('#view').innerHTML = `<div class="card pcard"><button id="bigav" class="bigav">${avHtml(me)}<span class="pen">✏️</span></button><h2>${p.name}</h2><small class="mut">${p.h} cm${body.length && body[body.length - 1].w ? ` · ${fmt(body[body.length - 1].w)} kg` : ''} · ${gentle() ? T.gPlan : T.weekPlan}</small></div>
      <div class="card"><div class="setrow"><span>🌐 ${T.language}</span>${langPill()}</div>
      <div class="setrow"><span>🔊 ${T.soundL}</span><button id="sndt" class="toggle ${sound ? 'on' : ''}"><i></i></button></div></div>
      ${me === 'beata' ? `<div class="card"><div class="setrow"><span>${T.gTitle}</span><button id="gt" class="toggle ${gentle() ? 'on' : ''}"><i></i></button></div><small class="mut">${gentle() ? T.gOn : ''}</small></div>` : ''}
      <div class="card"><h3>${T.remT}</h3><p class="mut sm">${gentle() ? T.gRem : T.remText}</p><div class="remrow"><input id="remt" type="time" value="${load('egz.rem.time', '18:00')}"><button class="btn pri" id="rema">${T.remBtn}</button></div></div>
      <div class="card"><h3>${T.cloudT}</h3><div class="remrow"><span id="syncst" class="syncst ${syncSt}">${syncText()}</span>${pwOf(me) ? `<button class="btn sm" id="syncn">${T.syncNow}</button>` : ''}</div></div>
      <button class="btn dng wide" id="lo">${T.logoutL}</button><p class="credit">Photos: Pexels</p>`;
    $('#bigav').onclick = () => openAvatar(me, renderApp);
    $('#sndt').onclick = () => { sound = !sound; save('egz.sound.v1', sound); renderProfile(); };
    $('#rema').onclick = () => { const v = $('#remt').value || '18:00'; save('egz.rem.time', v); const u = `/api/ics?t=${encodeURIComponent(v)}&l=${lang}${gentle() ? '&g=1' : ''}`; const w = window.open(u, '_blank'); if (!w) location.href = u; };
    const sn = $('#syncn'); if (sn) sn.onclick = push;
    const gt = $('#gt'); if (gt) gt.onclick = async () => { if (gentle() && !(await ask(T.gOffQ, T.ok))) return; meta.gentle = !gentle(); meta.gT = Date.now(); persist(); renderProfile(); };
    $('#lo').onclick = () => { try { localStorage.removeItem(KEY_SESSION); } catch {} tab = 'today'; showLogin(); };
  }

  // ---------- sheets ----------
  const sheet = $('#sheet');
  function closeSheet() { sheet.classList.add('hidden'); sheet.innerHTML = ''; }
  sheet.onclick = e => { if (e.target === sheet) closeSheet(); };

  function openExercise(slot) {
    if (slot === 'walk') SLOTS.walk = ['walk'];
    const T = t();
    const paint = () => {
      const id = exOf(slot), ex = EX[id], L = SLOTS[slot];
      let h = `<div><div class="figbig">${figHtml(id, 'big')}</div><h2>${esc(ex.n[lang])}</h2>${musChips(id)}
        <h4>${T.howTo}</h4><ol class="tips">${ex.tip[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
      if (L.length > 1) {
        h += `<h4>${T.chooseLevel}</h4><div class="levels">` + L.map((eid, i) =>
          `<button class="lvl ${eid === id ? 'on' : ''}" data-i="${i}">${figHtml(eid, 'xs')}<span><small>${T.level} ${i + 1}</small><b>${esc(EX[eid].n[lang])}</b></span></button>`).join('') + `</div>`;
      }
      h += `<div class="row"><button class="btn" id="exc">${T.close}</button></div></div>`;
      sheet.innerHTML = h;
      mountFigs(sheet);
      sheet.querySelectorAll('.lvl').forEach(b => b.onclick = () => { setLevel(slot, +b.dataset.i); paint(); render(); });
      $('#exc').onclick = closeSheet;
    };
    paint(); sheet.classList.remove('hidden');
  }

  function openCheck(dayIdx) {
    const T = t(), ans = [null, null, null];
    let ate = false;
    const paint = () => {
      const red = ans.slice(0, 2).some(x => x === true), fever = ans[2] === true, all = ans.every(x => x !== null);
      sheet.innerHTML = `<div><h2>${T.chkT}</h2>` + T.chk.map((q, i) => `<div class="chk"><span>${q}</span><div class="yn"><button data-q="${i}" data-v="1" class="${ans[i] === true ? 'on bad' : ''}">${T.yes}</button><button data-q="${i}" data-v="0" class="${ans[i] === false ? 'on' : ''}">${T.no}</button></div></div>`).join('') +
        `<label class="chk food"><input type="checkbox" id="ate" ${ate ? 'checked' : ''}><span>${T.chkFood}</span></label>` +
        (fever ? `<div class="warnbox">${T.chkFever}</div>` : '') + (red || fever ? `<div class="warnbox">${T.chkStop}</div>` : '') +
        (all && !red && !fever && !ate ? `<div class="infobox">${T.chkEat}</div>` : '') +
        `<div class="row"><button class="btn" id="chc">${T.close}</button><button class="btn pri" id="chg" ${all && !red && !fever ? '' : 'disabled'}>${T.chkGo}</button></div></div>`;
      sheet.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { ans[+b.dataset.q] = b.dataset.v === '1'; paint(); });
      $('#ate').onchange = e => { ate = e.target.checked; paint(); };
      $('#chc').onclick = closeSheet;
      $('#chg').onclick = () => { closeSheet(); startSession(dayIdx); };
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
    sheet.querySelectorAll('.pick').forEach(b => b.onclick = () => { save(`egz.${id}.avatar`, b.dataset.e); if (id === me) { meta.avT = Date.now(); persist(); } closeSheet(); after && after(); });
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

  const AM_IDS = ['catcow', 'pelvtilt', 'hipflex', 'chestopen', 'wallangel', 'childpose'];
  function buildSteps(dayIdx) {
    if (dayIdx === 'am') return [{ ph: 'prep', sec: 5, nx: AM_IDS[0] }, ...AM_IDS.map(id => ({ ph: 'warm', id, sec: 50, label: t().amT }))];
    const ids = prog()[dayIdx].slots.map(exOf), C = CFG(), g = gentle();
    const s = g ? [{ ph: 'prep', sec: 5, nx: 'walk' }, { ph: 'warm', id: 'walk', sec: 75 }, { ph: 'warm', id: 'hipsway', sec: 45 }]
      : [{ ph: 'prep', sec: 5, nx: 'march' }, { ph: 'warm', id: 'march', sec: 60 }, { ph: 'warm', id: 'jacks', sec: 60 }];
    for (let r = 1; r <= C.rounds; r++) {
      ids.forEach((id, j) => {
        s.push({ ph: 'work', id, sec: C.work, r });
        const last = r === C.rounds && j === ids.length - 1;
        if (!last) s.push({ ph: 'rest', sec: C.rest, r: j === ids.length - 1 ? r + 1 : r, nx: ids[(j + 1) % ids.length] });
      });
    }
    if (g) { const L = lang === 'pl' ? 'Spokojne zakończenie' : 'Yavaş bitiş'; s.push({ ph: 'cool', id: 'armopen', sec: 60, label: L }, { ph: 'cool', id: 'sway', sec: 45, label: L }); }
    else s.push({ ph: 'cool', id: 'fold', sec: 60 }, { ph: 'cool', id: 'breath', sec: 60 });
    return s;
  }

  const figClock = () => (PL.paused ? PL.figBase : PL.figBase + (performance.now() - PL.figAt));

  function startSession(dayIdx) {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume && actx.resume(); } catch {}
    keepAwake();
    PL.steps = buildSteps(dayIdx); PL.day = dayIdx; PL.paused = false; PL.t0 = Date.now(); PL.pauseMs = 0;
    PL.total = PL.steps.reduce((a, s) => a + s.sec, 0);
    $('#pSafe').textContent = gentle() ? t().safeLine : '';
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
    const phase = s.label ? s.label : s.ph === 'prep' ? T.prep : s.ph === 'warm' ? T.warm : s.ph === 'cool' ? T.cool : T.round(s.r, CFG().rounds);
    $('#pPhase').textContent = phase;
    $('#pName').textContent = s.id ? EX[s.id].n[lang] : (s.ph === 'rest' ? T.rest : T.prep);
    $('#pSub').textContent = s.id ? EX[s.id].tip[lang].join(' ') : `${T.next}: ${EX[showId].n[lang]}`;
    let nextTxt = '';
    if (s.id) { const n = PL.steps.slice(i + 1).find(x => x.id); if (n) nextTxt = `${T.next}: ${EX[n.id].n[lang]}`; }
    $('#pNext').textContent = nextTxt;
    PL.figBase = 0; PL.figAt = performance.now();
    PL.showId = showId; PL.rest = s.ph === 'rest'; paintFig();
    $('#pMus').innerHTML = PL.rest ? '' : musChips(showId);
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
    if (s) { const ms = PL.paused ? PL.rem : Math.max(0, PL.end - Date.now()); $('#pRing').style.strokeDashoffset = (339.3 * (1 - ms / (s.sec * 1000))).toFixed(1); }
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
      PL.paused = false; PL.end = Date.now() + PL.rem; PL.figAt = performance.now(); PL.pauseMs += Date.now() - PL.pauseAt;
      $('#pPlay').textContent = '⏸'; keepAwake(); $('#player').classList.remove('paused');
    } else {
      PL.paused = true; PL.pauseAt = Date.now(); PL.rem = Math.max(0, PL.end - Date.now()); PL.figBase = figClock();
      $('#pPlay').textContent = '▶'; $('#player').classList.add('paused');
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
    const tk = dateKey(new Date());
    if (PL.day === 'am') {
      const okA = (Date.now() - PL.t0 - PL.pauseMs) / 1000 >= PL.total * 0.6;
      if (okA) save(`egz.${me}.amdone`, tk);
      $('#pFb').classList.add('hidden'); $('#pFbQ').textContent = '';
      beep(990, 200); setTimeout(() => beep(1320, 350), 220); say(T.sayDone);
      $('#player').className = 'player fin';
      $('#pFinT').textContent = okA ? T.amDone : '⏭'; $('#pFinX').textContent = ''; $('#pFinB').textContent = T.close;
      try { wake && wake.release(); } catch {} wake = null;
      render(); return;
    }
    const slots = {}; prog()[PL.day].slots.forEach(s => slots[s] = Math.min(lv[s] || 0, SLOTS[s].length - 1));
    const real = (Date.now() - PL.t0 - PL.pauseMs) / 1000, ok = real >= PL.total * 0.6;
    $('#pFb').classList.toggle('hidden', !ok);
    if (ok) { log[tk] = { done: true, day: PL.day, slots, min: Math.round(PL.total / 60), ts: Date.now() }; persist(); }
    $('#pFbQ').textContent = ok ? T.fbQ : T.notSaved;
    $('#pFb').innerHTML = ['h', 'g', 'e'].map(f => `<button data-f="${f}">${T.fb[f]}</button>`).join('');
    $('#pFb').querySelectorAll('button').forEach(b => b.onclick = () => {
      log[tk].fb = b.dataset.f; persist();
      $('#pFb').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      $('#pFbQ').textContent = T.fbThanks;
    });
    beep(990, 200); setTimeout(() => beep(1320, 350), 220);
    say(T.sayDone);
    $('#player').className = 'player fin';
    const nMv = new Set(PL.steps.filter(x => x.ph === 'work').map(x => x.id)).size, pl = protGoal() - protSum(tk);
    $('#pFinT').textContent = ok ? T.finTitle : '⏭';
    $('#pFinX').innerHTML = !ok ? '' : `<b>${T.finSum(Math.round(PL.total / 60), nMv)}</b><br><span class="mut">${pl > 0 ? T.finProt(pl) : T.finProtOk}</span>`;
    $('#pFinB').textContent = T.close;
    try { wake && wake.release(); } catch {} wake = null;
    render();
  }

  $('#pPlay').onclick = togglePause;
  $('#pPrev').onclick = () => {
    if (PL.i >= PL.steps.length) return;
    if (PL.paused) PL.pauseMs += Date.now() - PL.pauseAt; PL.paused = false; $('#pPlay').textContent = '⏸';
    const cur = PL.steps[PL.i], el = cur.sec * 1000 - (PL.end - Date.now());
    let j = PL.i;
    if (el < 3000 || cur.ph === 'rest') { j = PL.i - 1; while (j > 0 && PL.steps[j].ph === 'rest') j--; }
    go(Math.max(0, j));
  };
  $('#pSkip').onclick = () => { if (PL.i < PL.steps.length) { if (PL.paused) PL.pauseMs += Date.now() - PL.pauseAt; PL.paused = false; $('#pPlay').textContent = '⏸'; go(PL.i + 1); } };
  $('#pX').onclick = async () => { if (!PL.paused) togglePause(); if (await ask(t().quit, t().yesStop, true)) stopPlayer(); else togglePause(); };
  $('#pSnd').onclick = () => { sound = !sound; save('egz.sound.v1', sound); $('#pSnd').textContent = sound ? '🔊' : '🔇'; if (!sound) try { speechSynthesis.cancel(); } catch {} };
  $('#pFinB').onclick = stopPlayer;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (PL.int && !PL.paused) { keepAwake(); tick(); }
    else if (me && !PL.int) render();
  });

  // ---------- login ----------
  let qInt = null;
  function showLogin() {
    const T = t();
    closeSheet();
    me = null;
    $('#app').classList.add('hidden');
    const L = $('#login');
    L.classList.remove('hidden');
    L.innerHTML = `<div class="photos">${['/api/bg', ...LOGIN_PHOTOS.slice(0, 3).map(id => PX(id, 1000))].map((u, i) => `<i style="background-image:url('${u}');animation-delay:${i * 6}s"></i>`).join('')}</div><div class="shade"></div><div class="logintop">${langPill()}</div>
      <div class="brand"><span class="logo">💪</span><h1>BE <b>STRONGER</b></h1></div>
      <p class="quote" id="quote"></p>
      <p class="sub">${editMode ? T.pickEdit : T.pickProfile}</p><div class="profiles">` +
      Object.entries(PROFILES).map(([id, p]) => `<button class="prof ${editMode ? 'ed' : ''}" data-id="${id}">${avHtml(id)}<b>${p.name}</b>${editMode ? '<i class="pen">✏️</i>' : ''}</button>`).join('') +
      `</div><button class="link" id="mng">${editMode ? T.done : T.editProfiles}</button><form id="pw" class="pw hidden" autocomplete="off"><label id="pwl"></label><input id="pwi" type="password" inputmode="text" autocomplete="off" autocapitalize="off" placeholder="${T.pwPh}"><div id="pwe" class="err"></div><div class="row"><button type="button" class="btn" id="pwc">${T.back}</button><button class="btn pri" type="submit">${T.login}</button></div></form>`;
    mountFigs(L);
    let qi = Math.floor(Math.random() * T.quotes.length);
    const q = $('#quote');
    const showQ = () => { q.classList.remove('in'); setTimeout(() => { q.textContent = `“${T.quotes[qi++ % T.quotes.length]}”`; q.classList.add('in'); }, 250); };
    clearInterval(qInt); showQ(); qInt = setInterval(() => { if (!document.body.contains(q)) return clearInterval(qInt); showQ(); }, 4500);
    $('#mng').onclick = () => { editMode = !editMode; showLogin(); };
    let pick = null;
    L.querySelectorAll('.prof').forEach(b => b.onclick = () => {
      if (editMode) { openAvatar(b.dataset.id, showLogin); return; }
      pick = b.dataset.id;
      L.querySelectorAll('.prof').forEach(x => x.classList.toggle('sel', x === b));
      $('#pw').classList.remove('hidden');
      $('#pwl').textContent = T.pwFor(PROFILES[pick].name);
      $('#pwe').textContent = ''; $('#pwi').value = ''; $('#pwi').focus();
      setTimeout(() => $('#pw').scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
    });
    $('#pwc').onclick = () => { $('#pw').classList.add('hidden'); L.querySelectorAll('.prof').forEach(x => x.classList.remove('sel')); pick = null; };
    $('#pw').onsubmit = async e => {
      e.preventDefault();
      if (!pick) return;
      let ok = false;
      try { ok = (await sha($('#pwi').value.trim().toLowerCase())) === PROFILES[pick].hash; } catch {}
      if (ok) { clearInterval(qInt); save(`egz.${pick}.pw`, $('#pwi').value.trim().toLowerCase()); save(KEY_SESSION, pick); start(pick); }
      else { $('#pwe').textContent = T.pwWrong; $('#pwi').value = ''; $('#pw').classList.remove('shake'); void $('#pw').offsetWidth; $('#pw').classList.add('shake'); }
    };
  }

  function start(id) {
    me = id;
    KEY_LOG = `egz.${id}.log.v2`;
    KEY_LV = `egz.${id}.lv.v1`;
    log = load(KEY_LOG, {});
    lv = Object.assign({}, PROFILES[id].lv, load(KEY_LV, {}));
    KEY_BODY = `egz.${id}.body.v1`; KEY_META = `egz.${id}.meta.v1`;
    body = load(KEY_BODY, null) || [{ d: dateKey(new Date()), w: PROFILES[id].w, seed: true }];
    meta = load(KEY_META, {});
    KEY_PROT = `egz.${id}.prot.v1`; KEY_TEST = `egz.${id}.test.v1`;
    prot = load(KEY_PROT, []); tests = load(KEY_TEST, []);
    syncSt = 'off';
    sel = todayIdx();
    $('#login').classList.add('hidden');
    $('#app').classList.remove('hidden');
    tab = 'today';
    $('#who').onclick = () => goTab('prof');
    renderApp();
    window.scrollTo(0, 0);
    pull();
  }

  const saved = load(KEY_SESSION, null);
  if (saved && PROFILES[saved]) start(saved); else showLogin();

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
