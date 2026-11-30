L({
  fake: ['tjueén'],
  n: 13, block: 'Teikums', t: 'Skaitļi un vecums', no: 'Tall og alder',
  pelle: 'Tuklīši skaita zivis: viena, divas, sešas… Es vienā reizē varu noturēt knābī vairāk nekā desmit zivtiņu! Šodien skaitīsim līdz simtam un uzzināsim, kā norvēģiski pateikt, cik tev gadu. Uzmanību: tur ir slazds latviešiem.',
  goals: ['skaitīt no 0 līdz 100', 'pajautāt un pateikt vecumu: *Hvor gammel er du? — Jeg er 30 år.*', 'pajautāt «cik?»: *hvor mange, hvor mye*', 'zināt, kad *en* un kad *ett*'],
  th: [
    { h: 'No 0 līdz 20', html: `
<div class="numgrid">
<div><b>0</b><i>null</i><span>[nʉl]</span></div><div><b>1</b><i>en / ett</i><span>[ēn] / [et]</span></div><div><b>2</b><i>to</i><span>[tū]</span></div><div><b>3</b><i>tre</i><span>[trē]</span></div>
<div><b>4</b><i>fire</i><span>[fī:rə]</span></div><div><b>5</b><i>fem</i><span>[fem]</span></div><div><b>6</b><i>seks</i><span>[seks]</span></div><div><b>7</b><i>sju</i><span>[šʉ:]</span></div>
<div><b>8</b><i>åtte</i><span>[ottə]</span></div><div><b>9</b><i>ni</i><span>[nī:]</span></div><div><b>10</b><i>ti</i><span>[tī:]</span></div><div><b>11</b><i>elleve</i><span>[elvə]</span></div>
<div><b>12</b><i>tolv</i><span>[toll]</span></div><div><b>13</b><i>tretten</i><span>[trettən]</span></div><div><b>14</b><i>fjorten</i><span>[fju(r)tən]</span></div><div><b>15</b><i>femten</i><span>[femtən]</span></div>
<div><b>16</b><i>seksten</i><span>[sæistən]</span></div><div><b>17</b><i>sytten</i><span>[søttən]</span></div><div><b>18</b><i>atten</i><span>[attən]</span></div><div><b>19</b><i>nitten</i><span>[nittən]</span></div>
<div><b>20</b><i>tjue</i><span>[çʉ:ə]</span></div>
</div>
<div class="box warn"><h4>⚠️ Izrunas pārsteigumi</h4><p><i class="no">elleve</i> — [elvə], viens e pazūd. <i class="no">seksten</i> — [sæistən], nevis [sekstən]. <i class="no">sytten</i> un <i class="no">sytti</i> — ar [ø]: [søttən], [søtti]. <i class="no">tolv</i> — v nav dzirdams.</p></div>
<p>Skaitlim 7 ir divas formas: <i class="no">sju</i> un <i class="no">syv</i> — abas pareizas. Mēs lietojam <i class="no">sju</i>.</p>` },
    { h: 'Desmiti un simts', html: `
<div class="numgrid">
<div><b>20</b><i>tjue</i><span>[çʉ:ə]</span></div><div><b>30</b><i>tretti</i><span>[tretti]</span></div><div><b>40</b><i>førti</i><span>[fø(r)ti]</span></div><div><b>50</b><i>femti</i><span>[femti]</span></div>
<div><b>60</b><i>seksti</i><span>[seksti]</span></div><div><b>70</b><i>sytti</i><span>[søtti]</span></div><div><b>80</b><i>åtti</i><span>[otti]</span></div><div><b>90</b><i>nitti</i><span>[nitti]</span></div>
<div><b>100</b><i>hundre</i><span>[hʉndrə]</span></div>
</div>
<div class="scheme"><h4>🧩 21–99: desmiti + vieni, kopā vienā vārdā</h4></div>
<div class="viz" data-viz="build" data-w="tjue+en=tjueen|21;tjue+to=tjueto|22;tretti+fem=trettifem|35;førti+åtte=førtiåtte|48;nitti+ni=nittini|99"></div>
<p>Tāpat kā latviski: «divdesmit viens» — <i class="no">tjueen</i>. Gados vecāki norvēģi dažreiz skaita pa vecam, «viens un divdesmit»: <i class="no">en og tjue</i>. Ja to dzirdi — tagad zini, ko tas nozīmē.</p>` },
    { h: 'en vai ett?', html: `
<p>Vārdam «viens» ir divas formas — kā artiklam:</p>
<div class="tbl"><table><tbody>
<tr><td><i class="no">en bil, ei bok</i></td><td>(viena) mašīna, grāmata</td></tr>
<tr><td><i class="no">et hus</i> — kāda māja</td><td><i class="no"><b>ett</b> hus</i> — <b>viena</b> māja (ne divas!)</td></tr>
</tbody></table></div>
<p>Skaitot pēc kārtas, saka <i class="no">en, to, tre</i>. <i class="no">ett</i> raksta ar diviem t, kad grib uzsvērt «tieši viena» pie <i class="no">et</i> vārda: <i class="no">Jeg har ett barn.</i> — Man ir viens bērns.</p>` },
    { h: 'Cik tev gadu?', html: `
<div class="viz" data-viz="chat" data-a="Mari" data-b="Ola" data-c="A|Hvor gammel er du?|Cik tev gadu?;B|Jeg er sytti år.|Man ir septiņdesmit gadu.;A|Sytti! Og hvor gammel er bestemor?|Septiņdesmit! Un cik gadu ir vecmāmiņai?;B|Hun er nitti år gammel.|Viņai ir deviņdesmit gadu."></div>
<div class="box lv"><h4>🇱🇻 Slazds latviešiem</h4><p>Latviski: «<b>Man ir</b> 30 gadu». Norvēģiski: «<b>Es esmu</b> 30 gadus (vecs)»: <i class="no">Jeg <b>er</b> 30 år.</i> Nekādā gadījumā <i class="no">Jeg har 30 år</i> — tā nesaka! Var piebilst <i class="no">gammel</i>: <i class="no">Jeg er 30 år gammel.</i></p></div>` },
    { h: 'Cik? — hvor mange un hvor mye', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">Hvor mange?</i></td><td>cik (skaitāmas lietas)</td><td><i class="no">Hvor mange søsken har du?</i> — Cik tev brāļu un māsu?</td></tr>
<tr><td><i class="no">Hvor mye?</i></td><td>cik (neskaitāmas lietas, nauda)</td><td><i class="no">Hvor mye koster det?</i> — Cik tas maksā?</td></tr>
</tbody></table></div>
<p>Norvēģijas nauda — <b>krona</b>: <i class="no">en krone</i>, daudzskaitlī <i class="no">kroner</i>. <i class="no">Det koster femti kroner.</i> — Tas maksā piecdesmit kronu.</p>` }
  ],
  words: [
    ['null', 'nulle', 'nʉl', 't:0'],
    ['tre', 'trīs', 'trē', 't:3'],
    ['fire', 'četri', 'fī:rə', 't:4'],
    ['seks', 'seši', 'seks', 't:6'],
    ['sju', 'septiņi', 'šʉ:', 't:7'],
    ['ni', 'deviņi', 'nī:', 't:9'],
    ['ti', 'desmit', 'tī:', 't:10'],
    ['elleve', 'vienpadsmit', 'elvə', 't:11'],
    ['seksten', 'sešpadsmit', 'sæistən', 't:16'],
    ['tretti', 'trīsdesmit', 'tretti', 't:30'],
    ['femti', 'piecdesmit', 'femti', 't:50'],
    ['hundre', 'simts', 'hʉndrə', 't:100'],
    ['et år', 'gads', 'ōr', '📅'],
    ['gammel', 'vecs', 'gamməl', '👵'],
    ['en krone', 'krona', 'krū:nə', '🪙']
  ],
  read: [
    ['Jeg er tretti år.', 'jæi ær tretti ōr', 'Man ir trīsdesmit gadu.', '🎂'],
    ['Hvor gammel er du?', 'vūr gamməl ær dʉ:', 'Cik tev gadu?', '❓'],
    ['Det koster femti kroner.', 'de kostər femti krū:nər', 'Tas maksā piecdesmit kronu.', '🪙'],
    ['tjueen, tjueto, tjuetre', 'çʉ:əēn, çʉ:ətū, çʉ:ətrē', 'divdesmit viens, divi, trīs', '🔢'],
    ['Hvor mange katter har du?', 'vūr maŋə kattər hār dʉ:', 'Cik tev ir kaķu?', '🐈🐈']
  ],
  ex: [
    { type: 'match', t: 'Skaitlis un vārds', pairs: [
      ['elleve', '11'], ['tolv', '12'], ['seksten', '16'], ['sytten', '17'], ['tjue', '20'], ['førti', '40'], ['sytti', '70'], ['hundre', '100']
    ] },
    { type: 'gap', t: 'Uzraksti ar vārdiem', h: 'Uzraksti skaitli norvēģiski (vienā vārdā).', lvq: true, items: [
      { q: '3 = ___', a: 'tre' },
      { q: '8 = ___', a: 'åtte' },
      { q: '14 = ___', a: 'fjorten' },
      { q: '21 = ___', a: 'tjueen' },
      { q: '35 = ___', a: 'trettifem' },
      { q: '48 = ___', a: 'førtiåtte' },
      { q: '50 = ___', a: 'femti' },
      { q: '99 = ___', a: 'nittini' }
    ] },
    { type: 'choice', t: 'Izruna', items: [
      { q: '*seksten* (16)', o: ['[sekstən]', '[sæistən]'], a: 1 },
      { q: '*sytten* (17)', o: ['[syttən]', '[søttən]'], a: 1 },
      { q: '*elleve* (11)', o: ['[elləvə]', '[elvə]'], a: 1 },
      { q: '*tjue* (20)', o: ['[tjʉ:ə]', '[çʉ:ə]'], a: 1, why: 'tj — tā pati skaņa kā kj.' }
    ] },
    { type: 'choice', t: 'Vecums un «cik?»', items: [
      { q: 'Man ir 25 gadi.', o: ['*Jeg har tjuefem år.*', '*Jeg er tjuefem år.*'], a: 1, why: 'Vecumu saka ar *er*.' },
      { q: 'Cik tev gadu?', o: ['*Hvor mange år har du?*', '*Hvor gammel er du?*'], a: 1 },
      { q: 'Cik tas maksā?', o: ['*Hvor mye koster det?*', '*Hvor mange koster det?*'], a: 0, why: 'Nauda — *hvor mye*.' },
      { q: 'Cik tev ir bērnu?', o: ['*Hvor mye barn har du?*', '*Hvor mange barn har du?*'], a: 1, why: 'Bērnus var saskaitīt — *hvor mange*.' },
      { q: 'Man ir viens bērns (tieši viens).', o: ['*Jeg har ett barn.*', '*Jeg har en barn.*'], a: 0, why: '*et barn* → *ett barn*.' }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Jeg er førti år gammel.', lv: 'Man ir četrdesmit gadu.' },
      { w: 'Hvor gammel er bestemor?', lv: 'Cik gadu ir vecmāmiņai?' },
      { w: 'Det koster tjue kroner.', lv: 'Tas maksā divdesmit kronu.' },
      { w: 'Pelle har sju søsken.', lv: 'Pellem ir septiņi brāļi un māsas.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: '*Jeg har 30 år* ir pareizs veids, kā pateikt vecumu.', a: false, why: 'Pareizi: *Jeg er 30 år.*' },
      { q: '21 norvēģiski ir *tjueen*.', a: true },
      { q: '*sju* un *syv* — abi nozīmē 7.', a: true },
      { q: 'Naudai jautā *hvor mange*.', a: false, why: 'Naudai — *hvor mye*.' },
      { q: 'Norvēģijas nauda ir krona.', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Atbildi uz jautājumiem norvēģiski.', items: [
      { q: '*Hvor gammel er du?*', model: '*Jeg er … år (gammel).*' },
      { q: '*Hvor mange søsken har du?*', model: '*Jeg har to søsken.* / *Jeg har ingen søsken.* (man nav brāļu un māsu)' }
    ] }
  ],
  story: {
    title: '13. nodaļa. Pelle teller',
    intro: 'Pelle mēra, cik tālu var aizlidot. Vecmāmiņa skaita.',
    p: [
      ['Bestemor sitter på en stein. Hun teller.', '[bestəmūr sittər pō ēn stæin. hʉn tellər] — Vecmāmiņa sēž uz akmens. Viņa skaita.'],
      ['Pelle flyr ti meter. «Ti!» roper bestemor.', '[pellə fly:r tī mētər. tī! rūpər bestəmūr] — Pelle aizlido desmit metrus. «Desmit!» sauc vecmāmiņa.'],
      ['Så flyr han tjue meter. Så femti meter!', '[sō fly:r han çʉ:ə mētər. sō femti mētər!] — Tad viņš aizlido divdesmit metrus. Tad piecdesmit metrus!'],
      ['Bestemor er nitti år, men hun ser godt. «Seksti, sytti, åtti …»', '[bestəmūr ær nitti ōr, men hʉn sēr gott. seksti, sytti, otti …] — Vecmāmiņai ir deviņdesmit gadu, bet viņa labi redz. «Sešdesmit, septiņdesmit, astoņdesmit…»'],
      ['«Hundre meter! Bra, Pelle!»', '[hʉndrə mētər! brā, pellə!] — «Simts metri! Malacis, Pelle!»'],
      ['Pelle lander ved bestemor. Han er trøtt, men han er glad.', '[pellə landər vē bestəmūr. han ær trøtt, men han ær glā] — Pelle nolaižas pie vecmāmiņas. Viņš ir noguris, bet priecīgs.'],
      ['«Hvor mange meter er det til Oslo?» spør han. Bestemor ler. «Mange, Pelle. Veldig mange.»', '[vūr maŋə mētər ær de til uslu? spø:r han. bestəmūr lēr. maŋə, pellə. veldi maŋə] — «Cik metru ir līdz Oslo?» viņš jautā. Vecmāmiņa smejas. «Daudz, Pelle. Ļoti daudz.»']
    ],
    gl: [['teller', 'skaita'], ['meter', 'metrs, metri'], ['roper', 'sauc'], ['ser godt', 'labi redz'], ['lander', 'nolaižas'], ['til', 'līdz'], ['veldig', 'ļoti']],
    end: 'No Røst līdz Oslo taisnā līnijā ir gandrīz 850 kilometru. Pellem priekšā garš ceļš!',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvem teller? — Kas skaita?', o: ['*Pelle*', '*bestemor*', '*Ola*'], a: 1 },
      { q: 'Hvor gammel er bestemor? — Cik gadu ir vecmāmiņai?', o: ['*sytti år*', '*åtti år*', '*nitti år*'], a: 2 },
      { q: 'Hvor langt flyr Pelle til slutt? — Cik tālu Pelle aizlido beigās?', o: ['*femti meter*', '*hundre meter*', '*ti meter*'], a: 1 },
      { q: 'Er det langt til Oslo? — Vai līdz Oslo ir tālu?', o: ['*Ja, veldig.*', '*Nei, ti meter.*'], a: 0 }
    ] }
  }
});
