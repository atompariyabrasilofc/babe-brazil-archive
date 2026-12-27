(()=>{
const dialog=document.getElementById("pet-dialog"),app=document.getElementById("pet-app");
if(!dialog||!app)return;
const key="babeBoemPetV2",initial={hunger:82,energy:82,hygiene:82,happiness:88,coins:30,lastUpdate:Date.now(),sleeping:false};
let state={...initial},room="playroom",pos={x:3,y:3},items=[],counts={tulips:0,sunflowers:0,stars:0},moves=0,finished=false;
const $=id=>document.getElementById(id),clamp=n=>Math.max(0,Math.min(100,n));
const save=()=>{state.lastUpdate=Date.now();try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}};
try{const stored=JSON.parse(localStorage.getItem(key)||"{}");state={...initial,...stored};}catch(e){}
function applyElapsed(){const mins=Math.max(0,Math.min(720,(Date.now()-(state.lastUpdate||Date.now()))/60000));state.hunger=clamp(state.hunger-mins*.65);state.hygiene=clamp(state.hygiene-mins*.22);state.happiness=clamp(state.happiness-mins*.18);if(!state.sleeping)state.energy=clamp(state.energy-mins*.35);else state.energy=clamp(state.energy+mins*.8);state.lastUpdate=Date.now();}
function speak(text){$("pet-speech").textContent=text;$("boem-note").textContent=text;}
function mood(){if(state.sleeping)return ["BoonBoem está dormindo 😴","Shhh... ele está descansando."];if(state.hunger<25)return ["BoonBoem está com fome 🍚","A barriguinha dele está vazia."];if(state.energy<22)return ["BoonBoem está sonolento 💤","Está na hora de descansar um pouquinho."];if(state.hygiene<25)return ["BoonBoem precisa de um banho 🫧","Vamos deixar esse neném limpinho?"];if(state.happiness<30)return ["BoonBoem está tristinho 🥺","Um carinho ou uma brincadeira pode ajudar."];if(state.happiness>75)return ["BoonBoem está muito feliz! ♡","Ele adora passar o tempo com você!"];return ["BoonBoem está bem!","O que vamos fazer agora?"];}
function render(){
 ["hunger","energy","hygiene","happiness"].forEach(k=>$("pet-"+k).value=state[k]);$("pet-coins").textContent=state.coins;
 const m=mood();$("pet-mood").textContent=m[0];$("pet-status").textContent=m[1];
 $("boem-character-wrap").classList.toggle("sleeping",state.sleeping);
 $("boem-character-wrap").classList.toggle("tired",state.energy<25&&!state.sleeping);
 const labels={playroom:"SALA DE BRINCAR",kitchen:"COZINHA",bathroom:"BANHEIRO",bedroom:"QUARTO"};$("boem-room-label").textContent=labels[room];
 const rooms={
 playroom:[["🎾 Brincar","play"],["♡ Fazer carinho","pet"]],
 kitchen:[["🍓 Morango · 5 moedas","strawberry"],["🍲 Comidinha · 8 moedas","meal"],["🥛 Leite · 6 moedas","milk"]],
 bathroom:[["🛁 Dar banho","bath"],["🧼 Escovar e limpar","clean"]],
 bedroom:[[state.sleeping?"☀️ Acordar":"🌙 Colocar para dormir","sleep"]]
 };
 $("boem-room-actions").innerHTML=rooms[room].map(([label,action])=>'<button type="button" data-boem-action="'+action+'">'+label+'</button>').join("");
 app.querySelectorAll("[data-boem-room]").forEach(b=>b.classList.toggle("active",b.dataset.boemRoom===room));
 save();
}
function action(a){
 if(state.sleeping&&a!=="sleep"){speak("BoonBoem está dormindo. Acorde-o com carinho primeiro. 😴");return;}
 if(a==="strawberry"||a==="meal"||a==="milk"){
  const price={strawberry:5,meal:8,milk:6}[a];if(state.coins<price){speak("Você não tem moedas suficientes. Brinque um pouco para ganhar moedas!");return;}
  state.coins-=price;state.hunger=clamp(state.hunger+(a==="meal"?34:a==="milk"?23:18));state.happiness=clamp(state.happiness+7);speak(a==="strawberry"?"Nhac! BoonBoem adorou o moranguinho! 🍓":a==="milk"?"Glup, glup! Que leitinho gostoso! 🥛":"Oba! Barriguinha cheia! 🍲");
 }
 if(a==="bath"){state.hygiene=clamp(state.hygiene+48);state.happiness=clamp(state.happiness+5);state.energy=clamp(state.energy-5);speak("Splash! BoonBoem ficou cheirosinho depois do banho! 🫧");}
 if(a==="clean"){state.hygiene=clamp(state.hygiene+25);speak("Prontinho! BoonBoem está limpinho! 🧼");}
 if(a==="sleep"){state.sleeping=!state.sleeping;if(state.sleeping){speak("Boa noite, BoonBoem! Durma bem. 🌙");}else{speak("Bom dia! BoonBoem acordou descansado! ☀️");}}
 if(a==="play"){if(state.energy<12){speak("BoonBoem está cansado demais para brincar. Vamos descansar?");return;}state.energy=clamp(state.energy-16);state.hunger=clamp(state.hunger-7);state.happiness=clamp(state.happiness+22);state.coins+=3;speak("Uhuuu! BoonBoem se divertiu e você ganhou 3 moedas! 🎉");}
 if(a==="pet"){state.happiness=clamp(state.happiness+14);speak("Purrr... BoonBoem ama receber carinho! ♡");}
 render();
}
app.addEventListener("click",e=>{const b=e.target.closest("[data-boem-action]");if(b)action(b.dataset.boemAction);const r=e.target.closest("[data-boem-room]");if(r){room=r.dataset.boemRoom;render();speak(({playroom:"Vamos brincar? 🧸",kitchen:"O que será que vamos comer hoje? 🍓",bathroom:"Hora de ficar limpinho! 🛁",bedroom:"Um cantinho aconchegante para descansar. 🛏️"})[room]);}});
app.querySelectorAll("[data-pet-tab]").forEach(b=>b.addEventListener("click",()=>{app.querySelectorAll("[data-pet-tab]").forEach(x=>x.classList.toggle("active",x===b));$("pet-care-panel").hidden=b.dataset.petTab!=="care";$("pet-adventure-panel").hidden=b.dataset.petTab!=="adventure";if(b.dataset.petTab==="adventure"&&!items.length&&!finished)reset();}));
function message(t){$("pet-adventure-message").textContent=t}
function draw(){const board=$("pet-adventure-board");board.innerHTML="";for(let y=0;y<7;y++)for(let x=0;x<7;x++){const cell=document.createElement("div");cell.className="pet-cell";const it=items.find(i=>i.x===x&&i.y===y);if(x===pos.x&&y===pos.y){cell.classList.add("pet-player-cell");const img=document.createElement("img");img.src="assets/BoonBoem/1.png";img.alt="BoonBoem";img.draggable=false;cell.append(img);}else if(it){cell.textContent=it.type==="tulips"?"🌷":it.type==="sunflowers"?"🌻":"⭐";}board.append(cell);}$("pet-tulips").textContent=counts.tulips;$("pet-sunflowers").textContent=counts.sunflowers;$("pet-stars").textContent=counts.stars;$("pet-moves").textContent=moves;$("pet-progress").textContent=(12-items.length)+"/12";}
function reset(){pos={x:3,y:3};counts={tulips:0,sunflowers:0,stars:0};moves=0;finished=false;items=[];const spots=[];for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(x!==3||y!==3)spots.push({x,y});for(let i=spots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]];}const types=["tulips","sunflowers","stars"];for(let i=0;i<12;i++)items.push({...spots[i],type:types[i%3]});draw();message("Encontre os 12 itens escondidos pelo jardim e ajude BoonBoem a completar a aventura!");}
function move(dir){if(finished)return;const dx=dir==="left"?-1:dir==="right"?1:0,dy=dir==="up"?-1:dir==="down"?1:0,nx=pos.x+dx,ny=pos.y+dy;if(nx<0||nx>6||ny<0||ny>6)return;pos={x:nx,y:ny};moves++;const ix=items.findIndex(i=>i.x===pos.x&&i.y===pos.y);if(ix>=0){const it=items.splice(ix,1)[0];counts[it.type]++;message(it.type==="tulips"?"BoonBoem encontrou uma tulipa! 🌷":it.type==="sunflowers"?"Um girassol para BoonBoem! 🌻":"Uma estrela brilhante! ⭐");}if(items.length===0){finished=true;message("Aventura concluída! BoonBoem encontrou todos os 12 itens em "+moves+" movimentos. Parabéns!");}draw();}
app.querySelectorAll("[data-move]").forEach(b=>b.addEventListener("click",()=>move(b.dataset.move)));$("pet-adventure-reset").addEventListener("click",reset);$("pet-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});window.addEventListener("keydown",e=>{if(!dialog.open||$("pet-adventure-panel").hidden)return;const m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"}[e.key];if(m){e.preventDefault();move(m);}});window.addEventListener("babe-pet:open",()=>{applyElapsed();render();reset();});applyElapsed();render();reset();setInterval(()=>{if(dialog.open){applyElapsed();render();}},60000);
})();
