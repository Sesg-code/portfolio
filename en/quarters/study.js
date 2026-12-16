"use strict";

const mode = new URLSearchParams(location.search).get("run");
const blind = mode === "a" || mode === "b";
const historyList = [];
const area = id => apartments[id].area+" m²";
const correct = pair => pair.includes(1) && pair.includes(2);
const versionName = v => v === "a" ? "A" : "B";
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
  $("#status").textContent="Attempt started. Version "+versionName(version);
}
function log(action){
  const now=performance.now();
  current.started??=now;
  current.events.push({action, seconds:Math.round((now-current.started)/100)/10});
}
function finish(stopped=false) {
  const {events,pairs,version}=current;
  const success=!stopped && correct(current.picked);
  if(stopped)log("Stopped");
  const record={
    version:versionName(version), events:[...events], success,
    result:stopped?"Stopped":success?"Target pair":"Different pair",
    first:pairs.length ? (correct(pairs[0])?"Yes":"No") : "No comparison",
    duration:events.at(-1).seconds, errors:pairs.filter(pair=>!correct(pair)).length,
    attempts:pairs.length, actions:events.length-(stopped?1:0)
  };
  historyList.push(record);
  current.completed=record;
  current.page="end";
}

function listScreen() {
  const hint=current.picked.length===2 ?
    current.version==="a" ? "A new selection replaces the second apartment" : "Choose which apartment to remove when adding one"
    : "Choose two apartments";
  return `<div class="screen-head"><h2 tabindex="-1">Find an apartment</h2></div>
    <div class="stack">${[0,1,2].map(id=>flatCard(id,current.picked.includes(id)?"selected":"idle",true)).join("")}</div>
    <footer><p class="hint">${hint}</p>${action("Compare apartments "+arrow,"compare",current.picked.length!==2)}</footer>`;
}
function replacementScreen(){
  return `<h2 tabindex="-1">Which one should we replace?</h2>
    <p class="prompt">It will be replaced by the apartment measuring ${area(current.incoming)}.</p>
    <div class="stack">${current.picked.map(id=>`<button class="replace" data-replace="${id}" aria-label="Replace ${area(id)} with ${area(current.incoming)}">${flatCard(id,"compact")}${arrow}</button>`).join("")}</div>
    <footer>${action("Cancel","cancel",false,true)}</footer>`;
}
function compareScreen(){
  const pair=current.picked.map(id=>`<div class="specs">${flatCard(id,"side",false,area(id))}
    <dl><div><dt>Floor</dt><dd>${apartments[id].floor} of 14</dd></div><div><dt>View</dt><dd>${apartments[id].view}</dd></div></dl></div>`).join("");
  return `<h2 tabindex="-1">Compare</h2><div class="pair">${pair}</div>
    ${blind?"":'<div class="result wrong"><b>Different pair selected</b><small>Check the floor areas and try again.</small></div>'}
    <footer>${blind?action("Done","finish"):""}${action("Change selection","back",false,blind)}</footer>`;
}
function endScreen(){
  const info=current.completed;
  if(blind)return `<div class="blank"><h2 tabindex="-1">Thank you</h2><p>Your attempt is complete. You can hand the device back to the facilitator or save the log here.</p><button class="cta" data-export>Download CSV ↓</button></div>`;
  const another=current.version==="a"?"b":"a";
  return `<h2 tabindex="-1">${info.success?"Compare":"Attempt complete"}</h2>
    ${info.success?`<div class="pair">${current.picked.map(id=>flatCard(id,"side",false,area(id))).join("")}</div>`:""}
    <div class="result"><b>${info.success?"Target pair selected":info.result}</b>
      <span>${info.actions} actions · ${info.duration} s</span>
      <small>${info.errors?"Wrong comparisons — "+info.errors:"No incorrect comparisons."}</small>
    </div>
    <footer>${action("Try version "+versionName(another),"other")}
      <button data-section="logs" class="plain">View log</button></footer>`;
}
function paint(focus){
  const {version,page}=current;
  if(!blind){
    $("#rule").textContent=version==="a"
      ? "Selecting a third apartment replaces the second one. It’s easy to lose an option you meant to keep."
      : "Before changing the pair, the app asks which apartment to replace. Will this prevent mistakes?";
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
    log("Deselect "+area(id));
    current.picked.splice(index,1);
  }else if(current.picked.length<2){
    log("Choose "+area(id));current.picked.push(id);
  }else if(current.version==="a"){
    log("Choose "+area(id)+" · removed automatically "+area(current.picked[1]));
    current.picked[1]=id;
  }else{
    log("Choose "+area(id));current.incoming=id;current.page="replace";
  }
  $("#status").textContent="Selected "+(current.picked.map(area).join(", ")||"no apartments");
  paint('[data-pick="'+id+'"]');
}
function run(actionName){
  switch(actionName){
    case "cancel":
      log("Replacement cancelled");current.page="list";current.incoming=null;break;
    case "compare":
      if(current.picked.length!==2)return;
      log("Compare "+current.picked.map(area).join(" and "));
      current.pairs.push([...current.picked]);
      if(!blind && correct(current.picked))finish();
      else current.page="compare";
      break;
    case "back":log("Change selection");current.page="list";break;
    case "finish":finish();break;
    case "other":reset(current.version==="a"?"b":"a");return;
  }
  paint("h2");
}
function renderLogs(){
  $("#entries").innerHTML=historyList.length?historyList.map((info,i)=>
    `<article class="record">
      <div><h2>${i+1}. Version ${info.version}</h2><small>${info.result}</small></div>
      <div><p>Actions — ${info.actions} · Time — ${info.duration} s · Wrong comparisons — ${info.errors}</p>
        <small>Correct first pair — ${info.first.toLowerCase()}</small>
        <details><summary>View steps</summary><ol>${info.events.map(e=>`<li>${e.action} · ${e.seconds} s</li>`).join("")}</ol></details>
      </div>
    </article>`).join(""):'<div class="empty-log">Complete an attempt to see steps and timing.</div>';
  $("#logs [data-export]").hidden=!historyList.length;
}
function downloadLog(){
  if(!historyList.length)return;
  const rows=[["Mode","Attempt","Version","Deliverables","Correct first pair","Comparisons","Different pair","Actions","Seconds","Steps"]];
  historyList.forEach((v,i)=>rows.push([blind?"Session":"Demo",i+1,v.version,v.result,v.first,v.attempts,v.errors,v.actions,v.duration,v.events.map(e=>e.seconds+" s — "+e.action).join(" / ")]));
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
    log("Replace "+area(id)+" with "+area(current.incoming));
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
  $(".explain h1").textContent="Apartment selection";
  $(".kicker").textContent="Quiet Quarters";
  $("#variants").hidden=$("#rule").hidden=$("#tools").hidden=true;
  $("#pending").textContent="Your taps and time are recorded on this device. You can stop at any point.";
}
paint();
