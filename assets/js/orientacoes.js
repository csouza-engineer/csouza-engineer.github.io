const filters = document.querySelector('#trabalhos form');
const cards = [...document.querySelectorAll('#trabalhos article')];
const groups = [...document.querySelectorAll('#historico details')];
const clean = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const fields = ['modalidade', 'funcao', 'ano'];
const numberOf = element => element.querySelectorAll('article:not([hidden])').length;
for (const label of document.querySelectorAll('[data-count]')) {
  const id = label.dataset.count;
  label.textContent = id === 'all' ? cards.length : numberOf(document.getElementById(id));
}
for (const key of fields) {
  const values = [...new Set(cards.flatMap(card => key === 'ano' ? card.dataset.ano.split(' ') : card.dataset[key]))];
  values.sort((a,b) => key === 'ano' ? b - a : a.localeCompare(b,'pt-BR'));
  for (const value of values) document.getElementById(key).add(new Option(value,value));
}
function filterWorks() {
  const query = clean(document.getElementById('busca').value);
  const selected = fields.map(key => [key,document.getElementById(key).value]).filter(([,v]) => v);
  for (const item of cards) {
    const text = clean(item.textContent);
    item.hidden = !query.split(/\s+/).every(term => text.includes(term)) ||
      selected.some(([key,v]) => key === 'ano' ? !item.dataset.ano.split(' ').includes(v) : item.dataset[key] !== v);
  }
  for (const [i,group] of groups.entries()) {
    const n = numberOf(group);
    group.hidden = !n;
    group.open = !!n && (!!query || selected.length > 0 || i === 0);
    group.querySelector('span').textContent = n === 1 ? '1 trabalho' : n + ' trabalhos';
  }
  for (const section of document.querySelectorAll('#trabalhos section')) section.hidden = !numberOf(section);
  const n = numberOf(document.getElementById('trabalhos'));
  filters.querySelector('output').textContent = n ? (n === 1 ? '1 trabalho encontrado' : n + ' trabalhos encontrados') :
    'Nenhum trabalho encontrado. Experimente limpar os filtros.';
}
filters.addEventListener('input',filterWorks);
filters.addEventListener('reset',() => setTimeout(filterWorks,0));
filters.addEventListener('submit',event => event.preventDefault());
for (const link of document.querySelectorAll('.totals a')) link.addEventListener('click',() => {
  filters.reset();
  filterWorks();
});
filters.hidden = false;
if (new URLSearchParams(location.search).get('modalidade') === 'TCC') {
  document.getElementById('modalidade').value = 'TCC';
}
filterWorks();
