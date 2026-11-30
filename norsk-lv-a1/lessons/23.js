L({
  fake: [],
  n: 23, block: 'Ikdiena', t: 'Kur? Uz kurieni? Laikapstākļi', no: 'i, på, til, fra og været',
  pelle: 'Es dzīvoju *på Røst*, bet Lofotenu salās — *i Lofoten*. Mari dzīvo *i Bodø*. Mēs ceļojam *til Oslo*, *fra Bodø*. Mazie vārdiņi, bet ar tiem var noklīst. Un vēl šodien — laikapstākļi. Norvēģiem tas ir sarunu temats numur viens.',
  goals: ['teikt, kur kaut kas atrodas: *i, på, under, ved, bak, foran*', 'teikt, uz kurieni un no kurienes: *til, fra*', 'atšķirt *hjem* un *hjemme*', 'pastāstīt par laiku: *Det regner. Det er kaldt.*'],
  th: [
    { h: 'Kur? — kaķis un kaste', html: `
<div class="viz" data-viz="prep" data-k="i|kastē;på|uz kastes;under|zem kastes;over|virs kastes;ved|pie kastes;bak|aiz kastes;foran|kastes priekšā;mellom|starp kastēm"></div>
<p>Latviski vietu bieži rāda galotne: «kast<b>ē</b>». Norvēģi galotnes nemaina — viņi liek prievārdu: <i class="no">i eska</i>, <i class="no">på bordet</i>.</p>` },
    { h: 'i vai på?', html: `
<div class="scheme"><h4>🧩 Galvenais</h4>
<div class="tbl"><table><tbody>
<tr><td><b>i</b> — iekšā; pilsētas, valstis</td><td><i class="no">i huset, i Riga, i Norge, i byen</i></td></tr>
<tr><td><b>på</b> — uz virsmas; salas; daudzas «iestādes»</td><td><i class="no">på bordet, på Røst, på kafé, på skolen, på jobb, på kino</i></td></tr>
</tbody></table></div></div>
<p>Pārējās vietas (<i class="no">på kafé, på butikken</i> — veikalā, <i class="no">på stasjonen</i> — stacijā) — vienkārši jāiegaumē kopā ar <i class="no">på</i>. Viltīgs izņēmums: salas parasti ar <i class="no">på</i> (<i class="no">på Røst</i>), bet Lofotenu salu grupai — <i class="no">i Lofoten</i>.</p>` },
    { h: 'Uz kurieni un no kurienes', html: `
<div class="tbl"><table><tbody>
<tr><td><b><i class="no">til</i></b> — uz (virziens)</td><td><i class="no">Jeg reiser til Oslo. Vi går til kafeen.</i></td></tr>
<tr><td><b><i class="no">fra</i></b> — no</td><td><i class="no">Båten går fra Bodø. Jeg kommer fra Latvia.</i></td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 hjem vai hjemme?</h4><p>Latviski «mājās» un «uz mājām» — divi dažādi vārdi, un norvēģiski arī: <i class="no">Jeg er <b>hjemme</b>.</i> — Es esmu mājās (kur?). <i class="no">Jeg går <b>hjem</b>.</i> — Es eju uz mājām (uz kurieni?).</p></div>` },
    { h: 'Laikapstākļi', html: `
<div class="tbl"><table><thead><tr><th></th><th>norvēģiski</th><th>latviski</th></tr></thead><tbody>
<tr><td>🌧️</td><td><i class="no">Det regner.</i></td><td>Līst.</td></tr>
<tr><td>🌨️</td><td><i class="no">Det snør.</i></td><td>Snieg.</td></tr>
<tr><td>🌬️</td><td><i class="no">Det blåser.</i></td><td>Pūš vējš.</td></tr>
<tr><td>☀️</td><td><i class="no">Sola skinner.</i> / <i class="no">Det er sol.</i></td><td>Spīd saule.</td></tr>
<tr><td>☁️</td><td><i class="no">Det er overskyet.</i></td><td>Ir apmācies.</td></tr>
<tr><td>🌫️</td><td><i class="no">Det er tåke.</i></td><td>Ir migla.</td></tr>
<tr><td>🥶 / 🥵</td><td><i class="no">Det er kaldt / varmt.</i></td><td>Ir auksti / silti.</td></tr>
<tr><td>🌡️</td><td><i class="no">Det er minus fem grader.</i></td><td>Ir mīnus pieci grādi.</td></tr>
</tbody></table></div>
<p>Ievēro tukšo <i class="no">det</i>: latviski «Līst.», norvēģiski <i class="no"><b>Det</b> regner.</i> Teikumā vienmēr vajag priekšmetu — pat ja tas ir «tas».</p>
<div class="box"><h4>💬 Norvēģu sakāmvārds</h4><p><i class="no">Det finnes ikke dårlig vær, bare dårlige klær.</i> — Nav slikta laika, ir tikai slikts apģērbs. To tev pateiks katrs norvēģis, kad ārā gāž kā ar spaiņiem.</p></div>` }
  ],
  words: [
    ['i', 'iekšā, -ā (pilsētā, valstī)', 'ī', '📦'],
    ['på', 'uz; salā', 'pō', '⬆️'],
    ['under', 'zem', 'ʉnnər', '⬇️'],
    ['ved', 'pie', 'vē', '↔️'],
    ['bak', 'aiz', 'bāk', '🔙'],
    ['foran', 'priekšā', 'foran', '🔜'],
    ['til', 'uz (virziens)', 'til', '➡️'],
    ['hjemme', 'mājās', 'jemmə', '🏠'],
    ['en butikk', 'veikals', 'bʉˈtikk', '🛒'],
    ['et vær', 'laiks, laikapstākļi', 'vær', '🌦️'],
    ['å regne', 'līt', 'ō ræinə', '🌧️'],
    ['å snø', 'snigt', 'ō snø:', '🌨️'],
    ['å blåse', 'pūst', 'ō blō:sə', '🌬️'],
    ['ei tåke', 'migla', 'tō:kə', '🌫️'],
    ['en grad', 'grāds', 'grād', '🌡️']
  ],
  read: [
    ['Hvordan er været?', 'vu(r)dan ær væ:rə', 'Kāds ir laiks?', '🌦️'],
    ['Det snør i Bergen.', 'de snør ī bærgən', 'Bergenā snieg.', '🌨️'],
    ['Katten sitter på bordet.', 'kattən sittər pō būrə', 'Kaķis sēž uz galda.', '🐈'],
    ['Jeg er hjemme i kveld.', 'jæi ær jemmə ī kvel', 'Šovakar es esmu mājās.', '🏠'],
    ['Det finnes ikke dårlig vær!', 'de finnəs ikkə dō(r)li vær', 'Nav slikta laika!', '☔']
  ],
  ex: [
    { type: 'choice', t: 'Kur ir kaķis?', items: [
      { q: '🐱 kastē', o: ['*i eska*', '*på eska*'], a: 0 },
      { q: '🐱 uz galda', o: ['*i bordet*', '*på bordet*'], a: 1 },
      { q: '🐱 zem krēsla', o: ['*under stolen*', '*over stolen*'], a: 0 },
      { q: '🐱 aiz mājas', o: ['*foran huset*', '*bak huset*'], a: 1 },
      { q: '🐱 pie loga', o: ['*ved vinduet*', '*mellom vinduet*'], a: 0 }
    ] },
    { type: 'gap', t: 'i, på, til vai fra?', items: [
      { q: 'Jeg bor ___ Riga.', a: 'i', lv: 'Es dzīvoju Rīgā.' },
      { q: 'Pelle bor ___ Røst.', a: 'på', lv: 'Pelle dzīvo Røst salā.' },
      { q: 'Vi reiser ___ Oslo.', a: 'til', lv: 'Mēs braucam uz Oslo.' },
      { q: 'Båten går ___ Bodø.', a: 'fra', lv: 'Kuģis atiet no Bodø.' },
      { q: 'Hun er ___ jobb.', a: 'på', lv: 'Viņa ir darbā.' },
      { q: 'Vi drikker kaffe ___ kafé.', a: 'på', lv: 'Mēs dzeram kafiju kafejnīcā.' },
      { q: 'Han bor ___ Norge.', a: 'i', lv: 'Viņš dzīvo Norvēģijā.' }
    ] },
    { type: 'choice', t: 'hjem vai hjemme?', items: [
      { q: 'Es esmu mājās. — Jeg er ___.', o: ['*hjem*', '*hjemme*'], a: 1 },
      { q: 'Es eju uz mājām. — Jeg går ___.', o: ['*hjem*', '*hjemme*'], a: 0 },
      { q: 'Pelle lido mājās (uz mājām). — Pelle flyr ___.', o: ['*hjem*', '*hjemme*'], a: 0 }
    ] },
    { type: 'match', t: 'Laikapstākļi', pairs: [
      ['Det regner.', 'Līst.'], ['Det snør.', 'Snieg.'], ['Det blåser.', 'Pūš vējš.'], ['Sola skinner.', 'Spīd saule.'], ['Det er tåke.', 'Ir migla.'], ['Det er overskyet.', 'Ir apmācies.']
    ] },
    { type: 'choice', t: 'Atrodi pareizo', items: [
      { q: 'Līst.', o: ['*Regner.*', '*Det regner.*'], a: 1, why: 'Vajag priekšmetu *det*.' },
      { q: 'Ir auksti.', o: ['*Det er kaldt.*', '*Det er kald.*'], a: 0, why: 'Ar *det* īpašības vārds ir *et* formā: *kaldt*.' },
      { q: 'Mēs esam Røst salā.', o: ['*Vi er i Røst.*', '*Vi er på Røst.*'], a: 1 }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Hvordan er været i dag?', lv: 'Kāds šodien ir laiks?' },
      { w: 'Det regner og blåser.', lv: 'Līst un pūš vējš.' },
      { w: 'Jeg går hjem nå.', lv: 'Tagad es eju uz mājām.' },
      { w: 'Boka ligger på bordet.', lv: 'Grāmata guļ uz galda.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Pilsētām un valstīm saka *i*: *i Riga, i Norge*.', a: true },
      { q: 'Salām parasti saka *på*: *på Røst*.', a: true },
      { q: '*hjemme* nozīmē «uz mājām».', a: false, why: '*hjemme* — mājās (kur?), *hjem* — uz mājām.' },
      { q: '«Līst» norvēģiski ir vienkārši *Regner.*', a: false },
      { q: 'Norvēģi saka: nav slikta laika, ir tikai slikts apģērbs.', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Kāds šodien ir laiks tur, kur tu esi? Kur tu esi un kurp dosies vakarā?', items: [
      { q: 'Tava atbilde:', model: '*I dag regner det i Riga. Det er kaldt. Jeg er på jobb. I kveld går jeg hjem.*' }
    ] }
  ],
  story: {
    title: '23. nodaļa. Hurtigruten',
    intro: 'Pelle un Mari kāpj uz kuģa.',
    p: [
      ['Klokka tre står Pelle og Mari på kaia. Båten er stor og hvit.', '[klokka trē stōr pellə o māri pō kaia. bōtən ær stūr o vīt] — Trijos Pelle un Mari stāv uz krastmalas. Kuģis ir liels un balts.'],
      ['«Hvor mye koster det?» spør Pelle. Kapteinen ler. «For fugler er det gratis!»', '[vūr my:ə kostər de? spø:r pellə. kaptæinən lēr. for fʉ:lər ær de gratis!] — «Cik tas maksā?» jautā Pelle. Kapteinis smejas. «Putniem — bez maksas!»'],
      ['Pelle og Mari sitter på dekket. Båten går fra Bodø mot sør.', '[pellə o māri sittər pō dekkə. bōtən gōr frā būdø: mūt sø:r] — Pelle un Mari sēž uz klāja. Kuģis atiet no Bodø uz dienvidiem.'],
      ['Det blåser, og det regner litt. Mari er sjøsyk. «Jeg liker ikke båter,» sier hun.', '[de blōsər, o de ræinər litt. māri ær šø:sy:k. jæi līkər ikkə bōtər, sīər hʉn] — Pūš vējš un mazliet līst. Mari ir jūras slimība. «Man nepatīk kuģi,» viņa saka.'],
      ['Men Pelle er ikke redd. Han ser på havet, på øyene og på de høye fjellene.', '[men pellə ær ikkə redd. han sēr pō hāvə, pō øyənə o pō dī høyə fjellənə] — Bet Pellem nav bail. Viņš skatās uz jūru, uz salām un uz augstajiem kalniem.'],
      ['«Oslo er langt borte,» tenker han. «Men nå er vi på vei.»', '[uslu ær laŋt bu(r)tə, teŋkər han. men nō ær vī pō væi] — «Oslo ir tālu,» viņš domā. «Bet tagad mēs esam ceļā.»']
    ],
    gl: [['kaia', 'krastmala'], ['kapteinen', 'kapteinis'], ['gratis', 'bez maksas'], ['dekket', 'klājs'], ['mot sør', 'uz dienvidiem'], ['sjøsyk', 'ar jūras slimību'], ['de høye fjellene', 'augstie kalni'], ['på vei', 'ceļā']],
    end: 'Hurtigruten — kuģu līnija gar Norvēģijas krastu no Bergenas līdz Kirkenesai, kas kursē kopš 1893. gada. Kādreiz tā veda pastu un pasažierus uz ziemeļu ciematiem, kur nebija ceļu.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvordan er båten? — Kāds ir kuģis?', o: ['*liten og rød*', '*stor og hvit*', '*gammel og grå*'], a: 1 },
      { q: 'Hva koster det for fugler? — Cik tas maksā putniem?', o: ['*hundre kroner*', '*Det er gratis.*'], a: 1 },
      { q: 'Hvordan er været? — Kāds ir laiks?', o: ['*Sola skinner.*', '*Det blåser og regner litt.*', '*Det snør.*'], a: 1 },
      { q: 'Hvem er sjøsyk? — Kam ir jūras slimība?', o: ['*Pelle*', '*Mari*', '*kapteinen*'], a: 1 }
    ] }
  }
});
