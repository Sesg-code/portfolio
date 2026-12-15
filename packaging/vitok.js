"use strict";
const $=q=>document.querySelector(q);
const ink="#211309", orange="#ff6814";
const wordmark=`<path fill-rule="evenodd" d="
 M0 1H23Q42 1 42 21V34Q42 42 34 46Q44 48 44 61V79Q44 99 24 99H0Z
 M17 20V39H21Q25 39 25 34V25Q25 20 21 20Z M17 56V79H21Q26 79 26 73V62Q26 56 21 56Z
 M46 1H62V42L72 1H88V99H72V55L62 99H46Z M90 1H129V23H118V99H101V23H90Z
 M152 0Q174 0 174 26V74Q174 100 152 100Q130 100 130 74V26Q130 0 152 0Z
 M152 21Q148 21 148 26V74Q148 79 152 79Q156 79 156 74V26Q156 21 152 21Z
 M176 1H193V39L203 1H222L208 45L222 99H203L193 58V99H176Z"/>`;
const logo=(x,y,w,h)=>`<g transform="translate(${x} ${y}) scale(${w/222} ${h/100})">${wordmark}</g>`;
const orbit=(x,y,angle,rx,ry)=>`<g transform="translate(${x} ${y}) rotate(${angle})" fill="none" stroke="${ink}" stroke-width="${ry*.029}">
  ${Array.from({length:10},(_,i)=>`<ellipse rx="${rx*(1-i*.074)}" ry="${ry*(1-i*.082)}"/>`).join("")}</g>`;
const text=(x,y,size,content,anchor="start",weight=400)=>`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${content}</text>`;
const lines=(x,y,content,size=3.1,spacing=4.4)=>content.map((s,i)=>text(x,y+spacing*i,size,s)).join("");
const info=(x,y,size)=>["МЫЛО ДЛЯ РУК","Инжир и кедр","300 мл"].map((s,i)=>text(x,y+size*1.35*i,size,s,"middle")).join("");
const stroke=(d,fold=false)=>`<path fill="none" d="${d}" stroke="${fold?"#9b135d":"#163fba"}" stroke-width=".34" ${fold?'stroke-dasharray="2 1.6"':""}/>`;
const svg=(w,h,body,description)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}" role="img" aria-label="${description}" fill="${ink}"><title>${description}</title>${body}</svg>`;

function label(marked){
  return svg(206,86,`
    <rect x="3" y="3" width="200" height="80" fill="${orange}"/>
    ${logo(76,6,54,18)}${orbit(103,45,-29,29,14)}${info(103,69,4.1)}
    ${logo(10,11,20,7.5)}
    ${lines(10,29,["Жидкое мыло для рук","с ароматом инжира и кедра."])}
    ${lines(10,49,["Нанесите на влажные руки,","вспеньте и смойте водой."])}
    ${text(10,75,3.3,"300 мл")}
    ${text(151,17,3.1,"АРОМАТ № 01","start",700)}
    ${lines(151,30,["Зелёные листья инжира,","сладкая мякоть и сухая","древесина кедра."])}
    ${orbit(160,63,-29,10,5)}
    ${text(151,76,2.4,"КОНЦЕПТ   /   2026")}
    ${marked?stroke("M3 3H203V83H3Z"):""}`, "Виток · этикетка 200 × 80 мм · концепт");
}

function carton(marked){
  // Four 80 mm faces, a 14 mm glue flap, two tuck flaps and four dust flaps.
  const contour="M17 100L20 61L26 55H88L94 61L97 100 V20 H100 V12 Q100 4 108 4 H166 Q174 4 174 12 V20 H177 V100 L180 61L186 55H248L254 61L257 100 H286 Q297 114 308 100 H337 V272 V352 H334 V360 Q334 368 326 368 H268 Q260 368 260 360 V352 H257 V272 L254 311L248 317H186L180 311L177 272 H97 L94 311L88 317H26L20 311L17 272 L3 263V109Z";
  const creases="M17 100H257 M17 272H97 M177 272H337 M17 100V272 M97 100V272 M177 100V272 M257 100V272 M100 20H174 M260 352H334";
  return svg(340,372,`
    <path d="${contour}" fill="${orange}"/>
    <path d="M17 100L3 109V263L17 272Z" fill="#ffc28f"/>
    ${logo(100.5,107,73,33)}${orbit(137,184,-51,47,25)}${info(137,239,5.7)}
    ${orbit(137,60,-51,32,17)}
    ${text(25,118,3.1,"01    /    ИНЖИР И КЕДР","start",700)}
    ${lines(25,153,["Зелёные листья инжира,","сладкая мякоть и сухая","древесина кедра."],4.1,5.6)}
    ${text(25,258,3.4,"300 мл")}
    ${text(25,205,3.1,"ПРИМЕНЕНИЕ","start",700)}
    ${lines(25,212,["Нанесите на влажные руки,","вспеньте и смойте водой."])}
    ${logo(265,113,36,14)}
    ${lines(265,150,["Виток за витком.","На кончиках пальцев","и на срезе кедра."],4.5,6)}
    ${orbit(296,211,-29,33,16)}
    ${text(265,259,3.1,"КОНЦЕПТ УПАКОВКИ   /   2026")}
    ${marked?stroke(contour)+stroke(creases,true):""}`, "Виток · развёртка коробки 80 × 80 × 172 мм · концепт");
}

const layouts={
  label:{name:"Этикетка",size:"200 × 80 мм",render:label,description:"Название и аромат собраны по центру. Когда этикетка огибает флакон, описание аромата и способ применения уходят на оборот. Между краями остаётся зазор для стыка."},
  carton:{name:"Коробка",size:"80 × 80 × 172 мм",render:carton,description:"Лицевая грань повторяет этикетку, а на крышке остаётся один знак. На схеме видны четыре грани, клапаны и светлая полоса для склейки слева."}
};
let fileURL;
function render(){
  const key=location.hash.slice(1);
  const current=Object.hasOwn(layouts,key)?key:"product";
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.hash==="#"+current)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  const selected=layouts[current];
  $("#product").hidden=!!selected;
  $("#layout").hidden=!selected;
  if(!selected)return;
  const marked=$("#guides").checked;
  const art=selected.render(marked);
  $("#art").innerHTML=art;
  $("#name").textContent=selected.name;
  $("#size").textContent=selected.size;
  $("#description").textContent=selected.description;
  $("#legend").innerHTML=marked?'<div class="key"><b></b>Линия реза</div>'+(current==="carton"?'<div class="key fold"><b></b>Линия сгиба</div>':""):"";
  if(fileURL)URL.revokeObjectURL(fileURL);
  fileURL=URL.createObjectURL(new Blob([art],{type:"image/svg+xml;charset=utf-8"}));
  $("#download").href=fileURL;
  $("#download").download="Vitok-"+current+(marked?"-guides":"")+".svg";
}
$(".word").innerHTML=svg(222,100,wordmark,"Виток");
$("#guides").addEventListener("change",render);
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0)});
const modal=$("dialog");
let zoom;
function scale(n){
  zoom=Math.max(1,Math.min(n,4));
  $("#large").style.width=$("#large").style.height=zoom*100+"%";
  $("output").value=zoom*100+"%";
  $("#in").disabled=zoom===4;
  $("#out").disabled=zoom===1;
  const area=$(".viewport");
  area.scrollLeft=(area.scrollWidth-area.clientWidth)/2;
  area.scrollTop=(area.scrollHeight-area.clientHeight)/2;
}
$("#enlarge").onclick=()=>{$("#large").innerHTML=$("#art").innerHTML;modal.showModal();scale(1)};
$("#close").onclick=()=>modal.close();
$("#in").onclick=()=>scale(zoom+.5);
$("#out").onclick=()=>scale(zoom-.5);
render();
