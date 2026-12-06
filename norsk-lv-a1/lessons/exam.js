// Noslēguma eksāmens (#/eksamens) pēc A1 eksāmenu parauga (piem., Norskprøven): 5 daļas, 50 uzdevumi, viss pārbaudās automātiski.
// p — daļa (0 klausīšanās, 1 lasīšana, 2 gramatika un vārdi, 3 teikumu veidošana, 4 rakstīšana); n — nodarbības tēma («Ko atkārtot»).
// au — teksts, ko atskaņo (jābūt ierakstam window.AUD; to pārbauda check.js); sc — HTML virs uzdevuma (uzraksts, ziņa, ēdienkarte);
// read: true — pirms pirmā tāda uzdevuma parāda EX.text. lvq: true — jautājums latviski (ordcheck to nepārbauda kā norvēģu).
// Runāšanu automātiski pārbaudīt nevar — tās eksāmenā nav (to trenē nodarbībās).
window.EXAM = {
  pass: 80, minutes: 45,
  text: '*Hei! Jeg heter Nils, og jeg bor på ei lita øy i Nord-Norge. Jeg er sytti år. Om morgenen fisker jeg, og om kvelden leser jeg avisa. Kona mi heter Kari. Vi har tre barn. På søndag skal vi besøke dattera vår i Tromsø. Det regner ofte her, men vi liker øya vår.*',
  parts: [
    { t: '1. daļa. Klausīšanās', no: 'Lytting', h: 'Noklausies ierakstu (var vairākas reizes, arī lēni 🐢) un izvēlies atbildi.' },
    { t: '2. daļa. Lasīšana', no: 'Lesing', h: 'Izlasi uzrakstu, ziņu vai tekstu un atbildi.' },
    { t: '3. daļa. Gramatika un vārdi', no: 'Grammatikk og ordforråd', h: 'Izvēlies vai ieraksti pareizo formu.' },
    { t: '4. daļa. Teikumu veidošana', no: 'Setninger', h: 'Saliec teikumu no vārdiem pareizā secībā.' },
    { t: '5. daļa. Rakstīšana', no: 'Skriving', h: 'Uzraksti norvēģiski. Lielie burti un pieturzīmes nav svarīgi; æ ø å — ar pogām.' }
  ],
  items: [
    // ---------- 1. klausīšanās (10) ----------
    { p: 0, n: 1, type: 'choice', au: 'Brød og is', q: 'Ko tu dzirdi?', o: ['*Brød og is*', '*Bord og is*', '*Brød og ris*'], a: 0 },
    { p: 0, n: 2, type: 'choice', au: 'Takk for maten!', q: 'Ko tu dzirdi?', o: ['*Takk for maten!*', '*Takk for meg!*', '*Tak for maten!*'], a: 0 },
    { p: 0, n: 3, type: 'choice', au: 'To kopper kaffe', q: 'Ko pasūta?', o: ['divas krūzes kafijas', 'divas krūzes tējas', 'trīs krūzes kafijas'], a: 0 },
    { p: 0, n: 4, type: 'choice', au: 'Jeg går på kino.', q: 'Kurp dodas cilvēks?', o: ['uz kino', 'uz skolu', 'uz baznīcu'], a: 0 },
    { p: 0, n: 5, type: 'choice', au: 'Det er kaldt.', q: 'Kāds ir laiks?', o: ['auksts', 'silts', 'līst'], a: 0 },
    { p: 0, n: 6, type: 'choice', au: 'Jeg forstår ikke.', q: 'Ko saka cilvēks?', o: ['Es nesaprotu.', 'Es nezinu.', 'Es neredzu.'], a: 0 },
    { p: 0, n: 13, type: 'choice', au: 'Det koster femti kroner.', q: 'Cik tas maksā?', o: ['15 kronas', '50 kronas', '500 kronas'], a: 1 },
    { p: 0, n: 15, type: 'choice', au: 'Når kommer du hjem?', q: 'Ko jautā?', o: ['Kad tu nāc mājās?', 'Kur tu dzīvo?', 'Kāpēc tu nāc mājās?'], a: 0 },
    { p: 0, n: 19, type: 'choice', au: 'Båten går kvart over to.', q: 'Cikos atiet kuģis?', o: ['2:15', '1:45', '2:30'], a: 0 },
    { p: 0, n: 20, type: 'choice', au: 'På fredag reiser vi.', q: 'Kad viņi brauc?', o: ['pirmdien', 'piektdien', 'svētdien'], a: 1 },
    // ---------- 2. lasīšana (10) ----------
    { p: 1, n: 20, type: 'choice', sc: '<div class="note-card">🥖 <b><i class="no">Bakeri</i></b><br><i class="no">mandag–fredag</i> 7–16<br><i class="no">lørdag</i> 8–14<br><i class="no">søndag stengt</i></div>', q: 'Ir svētdiena. Vai maiznīca ir atvērta?', o: ['Jā', 'Nē'], a: 1 },
    { p: 1, n: 20, type: 'choice', sc: '<div class="note-card">🥖 <b><i class="no">Bakeri</i></b><br><i class="no">mandag–fredag</i> 7–16<br><i class="no">lørdag</i> 8–14<br><i class="no">søndag stengt</i></div>', q: 'Sestdien pulksten 13.00 maiznīca ir…', o: ['atvērta', 'slēgta'], a: 0 },
    { p: 1, n: 21, type: 'choice', sc: '<div class="phone"><div class="phone-t">Mari 🕊</div><div class="msg in"><i class="no">Hei! Jeg kan ikke komme i dag. Jeg er syk. Kan vi ses i morgen?</i></div></div><p class="lvh">syk — slims, slima</p>', q: 'Kāpēc Mari nevar atnākt?', o: ['Viņa ir slima.', 'Viņai jāstrādā.', 'Viņa ir Oslo.'], a: 0 },
    { p: 1, n: 21, type: 'choice', sc: '<div class="phone"><div class="phone-t">Mari 🕊</div><div class="msg in"><i class="no">Hei! Jeg kan ikke komme i dag. Jeg er syk. Kan vi ses i morgen?</i></div></div>', q: 'Kad Mari grib satikties?', o: ['šodien', 'rīt', 'piektdien'], a: 1 },
    { p: 1, n: 22, type: 'choice', sc: '<div class="note-card">☕ <b><i class="no">Kafé Måken</i></b><br><i class="no">kaffe</i> — 40 kr<br><i class="no">te</i> — 35 kr<br><i class="no">vaffel</i> — 45 kr<br><i class="no">brus</i> — 30 kr</div>', q: 'Cik kopā maksā kafija un vafele?', o: ['75 kr', '85 kr', '80 kr'], a: 1, why: '40 + 45 = 85.' },
    { p: 1, n: 19, type: 'choice', sc: '<div class="board"><div class="board-t"><i class="no">Avganger</i></div><div class="board-r h"><span><i class="no">Til</i></span><span><i class="no">Avgang</i></span><span><i class="no">Spor</i></span></div><div class="board-r"><span>Oslo</span><span>08.15</span><span>3</span></div><div class="board-r"><span>Bergen</span><span>09.30</span><span>1</span></div></div>', q: 'Cikos atiet vilciens uz Oslo?', o: ['*kvart over åtte*', '*kvart på åtte*', '*halv ni*'], a: 0, why: '08.15 = *kvart over åtte*.' },
    { p: 1, n: 24, type: 'tf', read: true, q: '*Nils bor i Tromsø.*', a: false },
    { p: 1, n: 24, type: 'tf', read: true, q: '*Nils er sytti år.*', a: true },
    { p: 1, n: 24, type: 'tf', read: true, q: '*Om kvelden fisker Nils.*', a: false },
    { p: 1, n: 24, type: 'tf', read: true, q: '*Nils og Kari har tre barn.*', a: true },
    // ---------- 3. gramatika un vārdi (15) ----------
    { p: 2, n: 7, type: 'choice', q: 'Kā tevi sauc?', o: ['*Hvordan heter du?*', '*Hva heter du?*', '*Hvem heter du?*'], a: 1 },
    { p: 2, n: 8, type: 'choice', q: 'Es esmu skolotājs.', o: ['*Jeg er en lærer.*', '*Jeg er lærer.*', '*Er lærer.*'], a: 1 },
    { p: 2, n: 9, type: 'gap', q: 'Hun ___ kaffe hver dag.', lv: '(å drikke) Viņa katru dienu dzer kafiju.', a: 'drikker' },
    { p: 2, n: 9, type: 'choice', q: 'Es zinu.', o: ['*Jeg viter.*', '*Jeg vet.*', '*Jeg er vet.*'], a: 1 },
    { p: 2, n: 10, type: 'choice', q: '___ eple (ābols)', o: ['*en*', '*ei*', '*et*'], a: 2 },
    { p: 2, n: 10, type: 'choice', q: '*Jeg har en hund. ___ er snill.*', o: ['*Den*', '*Det*'], a: 0 },
    { p: 2, n: 11, type: 'gap', lvq: true, q: 'ei jente → ___ (tā meitene)', a: ['jenta', 'jenten'] },
    { p: 2, n: 12, type: 'gap', lvq: true, q: 'et barn → to ___', a: 'barn' },
    { p: 2, n: 12, type: 'choice', q: 'daudz grāmatu', o: ['*mange bøker*', '*mange bok*', '*mange bøkene*'], a: 0 },
    { p: 2, n: 13, type: 'choice', q: 'Man ir 30 gadu.', o: ['*Jeg har tretti år.*', '*Jeg er tretti år.*'], a: 1 },
    { p: 2, n: 16, type: 'choice', q: 'Es nesaprotu.', o: ['*Jeg ikke forstår.*', '*Jeg forstår ikke.*'], a: 1 },
    { p: 2, n: 17, type: 'choice', q: 'mana māja', o: ['*min huset*', '*huset mitt*', '*huset min*'], a: 1 },
    { p: 2, n: 18, type: 'gap', q: 'Vi har et ___ hus.', lv: '(stor) Mums ir liela māja.', a: 'stort' },
    { p: 2, n: 21, type: 'choice', q: 'Es protu peldēt.', o: ['*Jeg kan å svømme.*', '*Jeg kan svømme.*', '*Jeg kanr svømme.*'], a: 1 },
    { p: 2, n: 23, type: 'choice', q: 'Pelle dzīvo Røst salā.', o: ['*Pelle bor i Røst.*', '*Pelle bor på Røst.*'], a: 1 },
    // ---------- 4. teikumu veidošana (7) ----------
    { p: 3, n: 14, type: 'order', w: 'I dag spiser jeg fisk.', lv: 'Šodien es ēdu zivi.' },
    { p: 3, n: 15, type: 'order', w: 'Hvor kommer du fra?', lv: 'No kurienes tu esi?' },
    { p: 3, n: 16, type: 'order', w: 'Jeg snakker ikke norsk.', lv: 'Es nerunāju norvēģiski.' },
    { p: 3, n: 17, type: 'order', w: 'Huset vårt er gammelt.', lv: 'Mūsu māja ir veca.' },
    { p: 3, n: 19, type: 'order', w: 'Toget går klokka åtte.', lv: 'Vilciens atiet astoņos.' },
    { p: 3, n: 21, type: 'order', w: 'Kan du hjelpe meg?', lv: 'Vai vari man palīdzēt?' },
    { p: 3, n: 22, type: 'order', w: 'Jeg vil gjerne ha en kaffe.', lv: 'Es labprāt gribētu kafiju.' },
    // ---------- 5. rakstīšana (8) ----------
    { p: 4, n: 9, type: 'gap', lvq: true, au: 'Jeg lærer norsk.', q: 'Diktāts — uzraksti, ko dzirdi:', a: 'Jeg lærer norsk.' },
    { p: 4, n: 13, type: 'gap', lvq: true, au: 'Hvor gammel er du?', q: 'Diktāts — uzraksti, ko dzirdi:', a: 'Hvor gammel er du?' },
    { p: 4, n: 23, type: 'gap', lvq: true, au: 'Det snør i Bergen.', q: 'Diktāts — uzraksti, ko dzirdi:', a: 'Det snør i Bergen.' },
    { p: 4, n: 7, type: 'gap', lvq: true, q: 'Uzraksti norvēģiski: «Labrīt!» — ___', a: ['God morgen', 'God morgen!'] },
    { p: 4, n: 13, type: 'gap', lvq: true, q: 'Uzraksti ar vārdiem (vienā vārdā): 47 = ___', a: ['førtisju', 'førtisyv'] },
    { p: 4, n: 20, type: 'gap', lvq: true, q: 'Kura diena nāk pēc *fredag*? ___', a: 'lørdag' },
    { p: 4, n: 19, type: 'gap', lvq: true, q: 'Uzraksti norvēģiski: 7:30 — *Klokka er* ___', a: ['halv åtte'] },
    { p: 4, n: 22, type: 'gap', q: 'Hei! Kan du hjelpe ___ i dag?', lv: 'Pabeidz ziņu draugam: «Sveiks! Vai vari man šodien palīdzēt?»', a: 'meg' }
  ]
};
