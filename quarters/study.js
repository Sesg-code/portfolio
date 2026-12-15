"use strict";

const mode = new URLSearchParams(location.search).get("run");
const blind = mode === "a" || mode === "b";
const historyList = [];
const area = id => apartments[id].area+" м²";
const correct = pair => pair.includes(1) && pair.includes(2);
const versionName = v => v === "a" ? "А" : "Б";
const newAttempt = version => ({
  version, picked:[0,1], incoming:null, page:"list", started:null,
  events:[], pairs:[], completed:null
});
let current = newAttempt(blind ? mode : "a");

function section(id) {
  $$("main>section").forEach(s => s.hidden=s.id!==id);
  $$("nav button").forEach(button=>button.setAttribute("aria-pressed",button.dataset.section===id));
  if(id==="logs")renderLogs();
  scrollTo(0,0);
}

function reset(version) {
  current=newAttempt(version);
  paint();
  $("#status").textContent="Начало попытки. Версия "+versionName(version);
}
function log(action){
  const now=performance.now();
  current.started??=now;
  current.events.push({action, seconds:Math.round((now-current.started)/100)/10});
}
function finish(stopped=false) {
  const {events,pairs,version}=current;
  const success=!stopped && correct(current.picked);
  if(stopped)log("Прервано");
  const record={
    version:versionName(version), events:[...events], success,
    result:stopped?"Прервано":success?"Нужная пара":"Другая пара",
    first:pairs.length ? (correct(pairs[0])?"Да":"Нет") : "Не было сравнения",
    duration:events.at(-1).seconds, errors:pairs.filter(pair=>!correct(pair)).length,
    attempts:pairs.length, actions:events.length-(stopped?1:0)
  };
  historyList.push(record);
  current.completed=record;
  current.page="end";
}

function listScreen() {
  const hint=current.picked.length===2 ?
    current.version==="a" ? "Новый выбор заменит вторую квартиру" : "При добавлении выберите, какую квартиру убрать"
    : "Выберите две квартиры";
  return `<div class="screen-head"><h2 tabindex="-1">Подбор квартиры</h2></div>
    <div class="stack">${[0,1,2].map(id=>flatCard(id,current.picked.includes(id)?"selected":"idle",true)).join("")}</div>
    <footer><p class="hint">${hint}</p>${action("Сравнить квартиры "+arrow,"compare",current.picked.length!==2)}</footer>`;
}
function replacementScreen(){
  return `<h2 tabindex="-1">Какую квартиру заменить?</h2>
    <p class="prompt">Вместо неё в сравнении появится квартира площадью ${area(current.incoming)}.</p>
    <div class="stack">${current.picked.map(id=>`<button class="replace" data-replace="${id}" aria-label="Заменить ${area(id)} на ${area(current.incoming)}">${flatCard(id,"compact")}${arrow}</button>`).join("")}</div>
    <footer>${action("Отмена","cancel",false,true)}</footer>`;
}
function compareScreen(){
  const pair=current.picked.map(id=>`<div class="specs">${flatCard(id,"side",false,area(id))}
    <dl><div><dt>Этаж</dt><dd>${apartments[id].floor} из 14</dd></div><div><dt>Вид из окна</dt><dd>${apartments[id].view}</dd></div></dl></div>`).join("");
  return `<h2 tabindex="-1">Сравнение</h2><div class="pair">${pair}</div>
    ${blind?"":'<div class="result wrong"><b>В сравнении другая пара</b><small>Проверьте площадь квартир и попробуйте ещё раз.</small></div>'}
    <footer>${blind?action("Готово","finish"):""}${action("Изменить выбор","back",false,blind)}</footer>`;
}
function endScreen(){
  const info=current.completed;
  if(blind)return `<div class="blank"><h2 tabindex="-1">Спасибо за участие</h2><p>Попытка завершена. Можно передать устройство ведущему или сохранить протокол на этом устройстве.</p><button class="cta" data-export>Скачать CSV ↓</button></div>`;
  const another=current.version==="a"?"b":"a";
  return `<h2 tabindex="-1">${info.success?"Сравнение":"Попытка завершена"}</h2>
    ${info.success?`<div class="pair">${current.picked.map(id=>flatCard(id,"side",false,area(id))).join("")}</div>`:""}
    <div class="result"><b>${info.success?"Нужная пара выбрана":info.result}</b>
      <span>${info.actions} действий · ${info.duration} с</span>
      <small>${info.errors?"Сравнений с другой парой — "+info.errors:"Ошибочных сравнений нет."}</small>
    </div>
    <footer>${action("Попробовать версию "+versionName(another),"other")}
      <button data-section="logs" class="plain">Посмотреть протокол</button></footer>`;
}
function paint(focus){
  const {version,page}=current;
  if(!blind){
    $("#rule").textContent=version==="a"
      ? "Если отметить третью квартиру, она заменит вторую. Легко потерять вариант, который хотелось оставить."
      : "Прежде чем изменить пару, приложение спрашивает, какую квартиру заменить. Поможет ли этот шаг избежать ошибки?";
    $$("[data-version]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.version===version));
  }
  $("#stop").hidden=page==="end" || (!blind&&!current.events.length);
  if(blind && page==="end")$(".explain").hidden=true;
  mock.innerHTML=({list:listScreen,replace:replacementScreen,compare:compareScreen,end:endScreen})[page]();
  if(focus){
    const target=mock.querySelector(focus)||mock.querySelector("h2");
    target.focus({preventScroll:true});
    const rect=mock.getBoundingClientRect();
    if(rect.top<0||rect.top>innerHeight*.6)mock.scrollIntoView({block:"start"});
  }
}
function select(id){
  const index=current.picked.indexOf(id);
  if(index!==-1){
    log("Снять выбор "+area(id));
    current.picked.splice(index,1);
  }else if(current.picked.length<2){
    log("Выбрать "+area(id));current.picked.push(id);
  }else if(current.version==="a"){
    log("Выбрать "+area(id)+" · автоматически убрана "+area(current.picked[1]));
    current.picked[1]=id;
  }else{
    log("Выбрать "+area(id));current.incoming=id;current.page="replace";
  }
  $("#status").textContent="В подборке "+(current.picked.map(area).join(", ")||"нет квартир");
  paint('[data-pick="'+id+'"]');
}
function run(actionName){
  switch(actionName){
    case "cancel":
      log("Отмена замены");current.page="list";current.incoming=null;break;
    case "compare":
      if(current.picked.length!==2)return;
      log("Сравнить "+current.picked.map(area).join(" и "));
      current.pairs.push([...current.picked]);
      if(!blind && correct(current.picked))finish();
      else current.page="compare";
      break;
    case "back":log("Изменить выбор");current.page="list";break;
    case "finish":finish();break;
    case "other":reset(current.version==="a"?"b":"a");return;
  }
  paint("h2");
}
function renderLogs(){
  $("#entries").innerHTML=historyList.length?historyList.map((info,i)=>
    `<article class="record">
      <div><h2>${i+1}. Версия ${info.version}</h2><small>${info.result}</small></div>
      <div><p>Действий — ${info.actions} · Время — ${info.duration} с · Ошибочных сравнений — ${info.errors}</p>
        <small>Нужная пара с первого раза — ${info.first.toLowerCase()}</small>
        <details><summary>Посмотреть шаги</summary><ol>${info.events.map(e=>`<li>${e.action} · ${e.seconds} с</li>`).join("")}</ol></details>
      </div>
    </article>`).join(""):'<div class="empty-log">Завершите попытку в прототипе, чтобы увидеть шаги и время.</div>';
  $("#logs [data-export]").hidden=!historyList.length;
}
function downloadLog(){
  if(!historyList.length)return;
  const rows=[["Режим","Попытка","Версия","Результат","Верная первая пара","Сравнений","Другая пара","Действия","Секунды","Шаги"]];
  historyList.forEach((v,i)=>rows.push([blind?"Сессия":"Демо",i+1,v.version,v.result,v.first,v.attempts,v.errors,v.actions,v.duration,v.events.map(e=>e.seconds+" с — "+e.action).join(" / ")]));
  const csv=rows.map(row=>row.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(";")).join("\r\n");
  const file=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");
  a.href=file;a.download="Quarters-"+(blind?mode:"demo")+".csv";a.click();
  setTimeout(()=>URL.revokeObjectURL(file),2000);
}

document.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button||button.disabled)return;
  const d=button.dataset;
  if(d.section)return section(d.section);
  if(d.version&&current.version!==d.version)return reset(d.version);
  if(d.pick!==undefined)return select(+d.pick);
  if(d.replace!==undefined){
    const id=+d.replace;
    log("Заменить "+area(id)+" на "+area(current.incoming));
    current.picked[current.picked.indexOf(id)]=current.incoming;
    current.page="list";current.incoming=null;
    return paint("h2");
  }
  if(d.run)return run(d.run);
  if(d.export!==undefined)return downloadLog();
  if(button.id==="again")return reset(current.version);
  if(button.id==="stop"){finish(true);paint("h2")}
});
if(blind){
  document.body.classList.add("blind");
  $(".explain h1").textContent="Выбор квартиры";
  $(".kicker").textContent="Тихие кварталы";
  $("#variants").hidden=$("#rule").hidden=$("#tools").hidden=true;
  $("#pending").textContent="На устройстве будут отмечены ваши нажатия и время. Вы можете остановиться в любой момент.";
}
paint();
