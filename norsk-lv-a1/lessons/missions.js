// «Palīdzi Pellem» un «Apraksti attēlu» (Alinas lūgums 04.12.2026): interaktīvi uzdevumi katrā nodarbībā.
// Aina virs uzdevuma: scene.pic {bg: room|sea|street|kitchen|snow|night|park|cafe, items: [{e, x, y, s, n}]} (x, y — % no augšējā kreisā stūra)
// vai scene.html (tablo, durvis, telefons, recepte, anketa). Norvēģu teksts — <i class="no">…</i> vai *…* (pārbauda ordcheck).
// 1.–6. nodarbība: «Nosauc, ko redzi» (gap, pārbauda automātiski). 7.–24.: «Apraksti attēlu» (free ar kw — padoms, bez vērtējuma).
// Misijas (automātiski): 13 anketa, 19 kuģu tablo, 20 durvju uzraksti, 21 ziņa draugam, 22 noslēpumainā recepte.
(function () {
  const name = (pic, items, h) => ({ type: 'gap', t: '🖼 Nosauc, ko redzi', h: h || 'Uzraksti norvēģu vārdu katram attēlam (bez artikula). Izrunā to skaļi!', scene: { pic }, items });
  const desc = (pic, kw, model, extra) => ({ type: 'free', t: '🖼 Apraksti attēlu', h: 'Uzraksti 2–3 teikumus norvēģiski: kas ir attēlā? ' + (extra || 'Pēc tam spied pogu — redzēsi, kurus vārdus izmantoji, un paraugu.'), scene: { pic }, items: [{ q: 'Tavs apraksts:', kw, model }] });
  const it = (e, x, y, s, n) => ({ e, x, y, s, n });

  window.MISSIONS = {
    1: [name({ bg: 'street', alt: 'Māja, maize, ledus, grāmata, pilsēta', items: [it('🏠', 6, 28, 64, 1), it('🍞', 26, 52, 56, 2), it('🧊', 45, 30, 54, 3), it('📕', 64, 52, 54, 4), it('🏙️', 80, 22, 64, 5)] }, [
      { q: '1 — ___', a: ['hus', 'et hus'], lvq: true, lv: 'māja' }, { q: '2 — ___', a: ['brød', 'et brød'], lvq: true, lv: 'maize' }, { q: '3 — ___', a: ['is', 'en is'], lvq: true, lv: 'ledus' }, { q: '4 — ___', a: ['bok', 'ei bok', 'en bok'], lvq: true, lv: 'grāmata' }, { q: '5 — ___', a: ['by', 'en by'], lvq: true, lv: 'pilsēta' }])],
    2: [name({ bg: 'room', alt: 'Kaķis, cepure, zivs, vīrietis, kurpe, meitene', items: [it('🐈', 5, 48, 56, 1), it('🎩', 20, 14, 50, 2), it('🐟', 36, 52, 50, 3), it('👨', 52, 22, 58, 4), it('👟', 68, 55, 48, 5), it('👧', 84, 24, 58, 6)] }, [
      { q: '1 — ___', a: ['katt', 'en katt'], lvq: true, lv: 'kaķis (īss a!)' }, { q: '2 — ___', a: ['hatt', 'en hatt'], lvq: true, lv: 'cepure' }, { q: '3 — ___', a: ['fisk', 'en fisk'], lvq: true, lv: 'zivs' }, { q: '4 — ___', a: ['mann', 'en mann'], lvq: true, lv: 'vīrietis' }, { q: '5 — ___', a: ['sko', 'en sko'], lvq: true, lv: 'kurpe' }, { q: '6 — ___', a: ['jente', 'ei jente', 'en jente'], lvq: true, lv: 'meitene' }])],
    3: [name({ bg: 'park', alt: 'Aita, siers, sala, akmens, kafija, zeķe', items: [it('🐑', 4, 46, 58, 1), it('🧀', 22, 20, 50, 2), it('🏝️', 38, 40, 60, 3), it('🪨', 56, 56, 48, 4), it('☕', 70, 18, 50, 5), it('🧦', 86, 48, 50, 6)] }, [
      { q: '1 — ___', a: ['sau', 'en sau'], lvq: true, lv: 'aita' }, { q: '2 — ___', a: ['ost', 'en ost'], lvq: true, lv: 'siers' }, { q: '3 — ___', a: ['øy', 'ei øy', 'en øy'], lvq: true, lv: 'sala' }, { q: '4 — ___', a: ['stein', 'en stein'], lvq: true, lv: 'akmens' }, { q: '5 — ___', a: ['kaffe', 'en kaffe'], lvq: true, lv: 'kafija' }, { q: '6 — ___', a: ['sokk', 'en sokk'], lvq: true, lv: 'zeķe' }])],
    4: [name({ bg: 'snow', alt: 'Kaza, karote, gaļa, slēpes, mākonis, skola', items: [it('🐐', 4, 46, 58, 1), it('🥄', 22, 22, 48, 2), it('🥩', 36, 54, 50, 3), it('🎿', 52, 26, 54, 4), it('☁️', 68, 8, 56, 5), it('🏫', 84, 40, 60, 6)] }, [
      { q: '1 — ___', a: ['geit', 'ei geit', 'en geit'], lvq: true, lv: 'kaza (g → [j])' }, { q: '2 — ___', a: ['skje', 'ei skje', 'en skje'], lvq: true, lv: 'karote (skj → [š])' }, { q: '3 — ___', a: ['kjøtt', 'et kjøtt'], lvq: true, lv: 'gaļa (kj → [hj])' }, { q: '4 — ___', a: ['ski', 'en ski'], lvq: true, lv: 'slēpe' }, { q: '5 — ___', a: ['sky', 'ei sky', 'en sky'], lvq: true, lv: 'mākonis' }, { q: '6 — ___', a: ['skole', 'en skole'], lvq: true, lv: 'skola (sk + o → [sk])' }])],
    5: [name({ bg: 'park', alt: 'Putns, bērns, kartīte, galds', items: [it('🐦', 8, 14, 54, 1), it('👶', 30, 40, 58, 2), it('💳', 54, 52, 52, 3), it('🍽️', 76, 40, 58, 4)] }, [
      { q: '1 — ___', a: ['fugl', 'en fugl'], lvq: true, lv: 'putns (g klusē!)' }, { q: '2 — ___', a: ['barn', 'et barn'], lvq: true, lv: 'bērns' }, { q: '3 — ___', a: ['kort', 'et kort'], lvq: true, lv: 'kartīte' }, { q: '4 — ___', a: ['bord', 'et bord'], lvq: true, lv: 'galds (d klusē!)' }])],
    6: [name({ bg: 'street', alt: 'Viesnīca, telefons, students, restorāns', items: [it('🏨', 6, 22, 64, 1), it('📱', 32, 50, 50, 2), it('🧑‍🎓', 54, 30, 60, 3), it('🍝', 78, 50, 56, 4)] }, [
      { q: '1 — ___', a: ['hotell', 'et hotell'], lvq: true, lv: 'viesnīca — uzsvars beigās!' }, { q: '2 — ___', a: ['telefon', 'en telefon'], lvq: true, lv: 'telefons' }, { q: '3 — ___', a: ['student', 'en student'], lvq: true, lv: 'students' }, { q: '4 — ___', a: ['restaurant', 'en restaurant'], lvq: true, lv: 'restorāns' }])],

    7: [desc({ bg: 'street', alt: 'Rīts: vīrietis un sieviete sveicinās', items: [it('🌅', 4, 6, 56), it('👨', 28, 34, 70), it('👋', 46, 30, 44), it('👩', 62, 34, 70)] }, ['God morgen', 'heter', 'Hei'], '*Det er morgen. Mannen sier: «God morgen! Jeg heter Ola.» Dama sier: «Hei! Jeg heter Kari.»*')],
    8: [desc({ bg: 'room', alt: 'Skolotāja un students', items: [it('🧑‍🏫', 12, 26, 76), it('📚', 44, 52, 50), it('🧑‍🎓', 66, 26, 76)] }, ['er', 'lærer', 'student'], '*Hun er lærer. Han er student. De er i Norge.*')],
    9: [desc({ bg: 'room', alt: 'Meitene lasa grāmatu un dzer kafiju, kaķis guļ', items: [it('👧', 10, 26, 74), it('📖', 36, 46, 48), it('☕', 52, 52, 44), it('🐈', 72, 50, 54), it('💤', 84, 30, 36)] }, ['leser', 'drikker', 'sover'], '*Jenta leser ei bok. Hun drikker kaffe. Katten sover.*')],
    10: [desc({ bg: 'kitchen', alt: 'Uz galda: ābols, krūze, grāmata; krēsls, lampa', items: [it('💡', 46, 2, 44), it('🍎', 18, 40, 46), it('☕', 38, 40, 46), it('📕', 58, 40, 46), it('🪑', 78, 38, 64)] }, ['et eple', 'en kopp', 'ei bok', 'en stol'], '*Det er et eple, en kopp og ei bok. Det er en stol og ei lampe også.*', 'Uzmanies ar *en, ei, et*!')],
    11: [desc({ bg: 'sea', alt: 'Saule, jūra, laiva, sala', items: [it('☀️', 6, 4, 58), it('🏝️', 60, 22, 70), it('⛵', 30, 44, 58)] }, ['sola', 'havet', 'båten'], '*Sola skinner. Havet er blått. Båten er liten.*', 'Izmanto noteikto formu: *sola, havet, båten*.')],
    12: [desc({ bg: 'park', alt: 'Trīs kaķi, divi suņi un daudz putnu', items: [it('🐈', 4, 50, 48), it('🐈', 18, 56, 48), it('🐈', 32, 50, 48), it('🐕', 56, 50, 54), it('🐕', 74, 54, 54), it('🐦', 40, 6, 34), it('🐦', 56, 12, 34), it('🐦', 72, 4, 34), it('🐦', 86, 14, 34)] }, ['tre katter', 'to hunder', 'mange fugler'], '*Det er tre katter og to hunder. Det er mange fugler også.*', 'Uzmanies ar daudzskaitli!')],
    13: [desc({ bg: 'room', alt: 'Vecmāmiņa, deviņdesmit gadu, kūka', items: [it('👵', 10, 24, 78), it('🎂', 46, 42, 60), it('t:90', 72, 30, 60)] }, ['år', 'nitti', 'kake'], '*Bestemor er nitti år. Hun har en stor kake.*')],
    14: [desc({ bg: 'kitchen', alt: 'Rīts: vīrietis dzer kafiju, spīd saule', items: [it('🌅', 4, 6, 56), it('🧔', 34, 26, 74), it('☕', 62, 48, 50)] }, ['Om morgenen', 'drikker han', 'I dag'], '*Om morgenen drikker han kaffe. I dag skinner sola.*', 'Sāc teikumu ar *Om morgenen* vai *I dag* — un neaizmirsti V2!')],
    15: [desc({ bg: 'street', alt: 'Vīrietis ar karti jautā ceļu sievietei', items: [it('🧔', 8, 28, 72), it('🗺️', 32, 44, 48), it('❓', 34, 10, 40), it('👩', 62, 28, 72), it('🚉', 84, 30, 50)] }, ['Hvor', 'spør', 'kart'], '*Mannen har et kart. Han spør dama: «Hvor er stasjonen?»*', 'Pievieno jautājumu ar *hvor*.')],
    16: [desc({ bg: 'street', alt: 'Līst, meitene bez lietussarga ir bēdīga', items: [it('🌧️', 8, 2, 60), it('🌧️', 64, 4, 56), it('👧', 36, 30, 76), it('😢', 58, 36, 40)] }, ['regner', 'ikke', 'glad'], '*Det regner. Jenta har ikke paraply. Hun er ikke glad.*', 'Izmanto *ikke*. (*en paraply* — lietussargs.)')],
    17: [desc({ bg: 'room', alt: 'Ģimene: vecvecāki, vecāki, brālis un māsa', items: [it('👴', 6, 8, 54), it('👵', 22, 8, 54), it('👨', 46, 22, 60), it('👩', 62, 22, 60), it('👦', 34, 54, 50), it('👧', 80, 54, 50)] }, ['familien min', 'bestemor', 'bror'], '*Dette er familien min. Det er bestefar, bestemor, far, mor, bror og søster.*')],
    18: [desc({ bg: 'park', alt: 'Sarkana mašīna, zaļš koks, dzeltena saule', items: [it('☀️', 72, 2, 58), it('🌳', 6, 14, 84), it('🚗', 42, 50, 62)] }, ['rød', 'grønt', 'gul'], '*Bilen er rød. Treet er grønt. Sola er gul.*', '(*et tre* — koks.) Uzmanies ar *et* vārdu: *grønt*!')],
    19: [desc({ bg: 'kitchen', alt: 'Pulkstenis 7:30, brokastis', items: [it('🕢', 10, 14, 62), it('🧑', 40, 28, 72), it('🥣', 66, 50, 50)] }, ['Klokka', 'halv', 'frokost'], '*Klokka er halv åtte. Han spiser frokost.*', '(*en frokost* — brokastis.)')],
    20: [desc({ bg: 'snow', alt: 'Ziema, snieg, janvāris', items: [it('❄️', 10, 6, 44), it('❄️', 74, 10, 40), it('⛄', 36, 30, 80), it('📅', 72, 46, 50)] }, ['vinter', 'snør', 'januar'], '*Det er vinter. Det er januar, og det snør.*')],
    21: [desc({ bg: 'sea', alt: 'Sieviete peld, vīrietis grib saldējumu', items: [it('🏊‍♀️', 8, 50, 64), it('🧔', 60, 22, 72), it('🍦', 84, 34, 48)] }, ['kan', 'vil', 'svømme'], '*Hun kan svømme. Han vil spise is.*', 'Izmanto *kan* un *vil* (bez *å*!).')],
    22: [desc({ bg: 'cafe', alt: 'Kafejnīcā: vīrietis dzer kafiju un ēd vafeli', items: [it('🧔', 10, 20, 74), it('☕', 44, 48, 48), it('🧇', 62, 50, 50), it('👩‍🍳', 80, 18, 66)] }, ['kafé', 'kaffe', 'vaffel'], '*Det er en kafé. En mann drikker kaffe og spiser en vaffel.*')],
    23: [desc({ bg: 'room', alt: 'Kaķis uz galda, aiz loga līst', items: [it('🪟', 8, 8, 64), it('🌧️', 12, 12, 34), it('🐈', 52, 18, 54), it('🍽️', 50, 52, 64)] }, ['på', 'regner', 'katten'], '*Katten sitter på bordet. Ute regner det.*', '(*ute* — ārā.)')],
    24: [desc({ bg: 'night', alt: 'Nakts, kuģis jūrā, putns skatās zvaigznēs', items: [it('🌙', 78, 4, 50), it('⭐', 12, 6, 30), it('⭐', 40, 2, 24), it('⭐', 60, 14, 26), it('🛳️', 30, 48, 74), it('🐦', 64, 44, 40)] }, ['natt', 'båten', 'stjernene'], '*Det er natt. Båten er på havet. Fuglen ser på stjernene.*')]
  };

  // ---------- misijas «Palīdzi Pellem» ----------
  const M = window.MISSIONS;
  // 13: anketa uz kuģa — Mari stāsta par sevi, tu aizpildi
  M[13].unshift({ type: 'gap', t: '🎒 Palīdzi Mari aizpildīt anketu', h: 'Mari grib braukt ar kuģi. Viņa stāsta par sevi — palīdzi aizpildīt biļetes anketu. Skaitļus raksti ar cipariem.',
    scene: { html: `<div class="bubble-n"><b>Mari:</b> <i class="no">Hei! Jeg heter Mari. Jeg er tre år gammel. Jeg kommer fra Bodø. Telefonnummeret mitt er førtien, femtito, trettiseks, syttiåtte.</i></div>
      <div class="form-card"><div class="form-t">🎫 <i class="no">Billett — Hurtigruten</i></div><div class="form-r"><span><i class="no">Navn</i></span><span>…</span></div><div class="form-r"><span><i class="no">Alder</i></span><span>…</span></div><div class="form-r"><span><i class="no">Fra</i></span><span>…</span></div><div class="form-r"><span><i class="no">Telefon</i></span><span>…</span></div></div>` },
    items: [{ q: '*Navn:* ___', a: 'Mari', lv: 'vārds' }, { q: '*Alder:* ___', a: ['3', 'tre'], lv: 'vecums (ar cipariem)' }, { q: '*Fra:* ___', a: 'Bodø', lv: 'no kurienes' }, { q: '*Telefon:* ___', a: ['41 52 36 78', '41523678'], lv: 'tālrunis (ar cipariem)', why: 'Norvēģi telefona numuru bieži saka pa diviem cipariem: *førtien* = 41, *femtito* = 52, *trettiseks* = 36, *syttiåtte* = 78.' }] });
  // 19: kuģu tablo ostā
  M[19].unshift({ type: 'choice', t: '⛴️ Palīdzi Pellem izlasīt kuģu tablo', h: 'Pelle un Mari ir Bodø ostā. Izlasi tablo un atbildi.',
    scene: { html: `<div class="board"><div class="board-t"><i class="no">Avganger — Bodø</i></div><div class="board-r h"><span><i class="no">Til</i></span><span><i class="no">Avgang</i></span><span><i class="no">Kai</i></span></div>
      <div class="board-r"><span>Trondheim</span><span>15.00</span><span>2</span></div><div class="board-r"><span>Svolvær</span><span>11.30</span><span>1</span></div><div class="board-r"><span>Tromsø</span><span>03.00</span><span>1</span></div></div>` },
    items: [
      { q: 'Pelle grib uz Trondheimu. Kad atiet kuģis?', o: ['*klokka tre*', '*klokka halv tolv*', '*klokka tolv*'], a: 0, why: '15.00 = *klokka tre* (pēcpusdienā).' },
      { q: 'No kuras piestātnes (*kai*) atiet kuģis uz Trondheimu?', o: ['*kai 1*', '*kai 2*'], a: 1 },
      { q: 'Kad atiet kuģis uz Svolvær?', o: ['*halv tolv*', '*halv elleve*', '*kvart over elleve*'], a: 0, why: '11.30 = *halv tolv* — pus divpadsmit.' },
      { q: 'Pulkstenis ir *kvart på tre*. Cik laika vēl līdz kuģim uz Trondheimu?', o: ['15 minūtes', '45 minūtes', '1 stunda'], a: 0, why: '*kvart på tre* = 14.45.' },
      { q: 'Uz kurieni kuģis atiet naktī?', o: ['Trondheim', 'Svolvær', 'Tromsø'], a: 2 },
      { q: 'Ko nozīmē *avgang*?', o: ['atiešana', 'ierašanās', 'biļete'], a: 0 }
    ] });
  // 20: durvju uzraksti
  M[20].unshift({ type: 'choice', t: '🚪 Palīdzi Pellem izlasīt uzrakstus uz durvīm', h: 'Pelle staigā pa Bodø ielu. Izlasi uzrakstus un palīdzi viņam.',
    scene: { html: `<div class="doors">
      <div class="door"><div class="door-n">🥖 <i class="no">Bakeri</i></div><div class="door-s open"><i class="no">ÅPENT</i></div><div class="door-h"><i class="no">mandag–fredag</i> 7–16<br><i class="no">lørdag</i> 8–14<br><i class="no">søndag stengt</i></div><div class="door-p"><i class="no">TREKK</i></div></div>
      <div class="door"><div class="door-n">💊 <i class="no">Apotek</i></div><div class="door-s shut"><i class="no">STENGT</i></div><div class="door-h"><i class="no">mandag–lørdag</i> 9–18<br><i class="no">søndag stengt</i></div><div class="door-p"><i class="no">SKYV</i></div></div>
      <div class="door"><div class="door-n">☕ <i class="no">Kafé</i></div><div class="door-s open"><i class="no">ÅPENT</i></div><div class="door-h"><i class="no">alle dager</i> 9–21</div><div class="door-p"><i class="no">INNGANG</i> → · ← <i class="no">UTGANG</i></div></div></div>` },
    items: [
      { q: 'Ir sestdiena, pulkstenis 15.00. Vai maiznīca ir atvērta?', o: ['Jā', 'Nē'], a: 1, why: 'Sestdienā (*lørdag*) — tikai 8–14.' },
      { q: 'Kurā dienā maiznīca ir slēgta?', o: ['*mandag*', '*lørdag*', '*søndag*'], a: 2, why: '*søndag stengt* — svētdien slēgts.' },
      { q: 'Uz maiznīcas durvīm rakstīts *TREKK*. Ko Pellem darīt?', o: ['vilkt durvis uz sevi', 'stumt durvis no sevis'], a: 0, why: '*trekk* — velc, *skyv* — stum.' },
      { q: 'Ko nozīmē *STENGT* uz aptiekas durvīm?', o: ['atvērts', 'slēgts', 'izpārdošana'], a: 1 },
      { q: 'Ir svētdiena, pulkstenis 20.00. Kur Pelle var iedzert kafiju?', o: ['maiznīcā', 'aptiekā', 'kafejnīcā'], a: 2, why: 'Kafejnīca strādā *alle dager* — katru dienu — līdz 21.' },
      { q: 'Pa kurām durvīm kafejnīcā ieiet?', o: ['*INNGANG*', '*UTGANG*'], a: 0 }
    ] });
  // 21: ziņa draugam
  M[21].unshift({ type: 'order', t: '💬 Palīdzi Pellem atbildēt Mari', h: 'Mari raksta Pellem ziņu. Saliec Pelles atbildes no vārdiem.',
    scene: { html: `<div class="phone"><div class="phone-t">Mari 🕊</div><div class="msg in"><i class="no">Hei Pelle! Skal vi spise vafler i kveld?</i></div><div class="msg in"><i class="no">Kan du komme klokka sju?</i></div><div class="msg out">…</div></div>` },
    items: [
      { w: 'Ja, gjerne!', lv: 'Jā, labprāt!' },
      { w: 'Jeg kan komme klokka sju.', lv: 'Es varu atnākt septiņos.' },
      { w: 'Men jeg må fly hjem klokka ni.', lv: 'Bet man deviņos jālido mājās.' },
      { w: 'Vi ses i kveld!', lv: 'Tiekamies šovakar!' }
    ] });
  M[21].splice(1, 0, { type: 'choice', t: '💬 Ko Mari raksta?', h: 'Mari atbild Pellem. Ko viņa grib pateikt?',
    scene: { html: `<div class="phone"><div class="phone-t">Mari 🕊</div><div class="msg in"><i class="no">Supert! Men jeg må jobbe til seks.</i></div><div class="msg in"><i class="no">Kan du kjøpe brus?</i></div><div class="msg in"><i class="no">Jeg har ikke penger 😅</i></div></div>` },
    items: [
      { q: '*Jeg må jobbe til seks.*', o: ['Man jāstrādā līdz sešiem.', 'Es gribu strādāt sešas stundas.', 'Es strādāju sestdien.'], a: 0 },
      { q: '*Kan du kjøpe brus?*', o: ['Vai tu vari nopirkt limonādi?', 'Vai tev garšo limonāde?', 'Vai tu dzer limonādi?'], a: 0 },
      { q: '*Jeg har ikke penger.*', o: ['Man nav naudas.', 'Man nav laika.', 'Es neesmu izsalkusi.'], a: 0 }
    ] });
  // 22: noslēpumainā recepte — soļi pēc kārtas, lieki paliek; ēdienu uzmin tikai beigās
  const recipe = `<div class="recipe"><div class="recipe-t">📜 <i class="no">Hemmelig oppskrift</i> <span>(noslēpumainā recepte)</span></div>
    <div class="recipe-c"><div><b><i class="no">Du trenger:</i></b><ul><li>2 <i class="no">egg</i></li><li>3 dl <i class="no">melk</i></li><li>2 dl <i class="no">mel</i></li><li>1 ss <i class="no">sukker</i></li><li>50 g <i class="no">smør</i></li></ul></div>
    <div><b><i class="no">Slik gjør du:</i></b><ol><li><i class="no">Smelt smøret.</i></li><li><i class="no">Visp egg og sukker.</i></li><li><i class="no">Ha i melk og mel.</i></li><li><i class="no">Rør godt.</i></li><li><i class="no">Stek i vaffeljern.</i></li><li><i class="no">Server med syltetøy.</i></li></ol></div></div>
    <p class="lvh">dl — decilitrs, ss — ēdamkarote, g — grami. Receptēs darbības vārds ir pavēles formā: <i class="no">smelt, visp, rør, stek</i> — «izkausē, saputo, maisi, cep».</p></div>`;
  M[22].unshift({ type: 'steps', t: '👩‍🍳 Palīdzi Pellem pagatavot noslēpumaino recepti', h: 'Izlasi recepti norvēģiski. Tad spied soļus pareizā secībā. Trīs soļi ir lieki — tie receptē nav, atstāj tos apakšā!',
    scene: { html: recipe },
    items: [{ q: 'Pelles darāmo darbu saraksts:', steps: ['Izkausē sviestu', 'Saputo olas ar cukuru', 'Pievieno pienu un miltus', 'Labi samaisi', 'Cep vafeļu pannā', 'Pasniedz ar ievārījumu'], extra: ['Pievieno sāli un piparus', 'Sagriez sīpolu', 'Liec cepeškrāsnī uz stundu'] }] },
  { type: 'choice', t: '🤔 Kas tas par ēdienu?', h: 'Tagad, kad zini visus soļus, — uzmini, ko Pelle pagatavoja!',
    items: [{ q: 'Noslēpumainais ēdiens ir…', o: ['🥞 pankūkas', '🧇 vafeles', '🍰 kūka', '🍲 zupa'], a: 1, why: '🧇 *Vafler!* Atslēga — *vaffeljern* (vafeļu panna). Norvēģu vafeles ir sirsniņu formā, un tās ēd ar ievārījumu vai brūno sieru.' }] });
})();
