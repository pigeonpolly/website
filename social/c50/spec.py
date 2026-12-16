# 50 каруселей Instagram (EN). Слайд: (картинка, верхний текст, нижний текст)
# картинка: d:ключ (Диск, drive.json) | a:имя (site/images/photos*) | s:имя (social/src) | st:1029-1 (draw)
# @x= @y= — куда сдвинуть кадр (0..1), @box=x0,y0,x1,y1 — доли исходника
# {y:…} жёлтый {p:…} розовый {b:…} голубой. Последний слайд — ссылка (link).
GLITTER = 'd:glitter@box=0,.19,1,.806'
BUCKET = 'd:bucket_art@box=0,0,.6,1'
C = [
dict(slug='hello-me', ru='Привет, это я', link='pigeonpolly.com', s=[
 ('d:candy', 'hi, i\'m {y:alina}', 'artist from {p:riga}'),
 ('a:camera', 'i paint', '{y:things} from my life'),
 ('a:yoga', 'and polly', 'the {p:pigeon}'),
 ('d:peace', 'nice to meet you', '{y:✌️}'),
], cap="Hi, I'm Alina, an artist from Riga. I paint things from my life and a pigeon called Polly. Nice to meet you ✌️"),
dict(slug='winter-mode', ru='Зимний режим', link='pigeonpolly.com/sketchbook', s=[
 ('d:seasons:selfie', 'winter mode: {y:on}', 'hood up, scarf up,<br>still {p:going out to draw}'),
 ('d:snowlamp', 'riga at {y:4 pm}', 'already {b:night}'),
 ('a:frozen_pond', 'sketching by the water', 'my fingers<br>{p:filed a complaint}'),
 ('s:new-6590', 'back home:', 'winter, but {y:in paint} ❄️'),
], cap="Winter mode: on. It gets dark at 4, my fingers freeze, and I still go out with a sketchbook. Then home, tea, and winter in paint ❄️"),

dict(slug='paint-faces', ru='Лица художника', link='pigeonpolly.com/sketchbook', s=[
 ('d:scream@y=.35', 'when the wash<br>dries {p:lighter}', 'than i planned'),
 ('d:peace', 'when it dries<br>{y:exactly right} ✌️', ''),
 ('d:plaid', 'when someone asks', '"so... is it {p:digital}?"'),
 ('a:yawn_woman', 'me at 2 am:', '"just {y:one more} layer"'),
], cap="Every artist has these four faces. Which one are you today? 😅"),

dict(slug='coffee-first', ru='Сначала кофе', link='pigeonpolly.com/sketchbook', s=[
 ('a:cafe', 'coffee {y:first}', 'sketchbook {p:second}'),
 ('a:grinder', 'i painted my coffee grinder', 'it deserved {y:a portrait}'),
 ('s:w27-coffeepot', 'then the coffee pot', 'got {p:jealous}'),
 ('d:glasses', 'me after cup number {y:three}', 'a little too {p:awake} ☕'),
], cap="Coffee first, sketchbook second. And sometimes the coffee things end up in the sketchbook too ☕"),

dict(slug='moka-steps', ru='Мока шаг за шагом', link='pigeonpolly.com/sketchbook', s=[
 ('st:1029-1', 'step 1: {y:lines}', 'very serious lines'),
 ('st:1029-2', 'step 2: {y:more lines}', 'still serious'),
 ('st:1029-3', 'step 3: first wash', '{p:small panic}'),
 ('st:1029-4', 'step 4: oh.', "{y:it's working} 🙂"),
], cap="A moka pot from lines to colour. Step 3 is always the scary one. Swipe to see it make it ☕"),

dict(slug='beetle-steps', ru='Жук шаг за шагом', link='pigeonpolly.com/sketchbook', s=[
 ('st:1027-1', 'a beetle.', 'just {y:lines} for now'),
 ('st:1027-2', 'he is getting {p:legs}', ''),
 ('st:1027-3', 'first {y:shadows}', ''),
 ('st:1027-4', 'and now he is {y:shiny}', '🪲'),
 ('a:bee_rider', 'his cousin', 'got a {p:rider}'),
], cap="Lines, legs, shadows, shine. Beetles are my favourite thing to make shiny 🪲"),

dict(slug='cat-coworker', ru='Коллега-кот', link='pigeonpolly.com/sketchbook', s=[
 ('d:catdesk@x=0', 'my {y:coworker}', 'took the warm spot again'),
 ('s:p27-cat-titos', 'supervising', 'every {p:single} line'),
 ('s:new-6541', 'cherries: {y:painted}', 'cat: {p:unimpressed}'),
 ('s:p27-cat-thumb', 'so i draw cats.', 'a {y:lot} 🐈'),
], cap="Working from home with a cat means a strict supervisor and no warm spot for you 🐈"),

dict(slug='autumn-orange', ru='Осень оранжевая', link='pigeonpolly.com/prompts', s=[
 ('d:leaves2', 'autumn: throwing leaves', "like i'm {y:five} 🍂"),
 (BUCKET, 'then painting it', 'in every {p:orange} i own'),
 ('st:1040-4', 'a pumpkin with a {y:moustache}', 'because why not 🎃'),
 ('s:new-6569', 'even my brushes', 'live in a {p:pumpkin} now'),
], cap="Autumn: leaves in the air, orange on the palette, pumpkins everywhere 🍂🎃 Drawing ideas: pigeonpolly.com/prompts"),

dict(slug='summer-lake', ru='Лето у озера', link='pigeonpolly.com/sketchbook', s=[
 ('d:rhodo', 'when the azaleas {p:bloom}', 'my to-do list can wait'),
 ('d:stairs', 'summer: walking anywhere', 'with a {y:sketchbook} in the bag'),
 ('a:pleinair', 'found a lake.', 'set up the {y:easel}'),
 ('a:lake_inhand', 'painted the lake.', 'the lake {p:approved} 🌿'),
], cap="Summer is for walking with a sketchbook and painting whatever lake you find 🌿"),

dict(slug='december-glow', ru='Декабрь светится', link='pigeonpolly.com/postcards', s=[
 ('d:xmasroom', 'december:', 'the room {y:glows}'),
 ('d:kitten_tree', 'someone is {p:hiding}', 'under the tree'),
 ('d:candy', 'earrings: {p:candy canes}', 'obviously 🍬'),
 ('a:garland', 'and polly', 'got tangled in the {y:garland}'),
], cap="December: lights, a cat under the tree, candy-cane earrings and a pigeon in a garland ✨ Send someone a little winter postcard: pigeonpolly.com/postcards"),

dict(slug='ink-days', ru='Дни туши', link='pigeonpolly.com/ink', s=[
 ('a:inkcups', 'ink day:', '{y:cups}'),
 ('a:ink_farm', 'ink day:', 'a whole {p:farm}'),
 ('a:rock_orange', 'ink day:', 'one very {y:serious} rock'),
 ('a:plague', 'ink day:', 'a plague doctor<br>with a {p:lantern}'),
], cap="Ink days are my favourite days. Cups, farms, rocks, plague doctors — ink doesn't judge 🖋 Try it with me: pigeonpolly.com/ink"),

dict(slug='faces-i-draw', ru='Лица, которые рисую', link='pigeonpolly.com/sketchbook', s=[
 ('a:pencil_portrait', 'pencil, a beard', 'and a lot of {y:patience}'),
 ('s:new-6714', 'sometimes', 'in {p:red}'),
 ('a:redhair', 'sometimes', 'in {y:paint}'),
 ('d:curls', 'and the hardest face', 'is always {p:mine}'),
], cap="I love drawing faces. Except my own — that one never sits still 🙃"),

dict(slug='desk-life', ru='Жизнь за столом', link='pigeonpolly.com/sketchbook', s=[
 ('a:desk_night', 'my favourite time:', 'desk lamp and {y:quiet}'),
 ('a:windowsill_riga', 'paints live', 'by the {p:window}'),
 ('a:inkbox', 'i even painted', 'where my {y:brushes} live'),
 ('d:robe', 'dress code:', '{p:robe}. always 🌸'),
], cap="A home studio in four pictures. The robe is part of the uniform 🌸"),

dict(slug='riga-pages', ru='Рига в скетчбуке', link='pigeonpolly.com/sketchbook', s=[
 ('d:redjk', 'dressed for', '{y:sketching outside}'),
 ('a:pencilpark', 'riga, in {y:pencil}', ''),
 ('a:riga_sketchbook', 'riga, in {p:ink}', ''),
 ('a:riga_construction', 'even the {y:construction site}', 'gets a page'),
 ('s:pb-y26_plein', 'and sometimes paint', 'on a {p:clipboard}'),
], cap="Riga in my sketchbook: parks, streets, and yes, a construction site. Everything gets a page 🏗"),

dict(slug='oil-day', ru='День масла', link='pigeonpolly.com/sketchbook', s=[
 ('a:oil_stilllife', 'oil day:', '{y:everything} smells like it'),
 ('a:impasto_flowers', 'flowers,', 'but {p:thick}'),
 ('a:burger', 'a burger', 'that {y:no one} can eat'),
 ('a:nailpolish', 'and nail polish', '{p:spilled} on purpose'),
], cap="Oil and thick paint days. Slow, messy, and so much fun 🎨"),

dict(slug='pigeon-life', ru='Жизнь голубя', link='pigeonpolly.com/bird', s=[
 ('a:yoga', 'polly does {y:yoga}', 'every morning'),
 ('a:garland', 'polly in december', '{p:tangled}, as usual'),
 ('d:yellowjk', 'me, also {y:tangled}', 'in a big yellow jacket'),
 ('s:new-6653', 'even my paint tin', 'has a {p:painted} lid'),
], cap="Polly the pigeon lives on my site and in my sketchbooks. She does yoga, I don't 🐦"),

dict(slug='abstract-pours', ru='Заливки', link='pigeonpolly.com/sketchbook', s=[
 ('s:new-6590', 'some days i don\'t draw', 'i just {y:pour}'),
 ('s:new-6591', 'water decides', 'where it {p:goes}'),
 ('s:new-6592', 'i only', '{y:watch}'),
 ('s:new-6593', 'and it turns out', 'like {p:space} 🌌'),
], cap="Some days I don't draw at all. I pour water and paint and let them decide 🌌"),

dict(slug='glitter-day', ru='Блёстки', link='pigeonpolly.com/sketchbook', s=[
 (GLITTER, 'glitter on my face', 'because {p:why not}'),
 ('s:new-6594', 'speckles in my {y:paint}', 'too'),
 ('a:impasto_flowers', 'and flowers', 'with {p:texture}'),
 ('a:nailpolish', 'some days are just', '{y:shiny} days ✨'),
], cap="Some days are just shiny days ✨"),

dict(slug='walk-and-draw', ru='Гуляю и рисую', link='pigeonpolly.com/sketchbook', s=[
 ('d:leaves', 'a walk', 'with no {y:plan}'),
 ('a:bench_park', 'a bench', 'with a {p:view}'),
 ('a:tree', 'a tree', 'that agreed to {y:pose}'),
 ('d:noticed:tree', 'and one more', 'for {p:winter}'),
], cap="My favourite way to draw: walk, find a bench, ask a tree to pose 🌳"),

dict(slug='boots-and-walks', ru='Ботинки', link='pigeonpolly.com/sketchbook', s=[
 ('d:seasons:boots', 'these boots', 'walked {y:everywhere}'),
 ('s:p27-boots', 'so they got', 'a {p:portrait}'),
 ('d:seasons:cobbles', 'cobblestones:', 'my {y:favourite} road'),
 ('d:stairs', 'next walk:', '{p:already planned}'),
], cap="Shoes that walk you to every drawing spot deserve a portrait too 👢"),

dict(slug='tiny-tools', ru='Мои инструменты', link='pigeonpolly.com/palettes', s=[
 ('s:new-6567', 'swatching colours', 'is my {y:meditation}'),
 ('a:tree_palette', 'my paint box', 'goes on {p:walks} too'),
 ('s:new-6569', 'brushes:', 'in a {y:pumpkin}'),
 ('s:p27-cookie-paints', 'and a coffee', 'never far away ☕'),
], cap="Swatches, a paint box that travels, brushes in a pumpkin mug. My little kit 🎨 Ready colour palettes: pigeonpolly.com/palettes"),

dict(slug='cafe-painting', ru='Рисую в кафе', link='pigeonpolly.com/sketchbook', s=[
 ('s:p27-cookie-hand', 'a café', 'is a {y:studio} too'),
 ('s:p27-cookie-paints', 'paints out,', 'coffee {p:in}'),
 ('a:checker_coffee', 'even the cups', 'want to be {y:drawn}'),
 ('d:gingham', 'and me, pretending', "i'm {p:not} drawing people 👀"),
], cap="Café days: paints out, coffee in, and quietly sketching everything around 👀"),

dict(slug='water', ru='Вода', link='pigeonpolly.com/sketchbook', s=[
 ('a:lake_inhand', 'water is', 'the {y:hardest}'),
 ('a:pleinair', 'so i go', 'and {p:look} at it'),
 ('s:new-6566', 'then i let it', '{y:flow}'),
 ('d:rhodo', 'and come home', 'a little {p:greener}'),
], cap="Water is the hardest thing to paint. So I keep going back to look at it 💧"),

dict(slug='sketchbook-everywhere', ru='Скетчбук везде', link='pigeonpolly.com/sketchbook', s=[
 ('s:new-6599', 'on the {y:bus}', ''),
 ('a:car_boat', 'in the {p:car}', ''),
 ('a:train_inking_cat', 'next to the {y:cat}', ''),
 ('a:riga_sketchbook', 'in the {p:park}', 'my sketchbook goes everywhere'),
], cap="Bus, car, cat, park. My sketchbook has seen it all 📓"),

dict(slug='self-care', ru='Забота о себе', link='pigeonpolly.com/sketchbook', s=[
 ('d:robe', 'self-care:', 'robe {y:on}'),
 ('a:nailpolish', 'nails painted', '(on paper)'),
 ('s:w27-hydrangea', 'flowers', 'that {p:never wilt}'),
 ('d:curls', 'and a day', 'with {y:no deadlines}'),
], cap="My self-care routine: a robe, flowers that never wilt, and no deadlines 🌸"),

dict(slug='detective-mood', ru='Детективное настроение', link='pigeonpolly.com/titos', s=[
 ('a:poirot', 'a detective', 'with a {y:moustache}'),
 ('a:plague', 'a mysterious figure', 'with a {p:lantern}'),
 ('d:glasses', 'me, {y:investigating}', 'where my eraser went'),
 ('a:monoprint', 'case closed.', 'it was in my {p:sketchbook}'),
], cap="Detective mood. The eraser was found, the case is closed 🔍 Want a real case? Play detective on pigeonpolly.com/titos"),

dict(slug='still-life-house', ru='Натюрморты из дома', link='pigeonpolly.com/sketchbook', s=[
 ('a:camera', 'an old camera', 'got painted'),
 ('a:grinder', 'the coffee grinder', '{y:too}'),
 ('a:moka_rust', 'and the moka pot', 'with all its {p:rust}'),
 ('s:w27-laundry', 'even the {y:laundry}', 'is a still life'),
], cap="Everything at home is a still life if you look long enough. Even the laundry 🧺"),

dict(slug='flowers', ru='Цветы', link='pigeonpolly.com/sketchbook', s=[
 ('d:rhodo', 'flowers outside', ''),
 ('a:geranium', 'flowers on the {y:windowsill}', ''),
 ('s:w27-hydrangea', 'flowers in the {p:sketchbook}', ''),
 ('a:impasto_flowers', 'flowers', 'that you can almost {y:touch} 🌸'),
], cap="Flowers outside, flowers on the windowsill, flowers in paint 🌸"),

dict(slug='hands-and-feet', ru='Руки и ноги', link='pigeonpolly.com/sketchbook', s=[
 ('s:p27-hand', 'hands are {y:hard}', ''),
 ('d:peace', 'so i use', 'my {p:own} as a model ✌️'),
 ('s:new-6714', 'faces', 'are even {y:harder}'),
 ('s:new-6746', 'but practice', 'makes it {p:friendlier}'),
], cap="Hands, faces, one-line portraits. Practice doesn't make perfect, but it makes it friendlier ✍️"),

dict(slug='girl-in-hat', ru='Девочка в шапке', link='pigeonpolly.com/sketchbook', s=[
 ('s:new-6746', 'a girl in a {y:hat}', 'in a few {p:lines}'),
 ('a:redhair', 'a girl with {y:red hair}', 'in {p:colour}'),
 ('d:seasons:selfie', 'me in a {y:hood}', 'no lines needed'),
 ('d:snowlamp', 'winter fashion', 'is all about {p:layers} ❄️'),
], cap="Winter fashion in lines: hats, hoods and lots of layers ❄️"),

dict(slug='creatures', ru='Существа', link='pigeonpolly.com/sketchbook', s=[
 ('a:bee_rider', 'a bird', 'riding a {y:beetle}'),
 ('a:yoga', 'a pigeon', 'doing {p:yoga}'),
 ('a:cat_lights', 'a cat', 'catching {y:lights}'),
 ('s:new-6652', 'and a sun', 'in a {p:santa hat}'),
], cap="My sketchbook is full of creatures doing slightly odd things. I like it that way 🐦🪲"),

dict(slug='birdhouse', ru='Скворечник', link='pigeonpolly.com/sketchbook', s=[
 ('st:1026-1', 'a little house', 'for {y:birds}'),
 ('st:1026-2', 'wood grain:', '{p:slowly}'),
 ('st:1026-4', 'flowers on top,', 'because birds like {y:style}'),
 ('a:yoga', 'polly is still', 'deciding if she wants it 🐦'),
], cap="A birdhouse from lines to colour. Polly is still thinking about moving in 🐦"),

dict(slug='mushroom-house', ru='Грибной дом', link='pigeonpolly.com/sketchbook', s=[
 ('st:1033-1', 'a mushroom', 'with a {y:door}'),
 ('st:1033-2', 'more', '{p:lines}'),
 ('st:1033-4', 'who lives here?', '{y:no idea} 🍄'),
 ('d:noticed:tree', 'i keep looking', 'for one in the {p:park}'),
], cap="A mushroom house. I still don't know who lives there 🍄"),

dict(slug='pumpkin-people', ru='Тыквенные люди', link='pigeonpolly.com/prompts', s=[
 ('st:1040-1', 'mr. pumpkin:', '{y:lines} first'),
 ('st:1040-4', 'then a collar', 'and a {p:moustache}'),
 ('st:1041-4', 'mrs. pumpkin', 'in {y:purple}'),
 ('d:leaves2', 'me, at their', '{p:family} picnic 🍂'),
], cap="A pumpkin family portrait session 🎃 Need autumn drawing ideas? pigeonpolly.com/prompts"),

dict(slug='rooster', ru='Петушок', link='pigeonpolly.com/sketchbook', s=[
 ('s:w26-rooster-desk', 'a red {y:rooster}', 'on the desk'),
 ('s:w26-rooster-page', 'shiny', 'like {p:candy}'),
 ('s:new-6592', 'another page:', 'only {y:stars}'),
 ('d:candy', 'matching', 'my {p:earrings} 🍬'),
], cap="A red rooster lollipop in watercolour. Shiny, sweet, and matching my earrings 🍭"),

dict(slug='cozy-evening', ru='Уютный вечер', link='pigeonpolly.com/freebies', s=[
 ('d:xmasroom', 'evening plan:', 'lights {y:on}'),
 ('a:desk_night', 'desk', '{p:ready}'),
 ('a:cat_lights', 'draw something', '{y:soft}'),
 ('d:robe', 'and stay in', 'the {p:robe} 🌙'),
], cap="Cozy evening plan: lights, desk, something soft to draw 🌙 Free wallpapers & calendars: pigeonpolly.com/freebies"),

dict(slug='window-views', ru='Виды из окна', link='pigeonpolly.com/sketchbook', s=[
 ('d:noticed:window', 'a street', 'with {y:flowers} by the door'),
 ('d:bluehour:windows-c', 'other windows', 'at {p:blue hour}'),
 ('a:doors_framed', 'a facade', 'in a {y:frame}'),
 ('a:windowsill_riga', 'and my window', 'with {p:paints} 🪟'),
], cap="Windows, facades, and my own windowsill with paints 🪟"),

dict(slug='new-year-me', ru='Я и новый год', link='pigeonpolly.com/postcards', s=[
 ('d:tree', 'hiding', 'behind the {y:tree}'),
 ('d:kitten_tree', 'the cat had', 'the {p:same idea}'),
 ('s:new-6652', 'a sunny thing', 'in a {y:santa hat}'),
 ('a:garland', 'and polly,', 'ready to {p:celebrate} ✨'),
], cap="Hiding behind the tree is a family tradition (the cat agrees) ✨ Holiday postcards: pigeonpolly.com/postcards"),

dict(slug='learning-to-draw', ru='Учусь рисовать', link='pigeonpolly.com/ink', s=[
 ('s:pb-y19_egg', 'an egg.', 'the {y:classic}'),
 ('s:p27-hand', 'then', '{p:hands}'),
 ('a:pencil_portrait', 'then', '{y:faces}'),
 ('d:peace', 'still learning.', '{p:always} ✌️'),
], cap="An egg, hands, faces. Still learning, always ✌️"),

dict(slug='red-things', ru='Всё красное', link='pigeonpolly.com/palettes', s=[
 ('d:redjk', 'red {y:jacket}', ''),
 ('a:geranium', 'red {p:flowers}', ''),
 ('s:w26-rooster-desk', 'red {y:rooster}', ''),
 ('a:monoprint', 'red {p:pages}', 'i might have a favourite colour ❤️'),
], cap="I might have a favourite colour ❤️ Colour palettes: pigeonpolly.com/palettes"),

dict(slug='yellow-things', ru='Всё жёлтое', link='pigeonpolly.com/palettes', s=[
 ('d:yellowjk', 'yellow {y:jacket}', ''),
 ('d:seasons:selfie', 'yellow {p:hood}', ''),
 ('d:bluehour:mitten', 'yellow {y:lights}', ''),
 ('s:new-6652', 'and a yellow', '{p:sunny} friend 💛'),
], cap="Yellow on grey days is my rule 💛 Colour palettes: pigeonpolly.com/palettes"),

dict(slug='paper-people', ru='Люди на бумаге', link='pigeonpolly.com/sketchbook', s=[
 ('a:pencil_portrait', 'a man', 'with a {y:beard}'),
 ('s:p27-girl-dog', 'a girl', 'and her {p:dog}'),
 ('a:yawn_woman', 'a woman', '{y:yawning}'),
 ('s:w27-redhair', 'a woman', 'with {p:red hair}'),
], cap="People on paper. Each one has a story I make up while painting 🖌"),

dict(slug='plein-air-kit', ru='Пленэр', link='pigeonpolly.com/sketchbook', s=[
 ('a:selfie_easel', 'plein air:', '{y:easel} packed'),
 ('a:pleinair', 'found the {p:spot}', ''),
 ('a:frozen_pond', 'in any', '{y:weather}'),
 ('s:pb-y26_plein', 'and paint', 'what\'s {p:there} 🌳'),
], cap="Plein air: pack the easel, find a spot, paint what's there 🌳"),

dict(slug='night-painting', ru='Рисую ночью', link='pigeonpolly.com/sketchbook', s=[
 ('d:bluehour:pleinair', 'painting', 'under a {y:street lamp}'),
 ('d:snowlamp', 'the city', 'goes {p:quiet}'),
 ('a:desk_night', 'then home', 'to the {y:desk}'),
 ('a:yawn_woman', 'and finally', '{p:bed} 😴'),
], cap="Night painting: a street lamp, a quiet city, then home to the desk 🌙"),

dict(slug='tins-and-boxes', ru='Коробочки', link='pigeonpolly.com/sketchbook', s=[
 ('s:new-6652', 'a paint tin', 'with a {y:sunny} friend'),
 ('a:moka_rust', 'a moka pot', 'with a bit of {p:rust}'),
 ('a:inkbox', 'a box', 'for {y:brushes}'),
 ('a:camera', 'and an old camera.', 'i like {p:objects} with a story 📷'),
], cap="Tins, boxes, an old camera. I like painting objects that look like they have a story 📷"),

dict(slug='lines-to-colour', ru='От линий к цвету', link='pigeonpolly.com/sketchbook', s=[
 ('st:1052-1', 'lines', 'for a {y:pigeon}'),
 ('st:1052-2', 'a little', '{p:shading}'),
 ('st:1052-3', 'first', '{y:colour}'),
 ('st:1052-4', 'and polly', 'does {p:yoga} 🧘'),
], cap="Polly doing yoga, from lines to colour 🧘"),

dict(slug='ink-plague', ru='Чумной доктор', link='pigeonpolly.com/ink', s=[
 ('st:1053-1', 'a beak', 'and a {y:hat}'),
 ('st:1053-2', 'a long', '{p:coat}'),
 ('st:1053-3', 'ink', '{y:splashes}'),
 ('st:1053-4', 'and a', '{p:lantern} 🏮'),
], cap="A plague doctor in ink, step by step 🖋 Ink course: pigeonpolly.com/ink"),

dict(slug='drawing-day', ru='День рисования', link='pigeonpolly.com/sketchbook', s=[
 ('d:mitten2', 'a giant {y:mitten}', 'in the {p:park}'),
 ('s:new-6599', 'on the bus:', 'drawing the {y:seat}'),
 ('a:inkcups', 'at home:', 'drawing {p:cups}'),
 ('a:train_inking_cat', 'the cat:', 'drawing {y:nothing}, sleeping'),
], cap="A day of drawing whatever's in front of me. The cat skipped it 🐈"),

dict(slug='pet-portraits', ru='Животные', link='pigeonpolly.com/sketchbook', s=[
 ('s:p27-girl-dog', 'a dog', 'getting a {y:hug}'),
 ('s:p27-cat-thumb', 'a cat', 'giving a {p:thumbs up}'),
 ('d:kitten_tree', 'a cat', 'in a {y:tunnel}'),
 ('a:cats_sketch', 'and many cats', 'in {p:pencil} 🐾'),
], cap="Animals are my favourite models. They never ask to see the drawing 🐾"),

dict(slug='laundry-day', ru='День стирки', link='pigeonpolly.com/sketchbook', s=[
 ('s:w27-laundry', 'laundry day', 'became a {y:painting}'),
 ('s:w27-merida', 'a street', 'became a {p:painting}'),
 ('a:doors_framed', 'a house', 'became a {y:painting}'),
 ('d:gingham', 'my brain:', 'everything is a {p:painting} 🎨'),
], cap="Laundry, streets, houses. My brain turns everything into a painting 🎨"),

]
