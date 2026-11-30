L({
  fake: [],
  n: 14, block: 'Teikums', t: 'Vārdu kārtība: darbības vārds otrajā vietā', no: 'Ordstilling: V2',
  pelle: 'Latviešu valodā vārdus var likt gandrīz kā grib: «Šodien es ēdu zivi», «Zivi es šodien ēdu»… Norvēģu valodā ir viens dzelzs likums: darbības vārds vienmēr stāv otrajā vietā. Kā tuklītis savā alā — vienmēr savā vietā.',
  goals: ['zināt likumu V2: darbības vārds ir teikuma otrajā elementā', 'veidot teikumus ar *i dag, nå, så, om kvelden* sākumā: *I dag spiser jeg fisk.*', 'zināt, ka *og, men* vietu neaizņem'],
  th: [
    { h: 'Dzelzs likums: V2', html: `
<div class="scheme"><h4>🧩 Galvenais</h4><p>Apgalvojuma teikumā darbības vārds (tagadnē — tas ar <b>-r</b>) vienmēr ir <b>2. vietā</b>. Ja 1. vietā nav teikuma priekšmets (jeg, Pelle…), priekšmets pārlec <b>aiz</b> darbības vārda.</p></div>
<div class="viz" data-viz="v2" data-rows="Jeg|spiser|fisk i dag.|Es šodien ēdu zivi.;I dag|spiser|jeg fisk.|Šodien es ēdu zivi.;Fisk|spiser|jeg i dag.|Zivi es šodien ēdu (uzsvars uz zivi).;Om kvelden|leser|Pelle ei bok.|Vakarā Pelle lasa grāmatu.;Nå|reiser|vi.|Tagad mēs dodamies ceļā."></div>
<p>Ievēro: «vieta» nav viens vārds, bet viena teikuma daļa. <i class="no">Om kvelden</i>, <i class="no">hver morgen</i>, <i class="no">på Røst</i> — katra aizņem tieši <b>1. vietu</b>.</p>` },
    { h: 'Ko bieži liek sākumā', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">i dag</i> — šodien</td><td><i class="no">I dag <b>er</b> det kaldt.</i></td></tr>
<tr><td><i class="no">i morgen</i> — rīt</td><td><i class="no">I morgen <b>reiser</b> Pelle.</i></td></tr>
<tr><td><i class="no">i kveld</i> — šovakar</td><td><i class="no">I kveld <b>spiser</b> vi fisk.</i></td></tr>
<tr><td><i class="no">nå</i> — tagad</td><td><i class="no">Nå <b>forstår</b> jeg.</i></td></tr>
<tr><td><i class="no">så</i> — tad, pēc tam</td><td><i class="no">Så <b>flyr</b> han hjem.</i></td></tr>
<tr><td><i class="no">her</i> — šeit</td><td><i class="no">Her <b>bor</b> bestemor.</i></td></tr>
</tbody></table></div>
<p>Viens izņēmums: pēc <i class="no">kanskje</i> (varbūt) der abi varianti — <i class="no">Kanskje <b>er</b> han der</i> un <i class="no">Kanskje han <b>er</b> der</i>.</p>
<div class="box warn"><h4>⚠️ Biežākā kļūda</h4><p>Latviski «Šodien <b>es</b> ēdu» ir normāli, tāpēc gribas teikt <i class="no">I dag jeg spiser</i>. Tā ir kļūda! Darbības vārds trešajā vietā — norvēģu ausij tas skan ļoti svešādi. Pareizi: <i class="no">I dag <b>spiser jeg</b>.</i></p></div>` },
    { h: 'og, men — «nulles» vieta', html: `
<p>Saikļi <i class="no">og</i> (un), <i class="no">men</i> (bet), <i class="no">eller</i> (vai) vietu neaizņem — pēc tiem skaitīšana sākas no jauna:</p>
<div class="viz" data-viz="v2" data-h="(saiklis) + 1. vieta|2. vieta — darbības vārds|pārējais" data-rows="men jeg|er|glad.|…bet es esmu priecīgs.;og så|flyr|han hjem.|…un tad viņš lido mājās."></div>
<p><i class="no">Pelle er trøtt, men han er glad.</i> — Pelle ir noguris, bet priecīgs. Pēc <i class="no">men</i> — parastais V2.</p>
<div class="box lv"><h4>🇱🇻 Kā pārbaudīt sevi</h4><p>Atrodi darbības vārdu un saskaiti teikuma daļas pirms tā. Jābūt tieši <b>vienai</b>. Ja ir divas (<i class="no">I dag</i> + <i class="no">jeg</i>) — maini vietām.</p></div>` }
  ],
  words: [
    ['i dag', 'šodien', 'ī dāg', '📆'],
    ['i morgen', 'rīt', 'ī mō(r)n', '🔜'],
    ['i kveld', 'šovakar', 'ī kvel', '🌇'],
    ['nå', 'tagad', 'nō', '⏱️'],
    ['så', 'tad, pēc tam', 'sō', '➡️'],
    ['der', 'tur', 'dær', '👉'],
    ['hver dag', 'katru dienu', 'vær dāg', '🔁'],
    ['om morgenen', 'no rīta (parasti)', 'om mō(r)nən', '🌅'],
    ['om kvelden', 'vakarā (parasti)', 'om kvellən', '🌙'],
    ['først', 'vispirms', 'fø(r)št', '1️⃣'],
    ['etterpå', 'pēc tam', 'ettərpō', '⏭️'],
    ['kanskje', 'varbūt', 'kanšə', '🤷'],
    ['men', 'bet', 'men', 't:men'],
    ['eller', 'vai', 'ellər', 't:eller']
  ],
  read: [
    ['I dag er det kaldt.', 'ī dāg ær de kalt', 'Šodien ir auksti.', '🥶'],
    ['Nå forstår jeg!', 'nō foˈštōr jæi', 'Tagad es saprotu!', '💡'],
    ['I morgen reiser vi.', 'ī mō(r)n ræisər vī', 'Rīt mēs braucam.', '🧳'],
    ['Her bor bestemor.', 'hær būr ˈbestəmūr', 'Šeit dzīvo vecmāmiņa.', '🏡'],
    ['Kanskje er han der.', 'kanšə ær han dær', 'Varbūt viņš ir tur.', '🗺️']
  ],
  ex: [
    { type: 'choice', t: 'Kurš teikums ir pareizs?', items: [
      { q: 'Šodien es ēdu zivi.', o: ['*I dag jeg spiser fisk.*', '*I dag spiser jeg fisk.*'], a: 1 },
      { q: 'Tagad mēs dodamies ceļā.', o: ['*Nå reiser vi.*', '*Nå vi reiser.*'], a: 0 },
      { q: 'Vakarā Pelle lasa.', o: ['*Om kvelden leser Pelle.*', '*Om kvelden Pelle leser.*'], a: 0 },
      { q: 'Rīt līs.', o: ['*I morgen regner det.*', '*I morgen det regner.*'], a: 0 },
      { q: 'Pelle ir noguris, bet viņš ir priecīgs.', o: ['*Pelle er trøtt, men er han glad.*', '*Pelle er trøtt, men han er glad.*'], a: 1, why: '*men* vietu neaizņem: *men* + *han* + *er*.' },
      { q: 'Šeit dzīvo Ola.', o: ['*Her bor Ola.*', '*Her Ola bor.*'], a: 0 }
    ] },
    { type: 'order', t: 'Saliec teikumu ar laika vārdu sākumā', h: 'Vispirms liec laika vārdu, tad uzreiz darbības vārdu.', items: [
      { w: 'I dag spiser Pelle fisk.', lv: 'Šodien Pelle ēd zivi.' },
      { w: 'Nå drikker jeg kaffe.', lv: 'Tagad es dzeru kafiju.' },
      { w: 'I kveld leser vi.', lv: 'Šovakar mēs lasām.' },
      { w: 'Om morgenen fisker han.', lv: 'No rīta viņš zvejo.' },
      { w: 'Så flyr Pelle hjem.', lv: 'Tad Pelle lido mājās.' },
      { w: 'I morgen reiser de til Oslo.', lv: 'Rīt viņi brauc uz Oslo.' }
    ] },
    { type: 'gap', t: 'Pārveido teikumu', h: 'Sāc teikumu ar doto vārdu. Ieraksti darbības vārdu un priekšmetu (divi vārdi).', items: [
      { q: 'Jeg drikker kaffe nå. → Nå ___ kaffe.', a: 'drikker jeg' },
      { q: 'Pelle flyr i dag. → I dag ___.', a: 'flyr Pelle' },
      { q: 'Vi spiser fisk i kveld. → I kveld ___ fisk.', a: 'spiser vi' },
      { q: 'Det regner i morgen. → I morgen ___.', a: 'regner det' },
      { q: 'Hun bor her. → Her ___.', a: 'bor hun' },
      { q: 'Jeg forstår nå. → Nå ___.', a: 'forstår jeg' }
    ] },
    { type: 'sort', t: 'Pareizi vai kļūda?', cats: ['pareizi', 'kļūda'], items: [
      ['I dag er det fint.', 0], ['Nå jeg leser.', 1, 'Pareizi: *Nå leser jeg.*'], ['Om kvelden sover Pelle.', 0], ['Så han flyr hjem.', 1, 'Pareizi: *Så flyr han hjem.*'], ['Jeg er glad, men jeg er trøtt.', 0], ['I morgen vi reiser.', 1, 'Pareizi: *I morgen reiser vi.*'], ['Her bor jeg.', 0], ['Kanskje er det bestefar.', 0]
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Apgalvojuma teikumā darbības vārds ir otrajā vietā.', a: true },
      { q: '*Om kvelden* ir divi vārdi, tāpēc tie aizņem divas vietas.', a: false, why: 'Tā ir viena teikuma daļa — viena vieta.' },
      { q: 'Pēc *men* teikums turpinās ar parasto kārtību: *men jeg er …*', a: true },
      { q: '*I dag jeg spiser* ir pareizi, jo latviski var «šodien es ēdu».', a: false }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Uzraksti 3 teikumus par savu dienu. Katru sāc ar laika vārdu: *I dag … Om kvelden … I morgen …*', items: [
      { q: 'Tava diena:', model: '*I dag jobber jeg. Om kvelden lærer jeg norsk. I morgen besøker jeg bestemor.*' }
    ] }
  ],
  story: {
    title: '14. nodaļa. Kartet',
    intro: 'Vecmāmiņai ir pārsteigums. Ievēro, kur stāv darbības vārdi.',
    p: [
      ['I kveld er bestemor stille. Så tar hun fram ei gammel eske.', '[ī kvell ær bestəmūr stillə. sō tār hʉn fram æi gamməl eskə] — Šovakar vecmāmiņa ir klusa. Tad viņa izņem vecu kārbu.'],
      ['I eska ligger et kart. Det er gult og gammelt.', '[ī eska liggər et ka(r)t. de ær gʉlt o gamməlt] — Kārbā guļ karte. Tā ir dzeltena un veca.'],
      ['«Kartet er fra bestefar,» sier hun. «Nå er det ditt.»', '[ka(r)tə ær frā bestəfār, sīər hʉn. nō ær de ditt] — «Karte ir no vectēva,» viņa saka. «Tagad tā ir tava.»'],
      ['På kartet ser Pelle fjell, øyer og byer.', '[pō ka(r)tə sēr pellə fjell, øyər o by:ər] — Kartē Pelle redz kalnus, salas un pilsētas.'],
      ['Langt i sør, i Oslo, er det et lite, rødt kryss.', '[laŋt ī sø:r, ī uslu, ær de et lītə, røtt kryss] — Tālu dienvidos, Oslo, ir mazs sarkans krustiņš.'],
      ['Lenge ser Pelle på krysset. Så sier han: «Kanskje er bestefar der!»', '[leŋə sēr pellə pō kryssə. sō sīər han: kanskə ær bestəfār dær!] — Ilgi Pelle skatās uz krustiņu. Tad viņš saka: «Varbūt vectēvs ir tur!»']
    ],
    gl: [['stille', 'kluss, klusa'], ['tar fram', 'izņem'], ['ei eske', 'kārba'], ['ligger', 'guļ'], ['gult', 'dzeltens'], ['ditt', 'tavs, tava'], ['fjell', 'kalni'], ['i sør', 'dienvidos'], ['et kryss', 'krustiņš'], ['lenge', 'ilgi']],
    end: 'Norvēģija no dienvidiem līdz ziemeļiem ir ap 1750 kilometru gara, bet tās krasta līnija ar visiem fjordiem ir vairāk nekā 25 000 kilometru — un ar salām vēl daudz garāka.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hva ligger i eska? — Kas guļ kārbā?', o: ['*et kart*', '*en fisk*', '*ei bok*'], a: 0 },
      { q: 'Hvem er kartet fra? — No kā ir karte?', o: ['*fra mamma*', '*fra bestefar*', '*fra Ola*'], a: 1 },
      { q: 'Hvor er krysset? — Kur ir krustiņš?', o: ['*på Røst*', '*i Bodø*', '*i Oslo*'], a: 2 },
      { q: 'Hvilken farge har krysset? — Kādā krāsā ir krustiņš?', o: ['*rødt*', '*blått*', '*gult*'], a: 0 }
    ] }
  }
});
