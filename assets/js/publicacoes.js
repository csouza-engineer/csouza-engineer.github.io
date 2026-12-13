const form = document.querySelector('form[role="search"]');
const collections = [...document.querySelectorAll('.collection')];
const records = [...document.querySelectorAll('.collection article')];
const fold = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const index = records.map(item => ({
  item,
  type: item.closest('.collection').id,
  words: fold([item.textContent, item.dataset.ano, item.dataset.tema, item.dataset.termos || ''].join(' '))
}));

for (const group of collections) {
  form.querySelector('#tipo').add(new Option(group.querySelector('h2').textContent, group.id));
}
for (const key of ['tema', 'ano']) {
  const options = [...new Set(records.map(item => item.dataset[key]))];
  options.sort((a, b) => key === 'ano' ? Number(b) - Number(a) : a.localeCompare(b, 'pt-BR'));
  for (const option of options) form.querySelector('#' + key).add(new Option(option, option));
}

function filterLibrary() {
  const terms = fold(form.querySelector('#busca').value).split(/\s+/);
  const type = form.querySelector('#tipo').value;
  const topic = form.querySelector('#tema').value;
  const year = form.querySelector('#ano').value;
  let total = 0;
  for (const {item, words, type: kind} of index) {
    item.hidden = Boolean((type && kind !== type) || (topic && topic !== item.dataset.tema) ||
      (year && year !== item.dataset.ano) || !terms.every(term => words.includes(term)));
    if (!item.hidden) total++;
  }
  for (const group of collections) group.hidden = !group.querySelector('article:not([hidden])');
  form.querySelector('output').textContent = !total ? 'Nenhuma publicação encontrada. Experimente limpar os filtros.' :
    total === 1 ? '1 publicação encontrada' : total + ' publicações encontradas';
}

form.addEventListener('input', filterLibrary);
form.addEventListener('reset', () => setTimeout(filterLibrary, 0));
form.addEventListener('submit', event => event.preventDefault());
form.hidden = false;
filterLibrary();
