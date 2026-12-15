"use strict";

if (window.self !== window.top) document.documentElement.classList.add("embedded");

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const mock = $("#mock");
const icon = (path, size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const tick = icon("M5 12l4 4 10-10",17);
const arrow = icon("M4 12h16m-6-6 6 6-6 6");
const days = ["Сегодня","Завтра","Послезавтра"];
const times = ["10:00","13:00","16:00","18:00"];
const rooms = ["Студия","1","2","3+"];
const apartments = [
  [1,"38,4","5,6",5,2,"Во двор","M33 8V72 M8 42H31 M33 55H72 M54 55V72"],
  [1,"41,2","6,0",9,2,"На парк","M44 8V43 M8 43H72 M27 43V72 M27 56H42 M42 43V72"],
  [1,"43,0","6,3",12,3,"Во двор","M41 8V48 M8 48H72 M52 48V72 M28 48V72 M56 8V18H72"],
  [0,"25,3","4,1",6,1,"На парк","M8 50H34V72 M56 8V40 M56 40H72"],
  [0,"27,1","4,4",10,2,"Во двор","M8 8V30H35V8 M57 8V72 M57 51H72"],
  [2,"54,9","7,9",4,1,"Во двор","M8 36H72 M39 8V36 M26 36V72 M26 52H51 M51 36V72"],
  [2,"60,8","8,7",8,3,"На парк","M8 34H72 M26 8V34 M52 8V34 M36 34V72 M9 52H36 M20 52V72"]
].map(([room,area,price,floor,building,view,walls],id) => ({
  id,room,area,price,floor,building,view,walls,
  name:room === 0 ? "Студия" : room + "-комнатная"
}));
function plan(flat) {
  return `<span class="flat-plan"><svg viewBox="0 0 80 80" aria-hidden="true">
    <g fill="none" stroke="currentColor"><rect x="8" y="8" width="64" height="64" stroke-width="3"/><path d="${flat.walls}" stroke-width="2.4"/>
    <path d="M15 8h8m26 0h8M8 15v14m64 10v10M38 72h9" stroke="white" stroke-width="1.7"/></g>
  </svg></span>`;
}
function flatCard(id, mode, interactive=false, detail=null) {
  const f=apartments[id];
  const selectable=["selected","idle"].includes(mode);
  const closed=mode==="closed";
  const tag=interactive && selectable ? "button":"div";
  const attrs=tag==="button" ? `data-pick="${id}" aria-pressed="${mode==="selected"}"`:"";
  return `<${tag} class="flat ${mode}" ${attrs}>${plan(f)}
    <span class="flat-info"><strong>${f.name}</strong>
      <small>${detail ?? (mode==="side" ? "Корпус "+f.building : `${f.area} м² · ${f.floor}/14 эт. · корп. ${f.building}`)}</small>
      <b>${f.price} млн ₽</b>
      ${closed ? "<em>Забронирована</em>" : ""}
    </span>
    ${selectable ? `<span class="check" aria-hidden="true">${mode==="selected" ? tick : ""}</span>` : ""}
  </${tag}>`;
}
function action(text, key, disabled=false, secondary=false) {
  return `<button class="cta${secondary ? " ghost" : ""}" data-run="${key}" ${disabled ? "disabled" : ""}>${text}</button>`;
}
