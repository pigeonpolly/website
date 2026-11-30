L({
  fake: ['eplen', 'husen', 'jentea', 'bilet'],
  n: 11, block: 'Pirmie soļi', t: 'Noteiktā forma: māja → šī māja', no: 'Bestemt form: huset',
  pelle: 'Norvēģi artikulu dažreiz liek vārda priekšā (*en bil*), bet dažreiz — vārda beigās (*bilen*). Izklausās dīvaini? Latviešiem nav ne viena, ne otra. Bet šodien redzēsi: tas ir loģiski un pat ērti.',
  goals: ['veidot noteikto formu: *bilen, boka, huset*', 'zināt, kad lietot *en bil* un kad *bilen*', 'pareizi izrunāt *huset* [hʉ:sə]'],
  th: [
    { h: 'Artikuls vārda beigās', html: `
<div class="scheme"><h4>🧩 Galvenais</h4>
<div class="tbl"><table><thead><tr><th></th><th>nenoteikta — «kāda»</th><th>noteikta — «tā, šī»</th></tr></thead><tbody>
<tr><td class="g-en"><b class="gl g-en">en</b></td><td><i class="no">en bil</i></td><td><i class="no">bil<b>en</b></i></td></tr>
<tr><td><b class="gl g-ei">ei</b></td><td><i class="no">ei bok</i></td><td><i class="no">bok<b>a</b></i></td></tr>
<tr><td><b class="gl g-et">et</b></td><td><i class="no">et hus</i></td><td><i class="no">hus<b>et</b></i></td></tr>
</tbody></table></div></div>
<div class="viz" data-viz="build" data-w="bil+en=bilen|mašīna → tā mašīna;bok+a=boka|grāmata → tā grāmata;hus+et=huset|māja → tā māja;gutt+en=gutten|puika → tas puika;øy+a=øya|sala → tā sala;hav+et=havet|jūra → tā jūra"></div>
<p>Atceries: <i class="no">en</i> paliek <i class="no">-en</i>, <i class="no">et</i> paliek <i class="no">-et</i>, bet <i class="no">ei</i> kļūst par <i class="no">-a</i>. Un tā kā <i class="no">ei</i> vārdus drīkst lietot ar <i class="no">en</i>, ir pareizi arī <i class="no">boken, jenten</i>.</p>` },
    { h: 'Ja vārds beidzas ar -e', html: `
<p>Ja lietvārds beidzas ar <b>-e</b>, otru e nepievieno:</p>
<div class="viz" data-viz="build" data-w="jent(e)+a=jenta|meitene → tā meitene;eple+t=eplet|ābols → tas ābols;kaffe+n=kaffen|kafija → tā kafija;hytt(e)+a=hytta|būda → tā būda"></div>
<p><i class="no">ei</i> vārdiem beigu <b>e</b> pazūd un tā vietā nāk <b>a</b>: <i class="no">jente → jenta</i>, <i class="no">hytte → hytta</i>.</p>` },
    { h: 'Kā izrunāt', html: `
<p>Noteiktajā galotnē <b>-et</b> burts t nav dzirdams: <i class="no">huset</i> [hʉ:sə], <i class="no">havet</i> [hā:və], <i class="no">eplet</i> [eplə]. Galotne <b>-en</b> skan vāji: <i class="no">bilen</i> [bī:lən].</p>
<div class="viz" data-viz="ghost" data-w="huse(t)=hʉ:sə;have(t)=hā:və;eple(t)=eplə;bilde(t)=bildə"></div>` },
    { h: 'Kad «kāda», kad «tā»?', html: `
<p>Latviski sakām «māja» abos gadījumos, un konteksts pasaka, par kuru māju runa. Norvēģi to parāda formā:</p>
<div class="tbl"><table><tbody>
<tr><td>1. Pirmo reizi, kaut kas jauns</td><td><i class="no">Jeg har <b>en katt</b>.</i> — Man ir (kāds) kaķis.</td></tr>
<tr><td>2. Jau zināms, par to jau runājām</td><td><i class="no"><b>Katten</b> heter Pus.</i> — Kaķi sauc Puss.</td></tr>
<tr><td>3. Ir tikai viens tāds</td><td><i class="no"><b>Sola</b> skinner. <b>Havet</b> er blått.</i> — Saule spīd. Jūra ir zila.</td></tr>
<tr><td>4. Abi zina, par ko runa</td><td><i class="no">Hvor er <b>bilen</b>?</i> — Kur ir (mūsu) mašīna?</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Padoms latvietim</h4><p>Ja latviski var pateikt «<b>tā</b> māja», «<b>šī</b> grāmata» vai «<b>mūsu</b> mašīna» — norvēģiski būs noteiktā forma. Ja var pateikt «<b>kāda</b> māja» — nenoteiktā.</p></div>` }
  ],
  words: [
    ['bilen', 'tā mašīna', 'bī:lən', '🚗'],
    ['boka', 'tā grāmata', 'bū:ka', '📕'],
    ['huset', 'tā māja', 'hʉ:sə', '🏠'],
    ['sola', 'saule', 'sū:la', '☀️'],
    ['månen', 'mēness', 'mō:nən', '🌙'],
    ['havet', 'jūra', 'hā:və', '🌊'],
    ['øya', 'sala', 'øya', '🏝️'],
    ['vinden', 'vējš', 'vinnən', '🌬️'],
    ['katten', 'tas kaķis', 'kattən', '🐈'],
    ['jenta', 'tā meitene', 'jenta', '👧'],
    ['eplet', 'tas ābols', 'eplə', '🍎'],
    ['å skinne', 'spīdēt', 'ō šinnə', '✨']
  ],
  read: [
    ['Sola skinner.', 'sū:la šinnər', 'Saule spīd.', '☀️'],
    ['Havet er blått.', 'hā:və ær blot', 'Jūra ir zila.', '🌊'],
    ['Hvor er bilen?', 'vūr ær bī:lən', 'Kur ir mašīna?', '🚗'],
    ['Katten heter Pus.', 'kattən hē:tər pʉs', 'Kaķi sauc Puss.', '🐈'],
    ['Huset er lite.', 'hʉ:sə ær lī:tə', 'Māja ir maza.', '🏠']
  ],
  ex: [
    { type: 'gap', t: 'Noteiktā forma', h: 'Uzraksti noteikto formu.', lvq: true, items: [
      { q: 'en bil → ___', a: 'bilen' },
      { q: 'et hus → ___', a: 'huset' },
      { q: 'ei bok → ___', a: ['boka', 'boken'] },
      { q: 'en gutt → ___', a: 'gutten' },
      { q: 'et kart → ___', a: 'kartet' },
      { q: 'ei jente → ___', a: ['jenta', 'jenten'], why: 'Beigu e pazūd, un nāk a.' },
      { q: 'et eple → ___', a: 'eplet', why: 'Vārds jau beidzas ar e — pievieno tikai *t*.' },
      { q: 'en stol → ___', a: 'stolen' },
      { q: 'ei øy → ___', a: ['øya', 'øyen'] },
      { q: 'et tog → ___', a: 'toget' }
    ] },
    { type: 'sort', t: 'Kura galotne?', h: 'Sašķiro pēc noteiktās formas galotnes (ei vārdiem izvēlies -a).', cats: ['-en / -n', '-a', '-et / -t'], items: [
      ['katt', 0], ['avis', 1], ['glass', 2], ['hund', 0], ['klokke', 1], ['vindu', 2], ['venn', 0], ['skjorte', 1], ['bilde', 2], ['kopp', 0]
    ] },
    { type: 'choice', t: 'Kāda vai tā?', h: 'Izvēlies formu, kas der teikumam.', items: [
      { q: 'Jeg har ___. (Man ir kāds kaķis.)', o: ['*en katt*', '*katten*'], a: 0, why: 'Pirmo reizi — nenoteiktā forma.' },
      { q: 'Jeg har en katt. ___ heter Pus.', o: ['*En katt*', '*Katten*'], a: 1, why: 'Jau zināms kaķis — noteiktā.' },
      { q: '___ skinner i dag. (Saule spīd šodien.)', o: ['*Ei sol*', '*Sola*'], a: 1, why: 'Saule ir tikai viena.' },
      { q: 'Hvor er ___? (Kur ir mūsu mašīna?)', o: ['*en bil*', '*bilen*'], a: 1 },
      { q: 'Pelle ser ___. (Pelle redz kādu laivu.)', o: ['*en båt*', '*båten*'], a: 0 },
      { q: '___ er stort. (Jūra ir liela.)', o: ['*Et hav*', '*Havet*'], a: 1 }
    ] },
    { type: 'choice', t: 'Izruna', items: [
      { q: '*huset*', o: ['[hʉ:sət]', '[hʉ:sə]'], a: 1, why: 't galotnē -et nav dzirdams.' },
      { q: '*eplet*', o: ['[eplə]', '[eplet]'], a: 0 },
      { q: '*havet*', o: ['[hā:və]', '[havet]'], a: 0 }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Huset er lite.', lv: 'Māja ir maza.' },
      { w: 'Jenta heter Mari.', lv: 'Meiteni sauc Mari.' },
      { w: 'Hvor er boka?', lv: 'Kur ir grāmata?' },
      { w: 'Jeg har en hund. Hunden er snill.', lv: 'Man ir suns. Suns ir labs.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Noteiktajā formā artikuls ir vārda beigās: *bilen*.', a: true },
      { q: '*ei* vārdu noteiktā forma beidzas ar *-a*: *boka*.', a: true },
      { q: 'Vārdā *huset* burts t ir skaidri dzirdams.', a: false },
      { q: 'Kad par kaut ko runā pirmo reizi, parasti lieto noteikto formu.', a: false, why: 'Pirmo reizi — nenoteikto: *en katt*.' },
      { q: '*et eple* → *eplet*: otru e nepievieno.', a: true }
    ] }
  ],
  story: {
    title: '11. nodaļa. Pelle øver',
    intro: 'Pelle sāk trenēties. Meklē tekstā noteiktās formas!',
    p: [
      ['Hver morgen øver Pelle. Han flyr over øya.', '[vær mōrn ø:vər pellə. han fly:r ōvər øya] — Katru rītu Pelle trenējas. Viņš lido pāri salai.'],
      ['Så flyr han over havet. Vinden er sterk og kald.', '[sō fly:r han ōvər hāvə. vinnən ær stærk o kall] — Tad viņš lido pāri jūrai. Vējš ir stiprs un auksts.'],
      ['Pelle er trøtt, men han gir ikke opp.', '[pellə ær trøtt, men han jīr ikkə opp] — Pelle ir noguris, bet viņš nepadodas.'],
      ['En fisk ser på ham fra havet. Fisken tenker: «For en rar fugl!»', '[ēn fisk sēr pō ham frā hāvə. fiskən teŋkər: for ēn rār fʉ:l!] — Kāda zivs skatās uz viņu no jūras. Zivs domā: «Cik dīvains putns!»'],
      ['Bestemor står ved hula og ser på Pelle. Hun smiler.', '[bestəmūr stōr vē hʉ:la o sēr pō pellə. hʉn smīlər] — Vecmāmiņa stāv pie alas un skatās uz Pelli. Viņa smaida.'],
      ['Om kvelden skinner sola fortsatt. Pelle flyr og flyr.', '[om kvellən šinnər sūla fu(r)tsatt. pellə fly:r o fly:r] — Vakarā saule joprojām spīd. Pelle lido un lido.']
    ],
    gl: [['øver', 'trenējas'], ['sterk', 'stiprs'], ['gir ikke opp', 'nepadodas'], ['For en rar fugl!', 'Cik dīvains putns!'], ['står', 'stāv'], ['ved', 'pie'], ['fortsatt', 'joprojām']],
    end: 'Vasarā Røst salā saule nenoriet: no maija beigām līdz jūlija vidum ir polārā diena. Tāpēc Pelle var trenēties arī «naktī».',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Når øver Pelle? — Kad Pelle trenējas?', o: ['*hver morgen*', '*hver natt*', '*aldri*'], a: 0 },
      { q: 'Hvordan er vinden? — Kāds ir vējš?', o: ['*varm*', '*sterk og kald*', '*liten*'], a: 1 },
      { q: 'Hva tenker fisken? — Ko domā zivs?', o: ['*For en rar fugl!*', '*For en stor fisk!*'], a: 0 },
      { q: 'Hvor står bestemor? — Kur stāv vecmāmiņa?', o: ['*ved hula*', '*på taket*', '*i båten*'], a: 0 }
    ] }
  }
});
