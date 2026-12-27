(()=>{
const dialog=document.getElementById("pet-dialog"),app=document.getElementById("pet-app");
if(!dialog||!app)return;
const key="babeBoemPetV1",initial={hunger:75,love:75,energy:75};
let state={...initial},pos={x:3,y:3},items=[],counts={tulips:0,sunflowers:0,stars:0},moves=0,finished=false;
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}};
try{state={...initial,...JSON.parse(localStorage.getItem(key)||"{}")}}catch(e){}
function update(){
 ["hunger","love","energy"].forEach(k=>$("pet-"+k).value=state[k]);
 const avg=(state.hunger+state.love+state.energy)/3;
 $("pet-mood").textContent=avg>70?"BoonBoem está muito feliz!":avg>40?"BoonBoem quer um pouco de atenção.":"BoonBoem está precisando de cuidados.";
 $("pet-status").textContent=avg>70?"Continue assim, ele adora sua companhia!":"Escolha uma atividade para cuidar dele.";
 save();
}
function act(action){
 if(action==="feed")state.hunger=Math.min(100,state.hunger+25);
 if(action==="love")state.love=Math.min(100,state.love+25);
 if(action==="play"){state.energy=Math.max(0,state.energy-12);state.love=Math.min(100,state.love+18);state.hunger=Math.max(0,state.hunger-8)}
 update();
}
app.querySelectorAll("[data-pet-action]").forEach(b=>b.addEventListener("click",()=>act(b.dataset.petAction)));
app.querySelectorAll("[data-pet-tab]").forEach(b=>b.addEventListener("click",()=>{
 app.querySelectorAll("[data-pet-tab]").forEach(x=>x.classList.toggle("active",x===b));
 $("pet-care-panel").hidden=b.dataset.petTab!=="care";
 $("pet-adventure-panel").hidden=b.dataset.petTab!=="adventure";
 if(b.dataset.petTab==="adventure"&&!items.length&&!finished)reset();
}));
function message(t){$("pet-adventure-message").textContent=t}
function draw(){
 const board=$("pet-adventure-board");board.innerHTML="";
 for(let y=0;y<7;y++)for(let x=0;x<7;x++){
  const cell=document.createElement("div");cell.className="pet-cell";
  const it=items.find(i=>i.x===x&&i.y===y);
  if(x===pos.x&&y===pos.y){
   cell.classList.add("pet-player-cell");
   const img=document.createElement("img");img.src="assets/BoonBoem/1.png";img.alt="BoonBoem";img.draggable=false;cell.append(img);
  }else if(it){
   cell.textContent=it.type==="tulips"?"🌷":it.type==="sunflowers"?"🌻":"⭐";
   cell.setAttribute("aria-label",it.type==="tulips"?"Tulipa":it.type==="sunflowers"?"Girassol":"Estrela");
  }
  board.append(cell);
 }
 $("pet-tulips").textContent=counts.tulips;
 $("pet-sunflowers").textContent=counts.sunflowers;
 $("pet-stars").textContent=counts.stars;
 $("pet-moves").textContent=moves;
 $("pet-progress").textContent=(12-items.length)+"/12";
}
function reset(){
 pos={x:3,y:3};counts={tulips:0,sunflowers:0,stars:0};moves=0;finished=false;items=[];
 const spots=[];
 for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(x!==3||y!==3)spots.push({x,y});
 for(let i=spots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]]}
 const types=["tulips","sunflowers","stars"];
 for(let i=0;i<12;i++)items.push({...spots[i],type:types[i%3]});
 draw();message("Encontre os 12 itens escondidos pelo jardim e ajude BoonBoem a completar a aventura!");
}
function move(dir){
 if(finished)return;
 const dx=dir==="left"?-1:dir==="right"?1:0,dy=dir==="up"?-1:dir==="down"?1:0;
 const nx=pos.x+dx,ny=pos.y+dy;
 if(nx<0||nx>6||ny<0||ny>6)return;
 pos={x:nx,y:ny};moves++;
 const ix=items.findIndex(i=>i.x===pos.x&&i.y===pos.y);
 if(ix>=0){
  const it=items.splice(ix,1)[0];counts[it.type]++;
  message(it.type==="tulips"?"BoonBoem encontrou uma tulipa! 🌷":it.type==="sunflowers"?"Um girassol para BoonBoem! 🌻":"Uma estrela brilhante! ⭐");
 }
 if(items.length===0){finished=true;message("Aventura concluída! BoonBoem encontrou todos os 12 itens em "+moves+" movimentos. Parabéns!");}
 draw();
}
app.querySelectorAll("[data-move]").forEach(b=>b.addEventListener("click",()=>move(b.dataset.move)));
$("pet-adventure-reset").addEventListener("click",reset);
$("pet-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
window.addEventListener("keydown",e=>{
 if(!dialog.open||$("pet-adventure-panel").hidden)return;
 const m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"}[e.key];
 if(m){e.preventDefault();move(m)}
});
window.addEventListener("babe-pet:open",()=>{update();reset()});
update();reset();
})();