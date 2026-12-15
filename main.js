const el=id=>document.getElementById(id);
function node(tag,text){
  const element=document.createElement(tag);
  element.textContent=text;
  return element;
}
function link(text,url){
  const a=node('a',text);
  a.href=url;
  if(url.startsWith('https://')){a.target='_blank';a.rel='noopener'}
  return a;
}
if(github)el('git').replaceChildren(link('GitHub ↗',github));
for(let i=0;i<13;i++){
  const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
  Object.entries({cx:200,cy:200,rx:184-i*7,ry:118-i*6,transform:'rotate('+(i*11)+' 200 200)'}).forEach(([k,v])=>ring.setAttribute(k,v));
  el('lines').append(ring);
}
function setTheme(dark){
  document.body.classList.toggle('dark',dark);
  el('theme').textContent=dark?'Светлая тема':'Тёмная тема';
}
let saved;
try{saved=localStorage.getItem('atlas-theme')}catch{}
setTheme(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
el('theme').onclick=()=>{
  const dark=!document.body.classList.contains('dark');
  setTheme(dark);
  try{localStorage.setItem('atlas-theme',dark?'dark':'light')}catch{}
};
function details(p){
  el('heading').textContent=p.title;
  el('info').replaceChildren(node('strong','Чему я научился'),node('p',p.learned),node('strong','Доработки с ИИ'),node('p',p.change));
  if(p.run)el('info').append(node('strong','Запуск'),node('p',p.run));
  el('detail').showModal();
}
function draw(filter){
  el('grid').replaceChildren();
  projects.forEach((p,i)=>{
    if(filter!=='Все'&&!p.tech.includes(filter))return;
    const card=document.createElement('article');
    if(p.image){
      const img=document.createElement('img');
      img.alt='Интерфейс проекта «'+p.title+'»';
      img.src=p.image;
      card.append(img);
    }else{
      const blank=document.createElement('div');
      blank.className='empty';
      blank.append(node('b','Место для снимка №1'));
      card.append(blank);
    }
    const label=node('div',String(i+1).padStart(2,'0')+' / '+p.tech.join(' · '));
    label.className='tag';
    const button=node('button','Подробнее');
    button.onclick=()=>details(p);
    card.append(label,node('h3',p.title),node('p',p.text),button);
    const actions = document.createElement('div');
    actions.className = 'project-links';
    if (p.demo) actions.append(link('Открыть проект ↗', p.demo));
    if (p.repository) actions.append(link('Код на GitHub ↗', p.repository));
    if (p.url) {
      const label = p.url.endsWith('.zip') ? 'Скачать код и инструкцию ↓' : 'Локальная версия →';
      actions.append(link(label, p.url));
    }
    card.append(actions);
    el('grid').append(card);
  });
  for(const b of el('filters').children)b.setAttribute('aria-pressed',b.textContent===filter);
}
for(const name of ['Все',...new Set(projects.flatMap(p=>p.tech))]){
  const button=node('button',name);
  button.onclick=()=>draw(name);
  el('filters').append(button);
}
el('range').textContent='01–'+String(projects.length).padStart(2,'0');
draw('Все');