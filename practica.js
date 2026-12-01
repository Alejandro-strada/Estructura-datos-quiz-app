const topics = [
  ['Recursión y algoritmos','Complejidad, búsqueda y ordenamiento','ƒ','#e8efde','#48643b'],
  ['Apuntadores y listas','Memoria dinámica y listas enlazadas','&','#e2ecf5','#395c7b'],
  ['Pilas y filas','Operaciones, expresiones y variantes','≡','#f6e8d7','#916038'],
  ['Árboles','Recorridos, BST, AVL, árboles B y tries','⑂','#e8e5f1','#695481'],
  ['Heaps y grafos','Prioridades, recorridos y conectividad','⋈','#dceee8','#366a60'],
  ['Temas complementarios','Tablas de dispersión y tipos de datos abstractos','{}','#efe9db','#736340']
];
const byId = id => document.getElementById(id);
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catalog = byId('temas');
catalog.className = 'grid';
topics.forEach(([name,desc,icon,bg,fg], i) => {
  const items = preguntas.filter(q => q.topic === i+1);
  const btn = document.createElement('button');
  btn.className = 'topic';
  btn.innerHTML = '<span aria-hidden="true" class="icon" style="--bg:'+bg+';--fg:'+fg+'">'+escapeText(icon)+'</span><span class="topicText"><span class="num">'+(i===5?'AMPLIACIÓN':'TEMA 0'+(i+1))+' · '+items.length+' PREGUNTAS</span><strong>'+name+'</strong><small>'+desc+'</small></span><span class="arrow" aria-hidden="true">↗</span>';
  byId('modo').add(new Option(name, i+1));
  btn.onclick = () => {
    byId('modo').value = i+1;
    configure();
    byId('cantidad').focus();
    byId('cantidad').select();
  };
  catalog.append(btn);
});
function shuffle(items) {
  const out = [...items];
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [out[i],out[j]]=[out[j],out[i]];
  }
  return out;
}
const mode = byId('modo');
const count = byId('cantidad');
let pool = [];
let prepared = [];
function configure(){
  const topic = Number(mode.value);
  pool = preguntas.filter(q => topic ? q.topic === topic : q.topic <= 5);
  count.max = pool.length;
  count.value = Math.min(count.valueAsNumber || 10, pool.length);
  byId('limite').textContent = '(1–' + pool.length + ')';
  prepared = [];
  prepare();
}
function prepare(){
  if (!count.validity.valid) {
    byId('aviso').textContent = 'Elige un número entero entre 1 y ' + pool.length + '.';
    return;
  }
  const previous = new Set(prepared);
  const groups = topics.map((_, i) => shuffle(pool.filter(q => q.topic === i+1)));
  const next = [];
  const totals = groups.map(() => 0);
  // Reparte por rondas. Dentro de cada tema usa primero preguntas distintas.
  groups.forEach(group => group.sort((a,b) => Number(previous.has(a)) - Number(previous.has(b))));
  while (next.length < count.valueAsNumber) {
    const available = shuffle(groups.map((_,i) => i).filter(i => groups[i].length));
    available.sort((a,b) => totals[a] - totals[b] ||
      Number(previous.has(groups[a][0])) - Number(previous.has(groups[b][0])));
    const i = available[0];
    next.push(groups[i].shift());
    totals[i]++;
  }
  const mixed = shuffle(next);
  if (mixed.length > 1 && mixed.every((q,i) => q === prepared[i])) mixed.push(mixed.shift());
  prepared = mixed;
  byId('aviso').textContent = 'Primera pregunta · ' + (mixed[0].title === 'Pregunta de examen' ? mixed[0].q : mixed[0].title + ' · ' + mixed[0].q);
}
mode.onchange = configure;
count.oninput = prepare;
byId('revolver').onclick = () => {
  if (!count.reportValidity()) return;
  prepare();
  byId('aviso').textContent = 'Preguntas revueltas. ' + byId('aviso').textContent;
};
byId('config').onsubmit = event => {
  event.preventDefault();
  start(prepared, mode.value === '0' ? 'Práctica mixta' : topics[Number(mode.value)-1][0], byId('mixto'));
};
configure();
let set=[], answers=[], label='', launcher;
const panel=byId('panel');
function start(items,title,button){
  set=items; answers=[]; label=title; launcher=button;
  byId('inicio').hidden=true; byId('sesion').hidden=false;
  question();
}
byId('volver').onclick=()=>{
  byId('sesion').hidden=true; byId('inicio').hidden=false; launcher.focus();
};
function question(){
  const idx=answers.length, q=set[idx];
  panel.innerHTML='<article class="sheet"><div class="meta"><span>'+escapeText(label)+'</span><span>'+(idx+1)+' / '+set.length+'</span></div><progress aria-label="Preguntas contestadas" value="'+idx+'" max="'+set.length+'"></progress><h2 tabindex="-1">'+escapeText(q.title)+'</h2><p>'+escapeText(q.context)+'</p>'+
  (q.imagen ? '<figure class="diagrama"><img src="diagramas/'+escapeText(q.imagen.archivo)+'.svg" alt="'+escapeText(q.imagen.alt)+'"><figcaption>'+escapeText(q.imagen.pie)+'</figcaption></figure>' : '')+(q.code?'<pre>'+escapeText(q.code)+'</pre>':'')+
  (/\b(Nodo|Arbol|D)\b/.test(q.code)?'<details><summary>Definiciones de nodos</summary><pre>struct Nodo { int valor; Nodo* sig; };\nstruct D { int valor; D* ant; D* sig; };\nstruct Arbol { int v; Arbol* izq; Arbol* der; };</pre></details>':'')+
  '<h3>'+escapeText(q.q)+'</h3><div id="choices"></div><div id="feedback" role="status"></div></article>';
  q.opts.forEach((opt,i)=>{
    const b=document.createElement('button'); b.className='choice';
    b.innerHTML='<b>'+String.fromCharCode(65+i)+'</b><span>'+escapeText(opt)+'</span>';
    b.onclick=()=>grade(q,i); byId('choices').appendChild(b);
  });
  panel.querySelector('h2').focus({preventScroll:true}); window.scrollTo(0,0);
}
function grade(q,i){
  answers.push(i);
  panel.querySelectorAll('.choice').forEach((b,j)=>{
    b.disabled=true;
    if(j===q.a)b.classList.add('good'); else if(j===i)b.classList.add('bad');
  });
  const fb=byId('feedback');
  fb.innerHTML='<div class="feedback"><strong>'+(i===q.a?'¡Correcto!':'Respuesta correcta · '+String.fromCharCode(65+q.a))+'</strong><p>'+escapeText(q.why)+'</p></div>';
  panel.querySelector('progress').value=answers.length;
  const next=document.createElement('button');next.className='primary';next.textContent=answers.length===set.length?'Ver resultado':'Siguiente pregunta →';
  fb.after(next);next.onclick=answers.length===set.length?result:question;next.focus({preventScroll:true});
}
function result(){
  const missed=set.filter((q,i)=>answers[i]!==q.a);
  panel.innerHTML='<article class="sheet"><span class="meta">'+escapeText(label)+'</span><h2 tabindex="-1">Resultado de la práctica</h2><div class="result">'+(set.length-missed.length)+' / '+set.length+'</div><p>Respuestas correctas</p><div class="feedback">'+(missed.length?'Vuelve a practicar las preguntas que fallaste.':'¡Contestaste correctamente todas las preguntas!')+'</div><button class="primary" id="repetir">'+(missed.length?'Repasar errores':'Repetir práctica')+'</button></article>';
  byId('repetir').onclick=()=>start(shuffle(missed.length?missed:set),missed.length?'Repaso de errores':label,launcher);
  panel.querySelector('h2').focus();window.scrollTo(0,0);
}
function drawTree(){
  const ctx=byId('tree').getContext('2d');
  const nodes=[[195,34,42],[107,110,18],[283,110,64],[58,190,9],[151,190,27],[240,190,51],[332,190,78]];
  ctx.scale(2,2);ctx.lineWidth=2;
  nodes.slice(1).forEach(([x,y],i)=>{
    const [px,py]=nodes[Math.floor(i/2)];
    ctx.strokeStyle='#82b8a9';ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();
  });
  nodes.forEach(([x,y,n],i)=>{
    const r=i===0?27:22;
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=i===0?'#baf2cb':'#213e54';ctx.fill();
    ctx.strokeStyle=i===0?'#baf2cb':'#94b7b6';ctx.stroke();
    ctx.fillStyle=i===0?'#193e3a':'#ecf5f4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 18px Menlo, monospace';ctx.fillText(n,x,y+1);
  });
}
drawTree();
