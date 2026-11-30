L({
  fake: [],
  n: 16, block: 'Teikums', t: 'Noliegums: ikke', no: 'Nektelse: ikke',
  pelle: 'Latviski «ne» pielīp pie darbības vārda: «nerunāju», «nezinu». Norvēģu *ikke* ir patstāvīgs vārds ar savu vietu teikumā. Un, starp citu, mammas šo vārdu ļoti mīl. Īpaši manējā.',
  goals: ['likt *ikke* pareizajā vietā: *Jeg snakker ikke norsk.*', 'lietot *aldri, alltid, ofte* tajā pašā vietā', 'teikt *ingen* un *ingenting*: *Jeg ser ingenting.*', 'lietot *ikke sant?* — «vai ne?»'],
  th: [
    { h: 'ikke — uzreiz pēc darbības vārda', html: `
<div class="scheme"><h4>🧩 Galvenais</h4><p>Latviski: «Es <b>ne</b>runāju norvēģiski». Norvēģiski: <i class="no">Jeg snakker <b>ikke</b> norsk.</i> — <b>ikke</b> stāv <b>aiz</b> darbības vārda.</p></div>
<div class="viz" data-viz="v2" data-rows="Jeg|snakker|ikke norsk.|Es nerunāju norvēģiski.;Pelle|er|ikke redd.|Pellem nav bail.;Vi|har|ikke bil.|Mums nav mašīnas.;Hun|liker|ikke regn.|Viņai nepatīk lietus."></div>
<p>Ja priekšmets stāv aiz darbības vārda (pēc <i class="no">i dag</i> vai jautājumā), <i class="no">ikke</i> nāk <b>pēc priekšmeta</b>:</p>
<div class="viz" data-viz="v2" data-rows="I dag|spiser|jeg ikke fisk.|Šodien es neēdu zivi.;Nå|regner|det ikke.|Tagad nelīst."></div>
<div class="viz" data-viz="v2" data-h="1. vieta — darbības vārds|priekšmets|pārējais" data-rows="Snakker|du|ikke norsk?|Vai tu nerunā norvēģiski?;Er|det|ikke kaldt?|Vai nav auksti?"></div>` },
    { h: 'aldri, alltid, ofte — tajā pašā vietā', html: `
<p>Īsie vārdiņi, kas saka «cik bieži», stāv tur pat, kur <i class="no">ikke</i>:</p>
<div class="tbl"><table><tbody>
<tr><td><i class="no">Jeg drikker <b>aldri</b> te.</i></td><td>Es nekad nedzeru tēju.</td></tr>
<tr><td><i class="no">Pelle drikker <b>alltid</b> kaffe.</i></td><td>Pelle vienmēr dzer kafiju.</td></tr>
<tr><td><i class="no">Det regner <b>ofte</b> på Røst.</i></td><td>Røst salā bieži līst.</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Tikai viens noliegums</h4><p>Latviski sakām «Es <b>ne</b>kad <b>ne</b>dzeru», «Es <b>ne</b>ko <b>ne</b>redzu» — divi noliegumi. Norvēģiski noliegums ir <b>viens</b>: <i class="no">Jeg drikker <b>aldri</b> te.</i> <i class="no">Jeg ser <b>ingenting</b>.</i> Ja pievienosi vēl <i class="no">ikke</i> — būs kļūda.</p></div>` },
    { h: 'ingen, ingenting, ikke noe', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">ingen</i> + lietvārds</td><td>neviens, nav neviena</td><td><i class="no">Jeg har <b>ingen</b> søsken.</i> — Man nav brāļu un māsu.</td></tr>
<tr><td><i class="no">ingen</i></td><td>neviens (cilvēks)</td><td><i class="no"><b>Ingen</b> vet.</i> — Neviens nezina.</td></tr>
<tr><td><i class="no">ingenting</i></td><td>nekas</td><td><i class="no">Jeg ser <b>ingenting</b>.</i> — Es neko neredzu.</td></tr>
<tr><td><i class="no">ikke noe</i></td><td>nekāds (ar et vārdu), nekas</td><td><i class="no">Jeg har <b>ikke noe</b> kart.</i> — Man nav kartes.</td></tr>
</tbody></table></div>
<p>Tikpat pareizi ir arī vienkārši ar <i class="no">ikke</i>: <i class="no">Jeg har ikke bil.</i> — Man nav mašīnas.</p>` },
    { h: 'ikke sant? — vai ne?', html: `
<p>Norvēģi ļoti bieži teikuma beigās piebilst <i class="no">ikke sant?</i> — «vai ne?», «taisnība?»: <i class="no">Det er kaldt i dag, ikke sant?</i> — Šodien ir auksti, vai ne?</p>` }
  ],
  words: [
    ['ikke', 'ne (noliegums)', 'ikkə', '🚫'],
    ['aldri', 'nekad', 'aldri', '🙅'],
    ['alltid', 'vienmēr', 'alti', '♾️'],
    ['ofte', 'bieži', 'oftə', '🔁'],
    ['ingen', 'neviens; nav neviena', 'iŋən', '0️⃣'],
    ['ingenting', 'nekas', 'iŋəntiŋ', '🫙'],
    ['ikke sant?', 'vai ne?', 'ikkə sant', '🤝'],
    ['redd', 'nobijies', 'red', '😨'],
    ['nok', 'pietiekami', 'nok', '✅'],
    ['lenger', 'vairs (ar ikke)', 'leŋər', '⏳'],
    ['greit', 'labi, norunāts', 'græit', '👌'],
    ['å love', 'apsolīt', 'ō lō:və', '🤞']
  ],
  read: [
    ['Jeg snakker ikke norsk.', 'jæi snakkər ikkə nošk', 'Es nerunāju norvēģiski.', '🤐'],
    ['Det regner ofte her.', 'de ræinər oftə hær', 'Šeit bieži līst.', '🌧️'],
    ['Jeg ser ingenting!', 'jæi sēr iŋəntiŋ', 'Es neko neredzu!', '🌫️'],
    ['Det er fint, ikke sant?', 'de ær fint, ikkə sant', 'Ir jauki, vai ne?', '🌸'],
    ['Pelle drikker alltid kaffe.', 'pellə drikkər alti kaffə', 'Pelle vienmēr dzer kafiju.', '☕']
  ],
  ex: [
    { type: 'gap', t: 'Pievieno ikke', h: 'Ieraksti darbības vārdu un *ikke* (divi vārdi).', items: [
      { q: 'Jeg snakker norsk. → Jeg ___ norsk.', a: 'snakker ikke' },
      { q: 'Pelle er redd. → Pelle ___ redd.', a: 'er ikke' },
      { q: 'Vi bor i Oslo. → Vi ___ i Oslo.', a: 'bor ikke' },
      { q: 'Hun liker kaffe. → Hun ___ kaffe.', a: 'liker ikke' },
      { q: 'De forstår. → De ___.', a: 'forstår ikke' }
    ] },
    { type: 'gap', t: 'ikke pēc priekšmeta', h: 'Teikums sākas ar laika vārdu vai ir jautājums. Ieraksti priekšmetu un *ikke*.', items: [
      { q: 'I dag spiser ___ fisk.', a: 'jeg ikke', lv: 'Šodien es neēdu zivi.' },
      { q: 'Nå regner ___.', a: 'det ikke', lv: 'Tagad nelīst.' },
      { q: 'Snakker ___ norsk?', a: 'du ikke', lv: 'Vai tu nerunā norvēģiski?' },
      { q: 'I morgen reiser ___.', a: 'vi ikke', lv: 'Rīt mēs nebraucam.' }
    ] },
    { type: 'choice', t: 'Kur stāv ikke?', items: [
      { q: 'Es nezinu.', o: ['*Jeg ikke vet.*', '*Jeg vet ikke.*'], a: 1 },
      { q: 'Šodien nav auksti.', o: ['*I dag er det ikke kaldt.*', '*I dag er ikke det kaldt.*'], a: 0, why: 'Pēc inversijas: darbības vārds + priekšmets + *ikke*.' },
      { q: 'Es nekad neēdu gaļu.', o: ['*Jeg spiser aldri kjøtt.*', '*Jeg spiser ikke aldri kjøtt.*'], a: 0, why: 'Tikai viens noliegums.' },
      { q: 'Es neko neredzu.', o: ['*Jeg ser ikke ingenting.*', '*Jeg ser ingenting.*'], a: 1 },
      { q: 'Man nav brāļu un māsu.', o: ['*Jeg har ingen søsken.*', '*Jeg har ikke ingen søsken.*'], a: 0 },
      { q: 'Pelle vienmēr dzer kafiju.', o: ['*Pelle alltid drikker kaffe.*', '*Pelle drikker alltid kaffe.*'], a: 1 }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Jeg snakker ikke engelsk.', lv: 'Es nerunāju angliski.' },
      { w: 'Det regner aldri her.', lv: 'Šeit nekad nelīst.' },
      { w: 'Hun er ikke student.', lv: 'Viņa nav studente.' },
      { w: 'I dag er jeg ikke trøtt.', lv: 'Šodien es neesmu noguris (nogurusi).' },
      { w: 'Det er kaldt, ikke sant?', lv: 'Ir auksti, vai ne?' }
    ] },
    { type: 'sort', t: 'Pareizi vai kļūda?', cats: ['pareizi', 'kļūda'], items: [
      ['Jeg vet ikke.', 0], ['Jeg ikke forstår.', 1, 'Pareizi: *Jeg forstår ikke.*'], ['Nå sover han ikke.', 0], ['Vi har ingen bil.', 0], ['Jeg ser ikke ingenting.', 1, 'Viens noliegums: *Jeg ser ingenting.*'], ['Pelle er aldri trøtt.', 0], ['I dag ikke regner det.', 1, 'Pareizi: *I dag regner det ikke.*']
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: '*ikke* stāv aiz darbības vārda.', a: true },
      { q: 'Norvēģu valodā, tāpat kā latviešu, var būt divi noliegumi teikumā.', a: false },
      { q: '*aldri* un *alltid* stāv tajā pašā vietā kā *ikke*.', a: true },
      { q: '*ikke sant?* nozīmē «vai ne?».', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Uzraksti 3 teikumus par to, ko tu nedari vai nekad nedari.', items: [
      { q: 'Tavi teikumi:', model: '*Jeg spiser ikke kjøtt. Jeg drikker aldri kaffe om kvelden. Jeg snakker ikke norsk — ennå!*' }
    ] }
  ],
  story: {
    title: '16. nodaļa. Nei, Pelle!',
    intro: 'Pelle pastāsta mammai par savu plānu. Skaiti, cik reizes atradīsi ikke!',
    p: [
      ['Pelle forteller mamma om kartet og om Oslo.', '[pellə fu(r)tellər mamma om ka(r)tə o om uslu] — Pelle stāsta mammai par karti un par Oslo.'],
      ['«Nei!» sier mamma. «Du reiser ikke! Du er ikke stor nok.»', '[næi! sīər mamma. dʉ: ræisər ikkə! dʉ: ær ikkə stūr nokk] — «Nē!» saka mamma. «Tu nekur nebrauksi! Tu neesi pietiekami liels.»'],
      ['«Men jeg flyr godt nå,» sier Pelle. «Og jeg er ikke redd.»', '[men jæi fly:r gott nō, sīər pellə. o jæi ær ikkə redd] — «Bet es tagad labi lidoju,» saka Pelle. «Un man nav bail.»'],
      ['Pappa ser på Pelle. «Han er ikke liten lenger,» sier han.', '[pappa sēr pō pellə. han ær ikkə lītən leŋər, sīər han] — Tētis skatās uz Pelli. «Viņš vairs nav mazs,» viņš saka.'],
      ['Mamma sier ingenting. Lenge.', '[mamma sīər iŋəntiŋ. leŋə] — Mamma neko nesaka. Ilgi.'],
      ['Så sukker hun. «Greit. Men du flyr aldri alene over havet om natta!»', '[sō sʉkkər hʉn. græit. men dʉ: fly:r aldri alēnə ōvər hāvə om natta!] — Tad viņa nopūšas. «Labi. Bet tu nekad nelido viens pāri jūrai naktī!»'],
      ['«Aldri,» lover Pelle.', '[aldri, lōvər pellə] — «Nekad,» apsola Pelle.']
    ],
    gl: [['forteller', 'stāsta'], ['stor nok', 'pietiekami liels'], ['godt', 'labi'], ['lenger', 'vairs'], ['sukker', 'nopūšas'], ['greit', 'labi, norunāts'], ['alene', 'viens pats'], ['om natta', 'naktī'], ['lover', 'apsola']],
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hva sier mamma først? — Ko mamma saka vispirms?', o: ['*Ja!*', '*Nei!*', '*Greit.*'], a: 1 },
      { q: 'Er Pelle redd? — Vai Pellem ir bail?', o: ['*Ja.*', '*Nei, han er ikke redd.*'], a: 1 },
      { q: 'Hva sier pappa? — Ko saka tētis?', o: ['*Han er ikke liten lenger.*', '*Han reiser ikke.*'], a: 0 },
      { q: 'Hva lover Pelle? — Ko Pelle apsola?', o: ['*Han flyr aldri alene over havet om natta.*', '*Han spiser aldri fisk.*'], a: 0 }
    ] }
  }
});
