"use strict";
const initial = () => ({step:0, filter:1, reverse:false, picked:[0,1], target:0, taken:null, day:1, time:null, sending:false, done:false});
let state = initial(), timer;
function chips(kind, labels, selected, title) {
  return `<div class="chips" role="group" aria-label="${title}">${labels.map((v,i)=>`<button class="chip" data-${kind}="${i}" aria-pressed="${i===selected}">${v}</button>`).join("")}</div>`;
}
function header(title,back=false) {
  return `<div class="screen-head">${back ? `<button class="back" data-run="back" aria-label="Back">${icon("M15 5l-7 7 7 7")}</button>` : ""}<h2 tabindex="-1">${title}</h2></div>`;
}
function results() {
  const list=apartments.filter(f=>f.room===state.filter);
  if(state.reverse)list.reverse();
  const count=state.picked.length;
  const blanks=`<div class="blank"><div class="empty-mark">${icon("M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",30)}</div><h3>No matches yet</h3><p>Try fewer rooms.</p>${action("Show 1-room apartments","clear",false,true)}</div>`;
  return header("Find an apartment") + chips("filter",rooms,state.filter,"Number of rooms") +
    (list.length ? `<div><div class="row counter"><span>Found ${list.length} apartments</span><button class="sort" data-run="sort">Price ${state.reverse ? "high to low" : "low to high"}</button></div>
      <div class="stack">${list.map(f=>flatCard(f.id,state.taken===f.id?"closed":state.picked.includes(f.id)?"selected":"idle",true)).join("")}</div></div>
      <footer><p class="hint">${["Choose up to two apartments","Add one more to compare","A new selection replaces the second apartment"][count]}</p>
      ${action(count===2?"Compare apartments "+arrow:"Book a viewing",count===2?"compare":"visit",!count)}</footer>` : blanks);
}
function comparison() {
  const intro=header("Compare",true);
  if(state.picked.length<2) return intro+`<div class="blank"><h3>Choose two apartments</h3><p>Select apartments in search. You can change your selection at any time.</p>${action("Back to search","list")}</div>`;
  return intro+`<div class="comparison">${state.picked.map(id=>{
    const f=apartments[id];
    return `<div class="specs">${flatCard(id,"side")}<dl>
      <div><dt>Area</dt><dd>${f.area} m²</dd></div>
      <div><dt>Floor</dt><dd>${f.floor} of 14</dd></div>
      <div><dt>View</dt><dd>${f.view}</dd></div>
    </dl><button class="cta" data-choose="${id}" aria-label="Choose apartment ${f.area} m²">Choose</button></div>`;
  }).join("")}</div><footer><p class="hint">Choose an apartment to visit</p></footer>`;
}
function substitute(){
  const candidates=apartments.filter(f=>f.id!==state.taken&&f.room===apartments[state.taken].room);
  return candidates.find(f=>state.picked.includes(f.id)) || candidates[0];
}
function appointment() {
  if(!state.picked.length&&(state.taken===null || state.target!==state.taken)) return header("Book a viewing",true)+`<div class="blank"><h3>Choose an apartment first</h3>${action("Back to search","list")}</div>`;
  if(state.done) return `<div class="blank"><div class="done-mark">${icon("M5 12l4 4 10-10",32)}</div><h2 tabindex="-1">Viewing scheduled</h2><p>${days[state.day]} at ${times[state.time]}</p>${flatCard(state.target,"summary")}<p>This is a demo. No booking was sent.</p></div><footer>${action("Back to search","list")}</footer>`;
  const start=header("Book a viewing",true);
  if(state.taken===state.target){
    const alt=substitute();
    return start+flatCard(state.target,"closed")+`<div class="notice" role="alert">This apartment has been reserved. You can view a similar one at the same time.</div>
      <div><h3 class="chip-title">Similar apartment</h3>${flatCard(alt.id,"summary")}</div>
      <footer><p class="hint">${days[state.day]} at ${times[state.time]} · time saved</p>${action("Choose "+alt.area+" m²","replace")}${action("All apartments","list",false,true)}</footer>`;
  }
  return start+flatCard(state.target,"summary")+
    `<div><h3 class="chip-title">Viewing date</h3>${chips("day",days,state.day,"Viewing date")}</div>
    <div><h3 class="chip-title">Available times</h3>${chips("time",times,state.time,"Viewing time")}</div>
    <footer><p class="hint">${state.time===null?"Choose a time":days[state.day]+" at "+times[state.time]}</p>
    ${state.sending?'<button class="cta" aria-busy="true" disabled><span class="loader">Checking time</span></button>':action("Confirm booking","send",state.time===null)}</footer>`;
}
function paint(focusKey, announce="") {
  const content=[results,comparison,appointment][state.step]();
  mock.innerHTML=content;
  $$(".steps button").forEach((el,i)=>el.setAttribute("aria-pressed",i===state.step));
  const incident=$("#incident");
  incident.querySelector("span").textContent=state.taken!==null?"Release in demo":"What if it’s already taken?";
  incident.disabled=state.taken===null&&(!state.picked.length || state.done);
  if(incident.disabled)incident.querySelector("span").textContent=state.done?"Demo complete":"Choose an apartment to check availability";
  if(focusKey) {
    const target=mock.querySelector(focusKey);
    if(target) target.focus({preventScroll:true});
  }
  $("#status").textContent=announce;
}
function reset(){
  clearTimeout(timer);
  state=initial();
  paint(null,"Demo reset");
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
    paint(null,"Reservation removed");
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
  paint('[data-pick="'+id+'"]',"Apartments selected: "+state.picked.length);
}
function send(){
  if(state.time===null||state.target===state.taken||state.sending)return;
  state.sending=true;
  paint(null,"Checking time");
  timer=setTimeout(()=>{
    state.sending=false;
    state.done=true;
    paint($("#demo").hidden?null:"h2","Demo viewing confirmed");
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
    return paint('[data-'+key+'="'+d[key]+'"]',key==="filter"?(state.filter===3?"No apartments":"List updated"):"");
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
    ["Available","Tap anywhere on the card to choose an apartment. The tap target covers both the floor plan and the text.",flatCard(0,"idle")],
    ["Selected","An outline and a tick reinforce the colour change. Tap again to deselect. You can select up to two apartments.",flatCard(0,"selected")],
    ["Compare","The floor plan moves to the top in a narrow column. Details for both apartments line up across rows.",flatCard(0,"side")],
    ["Reserved","The card explains why selection is unavailable. At booking, the app offers a similar apartment and keeps the date and time.",flatCard(0,"closed")]
  ];
  const actions=[
    ["Filters and time slots","Only one option can be active in each group. Changing the room count clears the selected apartments.",chips("filter",rooms,1,"Sample filter")],
    ["No time selected","The button stays disabled until you choose a time. A hint appears just above it.",'<div class="stack"><p class="hint">Choose a time</p>'+action("Confirm booking","send",true)+"</div>"],
    ["Confirmation","The selected time appears above the button so you can check it before confirming.",'<div class="stack"><p class="hint">Tomorrow at 16:00</p>'+action("Confirm booking","send")+"</div>"],
    ["Checking availability","The button is disabled while the request is pending. Changing the time cancels the check.",'<button class="cta" aria-busy="true" disabled><span class="loader">Checking time</span></button>']
  ];
  const group=items=>`<div class="components">${items.map(([name,rule,demo])=>`<section><div class="example" inert>${demo}</div><h3>${name}</h3><p>${rule}</p></section>`).join("")}</div>`;
  $("#variants").innerHTML=group(examples)+'<h2 class="variants-title">Selection and confirmation</h2>'+group(actions);
  const tokens=[["primary","Action"],["ink","Text"],["canvas","Screen"],["warning","Accent"],["issue","Error"],["success","Success"]];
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
