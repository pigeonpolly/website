L({
  fake: [],
  n: 15, block: 'Teikums', t: 'Jautājumi', no: 'Spørsmål',
  pelle: 'Mana draudzene Mari (ar viņu tu iepazīsies vēlāk) uzdod simts jautājumu minūtē. Norvēģu jautājumi ir vienkārši: darbības vārds uz priekšu — un jautājums gatavs. Bez «vai». Bez intonācijas trikiem.',
  goals: ['uzdot jā/nē jautājumus: *Snakker du norsk?*', 'lietot jautājuma vārdus *hva, hvem, hvor, når, hvorfor, hvordan, hvilken*', 'atbildēt *ja, nei* un *jo*', 'likt prievārdu jautājuma beigās: *Hvor kommer du fra?*'],
  th: [
    { h: 'Jā/nē jautājums: darbības vārds pirmais', html: `
<div class="scheme"><h4>🧩 Galvenais</h4><p>Latviski: «<b>Vai</b> tu runā norvēģiski?» Norvēģiski «vai» nav — darbības vārds pāriet uz <b>1. vietu</b>: <i class="no"><b>Snakker</b> du norsk?</i></p></div>
<div class="viz" data-viz="v2" data-h="1. vieta — darbības vārds|priekšmets|pārējais" data-rows="Snakker|du|norsk?|Vai tu runā norvēģiski?;Er|du|student?|Vai tu esi students?;Bor|Pelle|på Røst?|Vai Pelle dzīvo Røst salā?;Liker|dere|kaffe?|Vai jums garšo kafija?"></div>` },
    { h: 'Atbildes: ja, nei — un jo', html: `
<div class="tbl"><table><tbody>
<tr><td><i class="no">Snakker du norsk?</i></td><td><i class="no">Ja.</i> / <i class="no">Nei.</i></td><td>Jā. / Nē.</td></tr>
<tr><td><i class="no">Snakker du <b>ikke</b> norsk?</i></td><td><i class="no"><b>Jo!</b></i> / <i class="no">Nei.</i></td><td>Runāju gan! / Nē, nerunāju.</td></tr>
</tbody></table></div>
<div class="box lv"><h4>🇱🇻 Vārds, kura latviešiem nav: jo</h4><p>Ja jautājumā ir noliegums (<i class="no">ikke</i>) un tu gribi atbildēt «jā», norvēģi saka <i class="no"><b>jo</b></i> [jū] — «gan, taču jā!». <i class="no">Er du ikke trøtt? — Jo, litt.</i> — Vai tu neesi noguris (nogurusi)? — Esmu gan, mazliet. Ja atbildēsi <i class="no">ja</i>, tas skanēs neskaidri.</p></div>` },
    { h: 'Jautājuma vārdi', html: `
<div class="tbl"><table><thead><tr><th>vārds</th><th>izruna</th><th>nozīme</th><th>piemērs</th></tr></thead><tbody>
<tr><td><i class="no">hva</i></td><td>[vā]</td><td>ko, kas (par lietām)</td><td><i class="no">Hva gjør du?</i></td></tr>
<tr><td><i class="no">hvem</i></td><td>[vem]</td><td>kas (par cilvēkiem)</td><td><i class="no">Hvem er det?</i></td></tr>
<tr><td><i class="no">hvor</i></td><td>[vūr]</td><td>kur</td><td><i class="no">Hvor bor du?</i></td></tr>
<tr><td><i class="no">når</i></td><td>[nōr]</td><td>kad</td><td><i class="no">Når reiser du?</i></td></tr>
<tr><td><i class="no">hvorfor</i></td><td>[vurfor]</td><td>kāpēc</td><td><i class="no">Hvorfor smiler du?</i></td></tr>
<tr><td><i class="no">hvordan</i></td><td>[vu(r)dan]</td><td>kā</td><td><i class="no">Hvordan går det?</i></td></tr>
<tr><td><i class="no">hvilken, hvilket, hvilke</i></td><td>[vilkən]</td><td>kurš, kura, kuri</td><td><i class="no">Hvilken bil? Hvilket hus? Hvilke bøker?</i></td></tr>
<tr><td><i class="no">hva slags</i></td><td>[vā šlaks]</td><td>kāds (kāda veida)</td><td><i class="no">Hva slags musikk liker du?</i></td></tr>
</tbody></table></div>
<p>Pēc jautājuma vārda — tieši tas pats V2 likums: jautājuma vārds 1. vietā, darbības vārds 2.:</p>
<div class="viz" data-viz="v2" data-rows="Hvor|bor|du?|Kur tu dzīvo?;Hva|heter|hun?|Kā viņu sauc?;Når|reiser|Pelle?|Kad Pelle dodas ceļā?;Hvorfor|smiler|du?|Kāpēc tu smaidi?"></div>
<p><i class="no">hvilken</i> pielāgojas dzimtei kā artikuls: <i class="no">en</i>/<i class="no">ei</i> vārds — <i class="no">hvilken</i>, <i class="no">et</i> vārds — <i class="no">hvilket</i>, daudzskaitlis — <i class="no">hvilke</i>.</p>` },
    { h: 'Prievārds — beigās', html: `
<p>Latviski prievārds ir jautājuma sākumā: «<b>No</b> kurienes tu esi?», «<b>Par</b> ko tu domā?». Norvēģi to atstāj <b>beigās</b>:</p>
<div class="tbl"><table><tbody>
<tr><td><i class="no">Hvor kommer du <b>fra</b>?</i></td><td>No kurienes tu esi?</td></tr>
<tr><td><i class="no">Hva tenker du <b>på</b>?</i></td><td>Par ko tu domā?</td></tr>
<tr><td><i class="no">Hvem snakker du <b>med</b>?</i></td><td>Ar ko tu runā?</td></tr>
</tbody></table></div>` }
  ],
  words: [
    ['hva', 'ko, kas', 'vā', '❓'],
    ['hvem', 'kas (cilvēks)', 'vem', '🧑'],
    ['hvor', 'kur', 'vūr', '📍'],
    ['når', 'kad', 'nōr', '🕒'],
    ['hvorfor', 'kāpēc', 'vurfor', '🤔'],
    ['hvordan', 'kā', 'vu(r)dan', '🛠️'],
    ['hvilken', 'kurš, kura', 'vilkən', '👈'],
    ['hva slags', 'kāds, kāda veida', 'vā šlaks', '🎨'],
    ['ja', 'jā', 'jā', '👍'],
    ['nei', 'nē', 'næi', '👎'],
    ['jo', 'gan, taču jā (pēc nolieguma)', 'jū', '💪'],
    ['et spørsmål', 'jautājums', 'spø(r)šmōl', '💬'],
    ['et svar', 'atbilde', 'svār', '💡'],
    ['snart', 'drīz', 'snā(r)t', '⏳']
  ],
  read: [
    ['Snakker du norsk?', 'snakkər dʉ: nošk', 'Vai tu runā norvēģiski?', '🗣️'],
    ['Hvem er det?', 'vem ær de', 'Kas tas ir?', '🚪'],
    ['Når kommer du hjem?', 'nōr kommər dʉ: jem', 'Kad tu nāc mājās?', '🏡'],
    ['Er du ikke trøtt? — Jo!', 'ær dʉ: ikkə trøt? — jū', 'Vai tu neesi noguris (nogurusi)? — Esmu gan!', '😴'],
    ['Hvor kommer du fra?', 'vūr kommər dʉ: frā', 'No kurienes tu esi?', '🧭']
  ],
  ex: [
    { type: 'choice', t: 'Kurš jautājuma vārds?', items: [
      { q: '___ bor du? — I Riga.', o: ['*Hvor*', '*Hva*', '*Når*'], a: 0 },
      { q: '___ heter du? — Pelle.', o: ['*Hvem*', '*Hva*', '*Hvordan*'], a: 1 },
      { q: '___ er det? — Det er Mari.', o: ['*Hvem*', '*Hva*', '*Hvor*'], a: 0, why: 'Par cilvēku — *hvem*.' },
      { q: '___ reiser du? — I morgen.', o: ['*Hvor*', '*Når*', '*Hvorfor*'], a: 1 },
      { q: '___ smiler du? — Fordi jeg er glad.', o: ['*Hvorfor*', '*Hvordan*', '*Hva*'], a: 0 },
      { q: '___ går det? — Bra, takk!', o: ['*Hva*', '*Hvordan*', '*Hvem*'], a: 1 },
      { q: '___ hus er ditt? — Det røde.', o: ['*Hvilken*', '*Hvilket*', '*Hvilke*'], a: 1, why: '*et hus* → *hvilket*.' },
      { q: '___ bøker leser du? — Disse.', o: ['*Hvilken*', '*Hvilket*', '*Hvilke*'], a: 2, why: 'Daudzskaitlis → *hvilke*.' }
    ] },
    { type: 'order', t: 'Saliec jautājumu', items: [
      { w: 'Snakker du norsk?', lv: 'Vai tu runā norvēģiski?' },
      { w: 'Hvor bor Pelle?', lv: 'Kur dzīvo Pelle?' },
      { w: 'Er du student?', lv: 'Vai tu esi students (studente)?' },
      { w: 'Hva tenker du på?', lv: 'Par ko tu domā?' },
      { w: 'Når reiser dere til Oslo?', lv: 'Kad jūs braucat uz Oslo?' },
      { w: 'Hvor kommer hun fra?', lv: 'No kurienes viņa ir?' }
    ] },
    { type: 'choice', t: 'ja, nei vai jo?', h: 'Atbildi «jā».', items: [
      { q: '*Er du glad?*', o: ['*Ja.*', '*Jo.*'], a: 0 },
      { q: '*Er du ikke glad?* (Esmu gan!)', o: ['*Ja.*', '*Jo.*'], a: 1, why: 'Jautājumā ir *ikke* — atbilde «jā» ir *jo*.' },
      { q: '*Liker du ikke kaffe?* (Garšo gan!)', o: ['*Jo!*', '*Ja!*'], a: 0 },
      { q: '*Snakker du norsk?*', o: ['*Jo, litt.*', '*Ja, litt.*'], a: 1 }
    ] },
    { type: 'gap', t: 'Uzdod jautājumu', h: 'Pārvērt teikumu par jā/nē jautājumu (ieraksti divus vārdus).', items: [
      { q: 'Du snakker norsk. → ___ norsk?', a: 'Snakker du' },
      { q: 'Pelle er trøtt. → ___ trøtt?', a: 'Er Pelle' },
      { q: 'Hun bor i Bergen. → ___ i Bergen?', a: 'Bor hun' },
      { q: 'Dere liker fisk. → ___ fisk?', a: 'Liker dere' },
      { q: 'De reiser i dag. → ___ i dag?', a: 'Reiser de' }
    ] },
    { type: 'choice', t: 'Atrodi pareizo', items: [
      { q: 'No kurienes tu esi?', o: ['*Fra hvor kommer du?*', '*Hvor kommer du fra?*'], a: 1, why: 'Prievārds — beigās.' },
      { q: 'Vai tu runā norvēģiski?', o: ['*Snakker du norsk?*', '*Du snakker norsk?*'], a: 0, why: 'Jautājumā darbības vārds ir pirmais.' },
      { q: 'Kur tu dzīvo?', o: ['*Hvor du bor?*', '*Hvor bor du?*'], a: 1 },
      { q: 'Kas tas ir? (par cilvēku pie durvīm)', o: ['*Hvem er det?*', '*Hva er det?*'], a: 0 }
    ] },
    { type: 'tf', t: 'Patiesi vai nepatiesi?', items: [
      { q: 'Norvēģu jautājumā ir vārds, kas atbilst latviešu «vai».', a: false, why: 'Darbības vārds vienkārši iet uz priekšu.' },
      { q: '*jo* ir «jā» kā atbilde uz jautājumu ar *ikke*.', a: true },
      { q: '*hvem* jautā par cilvēkiem.', a: true },
      { q: 'Prievārdu parasti liek jautājuma sākumā: *Fra hvor …?*', a: false }
    ] },
    { type: 'free', t: 'Raksti pats', h: 'Uzdod Pellem trīs jautājumus (par vārdu, mājām, ģimeni).', items: [
      { q: 'Tavi jautājumi:', model: '*Hva heter bestemoren din? Hvor bor du? Hvor mange søsken har du?*' }
    ] }
  ],
  story: {
    title: '15. nodaļa. Hvorfor et kryss?',
    intro: 'Pellem ir daudz jautājumu par karti.',
    p: [
      ['Pelle har mange spørsmål.', '[pellə hār maŋə spø(r)smōl] — Pellem ir daudz jautājumu.'],
      ['«Hva er krysset? Hvorfor er det rødt? Hvem tegner det?»', '[va ær kryssə? vurfur ær de røtt? vemm tæinər de?] — «Kas ir krustiņš? Kāpēc tas ir sarkans? Kas to zīmē?»'],
      ['«Bestefar tegner det,» sier bestemor. «Men hvorfor? Det vet jeg ikke.»', '[bestəfār tæinər de, sīər bestəmūr. men vurfur? de vēt jæi ikkə] — «Vectēvs to zīmē,» saka vecmāmiņa. «Bet kāpēc? To es nezinu.»'],
      ['«Når reiser du, Pelle?» spør hun.', '[nōr ræisər dʉ:, pellə? spø:r hʉn] — «Kad tu dosies ceļā, Pelle?» viņa jautā.'],
      ['«Snart,» sier Pelle.', '[snā(r)t, sīər pellə] — «Drīz,» saka Pelle.'],
      ['«Er du ikke redd?» spør bestemor.', '[ær dʉ: ikkə redd? spø:r bestəmūr] — «Vai tev nav bail?» jautā vecmāmiņa.'],
      ['«Jo, litt,» sier Pelle. «Men jeg reiser likevel.»', '[jū, litt, sīər pellə. men jæi ræisər līkəvēl] — «Ir gan, mazliet,» saka Pelle. «Bet es tik un tā došos ceļā.»']
    ],
    gl: [['spørsmål', 'jautājumi'], ['krysset', 'krustiņš (tas)'], ['tegner', 'zīmē'], ['vet', 'zina'], ['snart', 'drīz'], ['redd', 'nobijies'], ['likevel', 'tik un tā']],
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvem tegner krysset? — Kas zīmē krustiņu?', o: ['*bestemor*', '*bestefar*', '*Pelle*'], a: 1 },
      { q: 'Vet bestemor hvorfor? — Vai vecmāmiņa zina, kāpēc?', o: ['*Ja.*', '*Nei.*'], a: 1 },
      { q: 'Når reiser Pelle? — Kad Pelle dosies ceļā?', o: ['*i dag*', '*snart*', '*aldri*'], a: 1 },
      { q: 'Er Pelle redd? — Vai Pellem ir bail?', o: ['*Nei, ikke i det hele tatt.*', '*Ja, litt.*'], a: 1 }
    ] }
  }
});
