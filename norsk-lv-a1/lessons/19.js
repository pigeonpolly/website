L({
  fake: [],
  n: 19, block: 'Ikdiena', t: 'Cik pulkstenis?', no: 'Hva er klokka?',
  pelle: 'Mans kuģis atiet tieši trijos. Ja to nokavēšu — nākamais būs tikai rīt. Tāpēc šodien mācāmies pulksteni. Labā ziņa latviešiem: norvēģi saka «pus četri» tieši tāpat kā jūs!',
  goals: ['pajautāt laiku: *Hva er klokka?*', 'pateikt pilnas stundas, *kvart over, halv, kvart på*', 'saprast *ti på halv fire* un *fem over halv fire*', 'pateikt, kad kaut kas notiek: *klokka tre, om morgenen*'],
  th: [
    { h: 'Pilnas stundas', html: `
<div class="viz" data-viz="chat" data-a="Pelle" data-b="Mari" data-c="A|Unnskyld, hva er klokka?|Atvainojiet, cik pulkstenis?;B|Klokka er tre.|Pulkstenis ir trīs.;A|Takk!|Paldies!"></div>
<p><i class="no">Klokka er</i> + skaitlis: <i class="no">Klokka er ett</i> (1:00 — ar <i class="no">ett</i>!), <i class="no">Klokka er to, tre, fire …</i> Var teikt arī <i class="no">klokken</i> — abi pareizi. Jautājums ir arī <i class="no">Hvor mye er klokka?</i></p>` },
    { h: 'Ceturkšņi un puse', html: `
<div class="viz" data-viz="clock" data-t="3:00|klokka tre;3:15|kvart over tre|ceturksnis pāri trijiem;3:30|halv fire|pusčetri;3:45|kvart på fire|bez ceturkšņa četri"></div>
<div class="box lv"><h4>🇱🇻 Tāpat kā latviski!</h4><p><i class="no">halv fire</i> — burtiski «pus četri» — ir <b>3:30</b>, nevis 4:30. Tieši tā, kā latviski «pusčetri». Angliski runājošie te bieži kļūdās, latvieši — nē. 😉</p></div>
<div class="scheme"><h4>🧩 Vārdi</h4><p><b>over</b> — pāri &nbsp;·&nbsp; <b>på</b> — bez (līdz) &nbsp;·&nbsp; <b>kvart</b> — ceturksnis &nbsp;·&nbsp; <b>halv</b> — puse</p></div>` },
    { h: 'Minūtes: viss ap «pusi»', html: `
<p>Minūtes no :20 līdz :40 norvēģi skaita no <b>puses</b>:</p>
<div class="viz" data-viz="clock" data-t="3:05|fem over tre;3:10|ti over tre;3:20|ti på halv fire|10 min līdz pusei;3:25|fem på halv fire;3:35|fem over halv fire|5 min pēc puses;3:40|ti over halv fire;3:50|ti på fire;3:55|fem på fire"></div>
<p><i class="no">ti på halv fire</i> = desmit minūtes līdz «pus četriem» = <b>3:20</b>. Sākumā izklausās sarežģīti, bet tā ir tikai iemaņa: atrodi «pusi» un skaiti no tās.</p>
<div class="box"><h4>💡 Oficiāli — 24 stundas</h4><p>Vilcienu un kuģu sarakstos, ziņās un darbā lieto 24 stundu laiku: <i class="no">klokka femten tretti</i> — 15:30. Sarunā biežāk — <i class="no">halv fire</i>.</p></div>` },
    { h: 'Kad?', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">Når går båten?</i></td><td><i class="no">Klokka tre.</i></td><td>Kad atiet kuģis? Trijos.</td></tr>
<tr><td><i class="no">om morgenen</i></td><td>no rīta</td><td><i class="no">om ettermiddagen</i> — pēcpusdienā</td></tr>
<tr><td><i class="no">om kvelden</i></td><td>vakarā</td><td><i class="no">om natta</i> — naktī</td></tr>
<tr><td><i class="no">tidlig</i></td><td>agri</td><td><i class="no">sent</i> — vēlu</td></tr>
</tbody></table></div>` }
  ],
  words: [
    ['ei klokke', 'pulkstenis', 'klokkə', '⏰'],
    ['en time', 'stunda', 'tī:mə', '⏳'],
    ['et minutt', 'minūte', 'miˈnʉtt', '⏱️'],
    ['kvart', 'ceturksnis', 'kva(r)t', 't:¼'],
    ['halv', 'puse, pus-', 'hal', 't:½'],
    ['over', 'pāri', 'ō:vər', '➡️'],
    ['på', 'bez (laikā), uz', 'pō', '⬅️'],
    ['tidlig', 'agri', 'tī:li', '🐓'],
    ['sent', 'vēlu', 'sēnt', '🦉'],
    ['om ettermiddagen', 'pēcpusdienā', 'om ettərmiddān', '🌤️'],
    ['å komme for sent', 'nokavēt', 'ō kommə for sēnt', '🏃'],
    ['å gå (om båt, buss)', 'atiet', 'ō gō', '⛴️']
  ],
  read: [
    ['Hva er klokka?', 'vā ær klokka', 'Cik pulkstenis?', '⏰'],
    ['Klokka er halv fire.', 'klokka ær hal fī:rə', 'Pulkstenis ir pusčetri (3:30).', '🕞'],
    ['Båten går kvart over to.', 'bō:tən gōr kva(r)t ō:vər tū', 'Kuģis atiet ceturksni pāri diviem.', '⛴️'],
    ['Jeg står opp tidlig.', 'jæi stōr op tī:li', 'Es ceļos agri.', '🐓'],
    ['Det er sent. God natt!', 'de ær sēnt. gū nat', 'Ir vēls. Ar labu nakti!', '🌙']
  ],
  ex: [
    { type: 'choice', t: 'Cik pulkstenis?', items: [
      { q: '3:30', o: ['*halv tre*', '*halv fire*'], a: 1, why: '«Pusčetri» — tāpat kā latviski.' },
      { q: '7:15', o: ['*kvart over sju*', '*kvart på sju*'], a: 0 },
      { q: '9:45', o: ['*kvart over ti*', '*kvart på ti*'], a: 1 },
      { q: '1:00', o: ['*Klokka er en.*', '*Klokka er ett.*'], a: 1 },
      { q: '4:20', o: ['*ti på halv fem*', '*ti over halv fem*'], a: 0, why: '10 minūtes līdz «pus pieciem» (4:30).' },
      { q: '6:35', o: ['*fem over halv sju*', '*fem på halv sju*'], a: 0 },
      { q: '11:50', o: ['*ti på tolv*', '*ti over elleve*'], a: 0 },
      { q: '2:05', o: ['*fem over to*', '*fem på to*'], a: 0 }
    ] },
    { type: 'match', t: 'Laiks un vārdi', pairs: [
      ['halv åtte', '7:30'], ['kvart over åtte', '8:15'], ['kvart på åtte', '7:45'], ['ti på halv åtte', '7:20'], ['fem over halv åtte', '7:35'], ['ti på åtte', '7:50']
    ] },
    { type: 'gap', t: 'Uzraksti laiku', h: 'Ieraksti trūkstošo vārdu.', items: [
      { q: 'Klokka er ___ seks.', a: 'halv', lv: '5:30' },
      { q: 'Klokka er kvart ___ ni.', a: 'over', lv: '9:15' },
      { q: 'Klokka er kvart ___ ni.', a: 'på', lv: '8:45' },
      { q: 'Klokka er ___ på halv tre.', a: 'ti', lv: '2:20' },
      { q: 'Hva er ___?', a: 'klokka', lv: 'Cik pulkstenis?' }
    ] },
    { type: 'order', t: 'Saliec teikumu', items: [
      { w: 'Når går båten?', lv: 'Kad atiet kuģis?' },
      { w: 'Båten går klokka tre.', lv: 'Kuģis atiet trijos.' },
      { w: 'Om morgenen drikker jeg kaffe.', lv: 'No rīta es dzeru kafiju.' },
      { w: 'Klokka er kvart på fem.', lv: 'Pulkstenis ir bez ceturkšņa pieci.' }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: '*halv fem* ir 4:30.', a: true },
      { q: '*kvart på tre* ir 3:15.', a: false, why: 'Tas ir 2:45.' },
      { q: '*ti på halv sju* ir 6:20.', a: true },
      { q: 'Kuģu sarakstos norvēģi lieto 24 stundu laiku.', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Uzraksti, cikos tu parasti ceļies, ēd pusdienas un ej gulēt.', items: [
      { q: 'Tava diena:', model: '*Jeg står opp klokka sju. Jeg spiser lunsj klokka tolv. Jeg legger meg klokka halv elleve.*' }
    ] }
  ],
  story: {
    title: '19. nodaļa. Klokka fem',
    intro: 'Ceļojuma rīts.',
    p: [
      ['Klokka er fem. Familien sover, men Pelle er våken.', '[klokka ær fem. famīliən sōvər, men pellə ær vōkən] — Pulkstenis ir pieci. Ģimene guļ, bet Pelle ir nomodā.'],
      ['Han tar sekken og går ut av hula. Sola skinner allerede.', '[han tār sekkən o gōr ʉ:t av hʉ:la. sūla šinnər allerēdə] — Viņš paņem mugursomu un iziet no alas. Saule jau spīd.'],
      ['Bestemor sitter på steinen. «God morgen, Pelle. Jeg sover ikke heller.»', '[bestəmūr sittər pō stæinən. gū mōrn, pellə. jæi sōvər ikkə hellər] — Vecmāmiņa sēž uz akmens. «Labrīt, Pelle. Es arī neguļu.»'],
      ['De drikker kaffe sammen. Klokka er kvart over fem. Så er den halv seks.', '[dī drikkər kaffə sammən. klokka ær kva(r)t ōvər fem. sō ær denn hal seks] — Viņi kopā dzer kafiju. Pulkstenis ir ceturksnis pāri pieciem. Tad pusseši.'],
      ['«Nå må jeg fly,» sier Pelle. Bestemor gir ham en klem. «Lykke til, gutten min.»', '[nō mō jæi fly:, sīər pellə. bestəmūr jīr ham ēn klemm. lykkə til, gʉttən mīn] — «Tagad man jālido,» saka Pelle. Vecmāmiņa viņu apskauj. «Lai veicas, mans puika.»'],
      ['Pelle flyr. Han ser ned: hula, steinen, bestemor. De blir mindre og mindre.', '[pellə fly:r. han sēr nē: hʉ:la, stæinən, bestəmūr. dī blīr mindrə o mindrə] — Pelle lido. Viņš skatās lejā: ala, akmens, vecmāmiņa. Tie kļūst arvien mazāki.']
    ],
    gl: [['våken', 'nomodā'], ['går ut av', 'iziet no'], ['ikke heller', 'arī ne'], ['må', 'jā- (man jālido)'], ['lykke til', 'lai veicas'], ['ser ned', 'skatās lejā'], ['blir mindre', 'kļūst mazāki']],
    end: 'Sāk Pelles lielais ceļojums. No Røst līdz Bodø pāri jūrai ir ap 100 kilometru.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hva er klokka når Pelle står opp? — Cik pulkstenis, kad Pelle pamostas?', o: ['*fem*', '*sju*', '*tolv*'], a: 0 },
      { q: 'Hvem er også våken? — Kas vēl ir nomodā?', o: ['*mamma*', '*bestemor*', '*Ola*'], a: 1 },
      { q: 'Når flyr Pelle? — Kad Pelle aizlido?', o: ['*kvart over fem*', '*halv seks*', '*halv fem*'], a: 1 },
      { q: 'Hva sier bestemor? — Ko saka vecmāmiņa?', o: ['*Lykke til!*', '*Nei, Pelle!*', '*God natt!*'], a: 0 }
    ] }
  }
});
