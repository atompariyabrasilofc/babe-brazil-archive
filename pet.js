(()=>{
const dialog=document.getElementById("pet-dialog"),app=document.getElementById("pet-app");
if(!dialog||!app)return;
const key="babeBoemPetV2",initial={hunger:82,energy:82,hygiene:82,happiness:88,coins:30,lastUpdate:Date.now(),sleeping:false};
let state={...initial},room="playroom",pos={x:3,y:3},items=[],counts={tulips:0,sunflowers:0,stars:0},moves=0,finished=false;
const firstDayKey="babeBoemFirstDayV1";
let firstDay={done:false,xp:0,heated:false,cleaned:false,rotated:false,relation:"",nickname:"",hatchClicks:0,eggNote:"",eggAccessories:[],eggDrawing:"",eggColor:"#f4e6cf",eggPattern:"none",eggPatternColor:"#353535"};
try{firstDay={...firstDay,...JSON.parse(localStorage.getItem(firstDayKey)||"{}")};}catch(e){}
const saveFirstDay=()=>{try{localStorage.setItem(firstDayKey,JSON.stringify(firstDay));}catch(e){}};
const $=id=>document.getElementById(id),clamp=n=>Math.max(0,Math.min(100,n));
const save=()=>{state.lastUpdate=Date.now();try{localStorage.setItem(key,JSON.stringify(state))}catch(e){}};
try{const stored=JSON.parse(localStorage.getItem(key)||"{}");state={...initial,...stored};}catch(e){}
function applyElapsed(){const mins=Math.max(0,Math.min(720,(Date.now()-(state.lastUpdate||Date.now()))/60000));state.hunger=clamp(state.hunger-mins*.65);state.hygiene=clamp(state.hygiene-mins*.22);state.happiness=clamp(state.happiness-mins*.18);if(!state.sleeping)state.energy=clamp(state.energy-mins*.35);else state.energy=clamp(state.energy+mins*.8);state.lastUpdate=Date.now();}
function speak(text){const prefix=firstDay.done&&firstDay.relation?firstDay.relation+", ":"";const line=prefix+text;$("pet-speech").textContent=line;$("boem-note").textContent=line;}
function mood(){if(state.sleeping)return ["BoonBoem está dormindo 😴","Shhh... ele está descansando."];if(state.hunger<25)return ["BoonBoem está com fome 🍚","A barriguinha dele está vazia."];if(state.energy<22)return ["BoonBoem está sonolento 💤","Está na hora de descansar um pouquinho."];if(state.hygiene<25)return ["BoonBoem precisa de um banho 🫧","Vamos deixar esse neném limpinho?"];if(state.happiness<30)return ["BoonBoem está tristinho 🥺","Um carinho ou uma brincadeira pode ajudar."];if(state.happiness>75)return ["BoonBoem está muito feliz! ♡","Ele adora passar o tempo com você!"];return ["BoonBoem está bem!","O que vamos fazer agora?"];}
/* BoonBoem animation frames */
const animationFrames={
 idle:new Date().getMonth()===11?[14,15,16,17,18,19,20,21,22,23,24,25,26,27].map(n=>"assets/BoonBoem/Natal/"+n+".png"):Array.from({length:8},(_,i)=>"assets/BoonBoem/Animacoes/parado/"+(i+1)+".png"),
 sleep:Array.from({length:6},(_,i)=>"assets/BoonBoem/Animacoes/dormindo/"+(i+1)+".png"),
 walk:Array.from({length:6},(_,i)=>"assets/BoonBoem/Animacoes/andando/"+(i+1)+".png"),
 dance:Array.from({length:7},(_,i)=>"assets/BoonBoem/Animacoes/brincando/musica_danca_girando/"+(i+1)+".png")
};
let animationMode="idle",animationIndex=0,animationTimer=null;
function setCharacterAnimation(mode){
 if(!animationFrames[mode])mode="idle";
 if(animationMode===mode&&animationTimer)return;
 animationMode=mode;animationIndex=0;
 if(animationTimer){clearInterval(animationTimer);animationTimer=null;}
 const img=$("boem-character");if(!img)return;
 const frames=animationFrames[mode];
 // Nenhum quadro é solicitado nem temporizador é iniciado enquanto o jogo estiver fechado.
 if(!dialog.open)return;
 img.src=frames[0];
 const show=()=>{animationIndex=(animationIndex+1)%frames.length;img.src=frames[animationIndex];};
 animationTimer=setInterval(show,mode==="sleep"?360:180);
}
window.addEventListener("babe-pet:open",()=>{
 setCharacterAnimation(state.sleeping?"sleep":"idle");
});
dialog.addEventListener("close",()=>{
 if(animationTimer){clearInterval(animationTimer);animationTimer=null;}
});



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
 setCharacterAnimation(state.sleeping?"sleep":"idle");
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
 if(a==="play"){setCharacterAnimation("walk");setTimeout(()=>setCharacterAnimation(state.sleeping?"sleep":"idle"),1100);}
}
app.addEventListener("click",e=>{const b=e.target.closest("[data-boem-action]");if(b)action(b.dataset.boemAction);const r=e.target.closest("[data-boem-room]");if(r){room=r.dataset.boemRoom;render();speak(({playroom:"Vamos brincar? 🧸",kitchen:"O que será que vamos comer hoje? 🍓",bathroom:"Hora de ficar limpinho! 🛁",bedroom:"Um cantinho aconchegante para descansar. 🛏️"})[room]);}});
app.querySelectorAll("[data-pet-tab]").forEach(b=>b.addEventListener("click",()=>{app.querySelectorAll("[data-pet-tab]").forEach(x=>x.classList.toggle("active",x===b));$("pet-care-panel").hidden=b.dataset.petTab!=="care";$("pet-adventure-panel").hidden=b.dataset.petTab!=="adventure";$("pet-album-panel").hidden=b.dataset.petTab!=="album";if(b.dataset.petTab==="adventure"&&!items.length&&!finished)reset();if(b.dataset.petTab==="album")renderEggAlbum();}));

const boemStories={
 star:{title:"A Estrelinha que Tinha Medo do Escuro",text:"Lá no alto do céu, uma estrelinha pequenina brilhava bem fraquinho. Ela tinha medo de quando a noite ficava escura. A Lua se aproximou e disse: Você não precisa iluminar o céu inteiro. Seu brilho pequenino já é especial. A estrelinha respirou fundo, piscou e descobriu que nunca estava sozinha. Naquela noite, brilhou feliz ao lado da Lua."},
 garden:{title:"O Jardim dos Pequenos Desejos",text:"Certo dia, um pequeno jardineiro encontrou sementes muito diferentes. Plantou cada uma com cuidado, ofereceu água e esperou com paciência. Algumas flores nasceram depressa; outras precisaram de mais tempo. Quando o jardim ficou colorido, ele entendeu que cada coisa floresce no seu próprio ritmo — e que carinho também é uma forma de cuidar."},
 friend:{title:"O Amigo que Morava no Abraço",text:"Um ursinho achava que amizade era estar junto apenas nos dias felizes. Até conhecer um amigo que ficava por perto nos dias quietinhos também. Não precisava dizer muito: às vezes, bastava escutar, dividir uma história e oferecer companhia. O ursinho descobriu que um abraço pode ser um lugar seguro, mesmo quando é feito só de palavras."}
};
function renderEggAlbum(){
 const art=$("boem-egg-album-art");if(!art)return;
 art.innerHTML="";
 const egg=document.createElement("div");egg.className="album-egg";egg.textContent="🥚";
 egg.style.backgroundColor=firstDay.eggColor||"#f4e6cf";egg.style.backgroundImage=eggPatternBackground(firstDay.eggPattern||"none");egg.style.setProperty("--egg-print-color",firstDay.eggPatternColor||"#353535");
 if(firstDay.eggDrawing){const img=document.createElement("img");img.src=firstDay.eggDrawing;img.alt="Desenho feito no ovo";egg.append(img);}
 if(firstDay.eggAccessories?.length){const acc=document.createElement("span");acc.className="album-egg-accessories";acc.textContent=firstDay.eggAccessories.map(x=>({tenis:"👟",bigode:"🥸",chapeu:"🎩",oculos:"👓",cachecol:"🧣",chupeta:"🩵🍼🦈",chocalho:"🔔🩶🦭"}[x]||"")).join(" ");egg.append(acc);}
 art.append(egg);
 $("boem-egg-album-note").textContent=firstDay.eggNote||"O primeiro capítulo da nossa história.";
 $("boem-egg-album-accessories").textContent=firstDay.eggAccessories?.length?"Acessórios: "+firstDay.eggAccessories.map(x=>({tenis:"tênis",bigode:"bigode",chapeu:"chapéu",oculos:"óculos",cachecol:"cachecol",chupeta:"chupeta azul com tubarão",chocalho:"chocalho com foca cinza"}[x])).join(", "):"Um ovinho decorado com carinho.";
}
function openBoemStory(id){
 const story=boemStories[id];if(!story)return;
 $("boem-story-title").textContent=story.title;$("boem-story-text").textContent=story.text;$("boem-story-reader").hidden=false;
 $("boem-story-bedtime").dataset.story=id;
}
document.querySelectorAll("[data-boem-story]").forEach(b=>b.addEventListener("click",()=>openBoemStory(b.dataset.boemStory)));
$("boem-story-bedtime")?.addEventListener("click",()=>{
 const story=boemStories[$("boem-story-bedtime").dataset.story];if(!story)return;
 state.sleeping=true;render();speak("Vamos ouvir uma historinha, "+(firstDay.relation||"meu carinho")+"? Boa noite! 🌙");
 if("speechSynthesis" in window){window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(story.title+". "+story.text);utterance.lang="pt-BR";utterance.rate=.88;window.speechSynthesis.speak(utterance);}
 $("boem-story-bedtime").textContent="🌙 História contada para o BoonBoem";
});

function message(t){$("pet-adventure-message").textContent=t}
function draw(){const board=$("pet-adventure-board");board.innerHTML="";for(let y=0;y<7;y++)for(let x=0;x<7;x++){const cell=document.createElement("div");cell.className="pet-cell";const it=items.find(i=>i.x===x&&i.y===y);if(x===pos.x&&y===pos.y){cell.classList.add("pet-player-cell");const img=document.createElement("img");img.src="assets/BoonBoem/1.png";img.alt="BoonBoem";img.draggable=false;cell.append(img);}else if(it){cell.textContent=it.type==="tulips"?"🌷":it.type==="sunflowers"?"🌻":"⭐";}board.append(cell);}$("pet-tulips").textContent=counts.tulips;$("pet-sunflowers").textContent=counts.sunflowers;$("pet-stars").textContent=counts.stars;$("pet-moves").textContent=moves;$("pet-progress").textContent=(12-items.length)+"/12";}
function reset(){pos={x:3,y:3};counts={tulips:0,sunflowers:0,stars:0};moves=0;finished=false;items=[];const spots=[];for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(x!==3||y!==3)spots.push({x,y});for(let i=spots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[spots[i],spots[j]]=[spots[j],spots[i]];}const types=["tulips","sunflowers","stars"];for(let i=0;i<12;i++)items.push({...spots[i],type:types[i%3]});draw();message("Encontre os 12 itens escondidos pelo jardim e ajude BoonBoem a completar a aventura!");}
function move(dir){if(finished)return;const dx=dir==="left"?-1:dir==="right"?1:0,dy=dir==="up"?-1:dir==="down"?1:0,nx=pos.x+dx,ny=pos.y+dy;if(nx<0||nx>6||ny<0||ny>6)return;pos={x:nx,y:ny};moves++;const ix=items.findIndex(i=>i.x===pos.x&&i.y===pos.y);if(ix>=0){const it=items.splice(ix,1)[0];counts[it.type]++;message(it.type==="tulips"?"BoonBoem encontrou uma tulipa! 🌷":it.type==="sunflowers"?"Um girassol para BoonBoem! 🌻":"Uma estrela brilhante! ⭐");}if(items.length===0){finished=true;message("Aventura concluída! BoonBoem encontrou todos os 12 itens em "+moves+" movimentos. Parabéns!");}draw();}
app.querySelectorAll("[data-move]").forEach(b=>b.addEventListener("click",()=>move(b.dataset.move)));$("pet-adventure-reset").addEventListener("click",reset);$("pet-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});window.addEventListener("keydown",e=>{if(!dialog.open||$("pet-adventure-panel").hidden)return;const m={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"}[e.key];if(m){e.preventDefault();move(m);}});window.addEventListener("babe-pet:open",()=>{applyElapsed();render();reset();});applyElapsed();render();reset();setInterval(()=>{if(dialog.open){applyElapsed();render();}},60000);

/* First-day egg hatching introduction */
function mountFirstDay(){
 const root=document.createElement("section");
 root.id="pet-first-day";
 root.className="pet-first-day";
 root.innerHTML=`
  <div class="first-day-heading"><p class="eyebrow">BABE PLAYROOM · PRIMEIRO DIA</p><h3>Um novo companheiro está chegando!</h3><p>Cuide do ovinho até que o Boem esteja pronto para nascer.</p></div>
  <div class="first-day-egg-stage"><div class="first-day-nest"><button class="first-day-egg" id="first-day-egg" type="button" aria-label="Clicar no ovo para ajudar o Boem a nascer"><span>🐾</span></button></div><div class="first-day-progress"><div><span>Cuidados</span><strong id="first-day-xp">0 / 100 XP</strong></div><div class="first-day-progress-track"><i id="first-day-progress-fill"></i></div></div><p id="first-day-message" aria-live="polite">Complete os quatro cuidados para chegar a 100%.</p><p id="first-day-click-count" class="first-day-click-count" hidden>Cliques para nascer: 0/5</p></div>

  <div class="first-day-creative"><strong>Deixe uma lembrança no ovinho</strong><p>Desenhe um recado, escreva uma mensagem e escolha acessórios para decorar o ovo antes do nascimento.</p>
   <label class="first-day-note-label">Mensagem para o cartão ao lado do ovo<input id="first-day-egg-note" maxlength="120" placeholder="Ex.: Estou esperando por você!"></label>
   <strong class="first-day-accessory-title">Cor do ovo</strong><div class="first-day-egg-colors">
    <button type="button" data-egg-color="#f4e6cf" aria-label="Creme" title="Creme" style="--swatch:#f4e6cf"></button><button type="button" data-egg-color="#f5a9c5" aria-label="Rosa" title="Rosa" style="--swatch:#f5a9c5"></button><button type="button" data-egg-color="#9ed7f2" aria-label="Azul" title="Azul" style="--swatch:#9ed7f2"></button><button type="button" data-egg-color="#b9dfa9" aria-label="Verde" title="Verde" style="--swatch:#b9dfa9"></button><button type="button" data-egg-color="#c7b2ed" aria-label="Lilás" title="Lilás" style="--swatch:#c7b2ed"></button><button type="button" data-egg-color="#f6d36f" aria-label="Amarelo" title="Amarelo" style="--swatch:#f6d36f"></button><button type="button" data-egg-color="#a9a9a9" aria-label="Cinza" title="Cinza" style="--swatch:#a9a9a9"></button><button type="button" data-egg-color="#ffffff" aria-label="Branco" title="Branco" style="--swatch:#ffffff"></button>
   </div>
   <strong class="first-day-accessory-title">Estampa do ovo</strong><div class="first-day-egg-patterns">
    <button type="button" data-egg-pattern="none">Lisa</button><button type="button" data-egg-pattern="leopard">🐆 Onça</button><button type="button" data-egg-pattern="zebra">🦓 Zebra</button><button type="button" data-egg-pattern="cow">🐄 Vaquinha</button><button type="button" data-egg-pattern="tiger">🐅 Tigre</button>
   </div>
   <strong class="first-day-accessory-title">Cor dos desenhos da estampa</strong>
   <div class="first-day-egg-print-colors">
    <button type="button" data-egg-print-color="#353535" aria-label="Preto" title="Preto" style="--swatch:#353535"></button>
    <button type="button" data-egg-print-color="#777777" aria-label="Cinza" title="Cinza" style="--swatch:#777777"></button>
    <button type="button" data-egg-print-color="#ef8db7" aria-label="Rosa" title="Rosa" style="--swatch:#ef8db7"></button>
    <button type="button" data-egg-print-color="#8b5ac7" aria-label="Roxo" title="Roxo" style="--swatch:#8b5ac7"></button>
    <button type="button" data-egg-print-color="#3989c9" aria-label="Azul" title="Azul" style="--swatch:#3989c9"></button>
    <button type="button" data-egg-print-color="#e8b83e" aria-label="Amarelo" title="Amarelo" style="--swatch:#e8b83e"></button>
    <button type="button" data-egg-print-color="#e66a43" aria-label="Laranja" title="Laranja" style="--swatch:#e66a43"></button>
    <button type="button" data-egg-print-color="#ffffff" aria-label="Branco" title="Branco" style="--swatch:#ffffff"></button>
   </div>
   <div class="first-day-drawing-wrap"><canvas id="first-day-egg-canvas" width="240" height="250" aria-label="Área para desenhar no ovo"></canvas></div>
   <div class="first-day-drawing-actions"><button type="button" id="first-day-erase">Apagar desenho</button><span>Desenhe com o dedo ou mouse.</span></div>
   <strong class="first-day-accessory-title">Acessórios do ovo</strong><div class="first-day-accessories">
    <button type="button" data-egg-accessory="tenis">👟 Tênis</button><button type="button" data-egg-accessory="bigode">🥸 Bigode</button><button type="button" data-egg-accessory="chapeu">🎩 Chapéu</button><button type="button" data-egg-accessory="oculos">👓 Óculos</button><button type="button" data-egg-accessory="cachecol">🧣 Cachecol</button><button type="button" data-egg-accessory="chupeta">🍼 Chupeta azul com tubarão</button><button type="button" data-egg-accessory="chocalho">🔔 Chocalho com foca</button>
   </div><small>Seu desenho, recado e acessórios serão guardados na vitrine do álbum após o nascimento.</small>
  </div>

  <div class="first-day-tasks">
   <article><div class="first-day-task-icon">🌙</div><div><strong>Manter o ovo aquecido</strong><p>Use o recurso dormir/colocar para dormir.</p><small>+10 XP</small></div><button type="button" data-first-task="heated">Aquecer</button></article>
   <article><div class="first-day-task-icon">🪶</div><div><strong>Limpar o ovo e o local</strong><p>Use o espanador para retirar poeira e sujeiras.</p><small>+10 XP</small></div><button type="button" data-first-task="cleaned">Limpar</button></article>
   <article><div class="first-day-task-icon">↻</div><div><strong>Girar o ovo</strong><p>Ajude o Boem a nascer saudável.</p><small>+20 XP</small></div><button type="button" data-first-task="rotated">Girar</button></article>
  </div>
  <div class="first-day-family"><strong>Como o Boem vai chamar você?</strong><p>Escolha o parentesco que ele usará para falar com você no dia a dia.</p>
   <div class="first-day-family-options">
    <button type="button" data-relation="Tia">Tia</button><button type="button" data-relation="Tio">Tio</button><button type="button" data-relation="Avó">Avó</button><button type="button" data-relation="Avô">Avô</button><button type="button" data-relation="Irmã">Irmã</button><button type="button" data-relation="Irmão">Irmão</button><button type="button" data-relation="Madrinha">Madrinha</button><button type="button" data-relation="Padrinho">Padrinho</button>
   </div><label class="first-day-nickname">Apelido carinhoso (opcional)<input id="first-day-nickname" maxlength="24" placeholder="Como você quer chamar o Boem?"></label><button type="button" id="first-day-confirm-family" class="first-day-confirm">Confirmar parentesco · +60 XP</button>
  </div>
  <div class="first-day-hatch" id="first-day-hatch" hidden><strong>O Boem está pronto para nascer!</strong><p>Clique no ovo cinco vezes para ajudá-lo a sair.</p><p class="first-day-hatch-hint">Toque no ovo cinco vezes para ajudá-lo a nascer.</p></div>
  <div class="first-day-birth" id="first-day-birth" hidden><div class="first-day-born-character"><img src="assets/BoonBoem/Animacoes/parado/1.png" alt="BoonBoem"></div><h3>O BoonBoem nasceu! ❤️</h3><p id="first-day-family-greeting">Agora vocês têm uma história juntos.</p><button type="button" id="first-day-start">Conhecer meu BoonBoem</button></div>`;
 root.style.display=firstDay.done?"none":"block";
 const tabs=app.querySelector(".pet-tabs"),panels=app.querySelectorAll(".pet-panel");
 if(tabs)tabs.hidden=!firstDay.done;panels.forEach(x=>x.hidden=firstDay.done?x.id!=="pet-care-panel":true);
 app.insertBefore(root,app.firstChild);

 const $f=id=>root.querySelector("#"+id);
 const eggCanvas=$f("first-day-egg-canvas"),eggCtx=eggCanvas.getContext("2d");
 eggCtx.lineCap="round";eggCtx.lineJoin="round";eggCtx.lineWidth=4;eggCtx.strokeStyle="#a64e78";
 let drawing=false;
 function eggPatternBackground(pattern){
  return ({none:"none",leopard:"radial-gradient(ellipse at 30% 35%,#35251d 0 5%,transparent 6%),radial-gradient(ellipse at 72% 68%,#35251d 0 6%,transparent 7%),radial-gradient(ellipse at 65% 25%,#35251d 0 4%,transparent 5%),radial-gradient(ellipse at 20% 80%,#35251d 0 4%,transparent 5%)",zebra:"repeating-linear-gradient(125deg,transparent 0 14px,var(--egg-print-color,#353535) 15px 19px,transparent 20px 30px)",cow:"radial-gradient(ellipse at 25% 30%,var(--egg-print-color,#353535) 0 10%,transparent 11%),radial-gradient(ellipse at 70% 65%,var(--egg-print-color,#353535) 0 13%,transparent 14%),radial-gradient(ellipse at 75% 20%,var(--egg-print-color,#353535) 0 7%,transparent 8%)",tiger:"repeating-linear-gradient(115deg,transparent 0 15px,#292018 16px 21px,transparent 22px 34px)"})[pattern]||"none";
 }
 function applyEggDesign(){
  const bg=eggPatternBackground(firstDay.eggPattern||"none");
  eggCanvas.style.setProperty("--egg-print-color",firstDay.eggPatternColor||"#353535");
  const printColor=firstDay.eggPatternColor||"#353535";
  eggCanvas.style.backgroundColor=firstDay.eggColor||"#f4e6cf";eggCanvas.style.backgroundImage=bg;eggCanvas.style.setProperty("--egg-print-color",printColor);
  const egg=$f("first-day-egg");egg.style.backgroundColor=firstDay.eggColor||"#f4e6cf";egg.style.backgroundImage=bg;egg.style.setProperty("--egg-print-color",printColor);
  root.querySelectorAll("[data-egg-color]").forEach(b=>b.classList.toggle("selected",b.dataset.eggColor===firstDay.eggColor));
  root.querySelectorAll("[data-egg-pattern]").forEach(b=>b.classList.toggle("selected",b.dataset.eggPattern===(firstDay.eggPattern||"none")));
  root.querySelectorAll("[data-egg-print-color]").forEach(b=>b.classList.toggle("selected",b.dataset.eggPrintColor===(firstDay.eggPatternColor||"#353535")));
 }
 root.querySelectorAll("[data-egg-color]").forEach(b=>b.addEventListener("click",()=>{firstDay.eggColor=b.dataset.eggColor;applyEggDesign();saveFirstDay();}));
 root.querySelectorAll("[data-egg-pattern]").forEach(b=>b.addEventListener("click",()=>{firstDay.eggPattern=b.dataset.eggPattern;applyEggDesign();saveFirstDay();}));
 root.querySelectorAll("[data-egg-print-color]").forEach(b=>b.addEventListener("click",()=>{firstDay.eggPatternColor=b.dataset.eggPrintColor;applyEggDesign();saveFirstDay();}));
 applyEggDesign();
 const eggPoint=e=>{const r=eggCanvas.getBoundingClientRect();return {x:(e.clientX-r.left)*eggCanvas.width/r.width,y:(e.clientY-r.top)*eggCanvas.height/r.height};};
 eggCanvas.addEventListener("pointerdown",e=>{drawing=true;eggCanvas.setPointerCapture(e.pointerId);const p=eggPoint(e);eggCtx.beginPath();eggCtx.moveTo(p.x,p.y);});
 eggCanvas.addEventListener("pointermove",e=>{if(!drawing)return;const p=eggPoint(e);eggCtx.lineTo(p.x,p.y);eggCtx.stroke();});
 const saveDrawing=()=>{drawing=false;firstDay.eggDrawing=eggCanvas.toDataURL("image/png");saveFirstDay();};
 eggCanvas.addEventListener("pointerup",saveDrawing);eggCanvas.addEventListener("pointercancel",saveDrawing);
 if(firstDay.eggDrawing){const im=new Image();im.onload=()=>eggCtx.drawImage(im,0,0);im.src=firstDay.eggDrawing;}
 $f("first-day-egg-note").value=firstDay.eggNote||"";
 $f("first-day-egg-note").addEventListener("input",e=>{firstDay.eggNote=e.target.value;saveFirstDay();});
 $f("first-day-erase").addEventListener("click",()=>{eggCtx.clearRect(0,0,eggCanvas.width,eggCanvas.height);firstDay.eggDrawing="";saveFirstDay();});
 root.querySelectorAll("[data-egg-accessory]").forEach(b=>{b.classList.toggle("selected",(firstDay.eggAccessories||[]).includes(b.dataset.eggAccessory));b.addEventListener("click",()=>{const a=b.dataset.eggAccessory;firstDay.eggAccessories=firstDay.eggAccessories||[];firstDay.eggAccessories=firstDay.eggAccessories.includes(a)?firstDay.eggAccessories.filter(x=>x!==a):[...firstDay.eggAccessories,a];b.classList.toggle("selected",firstDay.eggAccessories.includes(a));saveFirstDay();});});

 function update(){
  const xp=(firstDay.heated?10:0)+(firstDay.cleaned?10:0)+(firstDay.rotated?20:0)+(firstDay.relation?60:0);
  firstDay.xp=xp;$f("first-day-xp").textContent=xp+" / 100 XP";$f("first-day-progress-fill").style.width=xp+"%";
  root.querySelectorAll("[data-first-task]").forEach(b=>{const done=!!firstDay[b.dataset.firstTask];b.disabled=done||!!firstDay.relation;b.textContent=done?"Concluído":({heated:"Aquecer",cleaned:"Limpar",rotated:"Girar"})[b.dataset.firstTask];b.closest("article").classList.toggle("completed",done);});
  root.querySelectorAll("[data-relation]").forEach(b=>{b.classList.toggle("selected",b.dataset.relation===firstDay.relation);b.disabled=!!firstDay.relation;});
  $f("first-day-confirm-family").disabled=!!firstDay.relation;
  $f("first-day-nickname").disabled=!!firstDay.relation;
  const ready=xp===100;$f("first-day-hatch").hidden=!ready;
  $f("first-day-egg").disabled=!ready;
  $f("first-day-click-count").hidden=!ready;
  $f("first-day-click-count").textContent="Cliques para nascer: "+firstDay.hatchClicks+"/5";
  if(ready)$f("first-day-message").textContent="100% de cuidado! O Boem está pronto para nascer.";
  saveFirstDay();
 }
 root.addEventListener("click",e=>{
  const task=e.target.closest("[data-first-task]");
  if(task&&!task.disabled){firstDay[task.dataset.firstTask]=true;if(task.dataset.firstTask==="heated")$f("first-day-egg").classList.add("heated");if(task.dataset.firstTask==="cleaned")$f("first-day-egg").classList.add("cleaned");if(task.dataset.firstTask==="rotated")$f("first-day-egg").classList.add("rotated");update();$f("first-day-message").textContent=task.dataset.firstTask==="heated"?"O ovinho está quentinho e confortável!":task.dataset.firstTask==="cleaned"?"Tudo limpinho! O Boem está em um ambiente cuidado.":"O ovo foi girado com cuidado para ajudar o Boem a nascer saudável.";}
  const rel=e.target.closest("[data-relation]");
  if(rel&&!rel.disabled){firstDay.selectedRelation=rel.dataset.relation;root.querySelectorAll("[data-relation]").forEach(b=>b.classList.toggle("selected",b===rel));}
 });
 $f("first-day-confirm-family").addEventListener("click",()=>{
  if(!firstDay.selectedRelation){$f("first-day-message").textContent="Escolha como o Boem vai chamar você.";return;}
  firstDay.relation=firstDay.selectedRelation;firstDay.nickname=$f("first-day-nickname").value.trim();update();$f("first-day-message").textContent="Parentesco registrado! O Boem vai chamar você de "+firstDay.relation+" nas conversas. +60 XP";
 });
 $f("first-day-egg").addEventListener("click",()=>{
  if(firstDay.xp!==100)return;
  firstDay.hatchClicks=Math.min(5,firstDay.hatchClicks+1);
  $f("first-day-egg").classList.add("wiggle");setTimeout(()=>$f("first-day-egg").classList.remove("wiggle"),220);
  $f("first-day-click-count").textContent="Cliques para nascer: "+firstDay.hatchClicks+"/5";
  if(firstDay.hatchClicks>=5){
   $f("first-day-egg").hidden=true;$f("first-day-hatch").hidden=true;$f("first-day-birth").hidden=false;
   $f("first-day-family-greeting").textContent="Agora vocês têm uma história juntos, "+firstDay.relation+"! O BoonBoem vai chamar você assim sempre que conversar com você.";
   firstDay.done=true;saveFirstDay();
  }
  update();
 });
 $f("first-day-start").addEventListener("click",()=>{
  root.style.display="none";if(tabs)tabs.hidden=false;panels.forEach(x=>x.hidden=x.id!=="pet-care-panel");renderEggAlbum();
  speak("Oi, "+firstDay.relation+"! Estou feliz por finalmente conhecer você! ❤️");render();setCharacterAnimation("idle");
 });
 update();
}
if(!firstDay.done){mountFirstDay();}else{setCharacterAnimation(state.sleeping?"sleep":"idle");}

})();