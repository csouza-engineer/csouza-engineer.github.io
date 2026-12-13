(() => {
  const get = id => document.getElementById(id);
  const fmt = new Intl.NumberFormat('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const reference = (w,v) => w*v*0.085;
  function samples(offset) {
    const rows = [];
    for (let w=2+offset; w<=10; w++)
      for (let v=4+offset; v<=12; v++) rows.push([w,v,reference(w,v)]);
    return rows;
  }
  const train = samples(0), test = samples(0.5);
  const nodes = [20,64,108,152].map(y=>{
    const circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx',209);
    circle.setAttribute('cy',y);
    circle.setAttribute('r',13);
    get('hidden-layer').append(circle);
    const path = document.createElementNS(circle.namespaceURI,'path');
    path.setAttribute('d','M112 50L209 '+y+'L112 122M209 '+y+'L305 86');
    path.setAttribute('fill','none');
    get('edges').append(path);
    return circle;
  });
  let weights, bias, epochs;
  // Each row holds two input weights, a hidden bias and an output weight.
  function forward(w,v) {
    const x=(w-6)/4, y=(v-8)/4;
    const hidden=weights.map(([a,b,c])=>Math.tanh(a*x+b*y+c));
    const z=hidden.reduce((sum,h,i)=>sum+h*weights[i][3],bias);
    return {x,y,hidden,value:4+4*z};
  }
  function epoch() {
    const gradient=weights.map(()=>[0,0,0,0]);
    let db=0;
    for (const [w,v,target] of train) {
      const {x,y,hidden,value}=forward(w,v);
      const error=(value-target)/4;
      db+=error;
      hidden.forEach((h,i)=>{
        const delta=error*weights[i][3]*(1-h*h);
        gradient[i][0]+=delta*x;
        gradient[i][1]+=delta*y;
        gradient[i][2]+=delta;
        gradient[i][3]+=error*h;
      });
    }
    const step=0.15/train.length;
    bias-=step*db;
    weights.forEach((row,i)=>row.forEach((p,j)=>row[j]=p-step*gradient[i][j]));
    epochs++;
  }
  function render() {
    const w=get('width').valueAsNumber, v=get('speed').valueAsNumber;
    const {hidden,value}=forward(w,v);
    nodes.forEach((node,i)=>node.setAttribute('fill','hsl(165,55%,'+(53+36*hidden[i])+'%)'));
    get('w').value=w.toLocaleString('pt-BR')+' m';
    get('v').value=v.toLocaleString('pt-BR')+' km/h';
    get('prediction').value=fmt.format(value)+' ha/h';
    get('target').value=fmt.format(reference(w,v))+' ha/h';
    get('mae').value=fmt.format(test.reduce((sum,[a,b,t])=>sum+Math.abs(forward(a,b).value-t),0)/test.length)+' ha/h';
    get('epochs').value=epochs;
  }
  function reset() {
    weights=[[0.6,0.7,-0.4,0.25],[-0.5,0.3,0.5,0.15],[0.4,-0.6,0.3,0.2],[-0.5,-0.5,-0.2,0.05]];
    bias=0;
    epochs=0;
    for(const id of ['width','speed']) get(id).value=get(id).defaultValue;
    render();
  }
  get('train').addEventListener('click',()=>{
    for(let i=0;i<100;i++) epoch();
    render();
  });
  get('reset').addEventListener('click',reset);
  for(const id of ['width','speed']) get(id).addEventListener('input',render);
  reset();
  get('train').closest('.controls').hidden=false;
})();
