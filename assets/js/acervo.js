(() => {
  const form = document.getElementById('archive-filter');
  const query = document.getElementById('archive-query');
  const level = document.getElementById('archive-level');
  const groups = document.querySelectorAll('#acervo [data-level]');
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function filter() {
    const terms = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const group of groups) {
      let visible = 0;
      for (const course of group.querySelectorAll('details')) {
        const text = normalize(course.textContent);
        const match = (!level.value || group.dataset.level === level.value) &&
          terms.every(term => text.includes(term));
        course.hidden = !match;
        course.open = match && terms.length > 0;
        if (match) visible++;
      }
      group.hidden = !visible;
      count += visible;
    }
    form.querySelector('output').textContent = count === 0 ? 'Nenhuma disciplina encontrada. Tente outro termo ou limpe os filtros.' :
      count === 1 ? '1 disciplina encontrada' : count+' disciplinas encontradas';
  }
  form.addEventListener('input',filter);
  form.addEventListener('reset',()=>setTimeout(filter,0));
  form.addEventListener('submit',event=>event.preventDefault());
  form.hidden = false;
  filter();
})();
