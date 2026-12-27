/* Уроки «Почты Полли». Первый вариант в o — верный (игра перемешивает). y — почему, одной строкой; w — почему именно эта ошибка.
   r — правило: по нему после ошибки приходит похожее задание из TW. alt — замена голосового, если сейчас не послушать. */
const WHO = {kari:'Кари', elg:'Лось', sau:'Овца', nisse:'Ниссе', maake:'Чайка', troll:'Тролль', pelle:'Пелле', polly:'Полли'};
/* перевод по нажатию на слово */
const D = {hei:'привет', takk:'спасибо', 'ha':'ha det — пока', det:'это; ha det — пока', ja:'да', nei:'нет', jeg:'я', du:'ты', heter:'зовут', hva:'что; hva heter du — как тебя зовут', og:'и; og du? — а ты?', er:'есть (по-русски пропускаем)', postbud:'почтальон', 'lærer':'учитель, учительница', sau:'овца', katt:'кошка', hus:'дом', brev:'письмо', en:'артикль', et:'артикль', nisse:'домовой', hvor:'где', her:'здесь, вот', katten:'(та самая) кошка', brevet:'(то самое) письмо', huset:'(тот самый) дом', sauen:'(та самая) овца', ikke:'не', verst:'ikke verst — неплохо', polly:'Полли', kari:'Кари', elg:'лось', 'måke':'чайка', troll:'тролль', til:'кому, для'};
const RULES = {
  hei:{t:'Hei — здороваемся, ha det — прощаемся, takk — благодарим.', ex:[['Hei, Kari!','Привет, Кари!'],['Takk! Ha det!','Спасибо! Пока!']], more:'Hei годится всегда: утром, вечером, с другом и с врачом.'},
  heter:{t:'Jeg heter… — «меня зовут…». Слово heter не меняется.', ex:[['Jeg heter Kari.','Меня зовут Кари.'],['Du heter Polly.','Тебя зовут Полли.']], more:'Дословно «я зовусь», поэтому jeg — «я», а не «меня».'},
  hva:{t:'Вопрос: вопросительное слово, глагол, потом кто.', ex:[['Hva heter du?','Как тебя зовут?'],['Hvor er Kari?','Где Кари?']], more:'Глагол в таком вопросе всегда второй. Буква h в hva и hvor молчит.'},
  er:{t:'Er нужно всегда: «я есть почтальон».', ex:[['Jeg er postbud.','Я почтальон.'],['Du er lærer.','Ты учитель.']], more:'Одна форма на всех: jeg er, du er, Kari er.'},
  sp:{t:'Вопрос «да или нет» начинается с глагола.', ex:[['Er du lærer?','Ты учитель?'],['Er det et brev?','Это письмо?']], more:'Утверждение: Du er… Вопрос: Er du…? Просто меняем местами.'},
  art:{t:'У каждого предмета свой артикль, en или et. Учим вместе со словом.', ex:[['en katt, en sau','кошка, овца'],['et brev, et hus','письмо, дом']], more:'Есть ещё ei у части женских слов, но с ними в букмоле можно говорить en.'},
  best:{t:'«Тот самый» — артикль прыгает в хвост слова.', ex:[['en katt → katten','какая-то кошка → та самая'],['et brev → brevet','какое-то письмо → то самое']], more:'В конце brevet буква t не читается: [бре:ве].'},
  ikke:{t:'Ikke («не») стоит после глагола.', ex:[['Brevet er ikke her.','Письма здесь нет.'],['Jeg er ikke lærer.','Я не учитель.']], more:'По-русски «не» перед словом, по-норвежски — сразу за глаголом.'}
};
const BAGS = [
{t:'Hei!', ru:'Привет и спасибо', who:'kari', tasks:[
  {k:'word', from:'kari', q:'Первые слова почтальона', it:[['hei','хэй','привет'],['takk','такк','спасибо']]},
  {k:'pick', from:'kari', q:'Кари получила открытку и говорит:', no:'Takk!', o:['Спасибо!','Привет!','Пока!'], y:'Takk — «спасибо».', r:'hei'},
  {k:'word', from:'kari', q:'И ещё три', it:[['ha det','ха де','пока'],['ja','йа','да'],['nei','нэй','нет']], note:'В ha det буква t молчит.'},
  {k:'pairs', q:'Соедините конверты с переводом', p:[['hei','привет'],['takk','спасибо'],['ha det','пока'],['ja','да'],['nei','нет']], r:'hei'},
  {k:'lpick', from:'kari', say:'Ha det!', q:'Что сказала Кари?', o:['Пока!','Привет!','Спасибо!'], y:'Ha det [ха де] — «пока».', r:'hei', alt:{k:'pick', from:'kari', q:'Кари машет рукой:', no:'Ha det!', o:['Пока!','Привет!','Да!'], y:'Ha det — «пока».', r:'hei'}},
  {k:'odd', q:'Какое слово из другой посылки?', o:['nei','hei','ha det'], y:'Hei и ha det — встреча и прощание, а nei — «нет».', r:'hei'},
  {k:'who', q:'Кому отдать эту открытку?', no:'Ha det!', o:[['elg','уезжает в горы'],['kari','только что пришла'],['sau','подарила вам цветок']], y:'Ha det говорят тем, кто уходит.', r:'hei'},
  {k:'chat', from:'kari', r:'hei', m:[['Hei!'],{o:['Hei!','Ha det!'], y:'Ha det — это «пока», а мы только встретились.'},['Er du Polly?','Ты Полли?'],{o:['Ja!','Takk!'], y:'На вопрос отвечаем ja или nei.'},['Takk, Polly! Ha det!','Спасибо, Полли! Пока!'],{o:['Ha det!','Hei!'], y:'Hei говорят при встрече, а Кари уже прощается.'}]}
]},
{t:'Jeg heter Polly', ru:'Как вас зовут', who:'elg', tasks:[
  {k:'word', from:'elg', q:'Знакомимся', it:[['jeg','йэй','я'],['du','дю','ты'],['jeg heter …','йэй хе́тер','меня зовут …']]},
  {k:'gap', q:'Чернила размокли. Какое слово пропало?', no:'Jeg ___ Polly.', ru:'Меня зовут Полли.', o:['heter','hei','takk'], y:'«Меня зовут» — jeg heter.', r:'heter'},
  {k:'word', from:'elg', q:'Спросить в ответ', it:[['hva heter du?','ва хе́тер дю','как тебя зовут?'],['og du?','о дю','а ты?']], note:'В hva буква h молчит, в og молчит g.'},
  {k:'build', q:'Конверт порвался. Соберите фразу', ru:'Как тебя зовут?', a:'Hva heter du ?', x:['jeg'], y:'Сначала hva, потом глагол heter, потом du.', r:'hva'},
  {k:'tf', from:'elg', q:'Прочитайте и проверьте', no:'Hei, Kari! Jeg heter Elg.', s:'Письмо написала Кари.', ok:false, y:'Jeg heter Elg — пишет Лось, а Кари он здоровается.', r:'heter'},
  {k:'name', q:'Бланк почтальона. Впишите своё имя', no:'Jeg heter'},
  {k:'lbuild', from:'elg', say:'Hva heter du?', q:'Лось что-то буркнул. Соберите, что вы услышали', a:'Hva heter du ?', x:['takk','jeg'], ru:'Как тебя зовут?', y:'Hva [ва] heter du?', r:'hva', alt:{k:'gap', q:'Чернила размокли. Какое слово пропало?', no:'___ heter du?', ru:'Как тебя зовут?', o:['Hva','Jeg','Ja'], y:'Вопрос начинается с hva.', r:'hva'}},
  {k:'order', q:'Письма рассыпались. Верните разговор по порядку', o:['Hei! Hva heter du?','Jeg heter Elg. Og du?','Jeg heter Polly.'], y:'Сначала вопрос, потом ответ и встречное og du?', r:'heter'},
  {k:'chat', from:'elg', r:'heter', m:[['…'],{o:['Hei! Hva heter du?','Hei! Hva du heter?'], y:'В вопросе глагол второй: hva heter du.'},['Elg. Og du?','Лось. А ты?'],{o:['Jeg heter Polly.','Jeg Polly heter.'], y:'Глагол сразу после jeg: jeg heter.'},['Ikke verst.','Неплохо. (Это высшая похвала от Лося.)'],{o:['Takk!','Nei!'], y:'За похвалу благодарим: takk.'}]}
]},
{t:'Jeg er postbud', ru:'Кто вы такие', who:'sau', tasks:[
  {k:'word', from:'sau', q:'Маленькое, но обязательное', it:[['er','э́р','есть, являюсь'],['postbud','по́стбюд','почтальон'],['lærer','лэ́рер','учитель']], rule:'er'},
  {k:'gap', q:'Чернила размокли. Какое слово пропало?', no:'Jeg ___ postbud.', ru:'Я почтальон.', o:['er','hva','du'], y:'По-русски «я почтальон», по-норвежски «я есть почтальон».', r:'er'},
  {k:'build', q:'Конверт порвался. Соберите вопрос', ru:'Ты почтальон?', a:'Er du postbud ?', x:['jeg'], also:['Du er postbud ?'], alsoNote:'Так тоже говорят, с удивлением. Обычный вопрос: Er du postbud?', y:'Вопрос «да или нет» начинается с глагола er.', r:'sp'},
  {k:'fix', from:'sau', q:'Овца опять всё перепутала. Нажмите на неверное слово', no:'Jeg hei postbud.', bad:1, good:'er', ru:'Я почтальон.', y:'Между jeg и postbud нужно er.', r:'er'},
  {k:'pairs', q:'Соедините конверты с переводом', p:[['jeg','я'],['du','ты'],['og','и'],['postbud','почтальон'],['lærer','учитель']], r:'er'},
  {k:'lpick', from:'kari', say:'Jeg er lærer.', q:'Кем работает Кари?', o:['Учителем','Почтальоном','Никем, у неё отпуск'], y:'Lærer — учитель или учительница, слово одно.', r:'er', alt:{k:'tf', from:'kari', q:'Прочитайте и проверьте', no:'Jeg er lærer.', s:'Кари работает на почте.', ok:false, y:'Lærer — учитель, а почтальон — postbud.', r:'er'}},
  {k:'text', from:'kari', q:'Письмо от Кари. Непонятное слово — нажмите', p:['Hei! Jeg heter Kari.','Jeg er lærer.','Du er postbud. Hva heter du?'], qs:[{q:'Что Кари хочет узнать?', o:['Имя почтальона','Где её кошка','Сколько стоит марка'], y:'Hva heter du? — «Как тебя зовут?»'}], r:'heter'},
  {k:'chat', from:'sau', r:'er', m:[['Hei! Jeg er postbud!','Привет! Я почтальон!'],{o:['Nei, jeg er postbud!','Nei, jeg postbud!'], y:'Без er нельзя: jeg er postbud.'},['Er jeg lærer?','Я учитель?'],{o:['Nei, du er Sau.','Nei, du Sau er.'], y:'Глагол сразу после du: du er.'},['Sau? Hva er en sau?','Овца? Что такое овца?'],{o:['Ha det, Sau!','Hei, Sau!'], y:'Уходим, значит ha det.'}]}
]},
{t:'En katt, et brev', ru:'Предметы и артикли', who:'nisse', tasks:[
  {k:'word', from:'nisse', q:'Ниссе наклеил ярлычки', it:[['en katt','эн катт','кошка'],['en sau','эн сэу','овца'],['et brev','эт бре:в','письмо'],['et hus','эт хю:с','дом']], rule:'art'},
  {k:'pic', q:'Что это?', img:'brev', o:['et brev','et hus','en katt'], y:'Письмо — et brev.', r:'art'},
  {k:'sort', q:'Разложите по ящикам', bins:['en','et'], it:[['katt','en'],['brev','et'],['sau','en'],['hus','et']], r:'art'},
  {k:'gap', q:'Чернила размокли. Какое слово пропало?', no:'Det er ___ brev.', ru:'Это письмо. (det er — «это»)', o:['et','en','er'], w:{en:'Brev — слово с et: et brev.', er:'Er здесь уже есть, а brev просит артикль et.'}, y:'Brev — слово с et.', r:'art'},
  {k:'lbuild', from:'nisse', say:'Det er en katt.', q:'Ниссе шепчет из шкафа. Соберите, что вы услышали', a:'Det er en katt .', x:['et','brev'], ru:'Это кошка.', y:'Katt — слово с en: en katt.', r:'art', alt:{k:'build', q:'Конверт порвался. Соберите фразу', ru:'Это кошка.', a:'Det er en katt .', x:['et'], y:'Katt — слово с en.', r:'art'}},
  {k:'odd', q:'Какое слово из другой посылки?', o:['hus','katt','sau'], y:'Et hus, но en katt и en sau. Да и мяукать дом не умеет.', r:'art'},
  {k:'fix', from:'sau', q:'Письмо от Овцы. Нажмите на неверное слово', no:'Det er en brev.', bad:2, good:'et', ru:'Это письмо.', y:'Brev — слово с et.', r:'art'},
  {k:'type', q:'Подпишите посылку сами', ru:'Это дом.', a:['Det er et hus','Dette er et hus'], y:'Det er + артикль + предмет.', r:'art'},
  {k:'chat', from:'nisse', r:'art', m:[['Hva er det?','Что это?','brev'],{o:['Det er et brev.','Det er en brev.'], y:'Brev — слово с et.'},['Og det?','А это?','katt'],{o:['Det er en katt.','Det er et katt.'], y:'Katt — слово с en.'},['Takk! Ikke verst.','Спасибо! Неплохо.'],{o:['Ha det, Nisse!','Hva heter du?'], y:'Мы уже знакомы, пора прощаться: ha det.'}]}
]},
{t:'Hvor er brevet?', ru:'Пропавшее письмо', who:'maake', tasks:[
  {k:'word', from:'maake', q:'То самое, пропавшее', it:[['katten','ка́ттен','та самая кошка'],['brevet','бре́:ве','то самое письмо'],['hvor er …?','вур э́р','где …?'],['her','хэ:р','здесь, вот']], rule:'best'},
  {k:'pick', q:'Пропало то самое письмо, которое все ждут. Как о нём сказать?', o:['brevet','et brev','breven'], w:{'et brev':'Et brev — «какое-то письмо», любое.', breven:'Хвост берём от своего артикля: et brev → brevet.'}, y:'Et brev → brevet.', r:'best'},
  {k:'gap', q:'Чернила размокли. Какое слово пропало?', no:'Hvor er ___?', ru:'Где (та самая) кошка?', o:['katten','kattet','en katt'], w:{kattet:'En katt, значит и хвост -en: katten.','en katt':'En katt — «какая-то кошка», а мы ищем ту самую.'}, y:'En katt → katten.', r:'best'},
  {k:'build', q:'Конверт порвался. Соберите фразу', ru:'Вот (то самое) письмо.', a:'Her er brevet .', x:['et','katten'], y:'Her er — «вот», brevet — «то самое письмо».', r:'best'},
  {k:'lpick', from:'kari', say:'Hvor er katten?', q:'Что ищет Кари?', o:['Кошку','Письмо','Дом'], y:'Katten — «та самая кошка».', r:'best', alt:{k:'pick', from:'kari', q:'Что ищет Кари?', no:'Hvor er katten?', o:['Кошку','Письмо','Дом'], y:'Katten — «та самая кошка».', r:'best'}},
  {k:'word', from:'maake', q:'Маленькое «не»', it:[['ikke','и́кке','не'],['Brevet er ikke her.','','Письма здесь нет.']], rule:'ikke'},
  {k:'text', from:'kari', q:'Записка на двери. Непонятное слово — нажмите', p:['Hei, Polly! Hvor er brevet?','Katten er her. Huset er her.','Brevet er ikke her!','Ha det! Kari'], qs:[{q:'Что пропало?', o:['Письмо','Кошка','Дом'], y:'Brevet er ikke her — «письма здесь нет».'},{q:'А кошка где?', o:['Дома','Тоже пропала','У Чайки'], y:'Katten er her — «кошка здесь».'}], r:'best'},
  {k:'type', q:'Напишите объявление на столб', ru:'Где (то самое) письмо?', a:['Hvor er brevet'], y:'Hvor er + brevet, с хвостом -et.', r:'best'},
  {k:'chat', from:'maake', r:'best', m:[['Hei, hei!','Привет-привет!'],{o:['Hvor er brevet?','Hvor er brev?'], y:'Ищем то самое письмо, нужен хвост: brevet.'},['Brevet? Hva er et brev?','Письмо? Что такое письмо?'],{o:['Du er ikke postbud!','Du ikke er postbud!'], y:'Ikke стоит после глагола: du er ikke.'},['Nei. Jeg er … måke. Ha det!','Нет. Я… чайка. Пока!'],{o:['Hvor er du?','Hvor du er?'], y:'В вопросе глагол второй: hvor er du.'}]}
]},
{t:'Trollet på brua', ru:'Мост тролля', who:'troll', troll:1, tasks:[
  {k:'pick', from:'troll', q:'Тролль загородил мост. Что он спрашивает?', no:'Hva heter du?', o:['Как тебя зовут?','Где ты?','Кто почтальон?'], y:'Hva heter du? — «Как тебя зовут?»', r:'hva'},
  {k:'build', q:'Ответьте троллю', ru:'Я почтальон, а не учитель.', a:'Jeg er postbud , ikke lærer .', x:['du'], y:'Er обязательно, ikke — «не».', r:'er'},
  {k:'sort', q:'Тролль рассыпал посылки. Разложите', bins:['en','et'], it:[['hus','et'],['katt','en'],['brev','et'],['sau','en']], r:'art'},
  {k:'gap', q:'Тролль съел одно слово. Какое?', no:'Katten er ___ her.', ru:'Кошки здесь нет.', o:['ikke','nei','et'], w:{nei:'Nei — ответ «нет», а внутри фразы нужно ikke.'}, y:'«Не» внутри фразы — ikke.', r:'ikke'},
  {k:'fix', from:'troll', q:'Тролль писал сам. Нажмите на неверное слово', no:'Hvor er breven ?', bad:2, good:'brevet', ru:'Где письмо?', y:'Et brev → brevet.', r:'best'},
  {k:'lbuild', from:'troll', say:'Hvor er brevet?', q:'Тролль рычит. Соберите, что вы услышали', a:'Hvor er brevet ?', x:['katten','hva'], ru:'Где письмо?', y:'Hvor [вур] — «где».', r:'best', alt:{k:'order', q:'Верните разговор по порядку', o:['Hei! Er du postbud?','Ja, jeg er postbud.','Hvor er brevet?','Brevet er her!'], y:'Вопрос — ответ, вопрос — ответ.', r:'sp'}},
  {k:'type', q:'Тролль требует волшебное слово', ru:'Спасибо!', a:['Takk'], y:'Волшебное слово — takk, с двумя k.', r:'hei'},
  {k:'chat', from:'troll', r:'er', m:[['Er du troll?','Ты тролль?'],{o:['Nei, jeg er ikke troll.','Nei, jeg ikke er troll.'], y:'Ikke стоит после глагола: jeg er ikke.'},['Hva er det?','Что это?','brev'],{o:['Det er et brev.','Det er brevet et.'], y:'Артикль et стоит перед словом: et brev.'},['Til … troll? Takk!','Троллю?.. Спасибо!'],{o:['Ha det, troll!','Hva heter troll?'], y:'Проход открыт, прощаемся: ha det.'}]}
]}];
/* похожие задания: приходят после ошибки и в погоне за чайкой */
const TW = {
  hei:[{k:'pick', from:'pelle', q:'Пелле пишет с Лофотенов:', no:'Hei!', o:['Привет!','Пока!','Нет!'], y:'Hei — «привет».'},{k:'type', q:'Вам принесли чай. Что скажете?', ru:'Спасибо!', a:['Takk'], y:'Спасибо — takk.'}],
  heter:[{k:'build', q:'Соберите подпись', ru:'Меня зовут Пелле.', a:'Jeg heter Pelle .', x:['du'], y:'Jeg heter + имя.'},{k:'gap', q:'Какое слово пропало?', no:'Du ___ Kari.', ru:'Тебя зовут Кари.', o:['heter','hva','ja'], y:'Heter не меняется: jeg heter, du heter.'}],
  hva:[{k:'gap', q:'Какое слово пропало?', no:'Hva ___ du?', ru:'Как тебя зовут?', o:['heter','jeg','det'], y:'После hva сразу глагол.'},{k:'build', q:'Соберите вопрос', ru:'Что это?', a:'Hva er det ?', x:['jeg'], y:'Hva, глагол er, потом det.'}],
  er:[{k:'gap', q:'Какое слово пропало?', no:'Kari ___ lærer.', ru:'Кари — учительница.', o:['er','og','hei'], y:'Там, где по-русски тире, по-норвежски er.'},{k:'build', q:'Соберите фразу', ru:'Ты учитель.', a:'Du er lærer .', x:['jeg'], y:'Du er + кто.'}],
  sp:[{k:'build', q:'Соберите вопрос', ru:'Ты учитель?', a:'Er du lærer ?', x:['jeg'], also:['Du er lærer ?'], alsoNote:'Так тоже говорят, с удивлением. Обычный вопрос: Er du lærer?', y:'Вопрос начинается с er.'}],
  art:[{k:'gap', q:'Какое слово пропало?', no:'Det er ___ hus.', ru:'Это дом.', o:['et','en','er'], y:'Hus — слово с et.'},{k:'pic', q:'Что это?', img:'katt', o:['en katt','et katt','en hus'], y:'Кошка — en katt.'},{k:'sort', q:'Разложите по ящикам', bins:['en','et'], it:[['brev','et'],['katt','en'],['hus','et']]}],
  best:[{k:'pick', q:'Как сказать «тот самый дом»?', o:['huset','husen','et hus'], w:{'et hus':'Et hus — «какой-то дом».'}, y:'Et hus → huset.'},{k:'gap', q:'Какое слово пропало?', no:'___ er her.', ru:'(То самое) письмо здесь.', o:['Brevet','Breven','Et brev'], y:'Et brev → brevet.'}],
  ikke:[{k:'build', q:'Соберите фразу', ru:'Я не учитель.', a:'Jeg er ikke lærer .', x:['nei'], y:'Ikke сразу после глагола er.'}]
};
for (const r in TW) TW[r].forEach(t => t.r = r);
const STAMPS = [
  ['first','Первая сумка','Разнести первую сумку'],['combo','Пять в точку','5 верных ответов подряд'],['fix','Укротитель ошибки','Ошибиться, а потом сделать верно'],
  ['sheep','Друг Овцы','Пережить сумку Овцы'],['gull','Отбито у Чайки','Вернуть украденные письма'],['troll','Мост открыт','Пройти тролля'],
  ['days','Три дня в пути','Заходить на почту 3 дня'],['night','Ночная смена','Секрет: поиграйте около полуночи']];
const LEVELS = [['A1','Улицы у гавани','первые слова и фразы'],['A2','Рынок и трамвай','быт, покупки, прошлое'],['B1','Дорога в горы','истории и мнения'],['B2','Осло','работа, новости, споры'],['C1','Северный экспресс','намёки и юмор'],['C2','Свальбард','язык как родной']];
