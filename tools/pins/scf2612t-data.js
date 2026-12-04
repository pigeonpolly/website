// Тексты к №151–345 (стили 2027 × 15). Шаблоны — scf2612t.js. Темы для рисования — по сюжету арта, без дат.
const { BOARDS } = require('./scf2611-data.js');
const A = require('./scf2612t-arts.js');
const START = 151;
const tc = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
const RU = { stamp: 'Марка', atlas: 'Атлас-палитра', poet: 'Страница поэта', playbill: 'Афиша', map: 'Сказочная карта', board: 'Настолка 70-х', deco: 'Ар-деко палитра', gummy: 'Мармеладная палитра', mag: 'Журнал 80-х', space: 'Космическая палитра', glitch: 'Нарисуй неправильно', perfume: 'Палитра-парфюм', seeds: 'Пакетик семян' };
const PAL = new Set(['atlas', 'deco', 'gummy', 'space', 'perfume']);
const S = {
  stamp: [
    ['bookmarks', 'Old Town Facades', ['the oldest door on your street', 'a balcony with an iron railing', 'a window with a plant in it', 'a roofline against the sky', 'a house number you love', 'a narrow house as a bookmark']],
    ['tramstrip', 'People at a Tram Stop', ['someone checking the timetable', 'a person with a big bag', 'two friends waiting together', 'footprints near the stop', 'the tram arriving far away', 'the whole stop as a panorama']],
    ['house', 'A House with Big Windows', ['a window lit from inside', 'bare branches over a roof', 'a brick wall, brick by brick', 'a door you would like to open', 'a note about who lived there', 'the house from across the road']],
    ['roof', 'Birds on Rooftops', ['a pigeon on a chimney', 'a bird watching the street', 'three roofs and one bird', 'a weather vane', 'a bird under a gutter', 'your paint box next to the view']],
    ['boat', 'Little Boats', ['a rowing boat on deep water', 'a boat tied to a pier', 'oars resting on the side', 'a boat seen from above', 'reflections under a boat', 'a boat with a name on it']],
    ['lake', 'A Lake in Your Palm', ['a lake no bigger than your hand', 'trees reflected upside down', 'a bench by the water', 'a tiny landscape on a card', 'the far shore in one colour', 'a lake on a grey day']],
    ['fuji', 'Mountains on a Tiny Easel', ['a snowy peak on a small easel', 'a mountain from a postcard', 'clouds hiding the top', 'a mountain in three colours', 'the road that leads to it', 'a hill you can see from home']],
    ['postcard', 'Hand-Lettered Postcards', ['a word in your best brown ink', 'a greeting from your town', 'letters with little flourishes', 'a stamp you would design', 'an address in fancy script', 'a postcard to your past self']],
    ['train', 'Window Seat on a Train', ['a cup of tea on a train table', 'trees rushing past the window', 'a slice of cake for the trip', 'your ticket and a pencil', 'a sleeping passenger', 'the view from a window seat']],
    ['oldhouse', 'Old Wooden Houses', ['a rusty roof', 'peeling paint on a wall', 'a crooked fence', 'a window with lace curtains', 'a woodpile by the door', 'a house older than you']],
    ['bookshop', 'A Cosy Bookshop at Night', ['a shop window glowing at night', 'a stack of books outside', 'a cat asleep on a shelf', 'the sign above the door', 'someone reading in the window', 'your favourite book cover']],
    ['rooftops', 'Rooftops and Church Spires', ['spires against a cloudy sky', 'rooftops from a high window', 'a skyline in one wash', 'chimneys in a row', 'a weathercock on a spire', 'clouds over red roofs']],
    ['summer', 'A Lazy Day at the Beach', ['someone reading on a lounger', 'a striped beach towel', 'sunglasses and a sun hat', 'a sandcastle half washed away', 'an ice cream melting', 'everything in your beach bag']],
    ['pinkhouse', 'Paint It on the Spot', ['a house held up to the real one', 'a pink brick wall', 'a street corner from one spot', 'a front door in ten minutes', 'the same street in two colours', 'a tiny sketch of a big building']],
    ['tramdesk', 'Coffee and a Long Sketch', ['a mug of black coffee', 'a panorama on a folded page', 'your art tools on a table', 'a tram stop from memory', 'the view from a café table', 'a long sketch in many parts']],
  ],
  atlas: [
    ['beetles', 'Horned beetle palette', 'Coleoptera cornuta', 'two horned beetles'],
    ['lobster', 'Red lobster palette', 'Homarus ruber', 'a lobster with splatters'],
    ['beetle', 'Glossy beetle palette', 'Scarabaeus nitidus', 'one glossy beetle'],
    ['bee', 'Bee rider palette', 'Apis equestris', 'a tiny rider on a bee'],
    ['turtles', 'Little turtle palette', 'Testudo minima', 'a page of little turtles'],
    ['snail', 'Spiral snail palette', 'Helix spiralis', 'a snail with a spiral shell'],
    ['applecreature', 'Apple creature palette', 'Malus fabulosa', 'a creature with an apple hat'],
    ['flowers', 'Impasto flower palette', 'Rosa crassa', 'thick pink flowers'],
    ['mushroom', 'Mushroom house palette', 'Amanita domestica', 'a house under a red cap'],
    ['plants', 'Potted plant palette', 'Planta in stanno', 'a plant in a tin'],
    ['sardines', 'Sardine tin palette', 'Sardina pilchardus', 'an open tin of sardines'],
    ['girldog', 'Scruffy dog palette', 'Canis hirsutus', 'a nap with a scruffy dog'],
    ['diploma', 'Pigeon at work palette', 'Columba scribens', 'a pigeon writing at night'],
    ['designer', 'Designer pigeon palette', 'Columba designans', 'a pigeon with swatches'],
    ['olives', 'Olive and pistachio palette', 'Olea europaea', 'olives, pistachios, cheese'],
  ],
  poet: [
    ['cookieink', 'Draw a café in one line', 4, ['the counter from where you sit', 'cups stacked by the machine', 'the menu board, no words', "a stranger's coat on a chair", 'the whole café in detail', "the barista's hands"]],
    ['hand', 'Studies of your own hand', 4, ['your hand holding a pencil', 'an open palm, fingers relaxed', 'a fist from three angles', 'your hand with a ring on', 'a perfect hand on the first try', "the hand you don't draw with"]],
    ['feet', 'Feet are not that scary', 3, ['bare feet from the side', 'a foot seen from below', 'toes, one by one', 'perfect feet with no practice', 'feet in socks on a sofa', 'shoes kicked off by the door']],
    ['torsos', 'Bodies made of simple shapes', 4, ['a torso as a box and a bean', 'a twist from the waist', 'a back seen from behind', 'shoulders in one stroke', 'every muscle in detail', 'ten one-minute poses']],
    ['plague', 'Dark ink stories', 4, ['a figure with a lantern', 'a long beak mask', 'red splashes on black ink', 'a narrow street at night', 'everything neat and clean', 'a cat following a stranger']],
    ['tramman', 'Strangers on public transport', 4, ['a man in a winter hat', 'someone looking out the window', 'a person reading on a tram', 'hands on a handrail', 'the whole tram, every face', 'a sleepy passenger']],
    ['karums', 'Small portraits in colour', 4, ['a girl in a bright hood', 'a necklace as one orange dot', 'a face the size of a stamp', 'a profile in one colour', 'a photo-real likeness', 'a friend from memory']],
    ['yawn', 'Faces in the middle of a feeling', 4, ['a big yawn', 'a laugh with closed eyes', 'a sneeze about to happen', 'a face hidden in a coat collar', 'a calm passport face', 'someone who just woke up']],
    ['redhair', 'Portraits from behind', 4, ['red hair seen from behind', 'a ponytail in three strokes', 'a neck and a collar', 'a hat on the back of a head', 'a face (not today)', 'a person walking away']],
    ['inkcat', 'Ink sketches on the go', 4, ['a cat in ten lines', 'the view from a train seat', 'your bag on your lap', "a cat that won't sit still", 'a cat that sits still', 'a quick sketch before your stop']],
    ['faces', 'Faces of strangers', 4, ['a stranger in a café', 'three noses, three people', 'glasses on a face', 'a face in one continuous line', 'asking them to pose', 'a face you saw today']],
    ['catlights', 'Things that glow in the dark', 4, ['a cat tangled in string lights', 'a lamp in a dark room', 'a candle on a table', 'light only, no outlines', 'a brightly lit room', 'a window at night']],
    ['desknight', 'Your desk at night', 4, ['a glowing screen in a dark room', "your desk lamp's circle of light", 'cups left from the day', 'a tangle of cables', 'a perfectly tidy desk', 'the wall behind your monitor']],
    ['portrait', 'Pen portraits, no eraser', 4, ['a beard in tiny hatching', 'eyes behind glasses', 'a face without lifting the pen', 'someone in their favourite chair', 'erasing every mistake', 'a face from a film still']],
    ['hatgirl', 'Winter hats and scarves', 4, ['a knitted hat with a pompom', 'a scarf up to the nose', 'two people in hats side by side', 'a hood blowing in the wind', 'a head with no hat at all', 'mittens holding a cup']],
  ],
  playbill: [
    ['poirot', 'The Detective', 'a mystery in six sketches', ['a moustache in profile', 'a bowler hat and a magnifier', 'a clue on the floor', "the suspect's shoes", 'a room after the crime', 'the detective thinking']],
    ['fancy', 'Fancy Life', 'a tram ride with style', ['a rat as a travel friend', 'a bag with big letters', 'a fancy outfit on a tram', 'the view from your seat', 'a shopping haul', 'the ride home']],
    ['hiding', 'Secrets', 'a candlelit mystery', ['a face in a mirror', 'a candle in the dark', 'a pink coat on a hook', 'a hidden letter', 'a locked box', 'a secret only you know']],
    ['busy', 'Tiny Bathroom', 'everyday life on stage', ['a washing machine', 'reading in a small room', 'towels on a hook', 'a toothbrush cup', 'a mirror with notes', 'your smallest room']],
    ['bath', 'Bubble Bath', 'the art of doing nothing', ['a bath full of bubbles', 'blue tiles', 'a rubber duck', 'a book on the edge', 'steam on a mirror', 'feet out of the water']],
    ['mythread', 'The Reader', 'a comic in six acts', ['glasses on a beak', 'a book too thick to hold', 'a reading lamp', 'a bookmark', 'falling asleep reading', 'the very last page']],
    ['rembrandt', 'Old Masters', 'paint like the past', ['a figure with a palette', 'light from one side', 'a dark background', 'a velvet hat', 'a self-portrait', 'a golden frame']],
    ['dancer', 'The Dancer', 'movement on paper', ['a dancer mid-turn', 'a shirt in motion', 'bare feet on a stage', 'arms in one line', 'a jump frozen in the air', 'a bow to the audience']],
    ['catthumb', 'The Cat Show', 'starring one smug cat', ['a cat giving a thumbs up', 'a cat on a stage', 'a cat in a top hat', 'a cat taking a bow', "a cat's best side", "the cat's biggest fans"]],
    ['blackcat', 'Black Cat', 'a show in one wash', ['a black cat in one wash', 'white whiskers', 'yellow eyes in the dark', 'a cat on a windowsill', 'a tail like a question mark', 'a cat in a sunbeam']],
    ['chars', 'The Cast', 'a troupe of little pigeons', ['a pigeon in a hat', 'a pigeon hero', 'a pigeon villain', 'a pigeon in love', 'a pigeon chef', 'the whole cast bowing']],
    ['yoga', 'Pigeon Pose', 'a calm act', ['a bird doing yoga', 'a mat by the window', 'a long morning stretch', 'a balance pose', 'a cup of tea after', 'a plant watching you']],
    ['fired', 'Back to Office', 'a comedy in six acts', ['a box of desk things', 'a plant you take with you', 'the first commute', 'an office chair', 'coffee from a machine', 'the old home desk']],
    ['bookroom', 'Book Room', 'a play among shelves', ['shelves full of books', 'two people talking', 'a reading armchair', 'a ladder to the top shelf', 'a lamp on a pile of books', 'a door to another room']],
    ['people', 'The Fair', 'a people-watching show', ['a crowd at a fair', 'someone with balloons', 'a food stall', 'a juggler', 'a child on shoulders', 'notes next to sketches']],
  ],
  map: [
    ['winterfield', 'The Misty Road', ['a road between bare trees', 'fog at the far end', 'one dark tree up close', 'tracks in the snow', 'a fence half covered', 'the sky in one wash']],
    ['field', 'The Green Fields', ['a field under a blue sky', 'a row of trees', 'a lone farmhouse', 'clouds over the fields', 'a path through the grass', 'a low horizon line']],
    ['pond', 'The Park Pond', ['tall trees over water', "a duck's ripple", 'a bench by the pond', 'reflections of trunks', 'a little bridge', 'leaves on the water']],
    ['blocks', 'The Block of Flats', ['a block of flats', 'rows of windows', 'balconies with laundry', 'bare trees in front', 'a bright blue sky', 'the front entrance']],
    ['rigabook', 'A Park in Your Pocket', ['a park in a tiny sketchbook', 'a lamp post', 'a path with walkers', 'a statue', 'a tree in ink', 'the page held up to the view']],
    ['treepal', 'The Garden', ['a tree on your palette', 'a garden gate', 'a watering can', 'a flower bed', 'a garden chair', 'the fence and beyond']],
    ['snowtown', 'The Berry Path', ['a red berry on a branch', 'dark leaves up close', 'a hedge', 'a bird eating berries', 'leaves in three greens', 'a branch over a fence']],
    ['orangeflowers', 'The Flower Garden', ['orange flowers on dark blue', 'yellow leaves', 'a flower bed at dusk', 'petals on the ground', 'one flower, huge', 'a bouquet in a jar']],
    ['inkfarm', 'The Farm on the Hill', ['farmhouses on a hill', 'a barn', 'a path up the hill', 'a fence line', 'a haystack', 'a tree by the house']],
    ['rock', 'The Stone Shore', ['a rock in cross-hatching', 'a pebble beach', 'a rock with moss', 'stones in a stream', 'a stack of stones', 'a rock on a bright colour']],
    ['birdhouse', 'The Birdhouse Trail', ['a birdhouse on a ribbon', 'a bird at the door', 'a feeder with seeds', 'a nest on a branch', 'a garden from above', 'birds on a wire']],
    ['windowsill', 'From My Window', ['the street below', 'a paint box on a sill', 'roofs across the street', 'a plant on the sill', 'a passer-by', 'the window frame itself']],
    ['bluefl', 'The Botanical Walk', ['a wildflower in blue-grey', 'a leaf in your hand', 'grasses by a path', 'a seed head', 'a flower in your palm', 'a page of tiny plants']],
    ['nightplein', 'The Evening Street', ['a street with lamps', 'lit windows', 'headlights in the dark', 'a figure under a lamp', 'wet pavement', 'the last light in the sky']],
    ['selfie', 'The Painting Spot', ['an easel in a park', 'your spot under a tree', 'people walking past', 'your bag and water jar', 'the view you chose', 'a picnic blanket']],
  ],
  board: [
    ['chess', 'Draw the Game', ['a fallen pawn', 'a giant bishop', "a knight's shadow", 'a chessboard from above', 'the queen up close', 'checkmate!']],
    ['ducks', 'Duck Pond', ['a rubber duck', 'two ducks talking', 'a duck upside down', 'ripples around a duck', 'a duck in a bath', 'a duck family']],
    ['cereal', 'Breakfast Bowl', ['a splash of milk', 'cereal rings', 'a spoon mid-air', 'a bowl from above', 'a cereal box', 'a spilled bowl']],
    ['burger', 'Burger Night', ['a tall burger', 'fries in a box', 'melted cheese', 'a sesame bun', 'ketchup drips', 'a burger half eaten']],
    ['cupcake', 'Sweet Shop', ['a cupcake', 'a cherry on top', 'whipped cream', 'sprinkles', 'a slice of cake', 'a birthday candle']],
    ['tv', 'Retro TV', ['an old TV', 'a remote control', 'a cosy armchair', 'a floor lamp', 'a scene from your show', 'a cat on the TV']],
    ['pbj', 'Toast Time', ['peanut butter toast', 'jam drips', 'a butter knife', 'a toaster', 'a trail of crumbs', 'a plate of toast']],
    ['mcd', 'Fast Food Fun', ['fries', 'a soda cup', 'a bendy straw', 'a paper bag', 'a full tray', 'a burger wrapper']],
    ['nails', 'Nail Polish', ['a red polish bottle', 'drips of polish', 'painted nails', 'a polish brush', 'a row of colours', 'a hand drying nails']],
    ['cookies', 'Milk & Cookies', ['a glass of milk', 'a stack of cookies', 'a cookie with a bite', 'crumbs', 'a dunked cookie', 'a cookie jar']],
    ['checker', 'Coffee Break', ['a cup on checks', 'a coffee stain', 'a saucer', 'steam', 'a sugar cube', 'latte art']],
    ['boots', 'Step by Step', ['boots with laces', 'a shoe from above', 'untied laces', 'a footprint', 'boots in the rain', 'shoes by the door']],
    ['sofa', 'Couch Time', ['a cosy sofa', 'cushions', 'a blanket', 'a cup on the armrest', 'a sleeping cat', 'a remote in the cushions']],
    ['cookiesketch', 'Café Lights', ['string lights', 'a COOKIE sign', 'the café counter', 'a cup of cocoa', 'a barista', 'the café door']],
    ['kitchen', 'Kitchen Table', ['a breakfast bowl', 'three spoons', 'a word in hand lettering', 'a piece of fruit', 'a teapot', 'a breakfast plate']],
  ],
  deco: [['rolleicord', 'Vintage Camera'], ['moka', 'Rusty Moka Pot'], ['oil', 'Bottles & Jug'], ['espresso', 'Espresso Bar'], ['inkbox', 'Ink & Brushes'], ['cafe12', 'Café Espresso'], ['coffeetrain', 'Coffee on a Train'], ['centralperk', 'Coffee Shop Sofa'], ['caffeine', 'Takeaway Coffee'], ['cafe13', 'Café Pastries'], ['dinner', 'Café Dinner'], ['tube', 'Squeezed Tube'], ['cafe14', 'The Red Gate'], ['rooster', 'Rooster Lollipop'], ['tubes4', 'Paint Tubes']],
  gummy: [['ikra', 'Red Caviar'], ['cookiehand', 'Purple Café'], ['apple', 'Cut Apple'], ['cuba', 'Breakfast Page'], ['kitchen', 'Breakfast Kitchen'], ['cactus', 'Little Cactus'], ['persimmons', 'Persimmons'], ['breakfast5', 'Croissant Morning'], ['brushcup', 'Brush Cup'], ['brushwater', 'Brush Water'], ['business', 'Ice Cream Van'], ['cupcake', 'Cherry Cupcake'], ['bike', 'Yellow Cargo Bike'], ['cookiepaints', 'Café & Palette'], ['swatches', 'Swatch Party']],
  mag: [
    ['diploma', 'DRAW YOUR DESK', 'the late-night work issue', [['THE MESS', 'cups, papers and cables'], ['THE LAMP', 'one warm circle of light'], ['YOU AT WORK', 'a self-portrait from behind']]],
    ['designer', 'DRAW YOUR TOOLS', 'the studio issue', [['PENCIL CUP', 'every pencil you own'], ['SWATCHES', 'a page of your colours'], ['THE SCREEN', 'your desktop as a still life']]],
    ['business', 'DRAW YOUR DREAM JOB', 'the small business issue', [['THE VAN', 'a shop on wheels'], ['THE SIGN', 'your name in big letters'], ['FIRST CUSTOMER', 'who would come first?']]],
    ['summer', 'DRAW A LAZY DAY', 'the do-nothing issue', [['THE LOUNGER', 'someone reading in the sun'], ['THE BAG', 'everything you would take'], ['THE VIEW', 'sea, sky and one sail']]],
    ['mars', 'DRAW ANOTHER PLANET', 'the moving-out issue', [['THE SUIT', 'design your space outfit'], ['THE GARDEN', 'flowers that grow in the dark'], ['THE VIEW', 'home seen from far away']]],
    ['bath', 'DRAW SLOW EVENINGS', 'the self-care issue', [['BUBBLES', 'a bath full of foam'], ['TILES', 'a wall in one blue'], ['THE BOOK', 'reading where it is warm']]],
    ['coffeetrain', 'DRAW ON THE MOVE', 'the train café issue', [['THE CUP', 'coffee on a moving table'], ['THE WINDOW', 'trees rushing past'], ['THE LIGHTS', 'a string of bulbs above']]],
    ['brushwater', 'DRAW STUDIO OOPS', 'the funny mistakes issue', [['WRONG CUP', 'the brush water moment'], ['THE SPILL', 'paint where it should not be'], ['THE FACE', 'your reaction, big']]],
    ['fancy', 'DRAW YOUR COMMUTE', 'the fancy life issue', [['THE SEAT', 'who sits next to you'], ['THE BAG', 'what you carry every day'], ['THE FRIEND', 'an animal travel buddy']]],
    ['busy', 'DRAW YOUR SMALLEST ROOM', 'the tiny home issue', [['THE MACHINE', 'a washing machine, round door'], ['THE SHELF', 'bottles, cups, towels'], ['YOU READING', 'the quietest corner at home']]],
    ['redhair', 'DRAW PEOPLE FROM BEHIND', 'the shy portrait issue', [['HAIR', 'colour before details'], ['COLLARS', 'necks, scarves and hoods'], ['WALKING AWAY', 'a figure in five lines']]],
    ['yawn', 'DRAW REAL FACES', 'the no-pose issue', [['THE YAWN', 'mouth open, eyes shut'], ['THE COAT', 'a collar up to the ears'], ['THE MOOD', 'tired, cosy, honest']]],
    ['karums', 'DRAW TINY PORTRAITS', 'the small format issue', [['THE HOOD', 'one bright colour'], ['THE DETAIL', 'a necklace, a button'], ['THE SIZE', 'a face as big as a stamp']]],
    ['portrait', 'DRAW WITH A PEN', 'the no-eraser issue', [['THE BEARD', 'tiny lines, lots of them'], ['THE EYES', 'glasses and reflections'], ['ONE LINE', 'a face without lifting the pen']]],
    ['girldog', 'DRAW YOUR PET', 'the cuddle issue', [['THE NAP', 'you and your pet asleep'], ['THE FUR', 'scruffy in ten strokes'], ['THE PILLOW', 'folds and soft shadows']]],
  ],
  space: [['mars', 'Martian Sunflowers'], ['space1', 'Green Galaxy'], ['space2', 'Teal Nebula'], ['space3', 'Violet Night'], ['space4', 'Planet Swirls'], ['space5', 'Night over Water'], ['roosterpage', 'Rooster in Orbit'], ['lanterns', 'Paper Lanterns'], ['catlights', 'Cat & String Lights'], ['sunset', 'Dusk Skies'], ['berries', 'Red Berry Moon'], ['monoprint', 'Red Monoprint'], ['boat', 'Deep Blue Boat'], ['nightplein', 'Street Lamps'], ['blackcat', 'Black Cat Galaxy']],
  glitch: [
    ['pencilportrait', 'WRONG PORTRAIT', ['draw with your other hand', "don't look at the paper", 'eyes one size too big', 'only 20 lines allowed', 'start from the ear', 'keep every wobble']],
    ['pigeonwip', 'WRONG PIGEON', ['paint the pigeon purple', 'draw it from memory only', 'shadow first, bird last', 'finish in five minutes', 'use the snack as a model', 'leave one part unfinished']],
    ['cats', 'WRONG CATS', ['a cat with a square face', 'one line, never lift the pen', 'ten cats in one minute', 'draw your cat from memory', 'give the cat eyebrows', 'eyes closed for the ears']],
    ['mythworm', 'WRONG SNACK', ['draw your snack as a monster', 'label everything wrong', 'coffee in the wrong colour', 'the packet bigger than you', 'use only three shapes', 'make the snack the hero']],
    ['mythbeach', 'WRONG BEACH', ['a snail as your best friend', 'the sea in pink', 'sand in dots only', 'no horizon line', 'gossip in speech bubbles', 'the sun with a face']],
    ['finland', 'WRONG HOLIDAY', ['a fish as a travel buddy', 'the mug way too big', 'a map from memory', 'everyone in hats', 'a landscape in two colours', "a place you've never been"]],
    ['tramsketch', 'WRONG COMMUTE', ['draw only the hats', "let the tram's bumps steer", 'finish before your stop', 'no erasing, ever', 'headphones bigger than heads', 'one colour per passenger']],
    ['faces1', 'WRONG FACES', ['noses first, eyes last', 'hatch absolutely everything', 'a face in 30 seconds', "swap two people's hair", 'draw it upside down', 'straight lines only']],
    ['faces11', 'WRONG GRINDER', ['draw it with eyes closed', 'turn it into a building', 'give it little legs', 'shade with dots only', 'draw the sound it makes', 'ten of them, very tiny']],
    ['hatwoman', 'WRONG HAT', ['the hat twice too big', 'a pompom like a planet', 'only the knit pattern', 'the face goes last', 'blind contour, one go', 'a tiny animal on top']],
    ['cupsketch', 'WRONG NOTES', ['write before you draw', 'use words as shading', 'draw on a receipt', 'mirror the whole page', 'let your handwriting lead', 'a doodle in every margin']],
    ['comic', 'WRONG COMIC', ['panels in random sizes', 'the hero off the page', 'no speech, only sounds', 'draw the ending first', 'stick figures only', 'one panel upside down']],
    ['people', 'WRONG CROWD', ['everyone the same height', 'faces as dots', 'notes bigger than people', 'one marker colour only', 'a crowd in five minutes', 'draw only their backs']],
    ['sleepy', 'WRONG NAP', ['sleepers as soft clouds', 'ZZZ in giant letters', 'a dream bubble with a cat', 'draw with your eyes closed', 'the snore as a wavy line', 'a pillow from a scarf']],
    ['inkcat', 'WRONG CAT', ['eight legs, why not', 'ink blot first, cat after', 'the tail as a river', 'whiskers longer than the cat', 'no ears allowed', 'draw it on a moving train']],
  ],
  perfume: [['pumpkinmug', 'Orange Mug', 'eau de studio'], ['leaves1', 'Sketchbook Hour', 'eau de pigeon'], ['leaves2', 'Quiet Room', 'eau de line art'], ['coffeemachine', 'Espresso', 'eau de café'], ['seven', 'Seven Years', 'eau de patience'], ['dogsketch', 'Café Dog', 'eau de sunday'], ['flowers', 'Pink Impasto', 'eau de fleurs'], ['sk19', 'Long Tube', 'eau de peinture'], ['beetles', 'Beetle Noir', 'eau de jardin'], ['lobster', 'Rouge Homard', 'eau de mer'], ['roof', 'Chimney Bird', 'eau de rooftop'], ['girldog', 'Dog Nap', 'eau de cuddle'], ['olives', 'Olive Grove', 'eau de picnic'], ['boots', 'Pink Laces', 'eau de walk'], ['winterfield', 'Misty Road', 'eau de brouillard']],
  seeds: [
    ['photosketch', 'Graffiti & Brick', ['a building with graffiti', 'red bushes in front', 'letters over a wall', 'a sign you pass daily', 'a sketch over a photo', 'a wall with many layers']],
    ['doors', 'Red Doors', ['a red front door', 'a pink house front', 'a window frame', 'a door knocker', 'a doorstep plant', 'a door you would paint']],
    ['blocks', 'Blue Sky Block', ['a building from below', 'bare trees in ink', 'a blue sky wash', 'windows as a grid', 'your own building', 'a block at noon']],
    ['pumpkinlines', 'Pumpkin Patch', ['pumpkins in ink lines', 'a curly vine', 'leaves around the stems', 'a pumpkin from above', 'a stack of pumpkins', 'a pumpkin cut open']],
    ['breakfast5', 'Croissant Morning', ['a croissant', 'a cup of coffee', 'a folded napkin', 'a newspaper on the table', 'crumbs on a plate', 'a table by the window']],
    ['tramdesk', 'Tram Stop Coffee', ['a mug on an orange table', 'a tram stop in one line', 'a folded sketchbook', 'people waiting', 'the timetable', 'your coffee from above']],
    ['plants', 'Tin Garden', ['a plant in a tin', 'a palette next to it', 'a cutting in water', 'a new leaf unfolding', 'a seed tray', 'roots in a jar']],
    ['cactus', 'Prickly Friend', ['a cactus', 'its little pot', 'spines up close', 'a cactus flower', 'a cactus shadow', 'a row of succulents']],
    ['olives', 'Olive Grove', ['olives in a bowl', 'pistachios', 'a slice of cheese', 'an olive branch', 'a jar of olives', 'a picnic plate']],
    ['cookiepaints', 'Café Palette', ['your open palette', 'an empty cup', 'the café counter', 'a stirring spoon', 'a napkin sketch', 'your table from above']],
    ['bluefl', 'Blue Botanical', ['a flower in blue-grey', 'a leaf held in hand', 'a stem with buds', 'grasses in one stroke', 'a seed head', 'a page of tiny plants']],
    ['treepal', 'Tiny Tree', ['a tree on your palette', 'a tree from far away', 'a tree in three dabs', 'a tree you pass daily', 'roots above the ground', 'a tree in the wind']],
    ['birdhouse', 'Birdhouse', ['a birdhouse on a ribbon', 'a bird peeking out', 'a roof with moss', 'seeds on the ground', 'a nest inside', 'a birdhouse you would build']],
    ['cafe20', 'Tram Street', ['a tram passing', 'warm building fronts', 'overhead wires', 'a corner café', 'a cyclist', 'a street sign']],
    ['flowers', 'Impasto Bloom', ['flowers in thick paint', 'one petal huge', 'a vase', 'a bouquet from above', 'a wilted flower', 'flowers in a window']],
  ],
};
const ORDER = ['stamp', 'atlas', 'poet', 'playbill', 'map', 'board', 'deco', 'gummy', 'mag', 'space', 'glitch', 'perfume', 'seeds'];
const BOARD = { stamp: 'Drawing Prompts & Ideas', poet: 'Sketchbook Spread Ideas', playbill: 'Drawing Prompts & Ideas', map: 'Plein Air & Urban Sketching', board: 'Drawing Prompts & Ideas', glitch: 'Drawing Prompts & Ideas', seeds: 'Drawing Prompts & Ideas', mag: 'Drawing Prompts & Ideas' };
const ALT = { stamp: 'Postage stamp style pin with', atlas: 'Vintage field guide plate with', poet: 'Lined notebook page with a taped photo of', playbill: 'Circus playbill poster with', map: 'Storybook map with a vignette of', board: '1970s board game box with', deco: 'Art deco poster with', gummy: 'Pastel candy palette with', mag: '1980s magazine cover with', space: 'Outer space palette with', glitch: 'Glitch style poster with', perfume: 'Perfume bottle palette with', seeds: 'Vintage seed packet with' };
const LEAD = {
  stamp: h => `A little postage stamp of drawing ideas: ${h.toLowerCase()}.`, poet: h => `${h} – six lines to try in your sketchbook, one is crossed out on purpose.`,
  playbill: h => `Tonight's show: ${h}, six drawing prompts as six acts.`, map: h => `A storybook map to ${h.toLowerCase()}: six places to stop and draw.`,
  board: h => `${h} as a 70s board game: roll a die and draw the square you land on.`, glitch: h => `Draw it wrong on purpose: six silly rules that loosen your hand.`,
  seeds: h => `A seed packet of drawing ideas, variety "${h}": sow one a day.`, mag: h => `${tc(h)} – cover lines from an imaginary 80s art magazine, each one a drawing prompt.`,
};
const cards = [];
for (const t of ORDER) for (const r of S[t]) {
  const art = r[0], a = A[art][2]; let p;
  if (PAL.has(t)) {
    const h = r[1], name = h.replace(/ palette$/, '');
    const title = { atlas: `${tc(name)} Color Palette – Watercolor Field Guide with HEX Codes`, deco: `${h} Color Palette – Art Deco Style, 6 Colors with HEX Codes`, gummy: `${h} Color Palette – 6 Sweet Pastel Colors with HEX Codes`, space: `${h} Color Palette – 6 Cosmic Colors with HEX Codes`, perfume: `${h} Color Palette – 6 Colors in Three Notes with HEX Codes` }[t];
    p = { t, art, h, lat: r[2], fig: t === 'atlas' ? `Fig. — ${r[3]}, watercolour` : undefined, sub: t === 'perfume' ? r[2] : undefined, title,
      desc: `A colour palette picked from my watercolour of ${a}. Six colours with names and HEX codes, ready for watercolour, gouache or digital art. Save it for your next painting – more palettes from my art are on my website.`,
      board: 'Aesthetic Color Palettes', ntype: 'Палитры', ru: `${RU[t]} «${name}», 6 цветов` };
  } else {
    const h = r[1], items = t === 'poet' ? r[3] : t === 'playbill' ? r[3] : t === 'mag' ? r[3] : r[2];
    const flat = t === 'mag' ? items.map(([x, y]) => y) : items.filter((_, i) => !(t === 'poet' && i === r[2]));
    const title = { stamp: `${h} – 6 Drawing Prompts for Your Sketchbook`, poet: `${h}: 6 Drawing Prompts for Ink and Pencil`, playbill: `${h}: 6 Fun Drawing Prompts in Six Acts`, map: `${h}: 6 Plein Air Drawing Ideas`, board: `${h}: Drawing Prompt Game – Roll a Die and Draw`, glitch: `Draw It Wrong: ${tc(h)} – 6 Fun Rules for Loose Drawing`, seeds: `${h}: 6 Days of Drawing Prompts`, mag: `${tc(h)}: Drawing Prompts for Your Sketchbook` }[t];
    const end = t === 'poet' ? 'More ink drawing lessons are on my website.' : t === 'map' ? 'More drawing ideas are on my website.' : 'More drawing prompts are on my website.';
    p = { t, art, h, items, title, desc: `${LEAD[t](h)} Ideas: ${flat.slice(0, 3).join(', ')} and more. Inspired by my drawing of ${a}. ${end}`,
      board: BOARD[t], ntype: 'Лайфхаки', ru: `${RU[t]}: темы «${tc(h)}»` };
    if (t === 'poet') { p.strike = r[2]; p.note = 'one pen · no pencil first · keep the wobbles'; }
    if (t === 'playbill') p.sub = r[2];
    if (t === 'mag') p.sub = r[2];
  }
  p.alt = `${ALT[t]} ${a}.`; p.season = 'Круглый год'; p.hol = 'Без привязки к празднику';
  cards.push(p);
}
module.exports = { START, BOARDS, cards };
