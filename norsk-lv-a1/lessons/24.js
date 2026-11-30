L({
  fake: ['hjemmes'],
  n: 24, block: 'Ikdiena', t: 'Atkārtojums un noslēguma tests', no: 'Repetisjon og sluttest',
  pelle: 'Pēdējā A1 nodarbība! Atkārtosim visu svarīgāko vienā lapā un izpildīsim atkārtojuma uzdevumus. Ja kaut kas aizmirsies, katrs uzdevums pasaka, kurā nodarbībā to meklēt. Pēc tam — noslēguma eksāmens. Un beigās — mana vēstule vecmāmiņai.',
  goals: ['atkārtot visu A1 gramatiku vienā lapā', 'sagatavoties noslēguma eksāmenam', 'izlasīt Pelles stāsta pirmās daļas beigas'],
  th: [
    { h: 'A1 vienā lapā', html: `
<div class="tbl"><table><thead><tr><th>tēma</th><th>likums</th><th>piemērs</th><th>nod.</th></tr></thead><tbody>
<tr><td>izruna</td><td>1 līdzskanis — garš, 2 — īss; kj [ç], sj [š], hv [v]</td><td><i class="no">tak — takk, kino, hva</i></td><td>1–6</td></tr>
<tr><td>«būt», tagadne</td><td>viena forma visiem; + r</td><td><i class="no">jeg er, du snakker</i></td><td>8–9</td></tr>
<tr><td>dzimte</td><td>en (ūsas), ei (bantīte), et (pārgriezts)</td><td><i class="no">en bil, ei bok, et hus</i></td><td>10</td></tr>
<tr><td>noteiktā forma</td><td>artikuls beigās</td><td><i class="no">bilen, boka, huset</i></td><td>11</td></tr>
<tr><td>daudzskaitlis</td><td>+ er; īsie et — bez galotnes</td><td><i class="no">biler, hus, bilene</i></td><td>12</td></tr>
<tr><td>skaitļi, vecums</td><td>«es esmu … gadus»</td><td><i class="no">Jeg er 30 år.</i></td><td>13</td></tr>
<tr><td>vārdu kārtība</td><td>darbības vārds 2. vietā</td><td><i class="no">I dag spiser jeg fisk.</i></td><td>14</td></tr>
<tr><td>jautājumi</td><td>darbības vārds pirmais; jo</td><td><i class="no">Snakker du norsk? Hvor bor du?</i></td><td>15</td></tr>
<tr><td>noliegums</td><td>ikke aiz darbības vārda; viens noliegums</td><td><i class="no">Jeg snakker ikke norsk.</i></td><td>16</td></tr>
<tr><td>piederība</td><td>aiz lietvārda noteiktajā formā</td><td><i class="no">bilen min, huset mitt</i></td><td>17</td></tr>
<tr><td>īpašības vārdi</td><td>et + t, daudzsk. + e</td><td><i class="no">et stort hus, store biler</i></td><td>18</td></tr>
<tr><td>pulkstenis</td><td>halv fire = 3:30</td><td><i class="no">kvart over tre</i></td><td>19</td></tr>
<tr><td>modālie verbi</td><td>bez -r, pēc tiem bez å</td><td><i class="no">Jeg kan svømme.</i></td><td>21</td></tr>
<tr><td>vietniekvārdi</td><td>jeg → meg, de → dem</td><td><i class="no">Kan du hjelpe meg?</i></td><td>22</td></tr>
<tr><td>vieta</td><td>i pilsētā, på salā; til, fra</td><td><i class="no">i Riga, på Røst</i></td><td>23</td></tr>
</tbody></table></div>` },
    { h: '🎓 Noslēguma eksāmens', html: `
<div class="box"><p>Kad atkārtojuma uzdevumi ir izpildīti, kārto <b>noslēguma eksāmenu</b>: 50 uzdevumi par visām kursa tēmām, pārbaude automātiska, nokārtots — ar 80 % un vairāk. Rezultātu un to, ko atkārtot, redzēsi uzreiz.</p><p><a class="btn pri" href="#/eksamens">Uz eksāmenu →</a></p></div>` },
    { h: 'Kā mācīties tālāk', html: `
<ul>
<li><b>Atkārto</b> nodarbības, kurās ir mazāk par 80 % — sākumlapā tās redzamas uzreiz.</li>
<li><b>Klausies</b> norvēģu valodu katru dienu: NRK raidījumi bērniem, norvēģu mūzika, seriāli ar norvēģu subtitriem.</li>
<li><b>Lasi skaļi</b> Pelles stāstu no sākuma — tagad tu sapratīsi gandrīz visu bez tulkojuma.</li>
<li><b>Raksti</b> mazas vēstules norvēģiski — kā Pelle šajā nodarbībā.</li>
<li>A2 līmenī tevi gaida pagātne (<i class="no">jeg snakket</i> — es runāju), nākotne, salikti teikumi un daudz jaunu vārdu.</li>
</ul>` }
  ],
  read: [
    ['Jeg snakker litt norsk!', 'jæi snakkər litt nošk', 'Es mazliet runāju norvēģiski!', '🎉'],
    ['Kjære bestemor!', 'çæ:rə ˈbestəmūr', 'Mīļā vecmāmiņ!', '💌'],
    ['Hilsen fra båten.', 'hilsən frā bō:tən', 'Sveiciens no kuģa.', '⛴️'],
    ['Jeg savner dere.', 'jæi savnər dē:rə', 'Es pēc jums skumstu.', '🥺'],
    ['Klem fra Pelle', 'klem frā pellə', 'Apskāviens no Pelles', '🤗']
  ],
  ex: [
    { type: 'choice', t: 'Atkārtojums. 1. Izruna', items: [
      { q: '*kjøkken*', o: ['[kjøkkən]', '[çøkkən]', '[šøkkən]'], a: 1, why: '4. nodarbība.' },
      { q: '*takk* — garš vai īss a?', o: ['garš', 'īss'], a: 1, why: '2. nodarbība.' },
      { q: '*koselig*', o: ['[kū:səli]', '[kosəlig]'], a: 0, why: '5. nodarbība.' },
      { q: '*de* (viņi)', o: ['[de]', '[dī]'], a: 1, why: '5. nodarbība.' },
      { q: 'Kur uzsvars vārdā *kafé*?', o: ['[ˈkafē]', '[kaˈfē]'], a: 1, why: '6. nodarbība.' }
    ] },
    { type: 'match', t: '2. Vārdi', pairs: [
      ['en sykkel', 'velosipēds'], ['ei avis', 'avīze'], ['et vindu', 'logs'], ['å reise', 'ceļot'], ['tidlig', 'agri'], ['alltid', 'vienmēr'], ['sterk', 'stiprs'], ['i går', 'vakar']
    ] },
    { type: 'choice', t: '3. Gramatika', h: 'Izvēlies pareizo variantu.', items: [
      { q: 'Es esmu no Latvijas.', o: ['*Jeg er fra Latvia.*', '*Er fra Latvia.*', '*Jeg har fra Latvia.*'], a: 0, why: '8. nodarbība.' },
      { q: 'Viņa lasa grāmatu.', o: ['*Hun lese ei bok.*', '*Hun leser ei bok.*', '*Hun er leser ei bok.*'], a: 1, why: '9. nodarbība.' },
      { q: '___ hus (māja)', o: ['*en*', '*ei*', '*et*'], a: 2, why: '10. nodarbība.' },
      { q: 'Kaķis (tas) ir melns.', o: ['*Katt er svart.*', '*Katten er svart.*'], a: 1, why: '11. nodarbība.' },
      { q: 'divi bērni', o: ['*to barner*', '*to barn*'], a: 1, why: '12. nodarbība.' },
      { q: 'Man ir 40 gadu.', o: ['*Jeg har førti år.*', '*Jeg er førti år.*'], a: 1, why: '13. nodarbība.' },
      { q: 'Šodien līst.', o: ['*I dag det regner.*', '*I dag regner det.*'], a: 1, why: '14. nodarbība.' },
      { q: 'Vai tu nerunā norvēģiski? — Runāju gan!', o: ['*Ja!*', '*Jo!*'], a: 1, why: '15. nodarbība.' },
      { q: 'Es nezinu.', o: ['*Jeg ikke vet.*', '*Jeg vet ikke.*'], a: 1, why: '16. nodarbība.' },
      { q: 'mana māja', o: ['*min huset*', '*huset mitt*'], a: 1, why: '17. nodarbība.' },
      { q: 'liela māja', o: ['*et stor hus*', '*et stort hus*'], a: 1, why: '18. nodarbība.' },
      { q: 'Es protu peldēt.', o: ['*Jeg kan å svømme.*', '*Jeg kan svømme.*'], a: 1, why: '21. nodarbība.' }
    ] },
    { type: 'gap', t: '4. Ieraksti vārdu', items: [
      { q: 'Klokka er ___ fire.', a: 'halv', lv: '3:30', why: '19. nodarbība.' },
      { q: 'Jeg bor ___ Riga.', a: 'i', lv: 'Es dzīvoju Rīgā.', why: '23. nodarbība.' },
      { q: 'Kan du hjelpe ___?', a: 'meg', lv: 'Vai vari man palīdzēt?', why: '22. nodarbība.' },
      { q: 'På ___ jobber jeg ikke.', a: 'søndag', lv: 'Svētdien es nestrādāju.', why: '20. nodarbība.' },
      { q: 'en bil → mange ___', a: 'biler', lv: 'daudz mašīnu', why: '12. nodarbība.' },
      { q: 'Hva ___ du?', a: 'heter', lv: 'Kā tevi sauc?', why: '7. nodarbība.' },
      { q: 'Jeg vil ___ en kaffe.', a: 'ha', lv: 'Es gribu kafiju.', why: '21. nodarbība.' },
      { q: 'Det ___ ofte i Bergen.', a: 'regner', lv: 'Bergenā bieži līst.', why: '23. nodarbība.' }
    ] },
    { type: 'order', t: '5. Saliec teikumu', items: [
      { w: 'I morgen skal vi reise til Oslo.', lv: 'Rīt mēs brauksim uz Oslo.' },
      { w: 'Hvor mange søsken har du?', lv: 'Cik tev ir brāļu un māsu?' },
      { w: 'Huset vårt er gammelt.', lv: 'Mūsu māja ir veca.' },
      { w: 'Jeg snakker ikke norsk ennå.', lv: 'Es vēl nerunāju norvēģiski.' },
      { w: 'Kan jeg få regninga, takk?', lv: 'Vai varu dabūt rēķinu, paldies?' }
    ] },
    { type: 'tf', t: '6. Lasīšana', h: 'Izlasi tekstu un atbildi. *Hei! Jeg heter Kari. Jeg er tjuefem år og bor i Bergen. Jeg jobber på en kafé. Om morgenen drikker jeg kaffe og spiser en vaffel. Jeg har en bror. Han heter Lars og bor i Oslo. På lørdag skal jeg besøke ham. Det regner ofte i Bergen, men jeg liker byen min.*', items: [
      { q: 'Kari er tjuefem år.', a: true },
      { q: 'Kari bor i Oslo.', a: false, why: 'Viņa dzīvo Bergenā.' },
      { q: 'Kari jobber på en skole.', a: false, why: 'Viņa strādā kafejnīcā.' },
      { q: 'Broren til Kari heter Lars.', a: true },
      { q: 'På lørdag skal Kari besøke broren.', a: true },
      { q: 'Kari liker ikke Bergen.', a: false, why: '*jeg liker byen min*' }
    ] },
    { type: 'free', t: '7. Vēstule', h: 'Uzraksti īsu vēstuli draugam norvēģiski (5–6 teikumi): kas tu esi, kur tu esi, kāds ir laiks, ko tu dari un ko darīsi rīt.', items: [
      { q: 'Tava vēstule:', model: '*Hei, Ola! Hilsen fra Riga. Jeg er hjemme i dag. Det snør, og det er kaldt. Jeg drikker te og lærer norsk. I morgen skal jeg på kino. Klem fra Anna*' }
    ] }
  ],
  story: {
    title: '24. nodaļa. Kjære bestemor',
    intro: 'Kuģis iet uz dienvidiem. Vakarā Pelle raksta vēstuli.',
    p: [
      ['Om kvelden sitter Pelle på dekket. Han skriver et brev.', '[om kvellən sittər pellə pō dekkə. han skrīvər et brēv] — Vakarā Pelle sēž uz klāja. Viņš raksta vēstuli.'],
      ['«Kjære bestemor! Hilsen fra båten! Jeg er på Hurtigruten. Mari er med meg. Hun er ei snill måke, men hun er sjøsyk og liker ikke båter.', '[çæ:rə bestəmūr! hilsən frā bōtən! jæi ær pō hʉ(r)tigrʉ:tən. māri ær mē mæi. hʉn ær æi snill mōkə, men hʉn ær šø:sy:k o līkər ikkə bōtər] — «Mīļā vecmāmiņ! Sveiciens no kuģa! Es esmu uz Hurtigruten. Mari ir ar mani. Viņa ir laba kaija, bet viņai ir jūras slimība, un viņai nepatīk kuģi.'],
      ['Nå kan jeg fly langt. Jeg flyr ikke som ei høne lenger! Si det til søsknene mine.', '[nō kan jæi fly: laŋt. jæi fly:r ikkə som æi hø:nə leŋər! sī de til søskənə mīnə] — Tagad es protu lidot tālu. Es vairs nelidoju kā vista! Pasaki to maniem brāļiem un māsām.'],
      ['Det regner og blåser, men jeg er ikke redd. Kartet til bestefar ligger i sekken min. Hver kveld ser jeg på krysset i Oslo.', '[de ræinər o blōsər, men jæi ær ikkə redd. ka(r)tə til bestəfār liggər ī sekkən mīn. vær kvell sēr jæi pō kryssə ī uslu] — Līst un pūš vējš, bet man nav bail. Vectēva karte guļ manā mugursomā. Katru vakaru es skatos uz krustiņu Oslo.'],
      ['Jeg savner dere. Jeg savner kaffen din og sangene dine. Hils mamma og pappa!', '[jæi savnər dērə. jæi savnər kaffən dīn o saŋənə dīnə. hils mamma o pappa!] — Es pēc jums skumstu. Es skumstu pēc tavas kafijas un tavām dziesmām. Sveicini mammu un tēti!'],
      ['Klem fra Pelle»', '[klemm frā pellə] — Apskāviens no Pelles»'],
      ['Pelle legger brevet i sekken. Mari sover. Båten går mot sør, og Pelle ser på stjernene. Han smiler. Eventyret har bare begynt.', '[pellə leggər brēvə ī sekkən. māri sōvər. bōtən gōr mūt sø:r, o pellə sēr pō stjæ(r)nənə. han smīlər. ēvəntyrə hār bārə bejynt] — Pelle ieliek vēstuli mugursomā. Mari guļ. Kuģis iet uz dienvidiem, un Pelle skatās zvaigznēs. Viņš smaida. Piedzīvojums ir tikai sācies.']
    ],
    gl: [['et brev', 'vēstule'], ['kjære', 'mīļais, mīļā'], ['hilsen', 'sveiciens'], ['si det til', 'pasaki to'], ['sangene dine', 'tavas dziesmas'], ['hils', 'sveicini'], ['stjernene', 'zvaigznes'], ['eventyret', 'piedzīvojums'], ['har bare begynt', 'ir tikai sācies']],
    end: 'Te beidzas Pelles stāsta pirmā daļa. Pelle ir atstājis mājas, iemācījies lidot tālu un atradis draudzeni. Kas gaida Oslo un ko nozīmē sarkanais krustiņš — to uzzināsi nākamajā līmenī.',
    q: { type: 'choice', t: 'Jautājumi par stāstu', items: [
      { q: 'Hvem skriver Pelle til? — Kam Pelle raksta?', o: ['*til mamma*', '*til bestemor*', '*til Mari*'], a: 1 },
      { q: 'Hvor er Pelle? — Kur ir Pelle?', o: ['*på Røst*', '*på båten*', '*i Oslo*'], a: 1 },
      { q: 'Hvor ligger kartet? — Kur guļ karte?', o: ['*i sekken*', '*på bordet*', '*hos bestemor*'], a: 0 },
      { q: 'Hva savner Pelle? — Pēc kā Pelle skumst?', o: ['*kaffen og sangene til bestemor*', '*regnet*', '*båten*'], a: 0 }
    ] }
  },
  finale: `<div class="diploma">{pelle}<div class="lv-tag">Bokmål · A1</div><h2>A1 līmenis — pabeigts!</h2>
<p class="big">Gratulerer! — Apsveicam!</p>
<p>Apgūtas nodarbības: <b>{done}</b> no <b>{all}</b> (vismaz 80 %).</p>
<p>Noslēguma eksāmens: <b>{exam}</b></p>
<p>Tagad tu proti lasīt norvēģu vārdus, iepazīties, pastāstīt par sevi un ģimeni, pajautāt, cik pulkstenis, pasūtīt kafiju un uzrakstīt īsu vēstuli. <i class="no">Bra jobba!</i></p>
<p>Pelle saka: «<i class="no">Tusen takk for reisen!</i> — Liels paldies par ceļojumu kopā. Uz tikšanos A2 līmenī!»</p></div>`
});
