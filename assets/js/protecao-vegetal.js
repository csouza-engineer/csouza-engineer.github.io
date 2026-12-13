(() => {
  const get = id => document.getElementById(id);
  const spread = get('spread');
  const fmt = new Intl.NumberFormat('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
  // Desvios em quartos da amplitude, com soma nula.
  const pattern = [-4,-1,2,4,1,-2,-3,0,3];
  function render() {
    const delta = spread.valueAsNumber;
    const volumes = pattern.map(n=>100+n*delta/4);
    const total = volumes.reduce((sum,v)=>sum+v,0);
    const mean = total/volumes.length;
    const sd = Math.sqrt(volumes.reduce((sum,v)=>sum+(v-mean)**2,0)/(volumes.length-1));
    get('bars').innerHTML = volumes.map((v,i)=>
      '<g transform="translate('+(25+i*50)+' 0)">'+
      '<rect x="-18" y="24" width="36" height="192" rx="5" fill="#244b5a"/>'+
      '<rect x="-18" y="'+(216-v)+'" width="36" height="'+v+'" rx="4" fill="#8cddc6"/>'+
      '<text y="237">'+(i+1)+'</text></g>'
    ).join('');
    get('values').innerHTML=volumes.map((v,i)=>'<text x="'+(25+i*50)+'" y="'+(209-v)+'">'+v+'</text>').join('');
    get('chart-data').textContent = 'Volumes em mL, na ordem dos coletores: '+volumes.join(', ');
    get('spread-value').value = delta+' mL';
    spread.setAttribute('aria-valuetext',delta+' mililitros');
    get('total').value = total+' mL';
    get('sd').value = fmt.format(sd)+' mL';
    get('cv').value = fmt.format(100*sd/mean)+'%';
  }
  get('invert').addEventListener('click',()=>{
    pattern.reverse();
    render();
  });
  spread.addEventListener('input',render);
  render();
  spread.closest('.controls').hidden=false;
})();
