L({
  fake: [],
  n: 6, block: 'Izruna', t: 'Uzsvars, melodija un izrunas tests', no: 'Trykk og tonelag',
  pelle: 'Pēdējā izrunas nodarbība! Norvēģu valoda «dzied» — tai ir melodija. Šodien uzzināsi, kur likt uzsvaru, kā skan divi norvēģu toņi, un nokārtosi lielo izrunas testu. Pēc tam — pirmie īstie teikumi!',
  goals: ['likt uzsvaru norvēģu vārdos un svešvārdos', 'zināt, kas ir toņi un kāpēc no tiem nav jābaidās', 'nokārtot izrunas testu par visām sešām nodarbībām'],
  th: [
    { h: 'Uzsvars', html: `
<div class="scheme"><h4>🧩 Galvenais</h4><p>Norvēģu vārdos uzsvars parasti ir <b>pirmajā zilbē</b> — tāpat kā latviešu valodā. Izņēmumi: <b>svešvārdi</b> un vārdi ar priedēkļiem <b>be-</b>, <b>for-</b>.</p></div>
<div class="viz" data-viz="stress" data-w="jen·te:0;bes·te·mor:0;ka·fé:1;mu·sikk:1;stu·dent:1;be·ta·le:1;for·stå:1"></div>
<p>Kursā uzsvaru rādām ar zīmi <b>ˈ</b> pirms uzsvērtās zilbes: [ˈjentə]. Ja zīmes nav — uzsvars ir pirmajā zilbē.</p>
<div class="tbl"><table><thead><tr><th>grupa</th><th>piemēri</th></tr></thead><tbody>
<tr><td>norvēģu vārdi — 1. zilbē</td><td><i class="no">jente</i> [ˈjentə], <i class="no">bestemor</i> [ˈbestəmūr], <i class="no">lundefugl</i> [ˈlʉndəfʉ:l]</td></tr>
<tr><td>salikteņi — pirmajā daļā</td><td><i class="no">sjømann</i> [ˈšø:man] — jūrnieks (<i class="no">sjø</i> + <i class="no">mann</i>)</td></tr>
<tr><td>svešvārdi — bieži beigās</td><td><i class="no">kafé</i> [kaˈfē], <i class="no">musikk</i> [mʉˈsikk], <i class="no">hotell</i> [hūˈtell], <i class="no">student</i> [stʉˈdent], <i class="no">telefon</i> [teləˈfūn]</td></tr>
<tr><td>priedēkļi be-, for- nav uzsvērti</td><td><i class="no">betale</i> [beˈtā:lə] — maksāt, <i class="no">forstå</i> [foˈštō] — saprast, <i class="no">besøke</i> [beˈsø:kə] — apmeklēt</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Latviešu palīgs</h4><p>Latviešu valodā uzsvars gandrīz vienmēr ir pirmajā zilbē — arī svešvārdos (<i>ˈstudents, ˈtelefons</i>). Norvēģu svešvārdos tā nedari: <i class="no">kafé</i> ir [kaˈfē], nevis [ˈkafē].</p></div>` },
    { h: 'Toņi: norvēģu valodas melodija', html: `
<p>Norvēģu valodā uzsvērtajai zilbei ir viens no diviem <b>toņiem</b> (<i class="no">tonelag</i>) — divām balss melodijām. Tāpēc norvēģu runa izklausās «dziedoša».</p>
<div class="tbl"><table><thead><tr><th></th><th>kā skan (austrumnorvēģu izrunā)</th><th>piemērs</th></tr></thead><tbody>
<tr><td><b>1. tonis</b></td><td>vienkāršs: balss paceļas vienā kustībā</td><td>visi vienzilbes vārdi: <i class="no">hus, by, bok</i></td></tr>
<tr><td><b>2. tonis</b></td><td>«dubults»: balss vispirms nolaižas, tad atkal paceļas</td><td>daudzi divzilbju vārdi: <i class="no">jente, kaffe, gammel</i></td></tr>
</tbody></table></div>
<div class="viz" data-viz="tone"></div>
<p>Dažreiz tonis maina nozīmi. Klasiskie piemēri: <i class="no">bønder</i> (zemnieki, 1. tonis) — <i class="no">bønner</i> (pupas, 2. tonis); <i class="no">tanken</i> (tvertne, 1. tonis) — <i class="no">tanken</i> (doma, 2. tonis).</p>
<div class="box"><h4>💡 Kā to apgūt</h4><p>Toņus nevar iemācīties no tabulas — tie jādzird. Labā ziņa: pārpratumi ir reti, jo nozīmi parasti pasaka teikums. Sākumā pietiek ar pareizu uzsvaru un garumu. Melodiju «ķer», klausoties norvēģus — piemēram, NRK raidījumus vai podkāstus — un atdarinot veselus teikumus.</p></div>` },
    { h: 'Viss par izrunu vienā tabulā', html: `
<div class="scheme"><h4>🧩 Pirms testa</h4>
<div class="tbl"><table><tbody>
<tr><td>patskanis + 1 līdzskanis</td><td>garš: <i class="no">tak</i> [tāk]</td></tr>
<tr><td>patskanis + 2 līdzskaņi</td><td>īss: <i class="no">takk</i> [tak]</td></tr>
<tr><td><b>o</b></td><td>bieži [ū]: <i class="no">bok</i></td></tr>
<tr><td><b>u, y</b></td><td>[ʉ], [y]: <i class="no">hus, by</i></td></tr>
<tr><td>neuzsvērts <b>e</b></td><td>[ə]: <i class="no">jente</i></td></tr>
<tr><td><b>ei, øy, au</b></td><td>[æi], [øy], [æʉ]</td></tr>
<tr><td><b>kj, tj, k</b>+i/y</td><td>[ç]: <i class="no">kino</i></td></tr>
<tr><td><b>sj, skj, sk</b>+i/y, <b>rs</b></td><td>[š]: <i class="no">ski, norsk</i></td></tr>
<tr><td><b>gj, g</b>+i/y, <b>hj</b></td><td>[j]: <i class="no">gi, hjem</i></td></tr>
<tr><td><b>hv</b></td><td>[v]: <i class="no">hva</i></td></tr>
<tr><td><b>ng</b></td><td>[ŋ]: <i class="no">synge</i></td></tr>
<tr><td>mēmie</td><td><i class="no">god, kald, koselig, jeg, det, halv</i></td></tr>
</tbody></table></div></div>
<p>Visi likumi ir arī <a href="#/izruna">🗣 Izrunas špikerī</a> — tas ir pieejams no jebkuras lapas augšējā izvēlnē.</p>` }
  ],
  words: [
    ['en kafé', 'kafejnīca', 'kaˈfē', '🧁'],
    ['en musikk', 'mūzika', 'mʉˈsikk', '🎵'],
    ['et hotell', 'viesnīca', 'hūˈtell', '🏨'],
    ['en student', 'students', 'stʉˈdent', '🧑‍🎓'],
    ['en telefon', 'telefons', 'teləˈfūn', '📱'],
    ['et universitet', 'universitāte', 'ʉnivæšiˈtēt', '🏛️'],
    ['en restaurant', 'restorāns', 'restæʉˈraŋ', '🍝'],
    ['å betale', 'maksāt', 'ō beˈtā:lə', '💰'],
    ['å forstå', 'saprast', 'ō foˈštō', '💡'],
    ['å besøke', 'apmeklēt, ciemoties', 'ō beˈsø:kə', '🫂'],
    ['en bestemor', 'vecmāmiņa', 'ˈbestəmūr', '👵'],
    ['en bestefar', 'vectēvs', 'ˈbestəfār', '👴'],
    ['en sjømann', 'jūrnieks', 'ˈšø:man', '⚓'],
    ['ei lue', 'cepure (adīta)', 'lʉ:ə', '🧢'],
    ['et bilde', 'attēls, bilde', 'bildə', '🖼️']
  ],
  read: [
    ['Velkommen!', 'velˈkommən', 'Laipni lūdzam!', '🎉'],
    ['Jeg forstår ikke.', 'jæi foˈštōr ikkə', 'Es nesaprotu.', '🤷'],
    ['Kan jeg betale?', 'kan jæi beˈtā:lə', 'Vai varu samaksāt?', '💳'],
    ['Vi ses på kafé!', 'vī sēs pō kaˈfē', 'Tiekamies kafejnīcā!', '☕'],
    ['Unnskyld!', 'ˈʉnšyl', 'Atvainojiet!', '🙇']
  ],
  ex: [
    { type: 'choice', t: 'Kur ir uzsvars?', items: [
      { q: '*kafé*', o: ['[ˈkafē]', '[kaˈfē]'], a: 1, why: 'Svešvārds — uzsvars beigās.' },
      { q: '*jente*', o: ['[ˈjentə]', '[jenˈtə]'], a: 0 },
      { q: '*student*', o: ['[ˈstʉdent]', '[stʉˈdent]'], a: 1 },
      { q: '*betale*', o: ['[ˈbetā:lə]', '[beˈtā:lə]'], a: 1, why: 'Priedēklis be- nav uzsvērts.' },
      { q: '*bestemor*', o: ['[ˈbestəmūr]', '[bestəˈmūr]'], a: 0, why: 'Norvēģu saliktenis — uzsvars pirmajā daļā.' },
      { q: '*forstå*', o: ['[ˈfoštō]', '[foˈštō]'], a: 1 },
      { q: '*telefon*', o: ['[ˈteləfūn]', '[teləˈfūn]'], a: 1 },
      { q: '*sjømann*', o: ['[ˈšø:man]', '[šø:ˈman]'], a: 0 }
    ] },
    { type: 'tf', t: 'Toņi un uzsvars', items: [
      { q: 'Norvēģu vārdos uzsvars parasti ir pirmajā zilbē.', a: true },
      { q: 'Vienzilbes vārdiem vienmēr ir 1. tonis.', a: true },
      { q: 'Ja sajauksi toņus, norvēģi tevi nekad nesapratīs.', a: false, why: 'Pārpratumi ir reti — nozīmi parasti pasaka teikums.' },
      { q: 'Priedēklis for- vārdā *forstå* ir uzsvērts.', a: false },
      { q: 'Toņus vislabāk apgūt, klausoties un atdarinot veselus teikumus.', a: true }
    ] },
    { type: 'choice', t: '🎓 Lielais izrunas tests', h: 'Visas sešas nodarbības. Izvēlies pareizo izrunu.', items: [
      { q: '*kjøkken*', o: ['[kjøkkən]', '[çøkkən]', '[šøkən]'], a: 1 },
      { q: '*skje*', o: ['[skjē]', '[šē:]', '[skē]'], a: 1 },
      { q: '*hvor*', o: ['[hvūr]', '[vūr]', '[vor]'], a: 1 },
      { q: '*synge*', o: ['[syŋə]', '[syŋgə]', '[singə]'], a: 0 },
      { q: '*koselig*', o: ['[kosəlig]', '[kū:səli]', '[kū:səlig]'], a: 1 },
      { q: '*jeg*', o: ['[jeg]', '[jæi]', '[jē]'], a: 1 },
      { q: '*de* (viņi)', o: ['[de]', '[dī]', '[dæi]'], a: 1 },
      { q: '*sau*', o: ['[sau]', '[sæʉ]', '[sō]'], a: 1 },
      { q: '*takk*', o: ['[tāk]', '[tak]'], a: 1 },
      { q: '*bok*', o: ['[bok]', '[būk]', '[bʉ:k]'], a: 1 },
      { q: '*hus*', o: ['[hus]', '[hʉ:s]', '[hys]'], a: 1 },
      { q: '*barn*', o: ['[bā(r)n]', '[barən]', '[bān]'], a: 0 },
      { q: '*gjøre*', o: ['[gjø:rə]', '[jø:rə]', '[gø:rə]'], a: 1 },
      { q: '*skole*', o: ['[šū:lə]', '[skū:lə]', '[skolə]'], a: 1 },
      { q: '*kald*', o: ['[kald]', '[kal]', '[kalt]'], a: 1 },
      { q: '*hei*', o: ['[hei]', '[hæi]', '[hī]'], a: 1 }
    ] },
    { type: 'gap', t: 'Uzraksti vārdu pēc izrunas', h: 'Pārbaudi sevi otrā virzienā.', lvq: true, items: [
      { q: '[ˈjentə] — meitene: ___', a: 'jente' },
      { q: '[çī:nu] — kinoteātris: ___', a: 'kino' },
      { q: '[šy:] — mākonis: ___', a: 'sky' },
      { q: '[vūr] — kur: ___', a: 'hvor' },
      { q: '[hʉ:s] — māja: ___', a: 'hus' },
      { q: '[ræin] — lietus: ___', a: 'regn' },
      { q: '[nošk] — norvēģu: ___', a: 'norsk' }
    ] },
    { type: 'match', t: 'Likums un piemērs', lvLeft: true, pairs: [
      ['dubults līdzskanis — īss patskanis', 'takk'], ['h nav dzirdams', 'hva'], ['g skan [j]', 'gi'], ['sk skan [š]', 'ski'], ['g nav dzirdams', 'koselig'], ['uzsvars beigās', 'kafé']
    ] }
  ],
  story: {
    title: '6. nodaļa. Hvor er bestefar?',
    intro: 'Pēdējā izrunas nodaļa. Lasi skaļi — un pievērs uzmanību uzsvaram.',
    p: [
      ['Pelle har en bestefar også.', '[pellə hār ēn ˈbestəfār ˈoso] — Pellem ir arī vectēvs.'],
      ['«Hvor er bestefar?» spør Pelle.', '[vūr ær ˈbestəfār? spør pellə] — «Kur ir vectēvs?» jautā Pelle.'],
      ['«Bestefar er sjømann,» sier bestemor. «Han er langt borte.»', '[ˈbestəfār ær ˈšø:man, ˈsī:ər ˈbestəmūr. han ær laŋt bu(r)tə] — «Vectēvs ir jūrnieks,» saka vecmāmiņa. «Viņš ir tālu prom.»'],
      ['Pelle er trist.', '[pellə ær trist] — Pelle ir bēdīgs.'],
      ['Bestemor viser Pelle et gammelt bilde.', '[ˈbestəmūr vī:sər pellə et gamməlt bildə] — Vecmāmiņa parāda Pellem vecu bildi.'],
      ['På bildet er det en lundefugl med en stor lue.', '[pō bildə ær de ēn ˈlʉndəfʉ:l mē ēn stūr lʉ:ə] — Bildē ir tuklītis ar lielu cepuri.'],
      ['«Er det bestefar?» spør Pelle. «Ja,» sier bestemor og smiler.', '[ær de ˈbestəfār? spør pellə. jā, ˈsī:ər ˈbestəmūr o smī:lər] — «Vai tas ir vectēvs?» jautā Pelle. «Jā,» saka vecmāmiņa un smaida.']
    ],
    end: 'Ievēro: norvēģi par profesiju saka bez artikula — Bestefar er sjømann (nevis «en sjømann»). Par to vēl būs runa.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hva er bestefar? — Kas ir vectēvs?', o: ['*student*', '*sjømann*', '*fisker*'], a: 1 },
      { q: 'Hvor er bestefar? — Kur ir vectēvs?', o: ['*hjemme*', '*på Røst*', '*langt borte*'], a: 2 },
      { q: 'Hva viser bestemor? — Ko rāda vecmāmiņa?', o: ['*et kart*', '*et bilde*', '*ei bok*'], a: 1 },
      { q: 'Hva har lundefuglen på bildet? — Kas ir tuklītim bildē?', o: ['*en stor lue*', '*en kopp*', '*en fisk*'], a: 0 }
    ] }
  }
});
