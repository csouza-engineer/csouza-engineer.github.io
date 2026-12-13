(() => {
  // Valores em décimos de t/ha para calcular diferenças sem erro de arredondamento.
  const data = [
    [26,27],[28,28],[31,34],[35,36],[38,39],[40,41],
    [25,24],[27,29],[32,35],[36,38],[40,40],[42,43],
    [29,28],[30,32],[33,34],[39,40],[41,31],[40,36],
    [31,33],[32,34],[36,37],[38,39],[37,32],[36,34],
    [30,34],[28,39],[34,36],[35,37],[36,36],[35,35]
  ];
  const get = id => document.getElementById(id);
  const modes = [...document.querySelectorAll('.periods button')];
  const name = i => 'ABCDE'[Math.floor(i/6)] + (i%6+1);
  const format = (v,signed=false) => (signed && v>0?'+':'')+(v/10).toFixed(1).replace('.',',');
  let mode=0, selected=0;
  function render() {
    const diff = mode===2;
    modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
    data.forEach(([a,b],i)=>{
      const v = [a,b,b-a][mode];
      const cell = cells[i];
      cell.textContent = format(v,diff);
      cell.setAttribute('aria-label',name(i)+', '+cell.textContent+' t/ha');
      cell.setAttribute('aria-pressed',i===selected);
      cell.className = diff ? (v<0?'low':v===0?'mid':'high') : (v<30?'low':v<37?'mid':'high');
    });
    const [a,b] = data[selected];
    get('summary').textContent = name(selected)+' · '+format(a)+' → '+format(b)+' t/ha · Variação '+format(b-a,true)+' t/ha';
    const labels = diff ? ['Queda','Estável','Ganho'] : ['< 3,0','3,0 a 3,6','≥ 3,7'];
    [...get('legend').children].forEach((el,i)=>el.textContent=labels[i]);
  }
  const field = get('field');
  const axis = text => {
    const label = document.createElement('span');
    label.textContent = text;
    field.append(label);
  };
  ['',1,2,3,4,5,6].forEach(axis);
  const cells = data.map((pair,i)=>{
    if (i%6===0) axis(name(i)[0]);
    const cell = document.createElement('button');
    cell.type='button';
    cell.addEventListener('click',()=>{selected=i;render()});
    field.append(cell);
    return cell;
  });
  modes.forEach((b,i)=>b.addEventListener('click',()=>{mode=i;render()}));
  const csv = ['Parcela;Safra 1 (t/ha);Safra 2 (t/ha);Diferenca (t/ha)',...data.map(([a,b],i)=>[name(i),format(a),format(b),format(b-a)].join(';'))];
  get('csv').href='data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+csv.join('\r\n'));
  render();
  get('viewer').hidden=false;
  get('csv').hidden=false;
})();
