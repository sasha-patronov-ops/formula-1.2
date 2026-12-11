(function(){
'use strict';
var PRODUCTS=[
 {id:'avocado',cat:'fruit',name:'Авокадо Хасс',farm:'ферма «Солнечный склон» · Сочи',note:'Омега-9 для сердца и кожи',kcal:160,vit:{a:2,c:10,k:21,f:13},price:149,unit:'шт · ~200 г',badge:'Хит',sym:'avocado',tint:'#e7f3c4'},
 {id:'apple',cat:'fruit',name:'Яблоко Гренни',farm:'сад «Ясная поляна» · Тула',note:'Хруст, пектин и ноль воска',kcal:52,vit:{a:4,c:8,k:3,f:9},price:129,unit:'за 1 кг',badge:null,sym:'apple',tint:'#e2f5c8'},
 {id:'banana',cat:'fruit',name:'Бананы Эквадор',farm:'плантация «Рио-Верде»',note:'Калий и энергия до тренировки',kcal:89,vit:{a:1,c:15,k:1,f:12},price:119,unit:'за 1 кг',badge:null,sym:'banana',tint:'#fdf3cd'},
 {id:'kiwi',cat:'fruit',name:'Киви СунГолд',farm:'«Зелёный дол» · Абхазия',note:'Витамина C больше, чем в лимоне',kcal:61,vit:{a:2,c:110,k:8,f:10},price:199,unit:'уп · 4 шт',badge:'−15%',sym:'kiwi',tint:'#e9f5c0'},
 {id:'carrot',cat:'veg',name:'Морковь Нантская',farm:'«Грядка №7» · Подмосковье',note:'Бета-каротин для зрения',kcal:41,vit:{a:120,c:6,k:4,f:12},price:69,unit:'за 1 кг',badge:null,sym:'carrot',tint:'#ffedd8'},
 {id:'tomato',cat:'veg',name:'Розовые томаты',farm:'«Теплица Юг» · Краснодар',note:'Ликопин — антиоксидант лета',kcal:20,vit:{a:12,c:22,k:3,f:6},price:249,unit:'за 1 кг',badge:'Сезон',sym:'tomato',tint:'#ffe4dc'},
 {id:'broccoli',cat:'veg',name:'Брокколи Калабрезе',farm:'«Зелёный дол» · Абхазия',note:'Витамин K и сульфорафан',kcal:34,vit:{a:6,c:89,k:110,f:14},price:179,unit:'шт · ~350 г',badge:'Хит',sym:'broccoli',tint:'#dff0d2'},
 {id:'cucumber',cat:'veg',name:'Огурцы грунтовые',farm:'«Грядка №7» · Подмосковье',note:'95% воды и свежий хруст',kcal:15,vit:{a:2,c:5,k:16,f:3},price:139,unit:'за 1 кг',badge:null,sym:'cucumber',tint:'#ddf2d9'},
 {id:'spinach',cat:'green',name:'Шпинат Матадор',farm:'«Лист и корень» · Калуга',note:'Железо и фолаты для крови',kcal:23,vit:{a:94,c:47,k:120,f:14},price:99,unit:'пучок · 150 г',badge:'Новинка',sym:'spinach',tint:'#d9efcf'},
 {id:'basil',cat:'green',name:'Базилик генуэзский',farm:'«Пряный сад» · Дагестан',note:'Эфирные масла и аромат песто',kcal:23,vit:{a:26,c:30,k:115,f:8},price:119,unit:'пучок · 60 г',badge:null,sym:'basil',tint:'#e3ecd9'},
 {id:'mint',cat:'green',name:'Мята кудрявая',farm:'«Пряный сад» · Дагестан',note:'Ментол для лёгкого дыхания',kcal:44,vit:{a:16,c:53,k:20,f:16},price:79,unit:'пучок · 50 г',badge:null,sym:'mint',tint:'#d9f5e6'},
 {id:'rucola',cat:'green',name:'Руккола дикая',farm:'«Лист и корень» · Калуга',note:'Горчинка, кальций и фолаты',kcal:25,vit:{a:24,c:25,k:108,f:8},price:129,unit:'уп · 100 г',badge:'Сезон',sym:'rucola',tint:'#e6f0d0'},
 {id:'strawberry',cat:'berry',name:'Клубника Азия',farm:'«Ягодный берег» · Воронеж',note:'Дневная норма C в одной горсти',kcal:33,vit:{a:1,c:98,k:4,f:13},price:349,unit:'кор · 250 г',badge:'Хит',sym:'strawberry',tint:'#ffe0e8'},
 {id:'blueberry',cat:'berry',name:'Голубика Блюкроп',farm:'«Ягодный берег» · Воронеж',note:'Антоцианы для памяти',kcal:57,vit:{a:3,c:16,k:24,f:12},price:399,unit:'кор · 125 г',badge:'Новинка',sym:'blueberry',tint:'#e2e6fb'},
 {id:'raspberry',cat:'berry',name:'Малина Геракл',farm:'«Малинник» · Брянск',note:'Эллаговая кислота и клетчатка',kcal:52,vit:{a:2,c:44,k:8,f:26},price:329,unit:'кор · 125 г',badge:null,sym:'raspberry',tint:'#ffdfe9'},
 {id:'currant',cat:'berry',name:'Смородина красная',farm:'«Малинник» · Брянск',note:'C-бомба для иммунитета',kcal:43,vit:{a:4,c:130,k:12,f:14},price:259,unit:'кор · 200 г',badge:'−15%',sym:'currant',tint:'#ffe3e0'}
];
var PMAP={};PRODUCTS.forEach(function(p){PMAP[p.id]=p;});
var BADGE={'Хит':'hit','Новинка':'new','−15%':'sale','Сезон':'season'};
var state={tab:'fruit',query:'',sort:'pop',items:{},sign:true};
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var canAnimate='animate' in Element.prototype;
function $(s){return document.querySelector(s);}
function $$(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
function fmt(n){return n.toLocaleString('ru-RU');}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function smoothTo(el){
  if(reduced||!('scrollBehavior' in document.documentElement.style)){el.scrollIntoView();return;}
  el.scrollIntoView({behavior:'smooth',block:'start'});
}

try{
  var saved=JSON.parse(localStorage.getItem('fz.items.v1')||'[]');
  saved.forEach(function(pair){if(PMAP[pair[0]]&&pair[1]>0)state.items[pair[0]]=Math.min(9,pair[1]|0);});
  state.sign=localStorage.getItem('fz.sign.v1')!=='0';
}catch(e){}
function persist(){try{
  var arr=[];for(var id in state.items)arr.push([id,state.items[id]]);
  localStorage.setItem('fz.items.v1',JSON.stringify(arr));
  localStorage.setItem('fz.sign.v1',state.sign?'1':'0');
}catch(e){}}

var toastsEl=$('#toasts');
var TSTYLE={success:['#2f9e57','#d9f5e2','i-check'],info:['#2f9e8f','#d9f2ef','i-leaf'],warn:['#e09a10','#fff1d6','i-alert'],danger:['#e5484d','#ffe3e4','i-alert']};
function toast(msg,type,action){
  type=type||'success';
  while(toastsEl.children.length>=3){var f=toastsEl.firstElementChild;clearTimeout(f._t);f.remove();}
  var st=TSTYLE[type]||TSTYLE.success,life=action?6500:4600;
  var el=document.createElement('div');
  el.className='toast';el.style.setProperty('--tc',st[0]);el.style.setProperty('--tbg',st[1]);el.style.setProperty('--life',life+'ms');
  el.innerHTML='<span class="toast-ic"><svg class="ic"><use href="#'+st[2]+'"/></svg></span><p>'+esc(msg)+'</p>'+
    (action?'<button class="toast-act" type="button">'+esc(action.label)+'</button>':'')+
    '<button class="toast-x" type="button" aria-label="Закрыть уведомление"><svg class="ic"><use href="#i-x"/></svg></button>';
  toastsEl.appendChild(el);
  function kill(){clearTimeout(el._t);el.classList.add('out');setTimeout(function(){el.remove();},320);}
  el.querySelector('.toast-x').addEventListener('click',kill);
  if(action)el.querySelector('.toast-act').addEventListener('click',function(){action.fn();kill();});
  el._t=setTimeout(kill,life);
}

var grid=$('#grid'),tabsEl=$('#tabs'),tabInd=$('#tabInd'),searchInput=$('#searchInput'),sortSelect=$('#sortSelect');
function stepperHtml(id,qty,name){
  return '<span class="stepper"><button class="qbtn" type="button" data-dec="'+id+'" aria-label="Убавить '+esc(name)+'"><svg class="ic"><use href="#i-minus"/></svg></button><b>'+qty+'</b><button class="qbtn" type="button" data-inc="'+id+'" aria-label="Добавить '+esc(name)+'"><svg class="ic"><use href="#i-plus"/></svg></button></span>';
}
function ctaHtml(p){
  var q=state.items[p.id]||0;
  return q?stepperHtml(p.id,q,p.name):'<button class="add-btn" type="button" data-add="'+p.id+'"><svg class="ic"><use href="#i-plus"/></svg>В формулу</button>';
}
function cardHtml(p,i){
  return '<article class="card" data-card="'+p.id+'" style="--ci:'+i+'">'+
   '<div class="card-media" style="--tint:'+p.tint+'">'+
     (p.badge?'<span class="badge b-'+BADGE[p.badge]+'">'+p.badge+'</span>':'')+
     '<svg class="card-art" role="img" aria-label="'+esc(p.name)+'"><use href="#p-'+p.sym+'"/></svg></div>'+
   '<div class="card-body"><h3>'+p.name+'</h3><p class="farm">'+p.farm+'</p><p class="note">'+p.note+'</p>'+
   '<div class="chips"><span class="chip chip-kcal"><svg class="ic"><use href="#i-flame"/></svg>'+p.kcal+' ккал</span><span class="chip chip-c">C · '+p.vit.c+'%</span></div>'+
   '<div class="card-foot"><div class="price">'+p.price+' ₽<small>'+p.unit+'</small></div><div class="card-cta">'+ctaHtml(p)+'</div></div></div></article>';
}
function renderGrid(anim){
  var q=state.query.trim().toLowerCase();
  var list=PRODUCTS.filter(function(p){return p.cat===state.tab;});
  if(q)list=list.filter(function(p){return (p.name+' '+p.note+' '+p.farm).toLowerCase().indexOf(q)>-1;});
  if(state.sort==='priceAsc')list=list.slice().sort(function(a,b){return a.price-b.price;});
  else if(state.sort==='priceDesc')list=list.slice().sort(function(a,b){return b.price-a.price;});
  else if(state.sort==='vitC')list=list.slice().sort(function(a,b){return b.vit.c-a.vit.c;});
  grid.innerHTML=list.length?list.map(cardHtml).join(''):
    '<div class="empty-state"><svg class="ic"><use href="#i-search"/></svg><p>По запросу «'+esc(state.query)+'» ничего не нашлось. Попробуйте «морковь» или сбросьте фильтры.</p><button class="btn btn-ghost" type="button" data-reset>Сбросить фильтры</button></div>';
  if(anim&&!reduced){grid.classList.remove('swap');void grid.offsetWidth;grid.classList.add('swap');}
}
function syncCardCta(id){
  var el=grid.querySelector('[data-card="'+id+'"] .card-cta');
  if(el)el.innerHTML=ctaHtml(PMAP[id]);
}
function syncAllCtas(){$$('#grid [data-card]').forEach(function(c){syncCardCta(c.getAttribute('data-card'));});}
function activeTabBtn(){return tabsEl.querySelector('[aria-selected="true"]');}
function moveIndicator(btn){
  btn=btn||activeTabBtn();if(!btn)return;
  tabInd.style.width=btn.offsetWidth+'px';
  tabInd.style.height=btn.offsetHeight+'px';
  tabInd.style.transform='translate('+btn.offsetLeft+'px,'+btn.offsetTop+'px)';
}
function centerTab(btn){
  var target=Math.max(0,btn.offsetLeft-(tabsEl.clientWidth-btn.offsetWidth)/2);
  if(reduced||typeof tabsEl.scrollTo!=='function'){tabsEl.scrollLeft=target;return;}
  tabsEl.scrollTo({left:target,behavior:'smooth'});
}
function setTab(cat){
  if(state.tab===cat)return;
  state.tab=cat;
  $$('#tabs .tab').forEach(function(b){
    var on=b.getAttribute('data-tab')===cat;
    b.setAttribute('aria-selected',on?'true':'false');
    b.tabIndex=on?0:-1;
  });
  grid.setAttribute('aria-labelledby','tab-'+cat);
  var btn=activeTabBtn();
  moveIndicator(btn);centerTab(btn);renderGrid(true);
}
tabsEl.addEventListener('click',function(e){var b=e.target.closest('.tab');if(b)setTab(b.getAttribute('data-tab'));});
tabsEl.addEventListener('keydown',function(e){
  if(['ArrowLeft','ArrowRight','Home','End'].indexOf(e.key)<0)return;
  e.preventDefault();
  var btns=$$('#tabs .tab'),i=btns.indexOf(activeTabBtn());
  if(e.key==='ArrowRight')i=(i+1)%btns.length;
  else if(e.key==='ArrowLeft')i=(i-1+btns.length)%btns.length;
  else if(e.key==='Home')i=0;else i=btns.length-1;
  btns[i].focus();setTab(btns[i].getAttribute('data-tab'));
});
var searchT=0;
searchInput.addEventListener('input',function(){
  clearTimeout(searchT);
  searchT=setTimeout(function(){state.query=searchInput.value;renderGrid(true);},120);
});
sortSelect.addEventListener('change',function(){state.sort=sortSelect.value;renderGrid(true);});
grid.addEventListener('click',function(e){
  var add=e.target.closest('[data-add]');if(add){changeQty(add.getAttribute('data-add'),1,add);return;}
  var inc=e.target.closest('[data-inc]');if(inc){changeQty(inc.getAttribute('data-inc'),1,inc);return;}
  var dec=e.target.closest('[data-dec]');if(dec){changeQty(dec.getAttribute('data-dec'),-1);return;}
  if(e.target.closest('[data-reset]')){state.query='';searchInput.value='';state.sort='pop';sortSelect.value='pop';renderGrid(true);}
});

var fList=$('#fList'),fCount=$('#fCount'),ringFg=$('#ringFg'),ringVal=$('#ringVal'),fHint=$('#fHint'),
    kcalEl=$('#kcalEl'),sumPrice=$('#sumPrice'),checkoutBtn=$('#checkoutBtn'),checkoutLabel=$('#checkoutLabel'),
    clearBtn=$('#clearBtn'),basketBtn=$('#basketBtn'),basketCount=$('#basketCount'),basketTotal=$('#basketTotal'),
    mbCount=$('#mbCount'),mbTotal=$('#mbTotal');
var BARS={};['a','c','k','f'].forEach(function(k){
  var el=document.querySelector('[data-bar="'+k+'"]');
  BARS[k]={fill:el.querySelector('i'),val:el.querySelector('b')};
});
var RING=326.73;
function totals(){
  var s={a:0,c:0,k:0,f:0,kcal:0,price:0,count:0};
  for(var id in state.items){var p=PMAP[id],q=state.items[id];if(!p)continue;
    s.a+=p.vit.a*q;s.c+=p.vit.c*q;s.k+=p.vit.k*q;s.f+=p.vit.f*q;s.kcal+=p.kcal*q;s.price+=p.price*q;s.count+=q;}
  return s;
}
function renderFormula(s){
  if(!s.count){
    fList.innerHTML='<li class="f-empty"><div class="ring-empty"><svg class="ic"><use href="#i-basket"/></svg></div><p>Пока пусто. Добавьте 3–5 ингредиентов — соберём индекс свежести.</p></li>';
  }else{
    var html='';
    for(var id in state.items){var p=PMAP[id],q=state.items[id];
      html+='<li class="f-row"><span class="f-ic" style="--tint:'+p.tint+'"><svg aria-hidden="true"><use href="#p-'+p.sym+'"/></svg></span>'+
      '<div class="f-info"><b>'+p.name+'</b><small>'+p.price+' ₽ · '+p.unit+'</small></div>'+
      stepperHtml(id,q,p.name)+
      '<button class="f-x" type="button" data-remove="'+id+'" aria-label="Убрать '+esc(p.name)+'"><svg class="ic"><use href="#i-x"/></svg></button></li>';}
    fList.innerHTML=html;
  }
  var idx=Math.round((Math.min(100,s.a)+Math.min(100,s.c)+Math.min(100,s.k)+Math.min(100,s.f))/4);
  ringFg.style.strokeDashoffset=RING*(1-idx/100);
  ringVal.textContent=idx;
  [['a',s.a],['c',s.c],['k',s.k],['f',s.f]].forEach(function(pair){
    BARS[pair[0]].fill.style.width=Math.min(100,pair[1])+'%';
    BARS[pair[0]].val.textContent=Math.round(pair[1])+'%';
  });
  fHint.textContent=!s.count?'Добавьте 3–5 ингредиентов из каталога — посчитаем баланс вашей формулы.':
    idx<40?'Хорошее начало! Добавьте зелени — она закроет витамины A и K.':
    idx<75?'Уже бодро. Ягоды или киви добьют витамин C до нормы.':
    'Формула сбалансирована — организм скажет спасибо. 🥑';
  kcalEl.textContent=fmt(s.kcal)+' ккал';
  sumPrice.textContent=fmt(s.price)+' ₽';
  fCount.textContent=s.count;
  checkoutBtn.disabled=!s.count;clearBtn.disabled=!s.count;
  checkoutLabel.textContent='Оформить · '+fmt(s.price)+' ₽';
}
function updateBasketUI(s){
  basketCount.textContent=s.count;basketTotal.textContent=fmt(s.price)+' ₽';
  basketBtn.setAttribute('aria-label',s.count?('Корзина: '+s.count+' поз. на '+s.price+' ₽'):'Корзина пуста');
  mbCount.textContent=s.count;mbTotal.textContent=fmt(s.price)+' ₽';
  document.body.classList.toggle('has-items',s.count>0);
}
function updateAll(){var s=totals();renderFormula(s);updateBasketUI(s);persist();}
function fly(fromEl){
  if(reduced||!canAnimate||!fromEl)return;
  var r=fromEl.getBoundingClientRect(),b=basketBtn.getBoundingClientRect();
  var d=document.createElement('span');d.className='fly';
  d.style.left=(r.left+r.width/2)+'px';d.style.top=(r.top+r.height/2)+'px';
  document.body.appendChild(d);
  var dx=b.left+b.width/2-(r.left+r.width/2),dy=b.top+b.height/2-(r.top+r.height/2);
  var a=d.animate([
    {transform:'translate(0,0) scale(1)',opacity:1},
    {transform:'translate('+(dx*.5)+'px,'+(dy-70)+'px) scale(.9)',opacity:1,offset:.55},
    {transform:'translate('+dx+'px,'+dy+'px) scale(.25)',opacity:.7}
  ],{duration:700,easing:'cubic-bezier(.3,.7,.4,1)'});
  a.onfinish=function(){d.remove();basketBtn.classList.remove('bump');void basketBtn.offsetWidth;basketBtn.classList.add('bump');};
}
function changeQty(id,delta,src){
  var cur=state.items[id]||0,next=Math.max(0,Math.min(9,cur+delta));
  if(next===cur){if(delta>0)toast('Максимум 9 порций одного продукта','warn');return;}
  if(next===0)delete state.items[id];else state.items[id]=next;
  if(delta>0)fly(src);
  syncCardCta(id);updateAll();
}
function removeWithUndo(id){
  var q=state.items[id];if(!q)return;
  delete state.items[id];syncCardCta(id);updateAll();
  toast('Убрали: '+PMAP[id].name,'info',{label:'Вернуть',fn:function(){state.items[id]=q;syncCardCta(id);updateAll();}});
}
fList.addEventListener('click',function(e){
  var inc=e.target.closest('[data-inc]');if(inc){changeQty(inc.getAttribute('data-inc'),1,inc);return;}
  var dec=e.target.closest('[data-dec]');if(dec){changeQty(dec.getAttribute('data-dec'),-1);return;}
  var rem=e.target.closest('[data-remove]');if(rem)removeWithUndo(rem.getAttribute('data-remove'));
});
clearBtn.addEventListener('click',function(){
  var snap=[];for(var id in state.items)snap.push([id,state.items[id]]);
  if(!snap.length)return;
  state.items={};syncAllCtas();updateAll();
  toast('Формула очищена','info',{label:'Вернуть',fn:function(){snap.forEach(function(p){state.items[p[0]]=p[1];});syncAllCtas();updateAll();}});
});
function goFormula(){
  var f=$('#formula');smoothTo(f);
  f.classList.remove('flash');void f.offsetWidth;f.classList.add('flash');
}
basketBtn.addEventListener('click',goFormula);
$('#mbBtn').addEventListener('click',goFormula);

var overlay=$('#checkoutOverlay'),mList=$('#mList'),mSub=$('#mSub'),mDel=$('#mDel'),mTotal=$('#mTotal'),
    mDelNote=$('#mDelNote'),mConfirmLabel=$('#mConfirmLabel'),fName=$('#fName'),fPhone=$('#fPhone'),
    mViewForm=$('#mViewForm'),mViewOk=$('#mViewOk'),lastFocus=null;
function openCheckout(){
  var s=totals();if(!s.count)return;
  var html='';
  for(var id in state.items){var p=PMAP[id],q=state.items[id];
    html+='<li><span>'+p.name+' <b>× '+q+'</b></span><b>'+fmt(p.price*q)+' ₽</b></li>';}
  mList.innerHTML=html;
  var del=s.price>=2500?0:199;
  mSub.textContent=fmt(s.price)+' ₽';
  mDel.textContent=del?fmt(del)+' ₽':'Бесплатно';
  mDelNote.textContent=del?'Доставка завтра до 10:00 · бесплатно от 2 500 ₽':'Доставка завтра до 10:00 — бесплатно!';
  mTotal.textContent=fmt(s.price+del)+' ₽';
  mConfirmLabel.textContent='Подтвердить · '+fmt(s.price+del)+' ₽';
  mViewForm.hidden=false;mViewOk.hidden=true;
  $('#fieldName').classList.remove('error');$('#fieldPhone').classList.remove('error');
  lastFocus=document.activeElement;
  overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');
  document.body.classList.add('no-scroll');
  setTimeout(function(){fName.focus();},80);
}
function closeCheckout(){
  overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');
  document.body.classList.remove('no-scroll');
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
checkoutBtn.addEventListener('click',openCheckout);
$('#mClose').addEventListener('click',closeCheckout);
$('#mOk').addEventListener('click',closeCheckout);
overlay.addEventListener('click',function(e){if(e.target===overlay)closeCheckout();});
overlay.addEventListener('keydown',function(e){
  if(e.key!=='Tab')return;
  var foc=Array.prototype.slice.call(overlay.querySelectorAll('button,input')).filter(function(el){return el.offsetParent!==null;});
  if(!foc.length)return;
  var first=foc[0],last=foc[foc.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
fName.addEventListener('input',function(){$('#fieldName').classList.remove('error');});
fPhone.addEventListener('input',function(){$('#fieldPhone').classList.remove('error');});
function confetti(){
  if(reduced||!canAnimate)return;
  var layer=$('#confetti'),colors=['#58b531','#a5e04b','#ffd23f','#ff8a2a','#ff5a3c','#e8508e','#39c78f','#5a6fd8'];
  for(var i=0;i<38;i++){
    var s=document.createElement('span'),size=6+Math.random()*8;
    s.style.cssText='left:'+(Math.random()*100)+'%;width:'+size+'px;height:'+size+'px;background:'+colors[i%colors.length]+
      ';border-radius:'+(Math.random()>.5?'50%':'2px');
    layer.appendChild(s);
    var a=s.animate([
      {transform:'translate(0,0) rotate(0)',opacity:1},
      {transform:'translate('+((Math.random()-.5)*160)+'px,'+(340+Math.random()*160)+'px) rotate('+(360+Math.random()*540)+'deg)',opacity:0}
    ],{duration:1300+Math.random()*1100,delay:Math.random()*350,easing:'cubic-bezier(.2,.6,.3,1)',fill:'forwards'});
    a.onfinish=function(){this.effect.target.remove();};
  }
}
$('#checkoutForm').addEventListener('submit',function(e){
  e.preventDefault();
  var okName=fName.value.trim().length>=2;
  var digits=fPhone.value.replace(/\D/g,'');
  var okPhone=digits.length>=10&&digits.length<=15;
  $('#fieldName').classList.toggle('error',!okName);
  $('#fieldPhone').classList.toggle('error',!okPhone);
  if(!okName){fName.focus();return;}
  if(!okPhone){fPhone.focus();return;}
  var order='ФЗ-'+(1000+Math.floor(Math.random()*9000));
  $('#mOrder').textContent=order;
  $('#mName').textContent=fName.value.trim();
  mViewForm.hidden=true;mViewOk.hidden=false;
  confetti();
  state.items={};syncAllCtas();updateAll();
  toast('Заказ '+order+' принят! Урожай соберём ночью.','success');
  $('#mOk').focus();
});

$('#subForm').addEventListener('submit',function(e){
  e.preventDefault();
  var input=$('#subEmail'),err=$('#subErr');
  var ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
  if(!ok){
    err.textContent='Похоже, в адресе опечатка. Пример: maria@example.ru';
    input.classList.remove('err');void input.offsetWidth;input.classList.add('err');input.focus();return;
  }
  err.textContent='';input.classList.remove('err');
  $('#subForm').hidden=true;$('#subOk').hidden=false;
  toast('Подписка оформлена — меню придёт в четверг','success');
});

var signRig=$('#signRig'),signCord=$('#signCord'),heroScene=$('.hero-scene');
function setSign(on){
  state.sign=on;
  signRig.classList.toggle('off',!on);
  if(heroScene)heroScene.classList.toggle('sign-off',!on);
  signCord.setAttribute('aria-checked',on?'true':'false');
  persist();
}
$('#signBoard').addEventListener('click',function(){setSign(!state.sign);});
signCord.addEventListener('click',function(){setSign(!state.sign);});

var galTabs=$$('.gal-tab'),galCards=$$('.gal-card'),galCount=$('#galCount'),galInd=$('#galInd'),galTabsBox=$('#galTabs');
function moveGalInd(btn){
  btn=btn||galTabsBox.querySelector('.gal-tab.active');if(!btn||!galInd)return;
  galInd.style.width=btn.offsetWidth+'px';
  galInd.style.height=btn.offsetHeight+'px';
  galInd.style.transform='translate('+btn.offsetLeft+'px,'+btn.offsetTop+'px)';
}
function setGal(cat){
  galTabs.forEach(function(b){
    var on=b.getAttribute('data-gal')===cat;
    b.classList.toggle('active',on);
    b.setAttribute('aria-pressed',on?'true':'false');
  });
  var shown=0;
  galCards.forEach(function(c){
    var on=cat==='all'||c.getAttribute('data-cat')===cat;
    c.hidden=!on;
    if(on){
      c.style.setProperty('--ci',shown);shown++;
      if(!reduced){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');}
    }
  });
  galCount.textContent='Показано '+shown+' из '+galCards.length+' тем';
  moveGalInd();
}
galTabs.forEach(function(b){b.addEventListener('click',function(){setGal(b.getAttribute('data-gal'));});});

(function buildWallpaper(){
  var box=$('#wpFruits');if(!box)return;
  var set=[
    ['p-apple',112,3,11,12,0],['p-carrot',124,86,7,14,1.2],['p-strawberry',92,70,25,11,.6],
    ['p-lemon',104,11,40,13,1.8],['p-broccoli',132,91,44,15,.3],['p-mint',88,40,5,10,2.2],
    ['p-avocado',108,23,66,12.5,.9],['p-tomato',96,57,72,11.5,1.5],['p-kiwi',90,80,83,13.5,.4],
    ['p-blueberry',94,5,84,12,2.6],['p-cucumber',112,45,89,14.5,1.1],['p-raspberry',86,31,23,10.5,1.9],
    ['p-banana',100,64,52,13,.2],['p-spinach',98,16,19,12.8,2.4],['p-currant',84,95,66,11.8,.7],
    ['p-basil',90,49,33,14.2,1.6]
  ];
  set.forEach(function(c){
    var s=document.createElement('span');
    s.className='wp-fruit';
    s.style.cssText='width:'+c[1]+'px;height:'+c[1]+'px;left:'+c[2]+'%;top:'+c[3]+'%;--wd:'+c[4]+'s;--wdel:'+c[5]+'s';
    s.innerHTML='<svg><use href="#'+c[0]+'"/></svg>';
    box.appendChild(s);
  });
})();

(function buildOrnaments(){
  var conf={
    about:[['p-broccoli',92,'left','-36px','top:18%',9,0],['p-lemon',76,'right','-28px','bottom:24%',11,1.4]],
    catalog:[['p-apple',84,'right','-32px','top:14%',10,.6],['p-mint',72,'left','-30px','bottom:18%',12,2]],
    gallery:[['p-raspberry',86,'left','-34px','top:22%',9.5,.9],['p-kiwi',78,'right','-30px','bottom:20%',11.5,.2]],
    delivery:[['p-cucumber',90,'right','-32px','top:16%',10.5,1.1],['p-spinach',76,'left','-28px','bottom:22%',12,.5]]
  };
  Object.keys(conf).forEach(function(key){
    var host=document.querySelector('[data-orn="'+key+'"]');if(!host)return;
    conf[key].forEach(function(c){
      var s=document.createElement('span');
      s.className='orn';s.setAttribute('aria-hidden','true');
      s.style.width=c[1]+'px';s.style.height=c[1]+'px';
      s.style[c[2]]=c[3];
      s.style.cssText+=';'+c[4]+';--od:'+c[5]+'s;--odel:'+c[6]+'s';
      s.innerHTML='<svg><use href="#'+c[0]+'"/></svg>';
      host.appendChild(s);
    });
  });
})();

var header=$('#header'),progress=$('#progress'),backTop=$('#backTop'),burger=$('#burger'),navLinks=$('#navLinks');
var secIds=['about','catalog','gallery','delivery','contacts'];
var navAnchors=$$('[data-nav]');
var floats=$$('.float-wrap'),ticking=false;
function markCurrent(hash){
  navAnchors.forEach(function(a){
    if(a.getAttribute('href')===hash)a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  });
}
navAnchors.forEach(function(a){
  a.addEventListener('click',function(){markCurrent(a.getAttribute('href'));});
});
function currentSection(){
  var y=window.scrollY||window.pageYOffset;
  if(y+window.innerHeight>=document.documentElement.scrollHeight-3)return 'contacts';
  var current='';
  for(var i=0;i<secIds.length;i++){
    var el=document.getElementById(secIds[i]);
    if(el&&el.getBoundingClientRect().top<=150)current=secIds[i];
  }
  return current;
}
function onScroll(){
  var y=window.scrollY||window.pageYOffset;
  header.classList.toggle('scrolled',y>8);
  var h=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.transform='scaleX('+(h>0?y/h:0)+')';
  backTop.classList.toggle('show',y>700);
  if(!reduced&&y<window.innerHeight*1.3){
    floats.forEach(function(w){w.style.setProperty('--py',(y*parseFloat(w.getAttribute('data-speed')||.15))+'px');});
  }
  var cur=currentSection();
  markCurrent(cur?'#'+cur:'');
  ticking=false;
}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
backTop.addEventListener('click',function(){
  if(reduced||!('scrollBehavior' in document.documentElement.style)){window.scrollTo(0,0);return;}
  window.scrollTo({top:0,behavior:'smooth'});
});
function closeMenu(){navLinks.classList.remove('open');burger.classList.remove('open');burger.setAttribute('aria-expanded','false');}
burger.addEventListener('click',function(e){
  e.stopPropagation();
  var open=!navLinks.classList.contains('open');
  navLinks.classList.toggle('open',open);burger.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',open?'true':'false');
});
navLinks.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu();});
document.addEventListener('click',function(e){
  if(navLinks.classList.contains('open')&&!e.target.closest('.nav-wrap'))closeMenu();
});
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(overlay.classList.contains('open'))closeCheckout();
  else if(navLinks.classList.contains('open'))closeMenu();
});

var hero=$('.hero');
if(!reduced&&window.matchMedia('(pointer:fine)').matches){
  function heroMove(e){
    var r=hero.getBoundingClientRect();
    hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));
    hero.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));
  }
  function heroReset(){hero.style.setProperty('--mx',0);hero.style.setProperty('--my',0);}
  if(window.PointerEvent){hero.addEventListener('pointermove',heroMove);hero.addEventListener('pointerleave',heroReset);}
  else{hero.addEventListener('mousemove',heroMove);hero.addEventListener('mouseleave',heroReset);}
}

function runCounter(el){
  if(el._done)return;el._done=true;
  var target=parseFloat(el.getAttribute('data-count')),dec=parseInt(el.getAttribute('data-dec')||'0',10);
  function final(){el.textContent=dec?target.toFixed(dec).replace('.',','):fmt(target);}
  if(reduced){final();return;}
  var t0=performance.now(),dur=1500;
  (function step(t){
    var k=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-k,3),v=target*ease;
    el.textContent=dec?v.toFixed(dec).replace('.',','):fmt(Math.round(v));
    if(k<1)requestAnimationFrame(step);else final();
  })(t0);
}
var revealEls=$$('[data-reveal]');
revealEls.forEach(function(el){var d=el.getAttribute('data-delay');if(d)el.style.transitionDelay=d+'ms';});
if('IntersectionObserver' in window&&!reduced){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add('revealed');
        en.target.querySelectorAll('[data-count]').forEach(runCounter);
        io.unobserve(en.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  revealEls.forEach(function(el){io.observe(el);});
}else{
  revealEls.forEach(function(el){el.classList.add('revealed');});
  $$('[data-count]').forEach(runCounter);
}
setTimeout(function(){$$('.hero [data-count]').forEach(runCounter);},650);

if('IntersectionObserver' in window){
  var animIO=new IntersectionObserver(function(entries){
    entries.forEach(function(en){en.target.classList.toggle('anim-paused',!en.isIntersecting);});
  },{rootMargin:'140px'});
  $$('[data-anim]').forEach(function(el){animIO.observe(el);});
}

var FX_COLORS=['#58b531','#a5e04b','#ffd23f','#ff8a2a','#e8508e','#39c78f'],fxCount=0;
function spawnClickFx(x,y){
  if(reduced||fxCount>=12||!canAnimate)return;
  fxCount++;
  var wrap=document.createElement('div');
  wrap.className='clickfx';wrap.style.left=x+'px';wrap.style.top=y+'px';
  var ring=document.createElement('i');ring.className='cf-ring';wrap.appendChild(ring);
  ring.animate([
    {transform:'translate(-50%,-50%) scale(.25)',opacity:.9},
    {transform:'translate(-50%,-50%) scale(1)',opacity:0}
  ],{duration:520,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
  for(var i=0;i<7;i++){
    var p=document.createElement('i'),leaf=Math.random()<.4;
    p.className='cf-p'+(leaf?' cf-leaf':'');
    var size=leaf?9+Math.random()*5:5+Math.random()*5;
    p.style.width=size+'px';p.style.height=size+'px';
    p.style.background=FX_COLORS[(Math.random()*FX_COLORS.length)|0];
    wrap.appendChild(p);
    var ang=(i/7)*Math.PI*2+Math.random()*.7,dist=26+Math.random()*34;
    var dx=Math.cos(ang)*dist,dy=Math.sin(ang)*dist-8;
    p.animate([
      {transform:'translate(-50%,-50%) scale(1) rotate(0deg)',opacity:1},
      {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+(dy+16)+'px)) scale(.2) rotate('+((Math.random()*220-110)|0)+'deg)',opacity:0}
    ],{duration:520+Math.random()*260,easing:'cubic-bezier(.15,.65,.35,1)',fill:'forwards'});
  }
  document.body.appendChild(wrap);
  setTimeout(function(){wrap.remove();fxCount--;},900);
}
function fxHandler(e){if(e.button>0)return;spawnClickFx(e.clientX,e.clientY);}
if(window.PointerEvent){window.addEventListener('pointerdown',fxHandler,{passive:true});}
else{
  window.addEventListener('mousedown',fxHandler);
  window.addEventListener('touchstart',function(e){var t=e.touches[0];if(t)spawnClickFx(t.clientX,t.clientY);},{passive:true});
}

$$('.shot').forEach(function(s){if(s.querySelector('.shot-img'))s.classList.add('has-img');});

renderGrid(true);
updateAll();
setSign(state.sign);
moveIndicator();
moveGalInd();
onScroll();
function relayout(){moveIndicator();moveGalInd();}
window.addEventListener('resize',function(){relayout();if(window.innerWidth>900)closeMenu();});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relayout);
window.addEventListener('load',relayout);
})();

