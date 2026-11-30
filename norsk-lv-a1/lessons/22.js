L({
  fake: [],
  n: 22, block: 'Ikdiena', t: 'Kafejnīcā', no: 'På kafé',
  pelle: 'Mana mīļākā vieta pēc alas — kafejnīca. Šodien iemācīsimies pasūtīt kafiju un vafeles, pajautāt cenu un samaksāt. Un vēl — kā teikt «mani», «tevi», «viņu». Bez tiem nevar palūgt: «Vai vari man palīdzēt?»',
  goals: ['pasūtīt: *Jeg vil gjerne ha …*, *Kan jeg få …?*', 'pajautāt cenu un samaksāt: *Hva koster det? Kan jeg betale med kort?*', 'lietot *meg, deg, ham, henne, oss, dem*', 'zināt, kas ir *brunost* un *Vipps*'],
  th: [
    { h: 'Dialogs kafejnīcā', html: `
<div class="viz" data-viz="chat" data-a="Viesmīle" data-b="Tu" data-c="A|Hei! Hva skal det være?|Sveiki! Ko vēlaties?;B|Jeg vil gjerne ha en kaffe og en vaffel, takk.|Es labprāt gribētu kafiju un vafeli, paldies.;A|Noe mer?|Vēl kaut ko?;B|Nei takk, det var alt. Hva koster det?|Nē, paldies, tas ir viss. Cik tas maksā?;A|Det blir nittifem kroner.|Būs deviņdesmit piecas kronas.;B|Kan jeg betale med kort?|Vai varu maksāt ar karti?;A|Ja, selvfølgelig.|Jā, protams."></div>
<div class="scheme"><h4>🧩 Kā pieklājīgi pasūtīt</h4><p><b>Jeg vil gjerne ha …</b> — Es labprāt gribētu … <br><b>Kan jeg få …, takk?</b> — Vai varu dabūt …, paldies? <br><b>… , takk.</b> — vienkārši: <i class="no">En kaffe, takk.</i></p></div>
<p>Atceries 7. nodarbību: norvēģiem nav «lūdzu» lūgumā. Pieklājību rāda <i class="no">gjerne</i> (labprāt), jautājums <i class="no">Kan jeg få …?</i> un <i class="no">takk</i>.</p>` },
    { h: 'Mani, tevi, viņu', html: `
<div class="scheme"><h4>🧩 Kurš dara → kuru</h4>
<div class="tbl"><table><thead><tr><th>kurš (priekšmets)</th><th>kuru, kam (papildinātājs)</th><th>piemērs</th></tr></thead><tbody>
<tr><td><i class="no">jeg</i></td><td><b>meg</b> [mæi]</td><td><i class="no">Kan du hjelpe <b>meg</b>?</i> — Vai vari man palīdzēt?</td></tr>
<tr><td><i class="no">du</i></td><td><b>deg</b> [dæi]</td><td><i class="no">Jeg ser <b>deg</b>.</i> — Es tevi redzu.</td></tr>
<tr><td><i class="no">han</i></td><td><b>ham</b> (arī <i class="no">han</i>)</td><td><i class="no">Vi kjenner <b>ham</b>.</i> — Mēs viņu pazīstam.</td></tr>
<tr><td><i class="no">hun</i></td><td><b>henne</b></td><td><i class="no">Jeg liker <b>henne</b>.</i> — Viņa man patīk.</td></tr>
<tr><td><i class="no">den / det</i></td><td><b>den / det</b></td><td><i class="no">Jeg tar <b>den</b>.</i> — Es ņemšu to.</td></tr>
<tr><td><i class="no">vi</i></td><td><b>oss</b> [os]</td><td><i class="no">Hun ringer <b>oss</b>.</i> — Viņa mums zvana.</td></tr>
<tr><td><i class="no">dere</i></td><td><b>dere</b></td><td><i class="no">Vi savner <b>dere</b>.</i> — Mēs pēc jums skumstam.</td></tr>
<tr><td><i class="no">de</i></td><td><b>dem</b> [dem]</td><td><i class="no">Jeg ser <b>dem</b>.</i> — Es viņus redzu.</td></tr>
</tbody></table></div></div>
<div class="box lv"><h4>🇱🇻 Viena forma, nevis locījumi</h4><p>Latviski «mani, man, manis…» — vairākas formas. Norvēģiski — tikai <b>divas</b>: <i class="no">jeg</i> (kas dara) un <i class="no">meg</i> (visas pārējās): <i class="no">Hjelp meg!</i> — Palīdzi man! <i class="no">Hun ser meg.</i> — Viņa redz mani. <i class="no">med meg</i> — ar mani.</p></div>
<div class="box warn"><h4>⚠️ Neapjūc</h4><p><i class="no">de</i> [dī] — viņi (dara), <i class="no">dem</i> [dem] — viņus (kuru). Abus bieži jauc arī paši norvēģi rakstot!</p></div>` },
    { h: 'Norvēģu kafejnīcā', html: `
<ul>
<li><b><i class="no">brunost</i></b> — brūnais siers: saldens, karamelīgs, ražots no sūkalām. Norvēģi to griež plānās šķēlēs ar īpašu nazi (<i class="no">ostehøvel</i>) un liek uz maizes vai vafelēm.</li>
<li><b>Vafeles</b> Norvēģijā ir sirsniņu formā — ar ievārījumu, skābo krējumu vai brūno sieru.</li>
<li><b><i class="no">Vipps</i></b> — norvēģu mobilā maksājumu lietotne. Daudzviet maksā tikai ar karti vai telefonu; skaidra nauda kļūst reta.</li>
<li>Dzeramnauda Norvēģijā nav obligāta — apkalpošana jau ir cenā.</li>
</ul>` }
  ],
  words: [
    ['en kaffe', 'kafija', 'kaffə', '☕'],
    ['en te', 'tēja', 'tē', '🍵'],
    ['et vann', 'ūdens', 'van', '💧'],
    ['ei melk', 'piens', 'melk', '🥛'],
    ['en brus', 'limonāde', 'brʉ:s', '🥤'],
    ['en vaffel', 'vafele', 'vaffəl', '🧇'],
    ['en kanelbolle', 'kanēļmaizīte', 'kaˈnē:lbollə', '🥐'],
    ['et smørbrød', 'sviestmaize', 'smørbrø:', '🥪'],
    ['en brunost', 'brūnais siers', 'brʉ:nust', '🧀'],
    ['ei suppe', 'zupa', 'suppə', '🍲'],
    ['ei regning', 'rēķins', 'ræiniŋ', '🧾'],
    ['et kort', 'karte (maksājumu)', 'ko(r)t', '💳'],
    ['å koste', 'maksāt (par cenu)', 'ō kostə', '🏷️'],
    ['meg, deg', 'mani, tevi', 'mæi, dæi', '👉'],
    ['oss, dem', 'mūs, viņus', 'os, dem', '👥']
  ],
  read: [
    ['En kaffe, takk.', 'ēn kaffə, tak', 'Kafiju, paldies.', '☕'],
    ['Kan jeg få regninga?', 'kan jæi fō ræiniŋa', 'Vai varu dabūt rēķinu?', '🧾'],
    ['Hva koster vaflene?', 'vā kostər vaflənə', 'Cik maksā vafeles?', '🧇'],
    ['Kan du hjelpe meg?', 'kan dʉ: jelpə mæi', 'Vai vari man palīdzēt?', '🙋'],
    ['Det var alt, takk.', 'de var alt, tak', 'Tas ir viss, paldies.', '✅']
  ],
  ex: [
    { type: 'choice', t: 'Ko teikt kafejnīcā?', items: [
      { q: 'Tu gribi pieklājīgi pasūtīt tēju.', o: ['*Jeg vil gjerne ha en te, takk.*', '*Gi meg te!*'], a: 0 },
      { q: 'Viesmīle jautā: *Noe mer?* Tev neko vairs nevajag.', o: ['*Ja, takk.*', '*Nei takk, det var alt.*'], a: 1 },
      { q: 'Tu gribi zināt cenu.', o: ['*Hva koster det?*', '*Hvor mange er det?*'], a: 0 },
      { q: 'Tu gribi maksāt ar karti.', o: ['*Kan jeg betale med kort?*', '*Kan jeg kort?*'], a: 0 },
      { q: 'Tu gribi rēķinu.', o: ['*Kan jeg få regninga?*', '*Kan jeg få kortet?*'], a: 0 },
      { q: 'Viesmīle saka: *Hva skal det være?* Ko viņa jautā?', o: ['Ko vēlaties?', 'Cik pulkstenis?', 'Kā jums klājas?'], a: 0 }
    ] },
    { type: 'gap', t: 'meg, deg, ham, henne, oss, dem', h: 'Ieraksti vietniekvārdu pareizajā formā.', items: [
      { q: 'Kan du hjelpe ___?', a: 'meg', lv: '(jeg) Vai vari man palīdzēt?' },
      { q: 'Jeg ser ___!', a: 'deg', lv: '(du) Es tevi redzu!' },
      { q: 'Vi kjenner ___.', a: ['ham', 'han'], lv: '(han) Mēs viņu pazīstam.' },
      { q: 'Pelle liker ___.', a: 'henne', lv: '(hun) Pellem viņa patīk.' },
      { q: 'Mamma ringer ___.', a: 'oss', lv: '(vi) Mamma mums zvana.' },
      { q: 'Jeg savner ___.', a: 'dem', lv: '(de) Es pēc viņiem skumstu.' },
      { q: 'Vil du komme med ___?', a: 'meg', lv: '(jeg) Vai gribi nākt ar mani?' }
    ] },
    { type: 'choice', t: 'de vai dem? jeg vai meg?', items: [
      { q: '___ bor i Bodø. (Viņi dzīvo Bodø.)', o: ['*De*', '*Dem*'], a: 0 },
      { q: 'Jeg ser ___. (Es viņus redzu.)', o: ['*de*', '*dem*'], a: 1 },
      { q: '___ heter Pelle.', o: ['*Jeg*', '*Meg*'], a: 0 },
      { q: 'Hun gir ___ en vaffel.', o: ['*jeg*', '*meg*'], a: 1 }
    ] },
    { type: 'match', t: 'Ēdiens un dzērieni', pairs: [
      ['en vaffel', 'vafele'], ['et smørbrød', 'sviestmaize'], ['ei melk', 'piens'], ['et vann', 'ūdens'], ['en brunost', 'brūnais siers'], ['ei regning', 'rēķins'], ['en kanelbolle', 'kanēļmaizīte']
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Jeg vil gjerne ha en kaffe.', lv: 'Es labprāt gribētu kafiju.' },
      { w: 'Kan jeg få en vaffel, takk?', lv: 'Vai varu dabūt vafeli, paldies?' },
      { w: 'Hva koster det?', lv: 'Cik tas maksā?' },
      { w: 'Kan du hjelpe oss?', lv: 'Vai vari mums palīdzēt?' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: '*brunost* ir saldens brūnais siers.', a: true },
      { q: 'Norvēģijā dzeramnauda ir obligāta.', a: false },
      { q: '*dem* nozīmē «viņus», *de* — «viņi».', a: true },
      { q: '*Jeg vil gjerne ha …* ir pieklājīgs veids, kā pasūtīt.', a: true },
      { q: 'Vārdā *regning* g skan kā [g].', a: false, why: 'Tāpat kā *regn*: [ræiniŋ].' }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Tu esi kafejnīcā Oslo. Pasūti divas lietas, pajautā cenu un pasaki, ka maksāsi ar karti.', items: [
      { q: 'Tavs dialogs:', model: '*Hei! Jeg vil gjerne ha en te og en kanelbolle, takk. Hva koster det? Kan jeg betale med kort?*' }
    ] }
  ],
  story: {
    title: '22. nodaļa. På kafé',
    intro: 'Rīts Bodø ostā. Pelle un Mari ir izsalkuši.',
    p: [
      ['Om morgenen er Pelle og Mari sultne.', '[om mōrnən ær pellə o māri sʉltnə] — No rīta Pelle un Mari ir izsalkuši.'],
      ['Ved kaia ligger en liten kafé. Det lukter kaffe og vafler.', '[vē kaia liggər ēn lītən kafē. de lʉktər kaffə o vaflər] — Pie krastmalas ir maza kafejnīca. Smaržo pēc kafijas un vafelēm.'],
      ['Ei dame sitter ute og spiser en vaffel. Mari ser på vaffelen. Hun ser på den lenge.', '[æi dāmə sittər ʉ:tə o spīsər ēn vaffəl. māri sēr pō vaffələn. hʉn sēr pō denn leŋə] — Kāda kundze sēž ārā un ēd vafeli. Mari skatās uz vafeli. Viņa skatās uz to ilgi.'],
      ['Damen ler. «Vil dere ha litt?» Hun gir dem en stor bit.', '[dāmən lēr. vil dērə hā litt? hʉn jīr dem ēn stūr bit] — Kundze smejas. «Vai gribat mazliet?» Viņa iedod viņiem lielu gabalu.'],
      ['«Tusen takk!» sier Pelle. Mari sier ingenting. Hun spiser.', '[tʉ:sən tak! sīər pellə. māri sīər iŋəntiŋ. hʉn spīsər] — «Liels paldies!» saka Pelle. Mari neko nesaka. Viņa ēd.'],
      ['«Når går båten til Trondheim?» spør Pelle. «Klokka tre,» sier damen. «Den går fra kaia der borte.»', '[nōr gōr bōtən til tronhæim? spø:r pellə. klokka trē, sīər dāmən. denn gōr frā kaia dær bu(r)tə] — «Kad atiet kuģis uz Trondheimu?» jautā Pelle. «Trijos,» saka kundze. «Tas atiet no tās piestātnes tur tālāk.»']
    ],
    gl: [['sultne', 'izsalkuši'], ['kaia', 'krastmala, piestātne'], ['det lukter', 'smaržo'], ['ute', 'ārā'], ['damen', 'kundze (tā)'], ['en bit', 'gabals'], ['der borte', 'tur tālāk']],
    end: 'Norvēģu vafeles ir sirsniņu formā — un tuklīšiem un kaijām tās garšo ne mazāk kā cilvēkiem.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hva lukter det ved kafeen? — Pēc kā smaržo pie kafejnīcas?', o: ['*fisk*', '*kaffe og vafler*', '*regn*'], a: 1 },
      { q: 'Hva gir damen dem? — Ko kundze viņiem dod?', o: ['*en bit vaffel*', '*en kopp kaffe*', '*et kart*'], a: 0 },
      { q: 'Hva sier Mari? — Ko saka Mari?', o: ['*Tusen takk!*', '*Ingenting — hun spiser.*'], a: 1 },
      { q: 'Når går båten? — Kad atiet kuģis?', o: ['*klokka tre*', '*klokka ti*', '*i morgen*'], a: 0 }
    ] }
  }
});
