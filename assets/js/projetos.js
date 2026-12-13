(() => {
  const get = id => document.getElementById(id);
  const angle = get('angle');
  const decimal = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 1});
  function update() {
    const radians = angle.valueAsNumber * Math.PI / 180;
    const radius = 40, length = 140, scale = 1.6;
    const x = radius * Math.cos(radians), y = radius * Math.sin(radians);
    const position = x + Math.sqrt(length * length - y * y);
    const px = 94 + scale * x, py = 110 - scale * y;
    const end = 94 + scale * position;
    get('crank').setAttribute('d', 'M94 110L' + px + ' ' + py);
    for (const id of ['rod', 'rib']) {
      get(id).setAttribute('d', 'M' + px + ' ' + py + 'L' + end + ' 110');
    }
    get('pin').setAttribute('cx', px);
    get('pin').setAttribute('cy', py);
    get('joint').setAttribute('cx', end);
    get('slider').setAttribute('transform', 'translate(' + end + ' 110)');
    get('degrees').value = angle.value + '°';
    get('travel').value = decimal.format(position - (length - radius)) + ' mm';
  }
  angle.addEventListener('input', update);
  update();
  angle.closest('.controls').hidden = false;
})();
