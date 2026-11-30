L({
  fake: ['kanr', 'vilr'],
  n: 21, block: 'Ikdiena', t: 'Varu, gribu, vajag: modālie verbi', no: 'Modalverb: kan, vil, skal, må',
  pelle: 'Atceries likumu «tagadne = + r»? Šodien — pieci dumpinieki, kas šo likumu neievēro: *kan, vil, skal, må, bør*. Bez tiem nevar ne pasūtīt kafiju, ne lūgt palīdzību, ne plānot ceļojumu uz Oslo.',
  goals: ['lietot *kan, vil, skal, må, bør*', 'pēc tiem likt nenoteiksmi bez *å*: *Jeg kan svømme.*', 'teikt *Jeg vil ha …* un *Skal vi …?*', 'atšķirt *må ikke* (nedrīkst) un *trenger ikke* (nav jā-)'],
  th: [
    { h: 'Pieci modālie verbi', html: `
<div class="tbl"><table><thead><tr><th>tagadne</th><th>nozīme</th><th>piemērs</th></tr></thead><tbody>
<tr><td><b><i class="no">kan</i></b></td><td>varu, protu</td><td><i class="no">Jeg kan svømme.</i> — Es protu peldēt.</td></tr>
<tr><td><b><i class="no">vil</i></b></td><td>gribu</td><td><i class="no">Jeg vil reise.</i> — Es gribu ceļot.</td></tr>
<tr><td><b><i class="no">skal</i></b></td><td>taisos, būs (plāns)</td><td><i class="no">Jeg skal reise i morgen.</i> — Rīt es braukšu.</td></tr>
<tr><td><b><i class="no">må</i></b></td><td>man jā-, vajag</td><td><i class="no">Jeg må gå nå.</i> — Man tagad jāiet.</td></tr>
<tr><td><b><i class="no">bør</i></b></td><td>vajadzētu</td><td><i class="no">Du bør sove.</i> — Tev vajadzētu gulēt.</td></tr>
</tbody></table></div>
<div class="scheme"><h4>🧩 Divi likumi</h4><p>1. Modālajam verbam <b>nav -r</b>: <i class="no">kan</i>, nevis <i class="no">kanr</i>. Visām personām vienāds.<br>2. Pēc tā — otrs darbības vārds nenoteiksmē <b>bez å</b>: <i class="no">Jeg kan <b>svømme</b></i>, nevis <i class="no">kan å svømme</i>.</p></div>
<div class="viz" data-viz="v2" data-rows="Jeg|kan|svømme.|Es protu peldēt.;Pelle|vil|finne bestefar.|Pelle grib atrast vectēvu.;I morgen|skal|vi reise.|Rīt mēs brauksim.;Nå|må|jeg gå.|Tagad man jāiet."></div>
<p>Salīdzini ar parastu darbības vārdu: <i class="no">Jeg liker <b>å</b> lese.</i> — Man patīk lasīt. Pēc <i class="no">liker</i> — ar <i class="no">å</i>, pēc <i class="no">kan, vil, skal, må, bør</i> — bez.</p>` },
    { h: 'vil ha un Skal vi …?', html: `
<p><i class="no">vil</i> grib otru darbības vārdu. Ja gribi lietu — saki <b><i class="no">vil ha</i></b> («gribu turēt»): <i class="no">Jeg vil ha en kaffe.</i> — Es gribu kafiju. Nevis <i class="no">Jeg vil en kaffe</i>.</p>
<p><i class="no">Skal vi …?</i> — draudzīgs aicinājums: <i class="no">Skal vi gå?</i> — Iesim? <i class="no">Skal vi spise?</i> — Paēdīsim?</p>
<p><i class="no">skal</i> var lietot arī bez otra darbības vārda, ja runa par virzienu: <i class="no">Hvor skal du?</i> — Kurp tu dodies? <i class="no">Jeg skal til Oslo.</i> — Es braucu uz Oslo.</p>` },
    { h: 'Slazds: må ikke ≠ «nav jā-»', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">Du <b>må ikke</b> røyke her.</i></td><td>Tu <b>nedrīksti</b> šeit smēķēt.</td></tr>
<tr><td><i class="no">Du <b>trenger ikke å</b> betale.</i></td><td>Tev <b>nav jā</b>maksā.</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Uzmanies!</h4><p>Latviski «man nav jāmaksā» izklausās kā «må ikke». Bet <i class="no">må ikke</i> ir aizliegums! Ja gribi pateikt «nav vajadzības», saki <i class="no">trenger ikke å</i> (ar <i class="no">å</i>, jo <i class="no">trenger</i> nav modālais verbs).</p></div>
<p>Noliegumā <i class="no">ikke</i> stāv aiz modālā verba: <i class="no">Jeg kan <b>ikke</b> svømme.</i> Jautājumā modālais verbs ir pirmais: <i class="no">Kan du hjelpe meg?</i> — Vai vari man palīdzēt?</p>` }
  ],
  words: [
    ['kan (å kunne)', 'varu, protu', 'kan', '💪'],
    ['vil (å ville)', 'gribu', 'vil', '🤩'],
    ['skal (å skulle)', 'taisos, būs', 'skal', '🗓️'],
    ['må (å måtte)', 'man jā-, vajag', 'mō', '❗'],
    ['bør', 'vajadzētu', 'bør', '☝️'],
    ['å svømme', 'peldēt', 'ō svømmə', '🏊'],
    ['å hjelpe', 'palīdzēt', 'ō jelpə', '🆘'],
    ['å kjøre', 'braukt (ar mašīnu), vadīt', 'ō çø:rə', '🚗'],
    ['å trenge', 'vajadzēt (kaut ko)', 'ō treŋə', '🧰'],
    ['gjerne', 'labprāt', 'jæ(r)nə', '😊'],
    ['å komme med', 'nākt līdzi', 'ō kommə mē', '👫'],
    ['selvfølgelig', 'protams', 'selˈføləli', '👌']
  ],
  read: [
    ['Kan du hjelpe meg?', 'kan dʉ: jelpə mæi', 'Vai vari man palīdzēt?', '🆘'],
    ['Jeg vil ha en kaffe.', 'jæi vil hā ēn kaffə', 'Es gribu kafiju.', '☕'],
    ['Skal vi gå?', 'skal vī gō', 'Iesim?', '🚶'],
    ['Jeg må sove nå.', 'jæi mō sō:və nō', 'Man tagad jāguļ.', '😴'],
    ['Du må ikke røyke her!', 'dʉ: mō ikkə røykə hær', 'Šeit nedrīkst smēķēt!', '🚭']
  ],
  ex: [
    { type: 'choice', t: 'Kurš modālais verbs?', items: [
      { q: 'Es protu peldēt. — Jeg ___ svømme.', o: ['*kan*', '*vil*', '*må*'], a: 0 },
      { q: 'Es gribu ceļot. — Jeg ___ reise.', o: ['*skal*', '*vil*', '*bør*'], a: 1 },
      { q: 'Man tagad jāiet. — Jeg ___ gå nå.', o: ['*kan*', '*må*', '*vil*'], a: 1 },
      { q: 'Rīt es braukšu uz Bergenu (plāns). — I morgen ___ jeg reise til Bergen.', o: ['*skal*', '*kan*', '*bør*'], a: 0 },
      { q: 'Tev vajadzētu gulēt. — Du ___ sove.', o: ['*må*', '*bør*', '*vil*'], a: 1 },
      { q: 'Iesim? — ___ vi gå?', o: ['*Skal*', '*Må*', '*Kan*'], a: 0 }
    ] },
    { type: 'choice', t: 'Ar å vai bez?', items: [
      { q: 'Jeg kan ___ svømme.', o: ['*å*', '— (nekas)'], a: 1, why: 'Pēc modālā verba — bez *å*.' },
      { q: 'Jeg liker ___ lese.', o: ['*å*', '— (nekas)'], a: 0, why: '*liker* nav modālais verbs.' },
      { q: 'Vi skal ___ reise.', o: ['*å*', '— (nekas)'], a: 1 },
      { q: 'Du trenger ikke ___ betale.', o: ['*å*', '— (nekas)'], a: 0 },
      { q: 'Hun vil ___ ha te.', o: ['*å*', '— (nekas)'], a: 1 },
      { q: 'Jeg lærer ___ snakke norsk.', o: ['*å*', '— (nekas)'], a: 0 }
    ] },
    { type: 'choice', t: 'Atrodi pareizo', items: [
      { q: 'Es gribu kafiju.', o: ['*Jeg vil en kaffe.*', '*Jeg vil ha en kaffe.*'], a: 1 },
      { q: 'Viņš prot peldēt.', o: ['*Han kanr svømme.*', '*Han kan svømme.*'], a: 1 },
      { q: 'Tev nav jāmaksā.', o: ['*Du må ikke betale.*', '*Du trenger ikke å betale.*'], a: 1, why: '*må ikke* — nedrīkst!' },
      { q: 'Es neprotu peldēt.', o: ['*Jeg kan ikke svømme.*', '*Jeg ikke kan svømme.*'], a: 0 },
      { q: 'Vai vari man palīdzēt?', o: ['*Kan du hjelpe meg?*', '*Du kan hjelpe meg?*'], a: 0 }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Jeg kan snakke litt norsk.', lv: 'Es protu mazliet runāt norvēģiski.' },
      { w: 'Vi skal reise til Oslo.', lv: 'Mēs brauksim uz Oslo.' },
      { w: 'Kan jeg komme med?', lv: 'Vai es varu nākt līdzi?' },
      { w: 'Du må ikke gå alene.', lv: 'Tu nedrīksti iet vienatnē.' },
      { w: 'Hva vil du ha?', lv: 'Ko tu gribi?' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Modālajiem verbiem tagadnē nav *-r*.', a: true },
      { q: 'Pēc *kan* liek *å*: *Jeg kan å svømme.*', a: false },
      { q: '*Du må ikke* nozīmē «tev nav jā-».', a: false, why: 'Tas nozīmē «tu nedrīksti».' },
      { q: '*Skal vi spise?* nozīmē «Paēdīsim?».', a: true },
      { q: '«Es gribu kafiju» — *Jeg vil ha en kaffe.*', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Ko tu proti, ko gribi un kas tev jādara šonedēļ? (3 teikumi)', items: [
      { q: 'Tavi teikumi:', model: '*Jeg kan svømme. Jeg vil lære norsk. I helga må jeg vaske huset.*' }
    ] }
  ],
  story: {
    title: '21. nodaļa. Kan jeg komme med?',
    intro: 'Bodø ostā Pelle satiek kādu ļoti zinātkāru putnu.',
    p: [
      ['På taket sitter ei måke. Hun ser på Pelle med store øyne.', '[pō tākə sittər æi mōkə. hʉn sēr pō pellə mē stūrə øynə] — Uz jumta sēž kaija. Viņa skatās uz Pelli ar lielām acīm.'],
      ['«Hvem er du? Hvor kommer du fra? Hvor skal du?» spør hun.', '[vemm ær dʉ:? vūr kommər dʉ: frā? vūr skal dʉ:? spø:r hʉn] — «Kas tu esi? No kurienes tu esi? Kurp tu dodies?» viņa jautā.'],
      ['«Jeg heter Pelle. Jeg kommer fra Røst. Jeg skal til Oslo. Jeg vil finne bestefar.»', '[jæi hētər pellə. jæi kommər frā røst. jæi skal til uslu. jæi vil finnə bestəfār] — «Mani sauc Pelle. Es esmu no Røst salas. Es dodos uz Oslo. Es gribu atrast vectēvu.»'],
      ['«Oslo! Jeg vil også se Oslo! Kan jeg komme med?»', '[uslu! jæi vil oso sē uslu! kan jæi kommə mē?] — «Oslo! Es arī gribu redzēt Oslo! Vai es varu nākt līdzi?»'],
      ['«Kan du fly langt?» spør Pelle. «Selvfølgelig! Jeg er ei måke!» sier hun. «Jeg heter Mari, forresten.»', '[kan dʉ: fly: laŋt? spø:r pellə. selfølgəli! jæi ær æi mōkə! sīər hʉn. jæi hētər māri, furrestən] — «Vai tu proti lidot tālu?» jautā Pelle. «Protams! Es taču esmu kaija!» viņa saka. «Starp citu, mani sauc Mari.»'],
      ['Pelle smiler. «Greit, Mari. Men nå må vi sove. I morgen skal vi ta båten.»', '[pellə smīlər. græit, māri. men nō mō vī sōvə. ī mōrn skal vī tā bōtən] — Pelle smaida. «Labi, Mari. Bet tagad mums jāguļ. Rīt mēs brauksim ar kuģi.»']
    ],
    gl: [['ei måke', 'kaija'], ['øyne', 'acis'], ['Hvor skal du?', 'Kurp tu dodies?'], ['selvfølgelig', 'protams'], ['forresten', 'starp citu'], ['ta båten', 'braukt ar kuģi']],
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvem sitter på taket? — Kas sēž uz jumta?', o: ['*ei måke*', '*en ærfugl*', '*en katt*'], a: 0 },
      { q: 'Hva heter måka? — Kā sauc kaiju?', o: ['*Ola*', '*Mari*', '*Kari*'], a: 1 },
      { q: 'Hva vil Mari? — Ko grib Mari?', o: ['*sove*', '*komme med til Oslo*', '*spise fisk*'], a: 1 },
      { q: 'Hva skal de gjøre i morgen? — Ko viņi darīs rīt?', o: ['*ta båten*', '*fly hjem*', '*fiske*'], a: 0 }
    ] }
  }
});
