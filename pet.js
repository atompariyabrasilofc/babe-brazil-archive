(()=>{
const dialog=document.getElementById("pet-dialog"),app=document.getElementById("pet-app");if(!dialog||!app)return;
const key="babeBoemPetV1",initial={hunger:75,love:75,energy:75};
let state={...initial},pos={x:2,y:2},items=[],counts={tulips:0,sunflowers:0,stars:0};
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}};
try{state={...initial,...JSON.parse(localStorage.getItem(key)||"{}")}}catch(e){}
function update(){["hunger","love","energy"].forEach(k=>$( "pet-"+(k==="love"?"love":k)).value=state[k]);const avg=(state.hunger+state.love+state.energy)/3;$("pet-mood").textContent=avg>70?"BoonBoem está muito feliz!":avg>40?"BoonBoem quer um pouco de atenção.":"BoonBoem está precisando de cuidados."; $("pet-status").textContent=avg>70?"Continue assim, ele adora sua companhia!":"Escolha uma atividade para cuidar dele.";save()}
function act(action){if(action==="feed")state.hunger=Math.min(100,state.hunger+25);if(action==="love")state.love=Math.min(100,state.love+25);if(action==="play"){state.energy=Math.max(0,state.energy-12);state.love=Math.min(100,state.love+18);state.hunger=Math.max(0,state.hunger-8)}update()}
app.querySelectorAll("[data-pet-action]").forEach(b=>b.onclick=()=>act(b.dataset.petAction));
app.querySelectorAll("[data-pet-tab]").forEach(b=>b.onclick=()=>{app.querySelectorAll("[data-pet-tab]").forEach(x=>x.classList.toggle("active",x===b));$("pet-care-panel").hidden=b.dataset.petTab!=="care";$("pet-adventure-panel").hidden=b.dataset.petTab!=="adventure";if(b.dataset.petTab==="adventure")draw()});
function reset(){pos={x:2,y:2};counts={tulips:0,sunflowers:0,stars:0};items=[];const types=["tulips","sunflowers","stars"];for(let i=0;i<9;i++){const x=Math.floor(Math.random()*5),y=Math.floor(Math.random()*5);if(x===2&&y===2)continue;items.push({x,y,type:types[i%3]})}draw();message("Colete os itens do jardim!")}
function message(t){$("pet-adventure-message").textContent=t}
function draw(){const board=$("pet-adventure-board");board.innerHTML="";for(let y=0;y<5;y++)for(let x=0;x<5;x++){const cell=document.createElement("div");cell.className="pet-cell";const it=items.find(i=>i.x===x&&i.y===y);cell.textContent=x===pos.x&&y===pos.y?"🐈‍⬛":it?(it.type==="tulips"?"🌷":it.type==="sunflowers"?"🌻":"⭐"):"";board.append(cell)}$("pet-tulips").textContent=counts.tulips;$("pet-sunflowers").textContent=counts.sunflowers;$("pet-stars").textContent=counts.stars}
function move(dir){const dx=dir==="left"?-1:dir==="right"?1:0,dy=dir==="up"?-1:dir==="down"?1:0;pos.x=Math.max(0,Math.min(4,pos.x+dx));pos.y=Math.max(0,Math.min(4,pos.y+dy));const ix=items.findIndex(i=>i.x===pos.x&&i.y===pos.y);if(ix>=0){const it=items.splice(ix,1)[0];counts[it.type]++;message("BoonBoem encontrou "+(it.type==="tulips"?"uma tulipa!":it.type==="sunflowers"?"um girassol!":"uma estrela!"));if(!items.length)message("Aventura concluída! BoonBoem coletou todos os itens!");}draw()}
app.querySelectorAll("[data-move]").forEach(b=>b.onclick=()=>move(b.dataset.move));$("pet-adventure-reset").onclick=reset;
dialog.querySelector("#pet-close").onclick=()=>dialog.close();dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
window.addEventListener("keydown",e=>{if(!dialog.open||$("pet-adventure-panel").hidden)return;const m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"}[e.key];if(m){e.preventDefault();move(m)}});
window.addEventListener("babe-pet:open",()=>{update();reset()});update();reset();
})();