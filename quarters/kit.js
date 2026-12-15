"use strict";
const initial = () => ({step:0, filter:1, reverse:false, picked:[0,1], target:0, taken:null, day:1, time:null, sending:false, done:false});
let state = initial(), timer;
function chips(kind, labels, selected, title) {
  return `<div class="chips" role="group" aria-label="${title}">${labels.map((v,i)=>`<button class="chip" data-${kind}="${i}" aria-pressed="${i===selected}">${v}</button>`).join("")}</div>`;
}
function header(title,back=false) {
  return `<div class="screen-head">${back ? `<button class="back" data-run="back" aria-label="Назад">${icon("M15 5l-7 7 7 7")}</button>` : ""}<h2 tabindex="-1">${title}</h2></div>`;
}
function results() {
  const list=apartments.filter(f=>f.room===state.filter);
  if(state.reverse)list.reverse();
  const count=state.picked.length;
  const blanks=`<div class="blank"><div class="empty-mark">${icon("M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",30)}</div><h3>Таких квартир пока нет</h3><p>Попробуйте выбрать меньше комнат.</p>${action("Показать 1-комнатные","clear",false,true)}</div>`;
  return header("Подбор квартиры") + chips("filter",rooms,state.filter,"Количество комнат") +
    (list.length ? `<div><div class="row counter"><span>Найдено ${list.length} квартиры</span><button class="sort" data-run="sort">Сначала ${state.reverse ? "дороже" : "дешевле"}</button></div>
      <div class="stack">${list.map(f=>flatCard(f.id,state.taken===f.id?"closed":state.picked.includes(f.id)?"selected":"idle",true)).join("")}</div></div>
      <footer><p class="hint">${["Выберите до двух квартир","Можно добавить ещё одну для сравнения","Новый выбор заменит вторую квартиру"][count]}</p>
      ${action(count===2?"Сравнить квартиры "+arrow:"Записаться на просмотр",count===2?"compare":"visit",!count)}</footer>` : blanks);
}
function comparison() {
  const intro=header("Сравнение",true);
  if(state.picked.length<2) return intro+`<div class="blank"><h3>Выберите две квартиры</h3><p>В подборке можно отметить квартиры и изменить свой выбор.</p>${action("К подбору","list")}</div>`;
  return intro+`<div class="comparison">${state.picked.map(id=>{
    const f=apartments[id];
    return `<div class="specs">${flatCard(id,"side")}<dl>
      <div><dt>Площадь</dt><dd>${f.area} м²</dd></div>
      <div><dt>Этаж</dt><dd>${f.floor} из 14</dd></div>
      <div><dt>Вид из окна</dt><dd>${f.view}</dd></div>
    </dl><button class="cta" data-choose="${id}" aria-label="Выбрать квартиру ${f.area} м²">Выбрать</button></div>`;
  }).join("")}</div><footer><p class="hint">Выберите квартиру для просмотра</p></footer>`;
}
function substitute(){
  const candidates=apartments.filter(f=>f.id!==state.taken&&f.room===apartments[state.taken].room);
  return candidates.find(f=>state.picked.includes(f.id)) || candidates[0];
}
function appointment() {
  if(!state.picked.length&&(state.taken===null || state.target!==state.taken)) return header("Запись на просмотр",true)+`<div class="blank"><h3>Сначала выберите квартиру</h3>${action("К подбору","list")}</div>`;
  if(state.done) return `<div class="blank"><div class="done-mark">${icon("M5 12l4 4 10-10",32)}</div><h2 tabindex="-1">Просмотр запланирован</h2><p>${days[state.day]} в ${times[state.time]}</p>${flatCard(state.target,"summary")}<p>Это демо. Заявка не отправлена.</p></div><footer>${action("Вернуться к подбору","list")}</footer>`;
  const start=header("Запись на просмотр",true);
  if(state.taken===state.target){
    const alt=substitute();
    return start+flatCard(state.target,"closed")+`<div class="notice" role="alert">Квартиру уже забронировали. Можно посмотреть похожую в тот же день и час.</div>
      <div><h3 class="chip-title">Похожая квартира</h3>${flatCard(alt.id,"summary")}</div>
      <footer><p class="hint">${days[state.day]} в ${times[state.time]} · время сохранено</p>${action("Выбрать "+alt.area+" м²","replace")}${action("Все квартиры","list",false,true)}</footer>`;
  }
  return start+flatCard(state.target,"summary")+
    `<div><h3 class="chip-title">День просмотра</h3>${chips("day",days,state.day,"День просмотра")}</div>
    <div><h3 class="chip-title">Свободное время</h3>${chips("time",times,state.time,"Время просмотра")}</div>
    <footer><p class="hint">${state.time===null?"Выберите время просмотра":days[state.day]+" в "+times[state.time]}</p>
    ${state.sending?'<button class="cta" aria-busy="true" disabled><span class="loader">Проверяем время</span></button>':action("Подтвердить запись","send",state.time===null)}</footer>`;
}
function paint(focusKey, announce="") {
  const content=[results,comparison,appointment][state.step]();
  mock.innerHTML=content;
  $$(".steps button").forEach((el,i)=>el.setAttribute("aria-pressed",i===state.step));
  const incident=$("#incident");
  incident.querySelector("span").textContent=state.taken!==null?"Снять бронь в демо":"Что, если квартиру забронировали?";
  incident.disabled=state.taken===null&&(!state.picked.length || state.done);
  if(incident.disabled)incident.querySelector("span").textContent=state.done?"Демо завершено":"Выберите квартиру для проверки брони";
  if(focusKey) {
    const target=mock.querySelector(focusKey);
    if(target) target.focus({preventScroll:true});
  }
  $("#status").textContent=announce;
}
function reset(){
  clearTimeout(timer);
  state=initial();
  paint(null,"Демо сброшено");
}
function navigate(step,id) {
  clearTimeout(timer);
  state.sending=false;
  state.done=false;
  state.step=step;
  state.target=id??(state.picked.includes(state.target)?state.target:state.picked[0]??null);
  paint("h2");
}
function incident(){
  if(state.taken!==null){
    if(state.target===state.taken) state.picked.unshift(state.taken);
    state.taken=null;
    paint(null,"Бронь снята");
    return;
  }
  const id=state.picked.includes(state.target)?state.target:state.picked[0];
  if(id===undefined)return;
  state.time??=2;
  state.taken=id;
  state.picked=state.picked.filter(k=>k!==id);
  navigate(2,id);
}
function pick(id){
  const pos=state.picked.indexOf(id);
  if(pos!==-1) state.picked.splice(pos,1);
  else if(state.picked.length===2)state.picked[1]=id;
  else state.picked.push(id);
  state.target=state.picked[0]??null;
  paint('[data-pick="'+id+'"]',"Выбрано квартир: "+state.picked.length);
}
function send(){
  if(state.time===null||state.target===state.taken||state.sending)return;
  state.sending=true;
  paint(null,"Проверяем время");
  timer=setTimeout(()=>{
    state.sending=false;
    state.done=true;
    paint($("#demo").hidden?null:"h2","Демонстрационная запись подтверждена");
  },800);
}
function view(id) {
  $$("main>section").forEach(el=>el.hidden=el.id!==id);
  $$("[data-view]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.view===id));
}
document.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button||button.disabled)return;
  const d=button.dataset;
  if(d.view)return view(d.view);
  if(d.reset!==undefined)return reset();
  if(d.step!==undefined)return navigate(+d.step);
  if(button.id==="incident")return incident();
  if(d.pick!==undefined)return pick(+d.pick);
  if(d.choose!==undefined)return navigate(2,+d.choose);
  for(const key of ["filter","day","time"]){
    if(d[key]===undefined)continue;
    clearTimeout(timer);
    state.sending=false;
    if(key==="filter"&&state.filter!==+d[key])state.taken=null;
    state[key]=+d[key];
    if(key==="filter"){
      state.picked=state.picked.filter(id=>apartments[id].room===state.filter);
      state.target=state.picked[0]??null;
    }
    return paint('[data-'+key+'="'+d[key]+'"]',key==="filter"?(state.filter===3?"Нет квартир":"Список обновлён"):"");
  }
  switch(d.run) {
    case "back": return navigate(state.step===2 && state.picked.length===2?1:0);
    case "list": return navigate(0);
    case "clear": state.filter=1;state.picked=state.picked.filter(id=>apartments[id].room===1);return navigate(0);
    case "sort": state.reverse=!state.reverse;return paint('[data-run="sort"]');
    case "compare": return navigate(1);
    case "visit": return navigate(2);
    case "send": return send();
    case "replace": {
      const id=substitute().id;
      if(!state.picked.includes(id))state.picked.unshift(id);
      return navigate(2,id);
    }
  }
});

function library(){
  const examples=[
    ["Доступна","Нажатие на любую часть карточки выбирает квартиру. Активная область включает и планировку, и текст.",flatCard(0,"idle")],
    ["Выбрана","Контур и галочка дублируют цвет. Повторное нажатие снимает выбор. В подборке может быть до двух квартир.",flatCard(0,"selected")],
    ["Сравнение","В узкой колонке схема переходит наверх. Характеристики обеих квартир выравниваются по строкам.",flatCard(0,"side")],
    ["Забронирована","Убираем действие выбора и пишем причину. При записи предлагаем похожую квартиру и сохраняем дату и время.",flatCard(0,"closed")]
  ];
  const actions=[
    ["Фильтр и выбор времени","В каждой группе активен один вариант. При смене числа комнат выбор квартир сбрасывается.",chips("filter",rooms,1,"Пример фильтра")],
    ["Без выбранного времени","Кнопка недоступна, пока человек не выберет время. Над кнопкой показываем подсказку.",'<div class="stack"><p class="hint">Выберите время просмотра</p>'+action("Подтвердить запись","send",true)+"</div>"],
    ["Подтверждение","Показываем выбранное время над действием, чтобы его можно было сверить до отправки.",'<div class="stack"><p class="hint">Завтра в 16:00</p>'+action("Подтвердить запись","send")+"</div>"],
    ["Проверка","До ответа блокируем повторное нажатие. Если время изменилось, прерываем проверку.",'<button class="cta" aria-busy="true" disabled><span class="loader">Проверяем время</span></button>']
  ];
  const group=items=>`<div class="components">${items.map(([name,rule,demo])=>`<section><div class="example" inert>${demo}</div><h3>${name}</h3><p>${rule}</p></section>`).join("")}</div>`;
  $("#variants").innerHTML=group(examples)+'<h2 class="variants-title">Выбор и подтверждение</h2>'+group(actions);
  const tokens=[["primary","Действие"],["ink","Текст"],["canvas","Экран"],["warning","Акцент"],["issue","Ошибка"],["success","Успех"]];
  const styles=getComputedStyle(document.documentElement);
  $("#swatches").innerHTML=tokens.map(([key,title])=>`<div><b style="background:var(--${key})"></b><strong>${title}</strong><span>${styles.getPropertyValue("--"+key).trim().toUpperCase()}</span></div>`).join("");
}

// Facades share a baseline. Each pair of walls uses the same isometric projection.
function city(){
  const facade=(x,y,n,angle,levels,fill)=>{
    let windows="";
    for(let i=0;i<n;i++) for(let j=0;j<levels;j++){
      const left=i*19+5, top=j*24+5;
      windows+=`<rect x="${left}" y="${top}" width="9" height="14" fill="${(7*i+11*j)%27===0?"#ffe69b":"none"}"/>`;
    }
    return `<g transform="translate(${x} ${y}) skewY(${angle})"><rect width="${n*19}" height="${levels*24+5}" fill="${fill}"/>${windows}</g>`;
  };
  const block=(x,y,floors,w,d)=>`<g stroke="#998fdf" stroke-width=".85">
    <path d="M${x} ${y}l${-w*19} ${-w*6.92} ${d*19} ${-d*6.92} ${w*19} ${w*6.92}Z" fill="#efeefe"/>
    ${facade(x-w*19,y-w*6.92,w,20,floors,"#eae8ff")}${facade(x,y,d,-20,floors,"#ccc6f9")}</g>`;
  $("#city").innerHTML=`<svg viewBox="0 0 680 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="559" cy="142" r="67" fill="var(--warning)"/>
    <g opacity=".68">${block(536,357,24,7,5)}${block(657,272,25,5,4)}${block(102,331,24,7,4)}${block(36,467,21,5,4)}${block(612,570,16,6,6)}</g>
    <defs><linearGradient id="wash" x1="0%" y1="0%" x2="0%" y2="100%"><stop stop-color="#dfdbfc" stop-opacity="0"/><stop offset="1" stop-color="#dfdbfc"/></linearGradient></defs>
    <path d="M0 530h680v230H0Z" fill="url(#wash)"/>
  </svg>`;
}
city();
library();
paint();
