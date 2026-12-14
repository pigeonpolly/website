// Карточки для Notion из pins19-data.js: node tools/pins/pins19-notion.js > tools/pins/pins19-cards.json; python3 tools/pins/scf_create.py tools/pins/pins19-cards.json
const XMAS = ['drive-kitten-tree', 'drive-tree-window', 'drive-selfie-lights', 'marker-tin'];
console.log(JSON.stringify(require('./pins19-data.js').map(p => ({
  n: p.n, file: p.file, ru: p.ru, type: p.type, season: p.season,
  hol: XMAS.some(k => p.art.includes(k)) ? 'Новый год и Рождество' : 'Без привязки к празднику',
  title: p.title, desc: p.desc, alt: p.alt, board: 'Aesthetic Color Palettes',
  link: `https://www.pigeonpolly.com/palettes/?utm_source=pinterest&utm_medium=social&utm_campaign=pins19&utm_content=card-${p.n}`,
})), null, 1));
