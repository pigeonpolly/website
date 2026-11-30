L({
  fake: ['manner', 'huser', 'barner', 'bøkker', 'boker', 'brorer'],
  n: 12, block: 'Pirmie soļi', t: 'Daudzskaitlis', no: 'Flertall',
  pelle: 'Viens tuklītis — *en lundefugl*. Daudz tuklīšu — *lundefugler*. Røst salā mūsu ir ļoti daudz, tāpēc daudzskaitli es lietoju katru dienu. Šodien — galvenais likums, viens slinks izņēmums un daži vārdi, kas dzīvo pēc saviem noteikumiem.',
  goals: ['veidot daudzskaitli: *biler, jenter, hus*', 'veidot noteikto daudzskaitli: *bilene, husene*', 'zināt biežākos izņēmumus: *menn, barn, bøker*', 'teikt *mange* + daudzskaitlis: *mange øyer*'],
  th: [
    { h: 'Galvenais likums: -er', html: `
<div class="scheme"><h4>🧩 Galvenais</h4><p>daudzskaitlis = vārds + <b>er</b> &nbsp;·&nbsp; ja vārds beidzas ar e — tikai + <b>r</b></p></div>
<div class="viz" data-viz="build" data-w="bil+er=biler|mašīna → mašīnas;bøk+er=bøker|bok: grāmata → grāmatas (o → ø!);jente+r=jenter|meitene → meitenes;eple+r=epler|ābols → āboli;stol+er=stoler|krēsls → krēsli"></div>
<p>Tas der visām trim dzimtēm: <i class="no">en bil → biler</i>, <i class="no">ei jente → jenter</i>, <i class="no">et eple → epler</i>.</p>` },
    { h: 'Slinkais izņēmums: īsie et vārdi', html: `
<div class="scheme"><h4>🧩 Galvenais</h4><p><b>et</b> vārds ar <b>vienu zilbi</b> → daudzskaitlī <b>bez galotnes</b></p></div>
<div class="viz" data-viz="build" data-w="hus+=hus|māja → mājas;barn+=barn|bērns → bērni;egg+=egg|ola → olas;glass+=glass|glāze → glāzes;kart+=kart|karte → kartes"></div>
<p>Atceries ar bildi: <i class="no">et</i> vārds ir «pārgriezts uz pusēm», un īsajam vārdam galotnei vairs nepietiek vietas. 😉 Konteksts parāda, ka to ir daudz: <i class="no">et hus</i> — viena māja, <i class="no">to hus</i> — divas mājas, <i class="no">mange hus</i> — daudz māju.</p>` },
    { h: 'Visas četras formas', html: `
<p>Noteiktajā daudzskaitlī («tās mašīnas») pievieno <b>-ene</b>:</p>
<div class="tbl"><table><thead><tr><th>vienskaitlis</th><th>«tā»</th><th>daudzskaitlis</th><th>«tās»</th></tr></thead><tbody>
<tr><td><i class="no">en bil</i></td><td><i class="no">bilen</i></td><td><i class="no">biler</i></td><td><i class="no">bil<b>ene</b></i></td></tr>
<tr><td><i class="no">ei jente</i></td><td><i class="no">jenta</i></td><td><i class="no">jenter</i></td><td><i class="no">jent<b>ene</b></i></td></tr>
<tr><td><i class="no">et eple</i></td><td><i class="no">eplet</i></td><td><i class="no">epler</i></td><td><i class="no">epl<b>ene</b></i></td></tr>
<tr><td><i class="no">et hus</i></td><td><i class="no">huset</i></td><td><i class="no">hus</i></td><td><i class="no">hus<b>ene</b></i></td></tr>
</tbody></table></div>
<p>Kad mācies jaunu lietvārdu, vislabāk iegaumēt visas četras formas — kā dziesmiņu: <i class="no">en bil, bilen, biler, bilene</i>.</p>` },
    { h: 'Vārdi ar saviem noteikumiem', html: `
<div class="tbl"><table><thead><tr><th>vienskaitlis</th><th>daudzskaitlis</th><th>«tie, tās»</th><th>nozīme</th></tr></thead><tbody>
<tr><td><i class="no">en mann</i></td><td><i class="no"><b>menn</b></i></td><td><i class="no">mennene</i></td><td>vīrietis → vīrieši</td></tr>
<tr><td><i class="no">et barn</i></td><td><i class="no">barn</i></td><td><i class="no"><b>barna</b></i></td><td>bērns → bērni</td></tr>
<tr><td><i class="no">ei bok</i></td><td><i class="no"><b>bøker</b></i></td><td><i class="no">bøkene</i></td><td>grāmata → grāmatas</td></tr>
<tr><td><i class="no">en bror</i></td><td><i class="no"><b>brødre</b></i></td><td><i class="no">brødrene</i></td><td>brālis → brāļi</td></tr>
<tr><td><i class="no">en far</i></td><td><i class="no"><b>fedre</b></i></td><td><i class="no">fedrene</i></td><td>tēvs → tēvi</td></tr>
<tr><td><i class="no">ei mor</i></td><td><i class="no"><b>mødre</b></i></td><td><i class="no">mødrene</i></td><td>māte → mātes</td></tr>
<tr><td><i class="no">en fot</i></td><td><i class="no"><b>føtter</b></i></td><td><i class="no">føttene</i></td><td>pēda → pēdas</td></tr>
<tr><td><i class="no">en sko</i></td><td><i class="no"><b>sko</b></i></td><td><i class="no">skoene</i></td><td>kurpe → kurpes</td></tr>
<tr><td><i class="no">en lærer</i></td><td><i class="no">lærer<b>e</b></i></td><td><i class="no">lærer<b>ne</b></i></td><td>skolotājs → skolotāji</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Latvietim tas ir pazīstami</h4><p>Arī latviešu valodā ir vārdi, kur mainās sakne, — piemēram, «brālis → brāļi». Norvēģu <i class="no">mann → menn</i>, <i class="no">bok → bøker</i>, <i class="no">fot → føtter</i> ir līdzīgi: mainās patskanis vārda vidū. Šos vārdus vienkārši iegaumē.</p></div>
<div class="box"><h4>💡 mange — daudz</h4><p>Pēc skaitļa (izņemot «viens») un pēc <i class="no">mange</i> (daudz) — daudzskaitlis: <i class="no">to biler</i>, <i class="no">sju søsken</i>, <i class="no">mange øyer</i>.</p></div>` }
  ],
  words: [
    ['biler', 'mašīnas', 'bī:lər', '🚗🚙'],
    ['jenter', 'meitenes', 'jentər', '👧👧'],
    ['epler', 'āboli', 'eplər', '🍎🍏'],
    ['hus', 'mājas', 'hʉ:s', '🏠🏡'],
    ['barn', 'bērni', 'bā(r)n', '👶👧'],
    ['menn', 'vīrieši', 'men', '👨👨'],
    ['bøker', 'grāmatas', 'bø:kər', '📚'],
    ['en bror', 'brālis', 'brūr', '👦'],
    ['brødre', 'brāļi', 'brødrə', '👦👦'],
    ['en fot', 'pēda, kāja', 'fūt', '🦶'],
    ['føtter', 'pēdas', 'føttər', '👣'],
    ['ei søster', 'māsa', 'søstər', '👧'],
    ['mange', 'daudz (skaitāmu)', 'maŋə', '🔢'],
    ['en fugl', 'putns', 'fʉ:l', '🐦'],
    ['fugler', 'putni', 'fʉ:lər', '🐦🐦']
  ],
  read: [
    ['to biler og tre hus', 'tū bī:lər o trē hʉ:s', 'divas mašīnas un trīs mājas', '🚗🚗🏠'],
    ['Barna leker.', 'bā(r)na lē:kər', 'Bērni rotaļājas.', '🧸'],
    ['mange øyer', 'maŋə øyər', 'daudz salu', '🏝️🏝️'],
    ['Jeg har to brødre.', 'jæi hār tū brødrə', 'Man ir divi brāļi.', '👦👦'],
    ['Bøkene er gamle.', 'bø:kənə ær gamlə', 'Grāmatas ir vecas.', '📚']
  ],
  ex: [
    { type: 'gap', t: 'Daudzskaitlis', h: 'Uzraksti daudzskaitli (bez artikula).', lvq: true, items: [
      { q: 'en bil → to ___', a: 'biler' },
      { q: 'ei jente → to ___', a: 'jenter' },
      { q: 'et eple → to ___', a: 'epler' },
      { q: 'et hus → to ___', a: 'hus', why: 'Īss et vārds — bez galotnes.' },
      { q: 'en stol → to ___', a: 'stoler' },
      { q: 'et barn → to ___', a: 'barn' },
      { q: 'en mann → to ___', a: 'menn', why: 'Izņēmums.' },
      { q: 'ei bok → to ___', a: 'bøker', why: 'Izņēmums: o → ø.' },
      { q: 'en hund → to ___', a: 'hunder' },
      { q: 'et glass → to ___', a: 'glass' }
    ] },
    { type: 'sort', t: 'Kāds daudzskaitlis?', cats: ['+ er', '+ r', 'bez galotnes', 'izņēmums'], items: [
      ['bil', 0], ['katt', 0], ['jente', 1], ['eple', 1], ['hus', 2], ['egg', 2], ['mann', 3, '*menn*.'], ['bok', 3, '*bøker*.'], ['kake', 1], ['kart', 2], ['venn', 0], ['bror', 3, '*brødre*.']
    ] },
    { type: 'gap', t: '«Tie, tās» — noteiktais daudzskaitlis', h: 'Pievieno *-ene*.', lvq: true, items: [
      { q: 'biler → ___', a: 'bilene' },
      { q: 'jenter → ___', a: 'jentene' },
      { q: 'hus → ___', a: 'husene' },
      { q: 'epler → ___', a: 'eplene' },
      { q: 'barn → ___', a: 'barna', why: 'Izņēmums: *barna*.' }
    ] },
    { type: 'match', t: 'Vienskaitlis un daudzskaitlis', pairs: [
      ['en mann', 'menn'], ['ei bok', 'bøker'], ['en fot', 'føtter'], ['en bror', 'brødre'], ['en far', 'fedre'], ['ei mor', 'mødre'], ['en sko', 'sko']
    ] },
    { type: 'choice', t: 'Atrodi pareizo', items: [
      { q: 'divi bērni', o: ['*to barner*', '*to barn*'], a: 1 },
      { q: 'trīs vīrieši', o: ['*tre menn*', '*tre manner*'], a: 0 },
      { q: 'daudz mašīnu', o: ['*mange bil*', '*mange biler*'], a: 1, why: 'Pēc *mange* — daudzskaitlis.' },
      { q: 'divas mājas', o: ['*to huser*', '*to hus*'], a: 1 },
      { q: 'tās grāmatas', o: ['*bøkene*', '*bokene*'], a: 0 }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Pelle har sju søsken.', lv: 'Pellem ir septiņi brāļi un māsas.' },
      { w: 'Vi har to katter.', lv: 'Mums ir divi kaķi.' },
      { w: 'Det er mange øyer på Røst.', lv: 'Røst ir daudz salu.' },
      { w: 'Barna spiser epler.', lv: 'Bērni ēd ābolus.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Galvenā daudzskaitļa galotne ir *-er*.', a: true },
      { q: '*et hus* daudzskaitlī ir *huser*.', a: false, why: 'Īss et vārds — *hus*.' },
      { q: 'Noteiktā daudzskaitļa galotne ir *-ene*.', a: true },
      { q: 'Pēc *mange* lieto vienskaitli.', a: false },
      { q: '*en sko* daudzskaitlī ir *sko*.', a: true }
    ] }
  ],
  story: {
    title: '12. nodaļa. Søsknene ler ikke mer',
    intro: 'Pelle turpina trenēties. Meklē daudzskaitļa formas.',
    p: [
      ['Pelle har sju søsken. De er store, og de flyr langt.', '[pellə hār šʉ: søskən. dī ær stūrə, o dī fly:r laŋt] — Pellem ir septiņi brāļi un māsas. Viņi ir lieli un lido tālu.'],
      ['Hver dag ler søsknene: «Se på Pelle! Han flyr som ei høne!»', '[vær dāg lēr søskənə: sē pō pellə! han fly:r som æi hø:nə!] — Katru dienu brāļi un māsas smejas: «Paskat uz Pelli! Viņš lido kā vista!»'],
      ['Men Pelle øver og øver. Først flyr han over to øyer.', '[men pellə ø:vər o ø:vər. fø(r)st fly:r han ōvər tū øyər] — Bet Pelle trenējas un trenējas. Vispirms viņš pārlido divas salas.'],
      ['Så flyr han over fem øyer. Så over ti!', '[sō fly:r han ōvər fem øyər. sō ōvər tī!] — Tad piecas salas. Tad desmit!'],
      ['En dag flyr han rundt mange øyer og over mange båter.', '[ēn dāg fly:r han rʉnt maŋə øyər o ōvər maŋə bōtər] — Kādu dienu viņš aplido daudzas salas un lido pāri daudzām laivām.'],
      ['Søsknene ser på ham. De ler ikke mer. «Bra, Pelle!» roper de.', '[søskənə sēr pō ham. dī lēr ikkə mēr. brā, pellə! rūpər dī] — Brāļi un māsas skatās uz viņu. Viņi vairs nesmejas. «Malacis, Pelle!» viņi sauc.'],
      ['Pelle er glad. Vingene er sterke nå.', '[pellə ær glā. viŋənə ær stærkə nō] — Pelle ir priecīgs. Spārni tagad ir stipri.']
    ],
    gl: [['søsknene', 'brāļi un māsas (tie)'], ['store', 'lieli'], ['først', 'vispirms'], ['rundt', 'apkārt'], ['ikke mer', 'vairs ne'], ['roper', 'sauc, kliedz'], ['vingene', 'spārni (tie)'], ['sterke', 'stipri']],
    end: 'Røst nav viena sala, bet simtiem mazu saliņu un klinšu jūrā. Lidot pāri tām — labs treniņš jaunam tuklītim.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvor mange søsken har Pelle? — Cik brāļu un māsu ir Pellem?', o: ['*fem*', '*sju*', '*ti*'], a: 1 },
      { q: 'Hva gjør søsknene hver dag? — Ko brāļi un māsas dara katru dienu?', o: ['*De ler.*', '*De sover.*', '*De leser.*'], a: 0 },
      { q: 'Hvor mange øyer flyr Pelle over først? — Cik salas Pelle pārlido vispirms?', o: ['*to*', '*fem*', '*ti*'], a: 0 },
      { q: 'Hvordan er vingene nå? — Kādi tagad ir spārni?', o: ['*små*', '*sterke*', '*trøtte*'], a: 1 }
    ] }
  }
});
