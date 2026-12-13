(() => {
  const options = document.getElementById('options');
  const titles = [...document.querySelectorAll('#cases li')];
  function filterTitles() {
    const operator = options.querySelector('input[name="op"]:checked').value;
    const synonyms = document.getElementById('syn').checked;
    const groups = synonyms ? [['semeadora','plantadeira'],['dosador','distribuidor']] : [['semeadora'],['dosador']];
    document.getElementById('query').textContent = groups.map(words =>
      synonyms ? '(' + words.join(' OR ') + ')' : words[0]
    ).join(' ' + operator + ' ');
    for (const item of titles) {
      const words = item.textContent.toLowerCase().split(/\s+/);
      const matches = groups.map(group => group.some(word => words.includes(word)));
      item.hidden = !(operator === 'AND' ? matches.every(Boolean) : matches.some(Boolean));
    }
    const n = titles.filter(item => !item.hidden).length;
    document.getElementById('count').textContent = n + ' de ' + titles.length + ' títulos';
  }
  options.addEventListener('change',filterTitles);
  filterTitles();
  options.hidden = false;
})();
