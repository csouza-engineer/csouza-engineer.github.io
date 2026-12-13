(() => {
  const get = id => document.getElementById(id);
  const money = new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL',maximumFractionDigits:0});
  const point = ([x,y]) => (50+3*x)+','+(265-2.2*y);
  function update() {
    const h = get('hours').valueAsNumber, margin = get('margin').valueAsNumber;
    // x + y <= 100, x + 2y <= h, x e y não negativos.
    const vertices = [[0,0],[Math.min(h,100),0]];
    if (h>100 && h<200) vertices.push([200-h,h-100]);
    vertices.push([0,Math.min(h/2,100)]);
    const score = ([x,y]) => 1000*x+margin*y;
    const best = Math.max(...vertices.map(score));
    const solutions = vertices.filter(v=>score(v)===best);
    const [first,second=first] = solutions;
    get('area').setAttribute('points',vertices.map(point).join(' '));
    get('hours-line').setAttribute('points',[[0,h/2],[h,0]].map(point).join(' '));
    get('profit').setAttribute('points',[[0,best/margin],[best/1000,0]].map(point).join(' '));
    get('optimum').setAttribute('points',solutions.map(point).join(' '));
    [first,second].forEach((v,i)=>{
      const [x,y] = point(v).split(',');
      get('dot'+i).setAttribute('cx',x);
      get('dot'+i).setAttribute('cy',y);
    });
    get('hours-value').value=h+' h';
    get('margin-value').value=money.format(margin)+'/ha';
    get('hours').setAttribute('aria-valuetext',h+' horas');
    get('margin').setAttribute('aria-valuetext',margin+' reais por hectare');
    const allocation = ([x,y]) => x+' ha de soja e '+y+' ha de milho';
    get('answer').textContent = solutions.length===1 ? allocation(first) :
      'Ótimos múltiplos. Qualquer ponto do segmento entre '+allocation(first)+' e '+allocation(second)+'.';
    get('total').textContent = 'Margem máxima de '+money.format(best);
  }
  for (const id of ['hours','margin']) get(id).addEventListener('input',update);
  get('restart').addEventListener('click',()=>{
    for (const id of ['hours','margin']) get(id).value=get(id).defaultValue;
    update();
  });
  update();
  get('model').hidden=false;
  const decimal = new Intl.NumberFormat('pt-BR', {maximumFractionDigits:2});
  function updateQuadratic() {
    const k = get('cost').valueAsNumber;
    const y = k === 0 ? 40 : Math.min(40,250/k);
    const gain = 500*y-k*y*y;
    get('k').value = decimal.format(k);
    // A coordenada horizontal é linear em y. O controle de Bézier segue a tangente inicial.
    get('curve').setAttribute('d','M48 200 Q218 120 388 '+(40+12.8*k));
    get('peak').setAttribute('cx',48+8.5*y);
    get('peak').setAttribute('cy',200-0.008*gain);
    get('allocation').value = decimal.format(y)+' ha de milho e '+decimal.format(100-y)+
      ' ha de soja · Margem máxima de '+money.format(100000+gain);
  }
  get('cost').addEventListener('input',updateQuadratic);
  updateQuadratic();
  get('quadratic').hidden=false;
})();
