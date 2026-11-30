L({
  fake: ['bil min', 'min bilen'],
  n: 17, block: 'Teikums', t: 'Ģimene: mans, tavs, viņa', no: 'Familie og eiendomsord',
  pelle: 'Mana ģimene: mamma, tētis, septiņi brāļi un māsas un vecmāmiņa, kurai ir deviņdesmit gadu. Šodien iemācīsies ģimenes vārdus un to, kā teikt «mans» un «tavs». Norvēģi saka nevis «mana māja», bet «māja mana». Kā dzejā!',
  goals: ['nosaukt ģimenes locekļus: *mor, far, bror, søster, foreldre*', 'teikt *min, mi, mitt, mine* un *din, hans, hennes, vår, deres*', 'likt piederības vārdu aiz lietvārda: *huset mitt, boka mi*'],
  th: [
    { h: 'Ģimene', html: `
<div class="viz" data-viz="tree" data-l="besteforeldre — vecvecāki;foreldre — vecāki, onkel un tante;søsken — es, brāļi un māsas, brālēns" data-k="bestefar|bestemor;far|mor|onkel|tante;jeg|bror|søster|fetter"></div>
<div class="tbl"><table><tbody>
<tr><td><i class="no">foreldre</i></td><td>vecāki</td><td><i class="no">besteforeldre</i></td><td>vecvecāki</td></tr>
<tr><td><i class="no">en sønn</i></td><td>dēls</td><td><i class="no">ei datter</i></td><td>meita</td></tr>
<tr><td><i class="no">en mann</i></td><td>vīrs (arī vīrietis)</td><td><i class="no">ei kone</i></td><td>sieva</td></tr>
<tr><td><i class="no">en kjæreste</i></td><td>draugs, draudzene (pāra attiecībās)</td><td><i class="no">søsken</i></td><td>brāļi un māsas</td></tr>
<tr><td><i class="no">en fetter</i></td><td>brālēns</td><td><i class="no">ei kusine</i></td><td>māsīca</td></tr>
</tbody></table></div>
<p>Ikdienā bērni saka <i class="no">mamma</i> un <i class="no">pappa</i>, bet par vecākiem runājot — arī <i class="no">mor</i> un <i class="no">far</i>. Jautri: <i class="no">mormor</i> — mammas mamma, <i class="no">farmor</i> — tēta mamma, <i class="no">morfar</i>, <i class="no">farfar</i> — vectēvi. Vārds pats pasaka, no kuras puses!</p>` },
    { h: 'Mans, tavs, viņa…', html: `
<div class="scheme"><h4>🧩 Galvenais</h4>
<div class="tbl"><table><thead><tr><th></th><th><b class="gl g-en">en</b></th><th><b class="gl g-ei">ei</b></th><th><b class="gl g-et">et</b></th><th>daudzsk.</th></tr></thead><tbody>
<tr><td>mans, mana</td><td><b>min</b></td><td><b>mi</b></td><td><b>mitt</b></td><td><b>mine</b></td></tr>
<tr><td>tavs, tava</td><td><b>din</b></td><td><b>di</b></td><td><b>ditt</b></td><td><b>dine</b></td></tr>
<tr><td>mūsu</td><td><b>vår</b></td><td><b>vår</b></td><td><b>vårt</b></td><td><b>våre</b></td></tr>
<tr><td>viņa</td><td colspan="4"><b>hans</b> — nemainās</td></tr>
<tr><td>viņas</td><td colspan="4"><b>hennes</b> — nemainās</td></tr>
<tr><td>jūsu; viņu</td><td colspan="4"><b>deres</b> — nemainās</td></tr>
</tbody></table></div></div>
<p>«Mans», «tavs» un «mūsu» pielāgojas lietvārda dzimtei — tāpat kā artikuls. Atceries bildes: ūsas — <i class="no">min</i>, bantīte — <i class="no">mi</i>, pārgriezts — <i class="no">mitt</i>.</p>` },
    { h: 'Kur likt: aiz lietvārda!', html: `
<div class="scheme"><h4>🧩 Formula</h4><p>lietvārds <b>noteiktajā formā</b> + piederības vārds</p></div>
<div class="viz" data-viz="build" data-w="bilen+min=bilen min|mana mašīna;boka+mi=boka mi|mana grāmata;huset+mitt=huset mitt|mana māja;bilene+mine=bilene mine|manas mašīnas;søstera+hennes=søstera hennes|viņas māsa"></div>
<p>Var arī priekšā, kā latviski, bet tad lietvārds ir <b>bez</b> noteiktās galotnes: <i class="no">min bil, mitt hus</i>. Tā skan oficiālāk vai ar uzsvaru («<b>mana</b> mašīna, ne tava»). Runā visbiežāk — aiz lietvārda.</p>
<div class="box warn"><h4>⚠️ Biežākās kļūdas</h4><p><i class="no">min bilen</i> ✗ — divreiz «noteikts». <i class="no">bil min</i> ✗ — trūkst galotnes. Pareizi: <i class="no">bilen min</i> vai <i class="no">min bil</i>.</p></div>
<div class="box lv"><h4>🇱🇻 Latviešu palīgs</h4><p>Latviski «mans» mainās pēc locījuma (mans, mana, manam, manu…). Norvēģiski locījumu nav — formas ir tikai pēc dzimtes un skaitļa. Četras formas, un viss.</p></div>` }
  ],
  words: [
    ['foreldre', 'vecāki', 'forəldrə', '👨‍👩‍👧'],
    ['en sønn', 'dēls', 'søn', '👦'],
    ['ei datter', 'meita', 'dattər', '👧'],
    ['ei kone', 'sieva', 'kū:nə', '👰'],
    ['en kjæreste', 'draugs, draudzene', 'çæ:rəstə', '💑'],
    ['en onkel', 'tēvocis', 'oŋkəl', '🧔'],
    ['ei tante', 'tante', 'tantə', '👩‍🦰'],
    ['en fetter', 'brālēns', 'fettər', '🧒'],
    ['ei kusine', 'māsīca', 'kʉˈsī:nə', '👧'],
    ['en familie', 'ģimene', 'faˈmī:liə', '🏡'],
    ['min, mi, mitt, mine', 'mans, mana', 'min, mī, mitt, mī:nə', '🙋'],
    ['din, di, ditt, dine', 'tavs, tava', 'din, dī, ditt, dī:nə', '🫵'],
    ['hans', 'viņa', 'hans', '👨'],
    ['hennes', 'viņas', 'hennəs', '👩'],
    ['vår, vårt, våre', 'mūsu', 'vōr, vo(r)t, vō:rə', '👫']
  ],
  read: [
    ['Dette er familien min.', 'dettə ær faˈmī:liən min', 'Šī ir mana ģimene.', '👨‍👩‍👧‍👦'],
    ['Huset vårt er lite.', 'hʉ:sə vo(r)t ær lī:tə', 'Mūsu māja ir maza.', '🏠'],
    ['Hva heter søstera di?', 'vā hē:tər søstəra dī', 'Kā sauc tavu māsu?', '👧'],
    ['Bilen hans er rød.', 'bī:lən hans ær rø:', 'Viņa mašīna ir sarkana.', '🚗'],
    ['Hvor er bøkene mine?', 'vūr ær bø:kənə mī:nə', 'Kur ir manas grāmatas?', '📚']
  ],
  ex: [
    { type: 'choice', t: 'min, mi, mitt vai mine?', items: [
      { q: 'bilen ___ (mana mašīna)', o: ['*min*', '*mi*', '*mitt*'], a: 0 },
      { q: 'boka ___ (mana grāmata)', o: ['*min*', '*mi*', '*mitt*'], a: 1 },
      { q: 'huset ___ (mana māja)', o: ['*min*', '*mitt*', '*mine*'], a: 1 },
      { q: 'skoene ___ (manas kurpes)', o: ['*min*', '*mitt*', '*mine*'], a: 2 },
      { q: 'kartet ___ (tava karte)', o: ['*din*', '*ditt*', '*dine*'], a: 1 },
      { q: 'barna ___ (mūsu bērni)', o: ['*vår*', '*vårt*', '*våre*'], a: 2 },
      { q: 'katten ___ (viņas kaķis)', o: ['*hans*', '*hennes*', '*deres*'], a: 1 },
      { q: 'huset ___ (viņu māja)', o: ['*deres*', '*hennes*', '*vårt*'], a: 0 }
    ] },
    { type: 'gap', t: 'Ieraksti piederības vārdu', items: [
      { q: 'Dette er bilen ___.', a: 'min', lv: '(mans) Šī ir mana mašīna.' },
      { q: 'Hvor er boka ___?', a: 'di', lv: '(tavs) Kur ir tava grāmata?' },
      { q: 'Huset ___ er stort.', a: 'vårt', lv: '(mūsu) Mūsu māja ir liela.' },
      { q: 'Søstera ___ heter Kari.', a: 'hans', lv: '(viņa) Viņa māsu sauc Kari.' },
      { q: 'Barna ___ er små.', a: 'mine', lv: '(mans) Mani bērni ir mazi.' },
      { q: 'Kartet ___ er gammelt.', a: 'mitt', lv: '(mans) Mana karte ir veca.' },
      { q: 'Hva heter mora ___?', a: 'hennes', lv: '(viņas) Kā sauc viņas mammu?' }
    ] },
    { type: 'choice', t: 'Atrodi pareizo', items: [
      { q: 'mana mašīna', o: ['*min bilen*', '*bilen min*', '*bil min*'], a: 1 },
      { q: 'mana māja', o: ['*huset mitt*', '*huset min*', '*hus mitt*'], a: 0 },
      { q: 'mana grāmata (ar uzsvaru, priekšā)', o: ['*mi boka*', '*min bok*'], a: 1, why: 'Priekšā — lietvārds bez galotnes: *min bok*.' },
      { q: 'viņa vecāki', o: ['*foreldrene hans*', '*foreldrene hennes*'], a: 0 }
    ] },
    { type: 'match', t: 'Ģimene', pairs: [
      ['foreldre', 'vecāki'], ['søsken', 'brāļi un māsas'], ['en sønn', 'dēls'], ['ei datter', 'meita'], ['ei kone', 'sieva'], ['en fetter', 'brālēns'], ['mormor', 'mammas mamma'], ['farfar', 'tēta tēvs']
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Dette er broren min.', lv: 'Šis ir mans brālis.' },
      { w: 'Huset vårt er gammelt.', lv: 'Mūsu māja ir veca.' },
      { w: 'Hva heter faren din?', lv: 'Kā sauc tavu tēti?' },
      { w: 'Kona hans er lærer.', lv: 'Viņa sieva ir skolotāja.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Runā visbiežāk saka *bilen min*, nevis *min bil*.', a: true },
      { q: '*min bilen* ir pareizi.', a: false },
      { q: '*hans* un *hennes* nemaina formu.', a: true },
      { q: '*mormor* ir tēta mamma.', a: false, why: '*mor* + *mor* — mammas mamma.' },
      { q: '*et* vārdam saka *mitt*: *huset mitt*.', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Pastāsti par savu ģimeni 3–4 teikumos.', items: [
      { q: 'Tava ģimene:', model: '*Familien min er ikke stor. Mora mi heter Inga, og faren min heter Juris. Jeg har en bror. Broren min er tjue år.*' }
    ] }
  ],
  story: {
    title: '17. nodaļa. Familien min',
    intro: 'Pēdējais vakars Røst salā.',
    p: [
      ['Det er siste kveld på Røst. Hele familien sitter sammen i hula.', '[de ær sistə kvell pō røst. hēlə famīliən sittər sammən ī hʉ:la] — Ir pēdējais vakars Røst salā. Visa ģimene sēž kopā alā.'],
      ['Pelle ser på mamma, pappa og søsknene. «Jeg savner dere allerede,» sier han.', '[pellə sēr pō mamma, pappa o søskənə. jæi savnər dērə allerēdə, sīər han] — Pelle skatās uz mammu, tēti, brāļiem un māsām. «Es jau tagad pēc jums skumstu,» viņš saka.'],
      ['Mamma gir ham en klem. «Gutten min,» sier hun.', '[mamma jīr ham ēn klemm. gʉttən mīn, sīər hʉn] — Mamma viņu apskauj. «Mans puika,» viņa saka.'],
      ['Pappa smiler. «Vi er stolte av deg, Pelle.»', '[pappa smīlər. vī ær stoltə av dæi, pellə] — Tētis smaida. «Mēs lepojamies ar tevi, Pelle.»'],
      ['Bestemor sier: «Ta med boka mi. Den er om sjømenn, akkurat som bestefaren din.»', '[bestəmūr sīər: tā mē būka mī. denn ær om šø:men, akkʉrāt som bestəfārən dīn] — Vecmāmiņa saka: «Paņem līdzi manu grāmatu. Tā ir par jūrniekiem — tādiem kā tavs vectēvs.»'],
      ['Lillebroren hans sover allerede. Han snorker.', '[lillebrūrən hans sōvər allerēdə. han snorkər] — Viņa mazais brālis jau guļ. Viņš krāc.'],
      ['Pelle ler. «Familien min er den beste i hele Norge,» tenker han.', '[pellə lēr. famīliən mīn ær denn bestə ī hēlə norgə, teŋkər han] — Pelle smejas. «Mana ģimene ir labākā visā Norvēģijā,» viņš domā.']
    ],
    gl: [['siste', 'pēdējais'], ['hele', 'visa'], ['savner', 'skumst pēc'], ['allerede', 'jau'], ['en klem', 'apskāviens'], ['stolte av', 'lepojas ar'], ['ta med', 'paņem līdzi'], ['lillebroren', 'mazais brālis'], ['snorker', 'krāc'], ['den beste', 'labākā']],
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvor sitter familien? — Kur sēž ģimene?', o: ['*i hula*', '*på taket*', '*i båten*'], a: 0 },
      { q: 'Hva sier mamma? — Ko saka mamma?', o: ['*Gutten min.*', '*Ha det.*', '*Nei!*'], a: 0 },
      { q: 'Hva tar Pelle med? — Ko Pelle paņem līdzi?', o: ['*ei bok*', '*en kopp*', '*en fisk*'], a: 0, why: 'Vecmāmiņa saka: *Ta med boka mi.*' },
      { q: 'Hva gjør lillebroren? — Ko dara mazais brālis?', o: ['*Han synger.*', '*Han sover og snorker.*'], a: 1 }
    ] }
  }
});
