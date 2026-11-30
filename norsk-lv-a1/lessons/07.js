L({
  fake: [],
  n: 7, block: 'Pirmie soļi', t: 'Sveiki! Kā tevi sauc?', no: 'Hei! Hva heter du?',
  pelle: 'Izrunu tu jau proti — tagad runāsim! Šodien: kā sasveicināties, iepazīties, pateikt paldies un atvadīties. Ar šīm frāzēm vari iztikt pirmajā dienā Norvēģijā. Nu, vismaz pirmās piecas minūtes.',
  goals: ['sasveicināties dažādos dienas laikos un atvadīties', 'pajautāt vārdu un pastāstīt savu: *Hva heter du? — Jeg heter …*', 'pajautāt, kā klājas, un atbildēt', 'pateikt paldies, atvainoties un zināt, kā norvēģi iztiek bez «lūdzu»'],
  th: [
    { h: 'Sveicieni un atvadas', html: `
<div class="viz" data-viz="day"></div>
<div class="tbl"><table><thead><tr><th>norvēģiski</th><th>izruna</th><th>nozīme</th></tr></thead><tbody>
<tr><td><i class="no">Hei!</i> / <i class="no">Hallo!</i></td><td>[hæi] / [haˈlō]</td><td>Sveiki! Čau! (<i class="no">Hallo</i> — arī pa telefonu)</td></tr>
<tr><td><i class="no">Ha det!</i> / <i class="no">Ha det bra!</i></td><td>[hā de brā]</td><td>Atā! Visu labu!</td></tr>
<tr><td><i class="no">Vi ses!</i></td><td>[vī sēs]</td><td>Uz redzēšanos! Tiekamies!</td></tr>
<tr><td><i class="no">Snakkes!</i></td><td>[snakkəs]</td><td>Sazināsimies! (sarunvalodā)</td></tr>
</tbody></table></div>` },
    { h: 'Iepazīšanās', html: `
<div class="viz" data-viz="chat" data-a="Pelle" data-b="Ola" data-c="A|Hei! Jeg heter Pelle. Hva heter du?|Sveiki! Mani sauc Pelle. Kā tevi sauc?;B|Hei, Pelle! Jeg heter Ola.|Sveiks, Pelle! Mani sauc Ola.;A|Hyggelig å hilse på deg!|Prieks iepazīties!;B|I like måte!|Man tāpat!;A|Hvordan har du det?|Kā tev klājas?;B|Bare bra, takk! Og du?|Labi, paldies! Un tev?;A|Takk, bra.|Paldies, labi."></div>
<div class="scheme"><h4>🧩 Formulas</h4><p><b>Jeg heter</b> + vārds. — Mani sauc …<br><b>Hva heter du?</b> — Kā tevi sauc? (burtiski: «Ko tu saucies?»)<br><b>Hvordan har du det?</b> — Kā tev klājas? → <b>Bare bra, takk!</b></p></div>
<div class="box warn"><h4>⚠️ Biežākā kļūda</h4><p>Latviski jautājam «<b>Kā</b> tevi sauc?», tāpēc gribas teikt <i class="no">Hvordan heter du?</i> Tā nesaka! Norvēģi jautā ar <i class="no">hva</i> — «ko»: <i class="no">Hva heter du?</i></p></div>` },
    { h: 'Paldies, atvainojiet un… kur ir «lūdzu»?', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">Takk!</i> · <i class="no">Tusen takk!</i> · <i class="no">Takk skal du ha!</i></td><td>Paldies! · Liels paldies! (burtiski: «tūkstoš paldies») · Paldies tev!</td></tr>
<tr><td><i class="no">Bare hyggelig!</i> · <i class="no">Ingen årsak!</i></td><td>Nav par ko! (atbilde uz paldies)</td></tr>
<tr><td><i class="no">Unnskyld!</i></td><td>Atvainojiet! Piedodiet!</td></tr>
<tr><td><i class="no">Vær så god!</i></td><td>Lūdzu! — kad kaut ko pasniedz vai aicina pie galda</td></tr>
<tr><td><i class="no">Takk for maten!</i></td><td>Paldies par ēdienu! — pēc ēšanas saka vienmēr</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Pārsteigums latvietim</h4><p>Norvēģu valodā nav viena vārda, kas atbilstu latviešu «lūdzu» lūgumā. Lūgumu padara pieklājīgu jautājums un paldies beigās: <i class="no">Kan jeg få en kaffe, takk?</i> — «Vai es varu dabūt kafiju, paldies?» Tas skan pilnīgi pieklājīgi.</p></div>
<div class="box"><h4>💡 Du vai De?</h4><p>Norvēģi gandrīz vienmēr saka <i class="no">du</i> — arī svešiniekam, ārstam un priekšniekam. Pieklājīgais <i class="no">De</i> («Jūs») tagad ir ļoti rets. Tāpēc droši saki <i class="no">du</i>.</p></div>` }
  ],
  words: [
    ['god morgen', 'labrīt', 'gū mō(r)n', '🌅'],
    ['god dag', 'labdien', 'gū dāg', '☀️'],
    ['god kveld', 'labvakar', 'gū kvel', '🌇'],
    ['god natt', 'ar labu nakti', 'gū nat', '🌙'],
    ['ha det', 'atā', 'hā de', '👋'],
    ['vi ses', 'uz redzēšanos', 'vī sēs', '🔜'],
    ['tusen takk', 'liels paldies', 'tʉ:sən tak', '💐'],
    ['bare hyggelig', 'nav par ko', 'bā:rə hyggəli', '😊'],
    ['unnskyld', 'atvainojiet', 'ˈʉnšyl', '🙇'],
    ['vær så god', 'lūdzu (pasniedzot)', 'ˈvæ:šo gū', '🤲'],
    ['hva heter du?', 'kā tevi sauc?', 'vā hē:tər dʉ:', '❓'],
    ['jeg heter …', 'mani sauc …', 'jæi hē:tər', '📛'],
    ['hyggelig å hilse på deg', 'prieks iepazīties', 'hyggəli o hilsə pō dæi', '🤝'],
    ['hvordan har du det?', 'kā tev klājas?', 'vu(r)dan hār dʉ: de', '🙂'],
    ['bare bra', 'labi (burtiski: tikai labi)', 'bā:rə brā', '👍']
  ],
  read: [
    ['God morgen, Pelle!', 'gū mō(r)n, pellə', 'Labrīt, Pelle!', '🌅'],
    ['Hva heter du?', 'vā hē:tər dʉ:', 'Kā tevi sauc?', '❓'],
    ['Jeg heter Mari.', 'jæi hē:tər mā:ri', 'Mani sauc Mari.', '📛'],
    ['Bare bra, takk!', 'bā:rə brā, tak', 'Labi, paldies!', '👍'],
    ['Vær så god!', 'ˈvæ:šo gū', 'Lūdzu! (pasniedzot)', '🍰'],
    ['Ha det bra!', 'hā de brā', 'Visu labu!', '👋']
  ],
  ex: [
    { type: 'choice', t: 'Ko teikt?', h: 'Izvēlies frāzi, kas der situācijai.', items: [
      { q: 'Ir 8 no rīta, tu satiec kaimiņu.', o: ['*God morgen!*', '*God natt!*', '*Ha det!*'], a: 0 },
      { q: 'Ir vakars, tu ienāc kafejnīcā.', o: ['*God morgen!*', '*God kveld!*', '*Vi ses!*'], a: 1 },
      { q: 'Tu ej gulēt un novēli labu nakti.', o: ['*God dag!*', '*God natt!*', '*Hei!*'], a: 1 },
      { q: 'Tu aizej no draugiem.', o: ['*Hei!*', '*Ha det!*', '*Unnskyld!*'], a: 1 },
      { q: 'Kāds tev pateica paldies.', o: ['*Bare hyggelig!*', '*Takk for maten!*', '*Hva heter du?*'], a: 0, why: '*Bare hyggelig!* vai *Ingen årsak!* — «Nav par ko».' },
      { q: 'Tu uzkāp kādam uz kājas.', o: ['*Vær så god!*', '*Unnskyld!*', '*Tusen takk!*'], a: 1 },
      { q: 'Tu pasniedz draugam kafijas krūzi.', o: ['*Vær så god!*', '*Takk for maten!*', '*Hallo!*'], a: 0 },
      { q: 'Vakariņas pie norvēģiem ir beigušās.', o: ['*God natt!*', '*Takk for maten!*', '*Vi ses!*'], a: 1, why: 'Pēc ēšanas norvēģi vienmēr saka *Takk for maten!*' }
    ] },
    { type: 'match', t: 'Frāze un nozīme', pairs: [
      ['Hva heter du?', 'Kā tevi sauc?'], ['Hvordan har du det?', 'Kā tev klājas?'], ['Hyggelig å hilse på deg!', 'Prieks iepazīties!'], ['I like måte!', 'Man tāpat!'], ['Tusen takk!', 'Liels paldies!'], ['Vi ses!', 'Uz redzēšanos!'], ['Unnskyld!', 'Atvainojiet!']
    ] },
    { type: 'gap', t: 'Pabeidz frāzi', h: 'Ieraksti trūkstošo vārdu.', items: [
      { q: 'Hva ___ du?', a: 'heter', lv: 'Kā tevi sauc?' },
      { q: 'Jeg ___ Pelle.', a: 'heter', lv: 'Mani sauc Pelle.' },
      { q: 'Hvordan har du ___?', a: 'det', lv: 'Kā tev klājas?' },
      { q: 'Bare ___, takk!', a: 'bra', lv: 'Labi, paldies!' },
      { q: '___ takk!', a: 'Tusen', lv: 'Liels paldies!' },
      { q: 'Ha ___ bra!', a: 'det', lv: 'Visu labu!' },
      { q: 'Takk for ___!', a: 'maten', lv: 'Paldies par ēdienu!' }
    ] },
    { type: 'order', t: 'Saliec frāzi', h: 'Spied uz vārdiem pareizā secībā. Ja kļūdījies — spied uz vārda augšējā rindā, un tas atgriezīsies.', items: [
      { w: 'Hva heter du?', lv: 'Kā tevi sauc?' },
      { w: 'Jeg heter Mari.', lv: 'Mani sauc Mari.' },
      { w: 'Hvordan har du det?', lv: 'Kā tev klājas?' },
      { w: 'Hyggelig å hilse på deg!', lv: 'Prieks iepazīties!' },
      { w: 'Takk skal du ha!', lv: 'Paldies tev!' }
    ] },
    { type: 'choice', t: 'Atrodi kļūdu', h: 'Kurš teikums ir pareizs?', items: [
      { q: 'Kā tevi sauc?', o: ['*Hvordan heter du?*', '*Hva heter du?*'], a: 1, why: 'Norvēģi jautā ar *hva* — «ko».' },
      { q: 'Mani sauc Ola.', o: ['*Jeg heter Ola.*', '*Meg heter Ola.*'], a: 0 },
      { q: 'Labi, paldies!', o: ['*Bare bra, takk!*', '*Bare god, takk!*'], a: 0, why: 'Par pašsajūtu saka *bra*.' },
      { q: 'Paldies par ēdienu!', o: ['*Takk for maten!*', '*Takk på maten!*'], a: 0 }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Norvēģi gandrīz vienmēr saka *du* — arī svešiniekiem.', a: true },
      { q: 'Norvēģu valodā ir vārds, kas tieši nozīmē «lūdzu» lūgumā.', a: false, why: 'Pieklājību rāda jautājums un *takk*.' },
      { q: '*Vær så god!* saka, kad kaut ko pasniedz.', a: true },
      { q: '*God natt!* saka, satiekoties no rīta.', a: false },
      { q: '*Hei!* der jebkurā dienas laikā.', a: true }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Iepazīsties ar Pelli. Uzraksti 2–3 teikumus. Salīdzini ar paraugu.', items: [
      { q: 'Sasveicinies, pasaki savu vārdu un pajautā Pelles vārdu.', model: '*Hei! Jeg heter Anna. Hva heter du?*' },
      { q: 'Pelle jautā: *Hvordan har du det?* Atbildi un pajautā viņam to pašu.', model: '*Bare bra, takk! Og du?*' }
    ] }
  ],
  story: {
    title: '7. nodaļa. God morgen, Ola!',
    intro: 'Mēģini vispirms izlasīt pats: spied «Paslēpt izrunu» vai «Paslēpt visu», bet pēc tam pārbaudi sevi.',
    p: [
      ['Det er morgen på Røst. Pelle flyr over øya.', '[de ær mōrn pō røst. pellə fly:r ōvər øya] — Røst salā ir rīts. Pelle lido pāri salai.'],
      ['På en stein sitter en gammel ærfugl.', '[pō ēn stæin sittər ēn gamməl ærfʉ:l] — Uz akmens sēž veca gāga.'],
      ['«God morgen!» sier Pelle. «Jeg heter Pelle. Hva heter du?»', '[gū mōrn! sīər pellə. jæi hētər pellə. va hētər dʉ:?] — «Labrīt!» saka Pelle. «Mani sauc Pelle. Kā tevi sauc?»'],
      ['«Hei, Pelle! Jeg heter Ola,» sier ærfuglen.', '[hæi, pellə! jæi hētər ūla, sīər ærfʉ:lən] — «Sveiks, Pelle! Mani sauc Ola,» saka gāga.'],
      ['«Hyggelig å hilse på deg, Ola!» — «I like måte!»', '[hyggəli o hilsə pō dæi, ūla! — ī līkə mōtə!] — «Prieks iepazīties, Ola!» — «Man tāpat!»'],
      ['«Hvordan har du det?» spør Pelle. «Bare bra, takk. Og du?»', '[vū(r)dan hār dʉ: de? spø:r pellə. bārə brā, tak. o dʉ:?] — «Kā tev klājas?» jautā Pelle. «Labi, paldies. Un tev?»'],
      ['«Takk, bra! Ha det, Ola!» — «Ha det bra, Pelle! Vi ses!»', '[tak, brā! hā de, ūla! — hā de brā, pellə! vī sēs!] — «Paldies, labi! Atā, Ola!» — «Visu labu, Pelle! Tiekamies!»']
    ],
    gl: [['ærfugl', 'gāga (pīļu putns)'], ['flyr', 'lido'], ['over', 'pāri'], ['sitter', 'sēž'], ['sier', 'saka'], ['spør', 'jautā']],
    end: 'Gāgas — lieli jūras pīļu putni. Norvēģijas Vegas salās cilvēki tām gadsimtiem ilgi būvē mazas ligzdu mājiņas.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hva heter ærfuglen? — Kā sauc gāgu?', o: ['*Mari*', '*Ola*', '*Pelle*'], a: 1 },
      { q: 'Hvor sitter Ola? — Kur sēž Ola?', o: ['*på en stein*', '*på et tak*', '*i en båt*'], a: 0 },
      { q: 'Hvordan har Ola det? — Kā Olam klājas?', o: ['*bare bra*', '*ikke bra*', '*kaldt*'], a: 0 },
      { q: 'Når møtes de? — Kad viņi satiekas?', o: ['*om kvelden*', '*om morgenen*', '*om natta*'], a: 1 }
    ] }
  }
});
