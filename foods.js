/* Be Stronger - yemek listesi. p = 100 g'da protein (ortalama besin tablosu değerleri).
   u = adet bilgisi [gram, TR ad, PL ad]. ph = true ise img/food/<id>.jpg fotoğrafı vardır. */
(function () {
  const C = {
    et: { tr: 'Et & Balık', pl: 'Mięso i ryby', ic: '🥩', c: '#c2410c' },
    sut: { tr: 'Süt ürünleri', pl: 'Nabiał', ic: '🥛', c: '#2563eb' },
    yum: { tr: 'Yumurta', pl: 'Jajka', ic: '🥚', c: '#ca8a04' },
    bak: { tr: 'Baklagil', pl: 'Strączki', ic: '🫘', c: '#15803d' },
    tah: { tr: 'Ekmek & Tahıl', pl: 'Pieczywo i zboża', ic: '🍞', c: '#a16207' },
    ati: { tr: 'Atıştırmalık', pl: 'Przekąski', ic: '🥜', c: '#9a3412' },
    tak: { tr: 'Takviye', pl: 'Suplementy', ic: '🥤', c: '#7c3aed' }
  };
  // id, kat, emoji, TR, PL, protein/100g, adet [g, TR, PL], hazır gramlar
  const F = [
    ['tavukg', 'et', '🍗', 'Tavuk göğsü', 'Pierś z kurczaka', 31, null, [100, 150, 200]],
    ['tavukb', 'et', '🍗', 'Tavuk but', 'Udko z kurczaka', 26, null, [100, 150, 200]],
    ['hindi', 'et', '🦃', 'Hindi göğsü', 'Pierś z indyka', 29, null, [100, 150, 200]],
    ['dana', 'et', '🥩', 'Dana biftek', 'Wołowina (stek)', 27, null, [100, 150, 200]],
    ['kiyma', 'et', '🥩', 'Dana kıyma', 'Mielona wołowina', 26, null, [100, 150, 200]],
    ['domuz', 'et', '🥓', 'Domuz filetosu', 'Schab', 27, null, [100, 150, 200]],
    ['jambon', 'et', '🥓', 'Hindi jambon', 'Szynka drobiowa', 17, [15, 'dilim', 'plasterek'], [30, 60, 100]],
    ['somon', 'et', '🐟', 'Somon', 'Łosoś', 20, null, [100, 150, 200]],
    ['ton', 'et', '🐟', 'Ton balığı (kutu)', 'Tuńczyk (puszka)', 25, [120, 'kutu', 'puszka'], [60, 120, 150]],
    ['makrel', 'et', '🐟', 'Uskumru', 'Makrela', 19, null, [100, 150, 200]],
    ['morina', 'et', '🐟', 'Morina / beyaz balık', 'Dorsz / biała ryba', 18, null, [100, 150, 200]],
    ['karides', 'et', '🦐', 'Karides', 'Krewetki', 20, null, [100, 150, 200]],
    ['yogurt', 'sut', '🥛', 'Yoğurt (sade)', 'Jogurt naturalny', 4, [150, 'kase', 'miseczka'], [100, 150, 200, 400]],
    ['yunan', 'sut', '🥛', 'Yunan yoğurdu', 'Jogurt grecki', 9, [150, 'kase', 'miseczka'], [100, 150, 200]],
    ['skyr', 'sut', '🥛', 'Skyr', 'Skyr', 11, [150, 'kase', 'miseczka'], [150, 200, 450]],
    ['twarog', 'sut', '🧀', 'Twaróg (lor)', 'Twaróg', 17, [100, 'paket', 'kostka'], [100, 150, 200]],
    ['cottage', 'sut', '🧀', 'Süzme peynir', 'Serek wiejski', 11, [150, 'kase', 'kubek'], [100, 150, 200]],
    ['kefir', 'sut', '🥛', 'Kefir', 'Kefir', 3.4, [200, 'su bardağı', 'szklanka'], [200, 250, 500]],
    ['sut', 'sut', '🥛', 'Süt', 'Mleko', 3.4, [200, 'su bardağı', 'szklanka'], [200, 250, 500]],
    ['beyaz', 'sut', '🧀', 'Beyaz peynir', 'Ser feta', 14, [30, 'dilim', 'plasterek'], [30, 60, 100]],
    ['mozza', 'sut', '🧀', 'Mozzarella', 'Mozzarella', 18, [125, 'top', 'kula'], [50, 100, 125]],
    ['kasar', 'sut', '🧀', 'Kaşar / Gouda', 'Ser żółty (gouda)', 25, [20, 'dilim', 'plasterek'], [20, 40, 60]],
    ['yumurta', 'yum', '🥚', 'Yumurta', 'Jajko', 12.5, [55, 'adet', 'szt.'], [55, 110, 165]],
    ['yakisi', 'yum', '🥚', 'Yumurta akı', 'Białko jaja', 11, [33, 'adet', 'szt.'], [33, 100, 200]],
    ['mercimek', 'bak', '🫘', 'Mercimek (pişmiş)', 'Soczewica (gotowana)', 9, [200, 'kase', 'miska'], [100, 200, 300]],
    ['nohut', 'bak', '🫘', 'Nohut (pişmiş)', 'Ciecierzyca (gotowana)', 9, [200, 'kase', 'miska'], [100, 200, 300]],
    ['fasulye', 'bak', '🫘', 'Kuru fasulye (pişmiş)', 'Fasola (gotowana)', 8, [200, 'kase', 'miska'], [100, 200, 300]],
    ['tofu', 'bak', '🧈', 'Tofu', 'Tofu', 12, null, [100, 150, 200]],
    ['humus', 'bak', '🥣', 'Humus', 'Hummus', 8, [30, 'kaşık', 'łyżka'], [30, 60, 100]],
    ['edamame', 'bak', '🫛', 'Edamame', 'Edamame', 11, null, [80, 100, 150]],
    ['tempeh', 'bak', '🟫', 'Tempeh', 'Tempeh', 19, null, [100, 150]],
    ['ekmek', 'tah', '🍞', 'Tam buğday ekmeği', 'Chleb razowy', 9, [35, 'dilim', 'kromka'], [35, 70, 105]],
    ['yulaf', 'tah', '🥣', 'Yulaf ezmesi (kuru)', 'Płatki owsiane (suche)', 13, [40, 'kase', 'porcja'], [40, 50, 80]],
    ['pirinc', 'tah', '🍚', 'Pirinç (pişmiş)', 'Ryż (gotowany)', 2.7, [200, 'kase', 'miska'], [100, 200, 300]],
    ['makarna', 'tah', '🍝', 'Makarna (pişmiş)', 'Makaron (gotowany)', 5, [200, 'tabak', 'talerz'], [100, 200, 300]],
    ['kinoa', 'tah', '🍚', 'Kinoa (pişmiş)', 'Komosa (gotowana)', 4.4, [180, 'kase', 'miska'], [100, 180, 250]],
    ['fistik', 'ati', '🥜', 'Fıstık ezmesi', 'Masło orzechowe', 25, [16, 'yemek kaşığı', 'łyżka'], [16, 32, 48]],
    ['badem', 'ati', '🌰', 'Badem', 'Migdały', 21, [30, 'avuç', 'garść'], [15, 30, 50]],
    ['ceviz', 'ati', '🌰', 'Ceviz', 'Orzechy włoskie', 15, [30, 'avuç', 'garść'], [15, 30, 50]],
    ['yerfistigi', 'ati', '🥜', 'Yer fıstığı', 'Orzeszki ziemne', 26, [30, 'avuç', 'garść'], [15, 30, 50]],
    ['kabak', 'ati', '🌱', 'Kabak çekirdeği', 'Pestki dyni', 30, [30, 'avuç', 'garść'], [15, 30, 50]],
    ['bar', 'ati', '🍫', 'Protein bar', 'Baton proteinowy', 33, [60, 'adet', 'szt.'], [60, 120]],
    ['toz', 'tak', '🥤', 'Protein tozu', 'Odżywka białkowa', 80, [30, 'ölçek', 'miarka'], [30, 60]],
    ['shake', 'tak', '🥤', 'Hazır protein shake', 'Gotowy shake proteinowy', 10, [330, 'şişe', 'butelka'], [250, 330, 500]]
  ];
  window.BS_CATS = C;
  window.BS_FOODS = F.map(a => ({ id: a[0], cat: a[1], ic: a[2], tr: a[3], pl: a[4], p: a[5], u: a[6] ? { w: a[6][0], tr: a[6][1], pl: a[6][2] } : null, pr: a[7], ph: false }));
})();
