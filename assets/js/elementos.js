(() => {
  const get = id => document.getElementById(id);
  const input = get('driver'), output = get('driven'), play = get('play');
  const fmt = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 2});
  let z1, z2, rpm, phase = 0, frame, last;
  // Perfil esquemático com flancos de evolvente e ângulo de pressão de 20°.
  function gear(group, z, scale, cx) {
    const r = z / 2, base = r * Math.cos(Math.PI / 9);
    const root = r - 1.25, start = Math.max(root, base);
    const inv = radius => {
      const a = Math.acos(base / radius);
      return Math.tan(a) - a;
    };
    const half = radius => Math.PI / (2*z) + inv(r) - inv(radius);
    const points = [];
    function point(radius, a) {
      points.push((radius*Math.cos(a)).toFixed(4) + ',' + (radius*Math.sin(a)).toFixed(4));
    }
    for (let k = 0; k < z; k++) {
      const a = k * 2 * Math.PI / z;
      point(root, a - half(start));
      for (let j=0; j<=6; j++) {
        const radius = start + j*(r+1-start)/6;
        point(radius, a - half(radius));
      }
      for (let j=6; j>=0; j--) {
        const radius = start + j*(r+1-start)/6;
        point(radius, a + half(radius));
      }
      point(root, a + half(start));
    }
    group.setAttribute('transform', 'translate('+cx+' 105) scale('+scale+')');
    group.innerHTML = '<g><polygon points="'+points.join(' ')+'"/>'+
      '<circle r="'+r+'" fill="none" stroke="#143b48" stroke-width=".18" stroke-dasharray=".45 .55"/>'+
      '<circle r="'+r*.69+'" fill="#092d3e"/><circle r="'+r*.41+'"/>'+
      '<circle r="'+r*.2+'" fill="#092d3e"/><circle cx="'+r*.77+'" r=".6" fill="#092d3e"/></g>';
  }
  function draw() {
    // Fase em passos dentais. Um dente da entrada coincide com um vão da saída.
    input.firstElementChild.setAttribute('transform','rotate('+phase*360/z1+')');
    output.firstElementChild.setAttribute('transform','rotate('+(180+(0.5-phase)*360/z2)+')');
  }
  function update() {
    const a = get('z1').valueAsNumber, b = get('z2').valueAsNumber;
    if (a !== z1 || b !== z2) {
      z1=a; z2=b; phase=0;
      const scale = 194/(Math.max(a,b)+2);
      gear(input,a,scale,220-b*scale/2);
      gear(output,b,scale,220+a*scale/2);
      draw();
    }
    rpm = get('rpm').valueAsNumber;
    get('teeth1').value = a;
    get('teeth2').value = b;
    get('speed').value = rpm;
    get('ratio').value = fmt.format(b/a);
    get('out').value = fmt.format(rpm*a/b)+' rpm';
  }
  function tick(time) {
    // Tempo desacelerado 120 vezes para observar o engrenamento.
    phase += Math.min(time-last, 80)*rpm*z1/(60000*120);
    last = time;
    draw();
    frame = requestAnimationFrame(tick);
  }
  play.addEventListener('click', () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = null;
      play.textContent = 'Iniciar animação';
    } else {
      last = performance.now();
      frame = requestAnimationFrame(tick);
      play.textContent = 'Pausar animação';
    }
  });
  for (const id of ['z1','z2','rpm']) get(id).addEventListener('input',update);
  function reveal() {
    if (location.hash === '#exercicio') get('exercicio').open = true;
  }
  window.addEventListener('hashchange', reveal);
  reveal();
  update();
  play.closest('.controls').hidden = false;
})();
