'use strict';
const year = 2027;
const key = 'work-calendar:v1';
const months = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const types = {OF:'Oficina',VA:'Vacaciones',DO:'Días off',CU:'Cumpleaños',PR:'Día del programador',LI:'Licencia'};
const quotas = {DO:12,CU:1,PR:1};
const labels = {OF:'ofi',DO:'off',VA:'vac',CU:'cum',PR:'prog',LI:'lic',holiday:'fer'};
const holidays = {'01-01':'Año Nuevo','02-08':'Carnaval','02-09':'Carnaval','03-24':'Memoria, Verdad y Justicia','03-25':'Jueves Santo','03-26':'Viernes Santo','04-02':'Malvinas','05-01':'Día del Trabajador','05-25':'Revolución de Mayo','06-20':'Manuel Belgrano','06-21':'Martín Miguel de Güemes (trasladado)','07-09':'Independencia','08-16':'José de San Martín (trasladado)','10-11':'Diversidad Cultural (trasladado)','11-20':'Soberanía Nacional (traslado pendiente)','12-08':'Inmaculada Concepción','12-25':'Navidad'};
const $ = id => document.getElementById(id);
const has = (obj,k) => Object.prototype.hasOwnProperty.call(obj,k);
const dateKey = (m,d) => year+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
let state = {version:1,year,years:{}};
let days = {}, selected = 'OF';
try {
  const saved = JSON.parse(localStorage.getItem(key) || 'null');
  if (saved && saved.version === 1 && saved.years && typeof saved.years === 'object') {
    state = saved;
    const previous = state.years[year];
    if (previous && previous.days) for (const [date,code] of Object.entries(previous.days)) if (has(types,code)) days[date]=code;
  }
} catch (err) { console.warn('Almacenamiento no disponible', err); }
function save() {
  state.year=year;
  state.years[year]={...(state.years[year]||{}),days};
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch (err) { console.warn('No se pudo guardar', err); }
}
function el(tag,cls,txt) {
  const n=document.createElement(tag);
  if(cls)n.className=cls;
  if(txt!==undefined)n.textContent=String(txt);
  return n;
}
function toolbar() {
  const bar=$('tools');bar.replaceChildren();
  for(const [code,name] of [...Object.entries(types),['','Borrar']]){
    const b=el('button','badge tool '+code,name);b.type='button';
    b.setAttribute('aria-pressed',String(code===selected));
    b.onclick=()=>{selected=code;toolbar()};bar.append(b);
  }
  bar.append(el('span','badge tool holiday','Feriado'));
}
function render() {
  const cal=$('calendar'), summary=$('summary'), attendance=$('attendance');
  cal.replaceChildren();summary.replaceChildren();attendance.replaceChildren();
  const totals={work:0,eligible:0,target:0,holiday:0,OF:0,VA:0,DO:0,CU:0,PR:0,LI:0};
  function addRow(name,work,office,target,eligible){
    const tr=el('tr');
    const pct=eligible?Math.round(office/eligible*100):0;
    for(const v of [name,work,office+'/'+target,pct+'%'])tr.append(el('td','',v));
    if(office>=target&&target>0)tr.lastChild.classList.add('good');
    attendance.append(tr);
  }
  for(let m=0;m<12;m++){
    const card=el('section','month');card.append(el('h2','',months[m]));
    const grid=el('div','days');
    for(const label of ['D','L','M','X','J','V','S'])grid.append(el('span','weekday',label));
    const first=new Date(year,m,1).getDay(), count=new Date(year,m+1,0).getDate();
    let work=0,office=0,leave=0;
    for(let i=0;i<42;i++){
      const d=i-first+1;
      if(d<1||d>count){grid.append(el('span'));continue;}
      const date=dateKey(m,d),holiday=holidays[date.slice(5)],weekend=i%7===0||i%7===6,code=days[date];
      const b=el('button','day '+(weekend?'weekend':''));
      b.append(el('span','day-number',d));
      b.type='button';b.dataset.date=date;b.disabled=Boolean(holiday||weekend);
      b.title=holiday||(weekend?'Fin de semana':types[code]||'Sin asignar');
      b.setAttribute('aria-label',d+' de '+months[m]+': '+b.title);
      if(holiday){totals.holiday++;b.append(el('span','badge marker holiday',labels.holiday));}
      else if(!weekend){
        work++;if(has(types,code)){totals[code]++;b.append(el('span','badge marker '+code,labels[code]));if(code==='OF')office++;else leave++;}
        b.onclick=()=>{if(!selected||days[date]===selected)delete days[date];else days[date]=selected;save();render();const next=cal.querySelector('[data-date="'+date+'"]');if(next)next.focus();};
      }
      grid.append(b);
    }
    card.append(grid);cal.append(card);
    const eligible=work-leave,target=Math.ceil(eligible*40/100);
    totals.work+=work;totals.eligible+=eligible;totals.target+=target;
    addRow(months[m].slice(0,3),eligible,office,target,eligible);
  }
  addRow('Total',totals.eligible,totals.OF,totals.target,totals.eligible);
  function stat(name,value,code){
    const row=el('div','stat'),label=el('span','badge '+code,name);
    row.append(label,el('strong','',value));summary.append(row);
  }
  for(const [code,name] of Object.entries(types))stat(name,has(quotas,code)?totals[code]+' / '+quotas[code]:totals[code],code);
}
toolbar();render();
