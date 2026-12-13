(() => {
  const get = id => document.getElementById(id);
  const fmt = new Intl.NumberFormat('pt-BR', {maximumFractionDigits:1});
  function update() {
    const force = get('load').valueAsNumber;
    const area = get('area').valueAsNumber / 100;
    const pressure = force/area;
    const f = force+' kN';
    const a = area.toFixed(2).replace('.',',')+' m²';
    const p = fmt.format(pressure)+' kPa';
    get('force').value = f;
    get('surface').value = a;
    get('area').setAttribute('aria-valuetext',a);
    get('load').setAttribute('aria-valuetext',f);
    get('pair').textContent = f+' · '+a;
    get('pressure').textContent = p;
    get('patch').setAttribute('transform','translate(330 93) scale('+Math.sqrt(area/0.6)+')');
    const change = (pressure/100-1)*100;
    get('comparison').value = p+' · '+(Math.abs(change)<0.001 ? 'igual à referência' :
      fmt.format(Math.abs(change))+'% '+(change>0?'acima':'abaixo')+' da referência');
  }
  for (const id of ['load','area']) get(id).addEventListener('input',update);
  get('reset').addEventListener('click',()=>{
    get('load').value = get('area').value = 30;
    update();
  });
  update();
  get('reset').closest('.controls').hidden = false;
})();
