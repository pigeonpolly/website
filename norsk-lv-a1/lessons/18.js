L({
  fake: ['gladt', 'storet', 'hyggeligt', 'norskt', 'blåt', 'rosat'],
  n: 18, block: 'Teikums', t: 'Īpašības vārdi un krāsas', no: 'Adjektiv og farger',
  pelle: 'Mans knābis ir oranžs, sarkans un zils, manas spalvas — melnas un baltas. Es esmu ļoti krāsains putns! Šodien — krāsas un īpašības vārdi. Tie, tāpat kā «mans», pielāgojas lietvārda dzimtei.',
  goals: ['nosaukt 11 krāsas', 'saskaņot īpašības vārdu: *en stor bil, et stort hus, store biler*', 'zināt izņēmumus: *hyggelig, norsk, blått, liten — lite — små*'],
  th: [
    { h: 'Trīs formas', html: `
<div class="scheme"><h4>🧩 Galvenais</h4>
<div class="tbl"><table><thead><tr><th><b class="gl g-en">en</b> / <b class="gl g-ei">ei</b></th><th><b class="gl g-et">et</b> → + t</th><th>daudzskaitlis → + e</th></tr></thead><tbody>
<tr><td><i class="no">en stor bil<br>ei stor bok</i></td><td><i class="no">et stor<b>t</b> hus</i></td><td><i class="no">stor<b>e</b> biler</i></td></tr>
</tbody></table></div></div>
<div class="viz" data-viz="build" data-w="stor+=stor|en stor bil — liela mašīna;stor+t=stort|et stort hus — liela māja;stor+e=store|store hus — lielas mājas;fin+t=fint|et fint bilde — jauka bilde;varm+e=varme|varme dager — siltas dienas"></div>
<p>Tas pats notiek, kad īpašības vārds stāv aiz <i class="no">er</i>:</p>
<div class="tbl"><table><tbody>
<tr><td><i class="no">Bilen er stor.</i></td><td>Mašīna ir liela.</td></tr>
<tr><td><i class="no">Huset er stor<b>t</b>.</i></td><td>Māja ir liela.</td></tr>
<tr><td><i class="no">Bilene er stor<b>e</b>.</i></td><td>Mašīnas ir lielas.</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Latviešu palīgs</h4><p>Arī latviski īpašības vārds pielāgojas: «liel<b>s</b> galds, liel<b>a</b> māja, liel<b>as</b> mājas». Norvēģu valodā formu ir mazāk — tikai trīs, un tās nemainās pēc locījumiem.</p></div>` },
    { h: 'Izņēmumi', html: `
<div class="tbl"><table><thead><tr><th>kas</th><th>et forma</th><th>piemērs</th></tr></thead><tbody>
<tr><td>beidzas ar <b>-ig</b></td><td>bez t</td><td><i class="no">et hyggelig hus</i></td></tr>
<tr><td>beidzas ar <b>-sk</b></td><td>bez t</td><td><i class="no">et norsk flagg</i>, <i class="no">et fantastisk bilde</i></td></tr>
<tr><td>beidzas ar līdzskani + <b>t</b></td><td>bez izmaiņām</td><td><i class="no">et svart hus</i>, <i class="no">et lett spørsmål</i></td></tr>
<tr><td>beidzas ar patskani (<b>blå, ny, grå</b>)</td><td>+ <b>tt</b></td><td><i class="no">et blått hav</i>, <i class="no">et nytt hus</i></td></tr>
<tr><td>patskanis + <b>t</b> (<b>hvit, søt</b>)</td><td>+ t → <b>tt</b></td><td><i class="no">et hvitt hus</i>, <i class="no">et søtt barn</i></td></tr>
<tr><td><b>rosa, lilla, oransje, bra</b></td><td>nemainās nekad</td><td><i class="no">et rosa hus, rosa biler</i></td></tr>
</tbody></table></div>
<div class="box"><h4>💡 Trīs nerātnie vārdi</h4><p><b>liten</b> (mazs): <i class="no">en liten bil</i>, <i class="no">ei lita bok</i>, <i class="no">et lite hus</i>, <i class="no">små hus</i>.<br>
<b>gammel</b> (vecs): <i class="no">et gammelt hus</i>, bet daudzskaitlī <i class="no">gamle hus</i> — viens m pazūd.<br>
<b>glad</b> (priecīgs): <i class="no">et glad barn</i> — bez t.</p></div>` },
    { h: 'Krāsas', html: `
<div class="tbl"><table><thead><tr><th>krāsa</th><th>norvēģiski</th><th>et forma</th></tr></thead><tbody>
<tr><td><span class="swatch" style="background:#d33"></span>sarkans</td><td><i class="no">rød</i> [rø:]</td><td><i class="no">rødt</i> [røt]</td></tr>
<tr><td><span class="swatch" style="background:#2a62c9"></span>zils</td><td><i class="no">blå</i> [blō]</td><td><i class="no">blått</i> [blot]</td></tr>
<tr><td><span class="swatch" style="background:#2e9d4a"></span>zaļš</td><td><i class="no">grønn</i> [grøn]</td><td><i class="no">grønt</i></td></tr>
<tr><td><span class="swatch" style="background:#f2c818"></span>dzeltens</td><td><i class="no">gul</i> [gʉ:l]</td><td><i class="no">gult</i></td></tr>
<tr><td><span class="swatch" style="background:#fff"></span>balts</td><td><i class="no">hvit</i> [vīt]</td><td><i class="no">hvitt</i></td></tr>
<tr><td><span class="swatch" style="background:#111"></span>melns</td><td><i class="no">svart</i> [sva(r)t]</td><td><i class="no">svart</i></td></tr>
<tr><td><span class="swatch" style="background:#999"></span>pelēks</td><td><i class="no">grå</i> [grō]</td><td><i class="no">grått</i></td></tr>
<tr><td><span class="swatch" style="background:#8a5a2b"></span>brūns</td><td><i class="no">brun</i> [brʉ:n]</td><td><i class="no">brunt</i></td></tr>
<tr><td><span class="swatch" style="background:#f4a6c0"></span>rozā</td><td><i class="no">rosa</i> [rū:sa]</td><td><i class="no">rosa</i></td></tr>
<tr><td><span class="swatch" style="background:#8e5bc4"></span>violets</td><td><i class="no">lilla</i> [lilla]</td><td><i class="no">lilla</i></td></tr>
<tr><td><span class="swatch" style="background:#f28a1e"></span>oranžs</td><td><i class="no">oransje</i> [oˈranšə]</td><td><i class="no">oransje</i></td></tr>
</tbody></table></div>
<p>Jautājums: <i class="no">Hvilken farge har …?</i> — Kādā krāsā ir …? <i class="no">Hvilken farge har bilen? — Den er rød.</i></p>` }
  ],
  words: [
    ['stor', 'liels', 'stūr', '🐘'],
    ['liten', 'mazs', 'lī:tən', '🐭'],
    ['ny', 'jauns', 'ny:', '✨'],
    ['gammel', 'vecs', 'gamməl', '🏚️'],
    ['fin', 'jauks, smalks', 'fīn', '🌸'],
    ['varm', 'silts, karsts', 'varm', '🔥'],
    ['kald', 'auksts', 'kal', '🧊'],
    ['tung', 'smags', 'tuŋ', '🏋️'],
    ['lett', 'viegls', 'let', '🪶'],
    ['dårlig', 'slikts', 'dō(r)li', '👎'],
    ['rød', 'sarkans', 'rø:', '🟥'],
    ['grønn', 'zaļš', 'grøn', '🟩'],
    ['gul', 'dzeltens', 'gʉ:l', '🟨'],
    ['svart', 'melns', 'sva(r)t', '⬛'],
    ['en farge', 'krāsa', 'fargə', '🎨']
  ],
  read: [
    ['et stort, rødt hus', 'et stū(r)t, røt hʉ:s', 'liela, sarkana māja', '🏠'],
    ['Havet er blått.', 'hā:və ær blot', 'Jūra ir zila.', '🌊'],
    ['små, grå mus', 'smō, grō mʉ:s', 'mazas, pelēkas peles', '🐭🐭'],
    ['Hvilken farge har katten?', 'vilkən fargə hār kattən', 'Kādā krāsā ir kaķis?', '🐈‍⬛'],
    ['Sekken er tung.', 'sekkən ær tuŋ', 'Mugursoma ir smaga.', '🎒']
  ],
  ex: [
    { type: 'gap', t: 'Pareizā forma', h: 'Ieraksti īpašības vārdu pareizajā formā. Pamatforma iekavās.', items: [
      { q: 'et ___ hus', a: 'stort', lv: '(stor) liela māja' },
      { q: 'en ___ bil', a: 'rød', lv: '(rød) sarkana mašīna' },
      { q: '___ biler', a: 'røde', lv: '(rød) sarkanas mašīnas' },
      { q: 'et ___ hav', a: 'blått', lv: '(blå) zila jūra' },
      { q: 'et ___ hus', a: 'hvitt', lv: '(hvit) balta māja' },
      { q: 'et ___ barn', a: 'lite', lv: '(liten) mazs bērns' },
      { q: '___ fugler', a: 'små', lv: '(liten) mazi putni' },
      { q: 'et ___ flagg', a: 'norsk', lv: '(norsk) norvēģu karogs' },
      { q: 'Huset er ___.', a: 'gammelt', lv: '(gammel) Māja ir veca.' },
      { q: 'Bøkene er ___.', a: 'gamle', lv: '(gammel) Grāmatas ir vecas.' }
    ] },
    { type: 'choice', t: 'Izvēlies formu', items: [
      { q: 'et ___ kart (veca karte)', o: ['*gammel*', '*gammelt*', '*gamle*'], a: 1 },
      { q: 'et ___ rom (jauka istaba)', o: ['*hyggelig*', '*hyggeligt*'], a: 0, why: '-ig — bez t.' },
      { q: 'et ___ hus (rozā māja)', o: ['*rosa*', '*rosat*'], a: 0, why: '*rosa* nemainās.' },
      { q: 'et ___ glass (pelēka glāze)', o: ['*grå*', '*grått*', '*gråt*'], a: 1 },
      { q: 'Kaffen er ___. (Kafija ir karsta.)', o: ['*varm*', '*varmt*', '*varme*'], a: 0, why: '*en kaffe* — pamatforma.' },
      { q: 'Barna er ___. (Bērni ir priecīgi.)', o: ['*glad*', '*glade*', '*gladt*'], a: 1 }
    ] },
    { type: 'match', t: 'Krāsas', pairs: [
      ['rød', 'sarkans'], ['blå', 'zils'], ['grønn', 'zaļš'], ['gul', 'dzeltens'], ['hvit', 'balts'], ['svart', 'melns'], ['grå', 'pelēks'], ['lilla', 'violets']
    ] },
    { type: 'sort', t: 'Vai et formai vajag t?', h: 'Kā būs *et* vārdam: pievieno t vai paliek bez izmaiņām?', cats: ['+ t vai + tt', 'bez izmaiņām'], items: [
      ['stor', 0], ['hyggelig', 1, '-ig — bez t.'], ['blå', 0, '*blått*.'], ['norsk', 1, '-sk — bez t.'], ['fin', 0], ['svart', 1, 'Jau beidzas ar t.'], ['rosa', 1], ['ny', 0, '*nytt*.'], ['glad', 1], ['kald', 0, '*kaldt*.']
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Jeg har et stort hus.', lv: 'Man ir liela māja.' },
      { w: 'Bilen er ny og rød.', lv: 'Mašīna ir jauna un sarkana.' },
      { w: 'Hvilken farge har sekken?', lv: 'Kādā krāsā ir mugursoma?' },
      { w: 'Vi har to små barn.', lv: 'Mums ir divi mazi bērni.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Ar *et* vārdu īpašības vārdam parasti pievieno *-t*.', a: true },
      { q: 'Daudzskaitlī pievieno *-e*: *store biler*.', a: true },
      { q: '*et hyggeligt hus* ir pareizi.', a: false, why: '-ig — bez t: *et hyggelig hus*.' },
      { q: '*liten* daudzskaitlī ir *små*.', a: true },
      { q: '*Huset er stor* ir pareizi.', a: false, why: '*huset* ir et vārds: *Huset er stort.*' }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Apraksti savu māju vai istabu 3 teikumos. Izmanto krāsas!', items: [
      { q: 'Tavs apraksts:', model: '*Huset mitt er lite og gult. Rommet mitt er hyggelig. Jeg har en grønn stol og et stort, hvitt bord.*' }
    ] }
  ],
  story: {
    title: '18. nodaļa. Sekken',
    intro: 'Pelle kravā mugursomu. Kādās krāsās ir viņa mantas?',
    p: [
      ['Pelle pakker en liten, blå sekk.', '[pellə pakkər ēn lītən, blō sekk] — Pelle kravā mazu, zilu mugursomu.'],
      ['Han tar med boka til bestemor, en rød kopp og et lite brød.', '[han tār mē būka til bestəmūr, ēn rø: kopp o et lītə brø:] — Viņš paņem līdzi vecmāmiņas grāmatu, sarkanu krūzīti un mazu maizes klaipiņu.'],
      ['Kartet er gammelt og gult. Han legger det øverst i sekken.', '[ka(r)tə ær gamməlt o gʉlt. han leggər de ø:və(r)st ī sekkən] — Karte ir veca un dzeltena. Viņš to noliek mugursomā pašā augšā.'],
      ['Mamma kommer med et varmt, grønt skjerf. «Det er kaldt over havet,» sier hun.', '[mamma kommər mē et varmt, grønt šærf. de ær kalt ōvər hāvə, sīər hʉn] — Mamma atnes siltu, zaļu šalli. «Pāri jūrai ir auksti,» viņa saka.'],
      ['Sekken er tung, men Pelle er sterk nå.', '[sekkən ær tʉŋ, men pellə ær stærk nō] — Mugursoma ir smaga, bet Pelle tagad ir stiprs.'],
      ['«Nå er jeg klar,» sier han. «I morgen tidlig reiser jeg.»', '[nō ær jæi klār, sīər han. ī mōrn tīli ræisər jæi] — «Tagad es esmu gatavs,» viņš saka. «Rīt agri no rīta es došos ceļā.»']
    ],
    gl: [['pakker', 'kravā'], ['en sekk', 'mugursoma'], ['boka til bestemor', 'vecmāmiņas grāmata'], ['legger', 'noliek'], ['øverst', 'pašā augšā'], ['et skjerf', 'šalle'], ['klar', 'gatavs'], ['i morgen tidlig', 'rīt agri']],
    end: 'Ievēro: boka til bestemor — «vecmāmiņas grāmata». Tā norvēģi bieži izsaka piederību: kartet til bestefar — vectēva karte.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvilken farge har sekken? — Kādā krāsā ir mugursoma?', o: ['*blå*', '*rød*', '*gul*'], a: 0 },
      { q: 'Hvordan er kartet? — Kāda ir karte?', o: ['*nytt og hvitt*', '*gammelt og gult*', '*stort og grønt*'], a: 1 },
      { q: 'Hva gir mamma Pelle? — Ko mamma dod Pellem?', o: ['*et grønt skjerf*', '*en rød kopp*', '*et kart*'], a: 0 },
      { q: 'Når reiser Pelle? — Kad Pelle dodas ceļā?', o: ['*i kveld*', '*i morgen tidlig*', '*om en uke*'], a: 1 }
    ] }
  }
});
