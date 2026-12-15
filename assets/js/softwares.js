const cards = Array.from(document.querySelectorAll('.catalog article'));
const search = document.querySelector('#busca');
const area = document.querySelector('#area');
const category = card => card.querySelector('small').textContent;
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

for (const name of new Set(cards.map(category))) {
  area.add(new Option(name, name));
}

function filterPrograms() {
  const terms = normalize(search.value).split(/\s+/);
  let count = 0;
  for (const card of cards) {
    const description = normalize(card.querySelector('div').textContent + ' ' +
      (card.closest('#recentes') ? 'recentes' : 'acervo histórico') +
      (card.querySelector('a[href*="/lapromaq/"]') ? ' Lapromaq' : ''));
    card.hidden = (area.value && category(card) !== area.value) ||
      !terms.every(term => description.includes(term));
    if (!card.hidden) count++;
  }
  for (const group of document.querySelectorAll('.group')) {
    group.hidden = !group.querySelector('article:not([hidden])');
    document.querySelector('.shortcuts a[href="#' + group.id + '"]').hidden = group.hidden;
  }
  document.querySelector('output').textContent = count === 1 ? '1 programa' : count + ' programas';
  document.querySelector('#empty').hidden = count > 0;
}

search.addEventListener('input', filterPrograms);
area.addEventListener('change', filterPrograms);
document.querySelector('.filters').hidden = false;
filterPrograms();
