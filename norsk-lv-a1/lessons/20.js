L({
  fake: ['Mandag', 'Januar'],
  n: 20, block: 'Ikdiena', t: 'Dienas, mēneši, gadalaiki', no: 'Dager, måneder og årstider',
  pelle: 'Røst salā ir divi gadalaiki: «gaišs» un «tumšs». Vasarā saule nenoriet, ziemā tā gandrīz neparādās. Bet norvēģiem, protams, ir četri gadalaiki, septiņas dienas un divpadsmit mēneši — un visi ar mazo burtu!',
  goals: ['nosaukt nedēļas dienas un mēnešus', 'teikt *på mandag, i januar, om sommeren*', 'lietot *i går, i dag, i morgen, i helga*', 'zināt, kas ir *17. mai*'],
  th: [
    { h: 'Nedēļas dienas', html: `
<div class="tbl"><table><thead><tr><th>norvēģiski</th><th>izruna</th><th>latviski</th></tr></thead><tbody>
<tr><td><i class="no">mandag</i></td><td>[manda]</td><td>pirmdiena</td></tr>
<tr><td><i class="no">tirsdag</i></td><td>[tī:šda]</td><td>otrdiena</td></tr>
<tr><td><i class="no">onsdag</i></td><td>[unsda]</td><td>trešdiena</td></tr>
<tr><td><i class="no">torsdag</i></td><td>[tō:šda]</td><td>ceturtdiena</td></tr>
<tr><td><i class="no">fredag</i></td><td>[frē:da]</td><td>piektdiena</td></tr>
<tr><td><i class="no">lørdag</i></td><td>[lø:(r)da]</td><td>sestdiena</td></tr>
<tr><td><i class="no">søndag</i></td><td>[sønda]</td><td>svētdiena</td></tr>
</tbody></table></div>
<p>Sarunā dienu nosaukumu beigās <b>g</b> parasti nav dzirdams: [manda]. Un tāpat kā latviski — ar <b>mazo burtu</b>.</p>
<div class="box"><h4>💡 Kāpēc tā?</h4><p>Dienu nosaukumi nāk no senajiem ziemeļu dieviem: <i class="no">onsdag</i> — Odina diena, <i class="no">torsdag</i> — Tora diena, <i class="no">fredag</i> — dievietes Frigas (Frejas) diena. <i class="no">lørdag</i> nozīmē «mazgāšanās diena» — sestdienās vikingi mazgājās!</p></div>` },
    { h: 'Mēneši un gadalaiki', html: `
<div class="tbl"><table><tbody>
<tr><td>❄️ <i class="no">vinter</i> — ziema</td><td><i class="no">desember, januar, februar</i></td></tr>
<tr><td>🌱 <i class="no">vår</i> — pavasaris</td><td><i class="no">mars, april, mai</i></td></tr>
<tr><td>☀️ <i class="no">sommer</i> — vasara</td><td><i class="no">juni, juli, august</i></td></tr>
<tr><td>🍂 <i class="no">høst</i> — rudens</td><td><i class="no">september, oktober, november</i></td></tr>
</tbody></table></div>
<p>Mēnešu nosaukumi ir līdzīgi latviešu: <i class="no">januar</i> [janʉˈār], <i class="no">mars</i> [maš], <i class="no">august</i> [æʉˈgʉst]. Arī tie — ar mazo burtu.</p>
<div class="box warn"><h4>⚠️ Neapjūc</h4><p><i class="no">vår</i> nozīmē gan «pavasaris», gan «mūsu» (17. nodarbība). Konteksts palīdz: <i class="no">om våren</i> — pavasarī, <i class="no">huset vårt</i> — mūsu māja.</p></div>` },
    { h: 'Kurš prievārds?', html: `
<div class="scheme"><h4>🧩 Galvenais</h4>
<div class="tbl"><table><tbody>
<tr><td>dienas</td><td><b>på</b> + diena</td><td><i class="no">på mandag</i> — pirmdien</td></tr>
<tr><td>katru (dienu)</td><td><b>om</b> + diena<b>en</b></td><td><i class="no">om mandagen</i> — pirmdienās</td></tr>
<tr><td>mēneši</td><td><b>i</b> + mēnesis</td><td><i class="no">i januar</i> — janvārī</td></tr>
<tr><td>gadalaiki (parasti)</td><td><b>om</b> + gadalaiks<b>en</b></td><td><i class="no">om sommeren</i> — vasarā (katru vasaru)</td></tr>
<tr><td>šis gadalaiks</td><td><b>i</b> + gadalaiks</td><td><i class="no">i sommer</i> — šovasar</td></tr>
</tbody></table></div></div>
<div class="tbl"><table><tbody>
<tr><td><i class="no">i går</i></td><td>vakar</td><td><i class="no">i dag</i></td><td>šodien</td><td><i class="no">i morgen</i></td><td>rīt</td></tr>
<tr><td><i class="no">ei uke</i></td><td>nedēļa</td><td><i class="no">en måned</i></td><td>mēnesis</td><td><i class="no">ei helg</i></td><td>nedēļas nogale</td></tr>
</tbody></table></div>` },
    { h: '17. mai', html: `
<p><b>17. maijs</b> (<i class="no">syttende mai</i>) — Norvēģijas nacionālie svētki, Konstitūcijas diena (1814). Bērni iet gājienos ar karodziņiem, visi ģērbjas tautastērpos (<i class="no">bunad</i>) un ēd daudz saldējuma un hotdogu. Tā ir lielākā svētku diena gadā.</p>` }
  ],
  words: [
    ['mandag', 'pirmdiena', 'manda', 't:1'],
    ['tirsdag', 'otrdiena', 'tī:šda', 't:2'],
    ['onsdag', 'trešdiena', 'unsda', 't:3'],
    ['torsdag', 'ceturtdiena', 'tō:šda', 't:4'],
    ['fredag', 'piektdiena', 'frē:da', 't:5'],
    ['lørdag', 'sestdiena', 'lø:(r)da', 't:6'],
    ['søndag', 'svētdiena', 'sønda', 't:7'],
    ['en vinter', 'ziema', 'vintər', '❄️'],
    ['en vår', 'pavasaris', 'vōr', '🌱'],
    ['en sommer', 'vasara', 'sommər', '☀️'],
    ['en høst', 'rudens', 'høst', '🍂'],
    ['i går', 'vakar', 'ī gōr', '⏮️'],
    ['ei uke', 'nedēļa', 'ʉ:kə', '📅'],
    ['en måned', 'mēnesis', 'mō:nət', '🗓️'],
    ['ei helg', 'nedēļas nogale', 'helg', '🛋️']
  ],
  read: [
    ['I dag er det mandag.', 'ī dāg ær de manda', 'Šodien ir pirmdiena.', '📅'],
    ['På fredag reiser vi.', 'pō frē:da ræisər vī', 'Piektdien mēs braucam.', '🧳'],
    ['Om sommeren er det varmt.', 'om sommərən ær de varmt', 'Vasarā ir silti.', '☀️'],
    ['Jeg har bursdag i mars.', 'jæi hār bʉ:šda ī maš', 'Man ir dzimšanas diena martā.', '🎂'],
    ['God helg!', 'gū helg', 'Jauku nedēļas nogali!', '🛋️']
  ],
  ex: [
    { type: 'match', t: 'Dienas', pairs: [
      ['mandag', 'pirmdiena'], ['tirsdag', 'otrdiena'], ['onsdag', 'trešdiena'], ['torsdag', 'ceturtdiena'], ['fredag', 'piektdiena'], ['lørdag', 'sestdiena'], ['søndag', 'svētdiena']
    ] },
    { type: 'sort', t: 'Kurš gadalaiks?', cats: ['vinter', 'vår', 'sommer', 'høst'], items: [
      ['januar', 0], ['april', 1], ['juli', 2], ['oktober', 3], ['desember', 0], ['mai', 1], ['august', 2], ['november', 3], ['februar', 0], ['juni', 2]
    ] },
    { type: 'choice', t: 'på, i vai om?', items: [
      { q: '___ mandag (pirmdien)', o: ['*på*', '*i*'], a: 0 },
      { q: '___ januar (janvārī)', o: ['*på*', '*i*'], a: 1 },
      { q: '___ sommeren (vasarā, katru vasaru)', o: ['*om*', '*på*'], a: 0 },
      { q: '___ sommer (šovasar)', o: ['*i*', '*om*'], a: 0 },
      { q: '___ lørdagen (sestdienās)', o: ['*om*', '*i*'], a: 0 },
      { q: '___ går (vakar)', o: ['*i*', '*på*'], a: 0 }
    ] },
    { type: 'gap', t: 'Kas nāk pēc?', h: 'Ieraksti nākamo dienu vai mēnesi.', lvq: true, items: [
      { q: 'mandag → ___', a: 'tirsdag' },
      { q: 'onsdag → ___', a: 'torsdag' },
      { q: 'lørdag → ___', a: 'søndag' },
      { q: 'mars → ___', a: 'april' },
      { q: 'juli → ___', a: 'august' },
      { q: 'november → ___', a: 'desember' }
    ] },
    { type: 'choice', t: 'Atrodi pareizo', items: [
      { q: 'Pirmdien es strādāju.', o: ['*På Mandag jobber jeg.*', '*På mandag jobber jeg.*'], a: 1, why: 'Dienas — ar mazo burtu.' },
      { q: 'Janvārī ir auksti.', o: ['*I januar er det kaldt.*', '*I Januar det er kaldt.*'], a: 0 },
      { q: 'Vakar bija svētdiena — kā pateikt «vakar»?', o: ['*i morgen*', '*i går*'], a: 1 }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Norvēģi dienas un mēnešus raksta ar mazo burtu.', a: true },
      { q: '*på mandag* nozīmē «pirmdien», *om mandagen* — «pirmdienās».', a: true },
      { q: '17. maijs ir Norvēģijas nacionālie svētki.', a: true },
      { q: '*vår* nozīmē tikai «mūsu».', a: false, why: 'Arī «pavasaris».' },
      { q: 'Vārdā *mandag* sarunā parasti nav dzirdams beigu g.', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Kāds ir tavs mīļākais gadalaiks un kāpēc? Kad tev ir dzimšanas diena?', items: [
      { q: 'Tava atbilde:', model: '*Jeg liker høsten. Om høsten er det fine farger. Jeg har bursdag i oktober.*' }
    ] }
  ],
  story: {
    title: '20. nodaļa. Mandag i Bodø',
    intro: 'Pelle lido pāri jūrai visu dienu.',
    p: [
      ['Det er mandag, og det er juni. Pelle flyr over havet hele dagen.', '[de ær manda, o de ær jʉ:ni. pellə fly:r ōvər hāvə hēlə dāgən] — Ir pirmdiena, un ir jūnijs. Pelle visu dienu lido pāri jūrai.'],
      ['Han flyr og flyr. Vingene er trøtte, men han gir ikke opp.', '[han fly:r o fly:r. viŋənə ær trøttə, men han jīr ikkə opp] — Viņš lido un lido. Spārni ir noguruši, bet viņš nepadodas.'],
      ['Han tenker på søsknene. «Pelle flyr som ei høne!» Han smiler.', '[han teŋkər pō søskənə. pellə fly:r som æi hø:nə! han smīlər] — Viņš domā par brāļiem un māsām. «Pelle lido kā vista!» Viņš smaida.'],
      ['Om kvelden ser han land. Hus, biler, båter og mange, mange måker.', '[om kvellən sēr han lann. hʉ:s, bīlər, bōtər o maŋə, maŋə mōkər] — Vakarā viņš ierauga zemi. Mājas, mašīnas, laivas un daudz, daudz kaiju.'],
      ['Det er Bodø! Pelle lander på et tak ved havna.', '[de ær būdø:! pellə landər pō et tāk vē havna] — Tā ir Bodø! Pelle nolaižas uz jumta pie ostas.'],
      ['«Jeg klarte det!» roper han. «Jeg flyr ikke som ei høne. Jeg flyr som en lundefugl!»', '[jæi kla(r)tə de! rūpər han. jæi fly:r ikkə som æi hø:nə. jæi fly:r som ēn lʉndəfʉ:l!] — «Man izdevās!» viņš sauc. «Es nelidoju kā vista. Es lidoju kā tuklītis!»']
    ],
    gl: [['hele dagen', 'visu dienu'], ['gir ikke opp', 'nepadodas'], ['land', 'zeme, krasts'], ['ei måke', 'kaija'], ['havna', 'osta'], ['Jeg klarte det!', 'Man izdevās!']],
    end: 'Bodø — pilsēta Norvēģijas ziemeļos, aiz polārā loka. 2024. gadā tā bija Eiropas kultūras galvaspilsēta.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvilken dag er det? — Kāda ir diena?', o: ['*mandag*', '*fredag*', '*søndag*'], a: 0 },
      { q: 'Hvilken måned er det? — Kurš mēnesis?', o: ['*januar*', '*juni*', '*oktober*'], a: 1 },
      { q: 'Hvor lander Pelle? — Kur Pelle nolaižas?', o: ['*på en båt*', '*på et tak*', '*på en stein*'], a: 1 },
      { q: 'Hva roper Pelle? — Ko sauc Pelle?', o: ['*Jeg klarte det!*', '*Hjelp!*', '*God natt!*'], a: 0 }
    ] }
  }
});
