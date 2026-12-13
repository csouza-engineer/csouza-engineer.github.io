(() => {
  const get = id => document.getElementById(id);
  const reach = get('reach'), shift = get('shift');
  // A escala do desenho é de 0,4 unidade SVG por milímetro.
  const scale = 0.4;
  function update() {
    const offset = shift.valueAsNumber, limit = reach.valueAsNumber;
    const x = 120 + offset * scale, r = limit * scale;
    get('seat').setAttribute('transform', 'translate(' + offset * scale + ' 0)');
    get('origin').setAttribute('x',x);
    get('shoulder').setAttribute('cx',x);
    get('arc').setAttribute('d', 'M'+x+' 190v-'+r+'a'+r+' '+r+' 0 0 1 0 '+(2*r)+'Z');
    get('rays').setAttribute('d','M310 105L'+x+' 190L280 255');
    get('length').value = limit+' mm';
    get('offset').value = offset === 0 ? '0 mm' : Math.abs(offset)+' mm '+(offset>0?'à frente':'atrás');
    shift.setAttribute('aria-valuetext',get('offset').value);
    reach.setAttribute('aria-valuetext',get('length').value);
    for (const [target, result, px, py] of [['wheel','v',310,105],['lever','a',280,255]]) {
      const distance = Math.hypot(px-x,py-190)/scale;
      const inside = distance <= limit;
      get(target).setAttribute('fill',inside ? '#93e8ce' : '#ffbc77');
      get(result).value = Math.round(distance)+' mm · '+(inside?'dentro do alcance':'fora do alcance');
    }
  }
  for (const control of [reach,shift]) control.addEventListener('input',update);
  get('reset-seat').addEventListener('click',()=>{
    reach.value = reach.defaultValue;
    shift.value = shift.defaultValue;
    update();
  });
  update();
  reach.closest('.controls').hidden = false;
})();
