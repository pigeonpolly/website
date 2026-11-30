// Noslēguma eksāmens (#/eksamens): 50 uzdevumi, tikai automātiski pārbaudāmi tipi (choice, gap, order, tf).
// n — nodarbība, no kuras tēma (rezultātos — «ko atkārtot»). lvq: true — jautājums latviski (ordcheck to nepārbauda kā norvēģu).
window.EXAM = {
  pass: 80, minutes: 45,
  text: '*Hei! Jeg heter Nils, og jeg bor på ei lita øy i Nord-Norge. Jeg er sytti år. Om morgenen fisker jeg, og om kvelden leser jeg avisa. Kona mi heter Kari. Vi har tre barn. På søndag skal vi besøke dattera vår i Tromsø. Det regner ofte her, men vi liker øya vår.*',
  parts: [
    { t: '1. daļa. Izruna', from: 1, to: 6 },
    { t: '2. daļa. Pirmie soļi', from: 7, to: 12 },
    { t: '3. daļa. Teikums', from: 13, to: 18 },
    { t: '4. daļa. Ikdiena', from: 19, to: 23 },
    { t: '5. daļa. Lasīšana', from: 24, to: 24 }
  ],
  items: [
    // 1. izruna
    { n: 1, type: 'choice', q: 'Kā izrunā *hus* (māja)?', o: ['[hus]', '[hʉ:s]', '[hy:s]'], a: 1 },
    { n: 1, type: 'gap', lvq: true, q: 'Ieraksti trūkstošo burtu: maize — br___d [brø:]', a: 'ø' },
    { n: 2, type: 'choice', q: 'Kurā vārdā patskanis ir **garš**?', o: ['*takk*', '*tak*', '*hatt*'], a: 1 },
    { n: 2, type: 'gap', lvq: true, q: '[hat] — cepure. Uzraksti vārdu: ___', a: 'hatt' },
    { n: 3, type: 'choice', q: 'Kā izrunā *sau* (aita)?', o: ['[sau]', '[sæʉ]', '[sō]'], a: 1 },
    { n: 3, type: 'tf', q: 'Vārdā *jente* pēdējais e ir vājš, neuzsvērts.', a: true },
    { n: 4, type: 'choice', q: 'Ar kādu skaņu sākas *kino*?', o: ['[k]', '[ç]', '[š]'], a: 1 },
    { n: 4, type: 'choice', q: 'Kurā vārdā *sk* skan kā [š]?', o: ['*skole*', '*ski*', '*skal*'], a: 1 },
    { n: 5, type: 'choice', q: 'Kurš burts nav dzirdams vārdā *kald*?', o: ['k', 'l', 'd'], a: 2 },
    { n: 5, type: 'choice', q: 'Kā izrunā *de* (viņi)?', o: ['[de]', '[dī]', '[dæi]'], a: 1 },
    { n: 6, type: 'choice', q: 'Kur ir uzsvars vārdā *student*?', o: ['[ˈstʉdent]', '[stʉˈdent]'], a: 1 },
    // 2. pirmie soļi
    { n: 7, type: 'choice', q: 'Kā pajautāt «Kā tevi sauc?»', o: ['*Hvordan heter du?*', '*Hva heter du?*', '*Hvem heter du?*'], a: 1 },
    { n: 7, type: 'choice', q: 'Ko norvēģi saka pēc ēšanas?', o: ['*Takk for maten!*', '*Vær så god!*', '*God natt!*'], a: 0 },
    { n: 8, type: 'gap', q: '___ bor i Riga.', lv: '(mēs) Mēs dzīvojam Rīgā.', a: 'Vi' },
    { n: 8, type: 'choice', q: 'Es esmu skolotājs.', o: ['*Jeg er en lærer.*', '*Jeg er lærer.*', '*Er lærer.*'], a: 1 },
    { n: 9, type: 'gap', q: 'Hun ___ kaffe hver dag.', lv: '(å drikke) Viņa katru dienu dzer kafiju.', a: 'drikker' },
    { n: 9, type: 'choice', q: 'Es zinu.', o: ['*Jeg viter.*', '*Jeg vet.*', '*Jeg er vet.*'], a: 1 },
    { n: 10, type: 'choice', q: '___ eple (ābols)', o: ['*en*', '*ei*', '*et*'], a: 2 },
    { n: 10, type: 'choice', q: '*Jeg har en hund. ___ er snill.*', o: ['*Den*', '*Det*'], a: 0 },
    { n: 11, type: 'gap', lvq: true, q: 'ei jente → ___ (tā meitene)', a: ['jenta', 'jenten'] },
    { n: 11, type: 'choice', q: '*Jeg har en katt. ___ heter Pus.*', o: ['*En katt*', '*Katten*', '*Katt*'], a: 1 },
    { n: 12, type: 'gap', lvq: true, q: 'et barn → to ___', a: 'barn' },
    { n: 12, type: 'choice', q: 'daudz grāmatu', o: ['*mange bøker*', '*mange bok*', '*mange bøkene*'], a: 0 },
    // 3. teikums
    { n: 13, type: 'gap', lvq: true, q: '47 = ___ (vienā vārdā)', a: ['førtisju', 'førtisyv'] },
    { n: 13, type: 'choice', q: 'Man ir 30 gadu.', o: ['*Jeg har tretti år.*', '*Jeg er tretti år.*'], a: 1 },
    { n: 14, type: 'order', w: 'I dag spiser jeg fisk.', lv: 'Šodien es ēdu zivi.' },
    { n: 14, type: 'choice', q: 'Tagad mēs braucam.', o: ['*Nå vi reiser.*', '*Nå reiser vi.*'], a: 1 },
    { n: 14, type: 'gap', q: 'Om kvelden ___ ei bok.', lv: 'Vakarā Pelle lasa grāmatu. (Divi vārdi: darbības vārds + Pelle.)', a: 'leser Pelle' },
    { n: 15, type: 'order', w: 'Hvor kommer du fra?', lv: 'No kurienes tu esi?' },
    { n: 15, type: 'choice', q: '*Snakker du ikke norsk?* Tu runā. Kāda ir atbilde?', o: ['*Ja!*', '*Jo!*', '*Nei!*'], a: 1 },
    { n: 16, type: 'choice', q: 'Es nesaprotu.', o: ['*Jeg ikke forstår.*', '*Jeg forstår ikke.*'], a: 1 },
    { n: 16, type: 'gap', q: 'I dag regner det ___.', lv: 'Šodien nelīst.', a: 'ikke' },
    { n: 17, type: 'choice', q: 'mana māja', o: ['*min huset*', '*huset mitt*', '*huset min*'], a: 1 },
    { n: 17, type: 'gap', q: 'Hva heter søstera ___?', lv: '(tavs) Kā sauc tavu māsu?', a: 'di' },
    { n: 18, type: 'gap', q: 'Vi har et ___ hus.', lv: '(stor) Mums ir liela māja.', a: 'stort' },
    { n: 18, type: 'choice', q: '*Bilene er ___.* (Mašīnas ir jaunas.)', o: ['*ny*', '*nytt*', '*nye*'], a: 2 },
    { n: 18, type: 'choice', q: 'et ___ rom (jauka istaba)', o: ['*hyggelig*', '*hyggeligt*'], a: 0 },
    // 4. ikdiena
    { n: 19, type: 'choice', q: 'Pulkstenis ir 7:30.', o: ['*Klokka er halv sju.*', '*Klokka er halv åtte.*'], a: 1 },
    { n: 19, type: 'choice', q: '*kvart på ti* ir…', o: ['9:45', '10:15', '9:15'], a: 0 },
    { n: 20, type: 'gap', lvq: true, q: 'fredag → ___ (nākamā diena)', a: 'lørdag' },
    { n: 20, type: 'choice', q: 'janvārī', o: ['*på januar*', '*i januar*', '*om januar*'], a: 1 },
    { n: 21, type: 'choice', q: 'Es protu peldēt.', o: ['*Jeg kan å svømme.*', '*Jeg kan svømme.*', '*Jeg kanr svømme.*'], a: 1 },
    { n: 21, type: 'choice', q: 'Tu nedrīksti šeit smēķēt.', o: ['*Du må ikke røyke her.*', '*Du trenger ikke å røyke her.*'], a: 0 },
    { n: 22, type: 'gap', q: 'Kan du hjelpe ___?', lv: 'Vai vari man palīdzēt?', a: 'meg' },
    { n: 22, type: 'order', w: 'Jeg vil gjerne ha en kaffe.', lv: 'Es labprāt gribētu kafiju.' },
    { n: 23, type: 'choice', q: 'Pelle dzīvo Røst salā.', o: ['*Pelle bor i Røst.*', '*Pelle bor på Røst.*'], a: 1 },
    { n: 23, type: 'choice', q: 'Es esmu mājās.', o: ['*Jeg er hjem.*', '*Jeg er hjemme.*'], a: 1 },
    // 5. lasīšana (teksts — EXAM.text)
    { n: 24, type: 'tf', read: true, q: '*Nils bor i Tromsø.*', a: false },
    { n: 24, type: 'tf', read: true, q: '*Nils er sytti år.*', a: true },
    { n: 24, type: 'tf', read: true, q: '*Om kvelden fisker Nils.*', a: false }
  ]
};
