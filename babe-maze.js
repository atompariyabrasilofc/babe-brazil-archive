import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";

const SUPABASE_URL = "https://qqkgapwgtygovmvyttdd.supabase.co";
const SUPABASE_KEY = "sb_publishable_E90kC9anhVMDJGTzdOWbZg_t-sBXyO1";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

const $ = (id) => document.getElementById(id);
const gameArea=$("maze-game-area"), nicknameForm=$("maze-nickname-form");
const nicknameInput=$("maze-nickname"), nicknameMessage=$("maze-nickname-message");
const canvas=$("maze-canvas"), ctx=canvas?.getContext("2d");
const playerImg=new Image(), enemyImgs=[new Image(),new Image(),new Image()];
const skins=Array.from({length:7},(_,i)=>{const img=new Image();img.src="assets/Jogos/Babe-Maze/Aoom/Aoom%20pac%20man%20"+(i+1)+".png";return img;});
playerImg.src=skins[0].src;
enemyImgs[0].src="assets/Jogos/Babe-Maze/Bombay/Bombay.png";
enemyImgs[1].src="assets/Jogos/Babe-Maze/Jerry/Jerry.png";
enemyImgs[2].src="assets/Jogos/Babe-Maze/BoonBoem/BoonBoem%20.png";

let MAP=[],W=9,H=9,CW=40,CH=40;
const start={x:1,y:1};
let prisonCells=[],prisonExits=[],prisonGate={x:4,y:3},enemyStarts=[];
function generateMaze(){
 const sizeByLevel=[
  [9,9],[11,11],[13,11],[13,13],[15,13],[15,15],[17,15],[19,15],[19,17],[21,17]
 ];
 const [rawW,rawH]=sizeByLevel[Math.min(level-1,sizeByLevel.length-1)];
 W=rawW;H=rawH;CW=40;CH=40;
 MAP=Array.from({length:H},()=>Array(W).fill("#"));
 const carve=(x,y)=>{if(x>=1&&y>=1&&x<W-1&&y<H-1)MAP[y][x]=".";};
 const stack=[[1,1]];carve(1,1);const visited=new Set(["1,1"]);
 while(stack.length){
  const [x,y]=stack[stack.length-1];
  const choices=[[0,-2],[2,0],[0,2],[-2,0]].map(([dx,dy])=>[x+dx,y+dy,dx,dy]).filter(([nx,ny])=>nx>0&&ny>0&&nx<W-1&&ny<H-1&&!visited.has(nx+","+ny));
  if(!choices.length){stack.pop();continue;}
  const [nx,ny,dx,dy]=choices[Math.floor(Math.random()*choices.length)];
  carve(x+dx/2,y+dy/2);carve(nx,ny);visited.add(nx+","+ny);stack.push([nx,ny]);
 }
 const cx=Math.floor(W/2),cy=Math.floor(H/2);
 prisonCells=[{x:cx-1,y:cy},{x:cx,y:cy},{x:cx+1,y:cy}];
 prisonCells.forEach(cell=>carve(cell.x,cell.y));
 // Cada cela ganha uma casa de saída; as três saídas se unem ao corredor central.
 prisonExits=prisonCells.map(cell=>({x:cell.x,y:cy-1}));
 prisonExits.forEach(cell=>carve(cell.x,cell.y));
 prisonGate={x:cx,y:cy-1};
 for(let y=1;y<=cy-1;y++)carve(cx,y);
 // Liga o corredor central ao caminho inicial do labirinto para garantir conectividade.
 for(let x=1;x<=cx;x++)carve(x,1);

 // Isola a prisão do restante do mapa: paredes laterais e inferiores,
 // além de duas paredes superiores, deixam somente a saída central aberta.
 // Isso impede que corredores aleatórios atravessem ou contornem as celas.
 for(let x=cx-1;x<=cx+1;x++){
  if(cy+1<H-1)MAP[cy+1][x]="#";
 }
 if(cx-2>0)MAP[cy][cx-2]="#";
 if(cx+2<W-1)MAP[cy][cx+2]="#";
 MAP[cy-1][cx-1]="#";
 MAP[cy-1][cx+1]="#";
 MAP[cy-1][cx]=".";

 // Todos os antagonistas usam a mesma saída central, em fila,
 // respeitando o tempo de liberação individual de cada um.
 prisonExits=prisonCells.map(()=>({x:cx,y:cy-1}));
 prisonGate={x:cx,y:cy-1};
 enemyStarts=prisonCells.map(cell=>({...cell}));
 MAP=MAP.map(row=>row.join(""));
 canvas.width=W*CW;canvas.height=H*CH;
}
const powerDefs=[
 {id:"heart",label:"Babe Heart",icon:"♡",duration:6000},
 {id:"speed",label:"Supervelocidade",icon:"⚡",duration:7000},
 {id:"machat",label:"Poção Machat",icon:"🍵",duration:8000},
 {id:"stop",label:"Stop",icon:"✦",duration:5000},
 {id:"booster",label:"Booster",icon:"★",duration:0},
 {id:"portal",label:"Portal Mágico",icon:"◎",duration:9000},
 {id:"slow",label:"Slow",icon:"◷",duration:5000}
];
const STORAGE_KEY="babeMazeGuestV1";
let guestId="",nickname="",registered=false,progress={highest_level:1,best_score:0,unlocked_skins:[1],selected_skin:1};
let level=1,score=0,lives=3,player={...start},enemies=[],pellets=new Set(),powerups=[],running=false,paused=false,interval=null,tick=0;
let selectedSkin=1,unlockedSkins=[1],effects={heart:0,speed:0,machat:0,stop:0,slow:0,portal:0};
let gameSaved=false;

function wall(x,y){return x<0||y<0||x>=W||y>=H||!MAP[y]||MAP[y][x]==="#";}
function inPrison(x,y){return prisonCells.some(cell=>cell.x===x&&cell.y===y);}
function playerBlocked(x,y){return wall(x,y)||inPrison(x,y);}
function key(x,y){return x+","+y;}
function now(){return Date.now();}
function setMessage(message){$("maze-game-message").textContent=message;}
function showGame(){if(gameArea)gameArea.hidden=false;}
function saveLocal(){
 try{localStorage.setItem(STORAGE_KEY,JSON.stringify({guestId,nickname,registered,progress}));}catch(_){}
}
function loadLocal(){
 try{
  const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");
  if(saved){guestId=saved.guestId||"";nickname=saved.nickname||"";registered=!!saved.registered;progress={...progress,...(saved.progress||{})};}
 }catch(_){}
 if(!guestId){guestId=crypto.randomUUID?crypto.randomUUID():("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:(r&3|8)).toString(16)}));}
 level=Math.max(1,Number(progress.highest_level)||1);
 score=Number(progress.best_score)||0;
 unlockedSkins=Array.isArray(progress.unlocked_skins)&&progress.unlocked_skins.length?progress.unlocked_skins:[1];
 selectedSkin=Number(progress.selected_skin)||1;
 if(!unlockedSkins.includes(selectedSkin))selectedSkin=unlockedSkins[0];
 if(nicknameInput)nicknameInput.value=nickname;
 updateNicknameStatus();
 saveLocal();
}
function updateNicknameStatus(){
 const label=$("maze-player-name");
 if(label)label.textContent=registered&&nickname?"Jogando como "+nickname:"Modo visitante";
 if(nicknameMessage)nicknameMessage.textContent=registered?"Seu nome está no ranking global.": "Jogue sem cadastro. Informe um nome para participar do ranking.";
 if(nicknameForm){const input=nicknameForm.querySelector("input");if(input)input.disabled=registered;const button=nicknameForm.querySelector("button");if(button)button.disabled=registered;}
}
async function syncIdentity(){
 try{
  const {data:{session}}=await supabase.auth.getSession();
  if(!session?.user?.id)return;
  guestId=session.user.id;
  const {data:profile,error}=await supabase.from("player_profiles").select("nickname").eq("user_id",guestId).maybeSingle();
  if(error)throw error;
  nickname=profile?.nickname||"";
  registered=!!profile;
  if(nicknameInput)nicknameInput.value=nickname;
  updateNicknameStatus();saveLocal();
 }catch(error){console.warn("Não foi possível sincronizar o perfil do ranking:",error);}
}
nicknameForm?.addEventListener("submit",async event=>{
 event.preventDefault();
 const name=nicknameInput.value.trim();
 if(name.length<3||name.length>20){nicknameMessage.textContent="Use um nome de 3 a 20 caracteres.";return;}
 const button=nicknameForm.querySelector("button");button.disabled=true;nicknameMessage.textContent="Salvando nome…";
 try{
  const {error}=await supabase.from("player_profiles").insert({user_id:guestId,nickname:name});
  if(error)throw error;
  nickname=name;registered=true;saveLocal();updateNicknameStatus();await loadRanking();
 }catch(error){
  nicknameMessage.textContent=error.code==="23505"?"Esse nome já está sendo usado. Escolha outro.":(error.message||"Não foi possível registrar o nome.");
  button.disabled=false;
 }
});

async function saveProgress(){
 progress={highest_level:Math.max(Number(progress.highest_level)||1,level),best_score:Math.max(Number(progress.best_score)||0,score),unlocked_skins:[...unlockedSkins],selected_skin:selectedSkin};
 saveLocal();
}
async function saveScore(){
 if(gameSaved)return;gameSaved=true;
 await saveProgress();
 if(!registered||!nickname){setMessage("Partida salva neste dispositivo. Informe um nome de usuário para entrar no ranking.");return;}
 const {error}=await supabase.from("game_scores").insert({user_id:guestId,score,level_reached:level});
 if(error)setMessage("Não foi possível enviar sua pontuação ao ranking: "+error.message);
 else{setMessage("Pontuação enviada ao ranking!");await loadRanking();}
}
async function loadRanking(){
 const {data,error}=await supabase.from("global_leaderboard").select("nickname,best_score,highest_level,games_played").order("best_score",{ascending:false}).order("highest_level",{ascending:false}).limit(10);
 const list=$("maze-ranking-list");list.innerHTML="";
 if(error){list.innerHTML="<li>Ranking indisponível no momento.</li>";return;}
 if(!data?.length){list.innerHTML="<li>Seja a primeira pessoa no ranking!</li>";return;}
 data.forEach((row,index)=>{const li=document.createElement("li");li.innerHTML="<b>"+escapeHtml(row.nickname)+"</b> — "+Number(row.best_score).toLocaleString("pt-BR")+" pts · nível "+row.highest_level;list.append(li);});
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}

function renderSkins(){
 const list=$("maze-skin-list");list.innerHTML="";
 for(let n=1;n<=7;n++){
  const unlocked=unlockedSkins.includes(n),button=document.createElement("button");
  button.type="button";button.className="maze-skin-choice"+(selectedSkin===n?" selected":"");button.disabled=!unlocked;
  const img=document.createElement("img");img.src=skins[n-1].src;img.alt="Aoom "+n;
  const label=document.createElement("span");label.textContent=unlocked?"Aoom "+n:"Nível "+((n-1)*2+1);
  button.append(img,label);button.addEventListener("click",async()=>{if(!unlocked)return;selectedSkin=n;renderSkins();await saveProgress();});
  list.append(button);
 }
}
function randomOpenCell(){
 const candidates=[];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
  if(wall(x,y)||inPrison(x,y)||(x===start.x&&y===start.y)|| (player.x===x&&player.y===y))continue;
  if(enemies.some(e=>e.x===x&&e.y===y&&!e.inPrison))continue;
  if(powerups.some(p=>p.x===x&&p.y===y))continue;
  candidates.push({x,y});
 }
 return candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:null;
}
function spawnPower(index){
 const cell=randomOpenCell();if(!cell)return;
 powerups.push({...powerDefs[index],...cell,expiresAt:level>=5?now()+8000:0});
 pellets.delete(key(cell.x,cell.y));
}
let nextPowerSpawn=0;
function updatePowerups(){
 if(level<5)return;
 const time=now();
 powerups=powerups.filter(power=>power.expiresAt>time);
 if(time>=nextPowerSpawn&&powerups.length<4){
  const available=powerDefs.map((_,i)=>i).filter(i=>!powerups.some(p=>p.id===powerDefs[i].id));
  if(available.length)spawnPower(available[Math.floor(Math.random()*available.length)]);
  nextPowerSpawn=time+2500+Math.random()*1800;
 }
}
function buildLevel(){
 generateMaze();
 pellets=new Set();powerups=[];
 player={...start};enemies=enemyStarts.map((e,i)=>({...e,id:i,inPrison:true,releaseAt:35+i*55,scared:false}));
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!wall(x,y)&&!(x===start.x&&y===start.y)&&!inPrison(x,y))pellets.add(key(x,y));
 if(level<5){
  const initial=powerDefs.map((_,i)=>i);
  initial.forEach(index=>spawnPower(index));
 }else{
  for(let i=0;i<3;i++)spawnPower(Math.floor(Math.random()*powerDefs.length));
  nextPowerSpawn=now()+3000;
 }
 tick=0;effects={heart:0,speed:0,machat:0,stop:0,slow:0,portal:0};draw();
}
function draw(){
 if(!ctx)return;
 ctx.clearRect(0,0,canvas.width,canvas.height);
 const bg=ctx.createLinearGradient(0,0,canvas.width,canvas.height);bg.addColorStop(0,"#100d15");bg.addColorStop(1,"#261622");ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const px=x*CW,py=y*CH;
  if(wall(x,y)){ctx.fillStyle="#5e344e";ctx.strokeStyle="#c28b91";ctx.lineWidth=1.5;roundRect(ctx,px+2,py+2,CW-4,CH-4,8);ctx.fill();ctx.stroke();}
  else if(pellets.has(key(x,y))){ctx.fillStyle="#f3d5c7";ctx.beginPath();ctx.arc(px+CW/2,py+CH/2,3.1,0,Math.PI*2);ctx.fill();}
 }
 // Prisão central: posicionada de acordo com o tamanho do labirinto atual.
 const prisonX=prisonCells[0].x*CW,prisonY=prisonCells[0].y*CH;
 ctx.save();ctx.fillStyle="#21121f";ctx.strokeStyle="#e5a9b5";ctx.lineWidth=3;
 ctx.fillRect(prisonX+3,prisonY+3,3*CW-6,CH-6);ctx.strokeRect(prisonX+3,prisonY+3,3*CW-6,CH-6);
 for(let bar=1;bar<6;bar++){const bx=prisonX+bar*(3*CW/6);ctx.beginPath();ctx.moveTo(bx,prisonY+5);ctx.lineTo(bx,prisonY+CH-5);ctx.stroke();}
 ctx.fillStyle="#f3d5c7";ctx.font="bold 10px sans-serif";ctx.textAlign="center";ctx.fillText("PRISÃO",prisonX+1.5*CW,prisonY+CH-9);ctx.restore();
 // Portão central entre a prisão e as três casas de saída.
 ctx.save();ctx.strokeStyle="#f1c6cd";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(prisonGate.x*CW+8,prisonCells[0].y*CH+3);ctx.lineTo(prisonGate.x*CW+CW-8,prisonCells[0].y*CH+3);ctx.stroke();ctx.restore();
 powerups.forEach(p=>{ctx.save();if(p.expiresAt){ctx.globalAlpha=Math.max(.35,Math.min(1,(p.expiresAt-now())/8000));}ctx.font="23px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(p.icon,p.x*CW+CW/2,p.y*CH+CH/2);ctx.restore();});
 drawSprite(skins[selectedSkin-1],player.x,player.y,"#f5d2ca");
 enemies.forEach((e,i)=>drawSprite(enemyImgs[i],e.x,e.y,["#d77b92","#9d9bd5","#d4a46e"][i]));
 if(paused||!running){ctx.fillStyle="#0c0910a8";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#fff0ec";ctx.font="600 28px Georgia";ctx.textAlign="center";ctx.fillText(paused?"PAUSADO": "B A B E   M A Z E",canvas.width/2,canvas.height/2);}
}
function roundRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function drawSprite(img,x,y,fallback){
 const px=x*CW+5,py=y*CH+5;
 if(img?.complete&&img.naturalWidth){ctx.drawImage(img,px,py,CW-10,CH-10);}
 else{ctx.fillStyle=fallback;ctx.beginPath();ctx.arc(px+15,py+15,14,0,Math.PI*2);ctx.fill();}
}
function move(dx,dy){
 const nx=player.x+dx,ny=player.y+dy;if(playerBlocked(nx,ny))return false;
 player={x:nx,y:ny};
 const k=key(nx,ny);
 if(pellets.delete(k)){score+=effects.machat>now()?20:10;}
 const powerIndex=powerups.findIndex(p=>p.x===nx&&p.y===ny);
 if(powerIndex>=0){const power=powerups.splice(powerIndex,1)[0];activatePower(power);}
 updateStats();draw();
 if(!pellets.size)completeLevel();
 return true;
}
function activatePower(power){
 const until=now()+(power.duration||0);
 if(power.id==="booster"){score+=250;setMessage("Booster! +250 pontos.");}
 else if(power.id==="portal"){
  effects.portal=until;
  setMessage("Portal Mágico ativado! Encoste em um antagonista para enviá-lo de volta à prisão central.");
 }else{effects[power.id]=until;setMessage(power.label+" ativado!");}
 updateStats();
}
function updateStats(){$("maze-score").textContent=score.toLocaleString("pt-BR");$("maze-level").textContent=level;$("maze-lives").textContent="♥".repeat(lives)+"♡".repeat(3-lives);}
function enemyMove(enemy){
 if(effects.stop>now())return;
 if(enemy.inPrison){
  if(tick<enemy.releaseAt)return;
  const exit=prisonExits[enemy.id]||prisonGate;
  enemy.x=exit.x;enemy.y=exit.y;
  enemy.inPrison=false;
  setMessage("Um antagonista saiu da prisão e entrou no labirinto!");
 }
 const candidates=[[0,-1],[1,0],[0,1],[-1,0]].map(([dx,dy])=>({x:enemy.x+dx,y:enemy.y+dy})).filter(p=>!wall(p.x,p.y)&&!inPrison(p.x,p.y));
 if(!candidates.length)return;
 const headingHome=Math.abs(enemy.x-prisonGate.x)<=2&&Math.abs(enemy.y-prisonGate.y)<=2;
 candidates.sort((a,b)=>{
  const target=headingHome?prisonGate:player;
  const da=Math.abs(a.x-target.x)+Math.abs(a.y-target.y),db=Math.abs(b.x-target.x)+Math.abs(b.y-target.y);
  return da-db+(Math.random()-.5)*1.6;
 });
 const choice=candidates[0];enemy.x=choice.x;enemy.y=choice.y;
}
function checkCollision(){
 const enemy=enemies.find(e=>!e.inPrison&&e.x===player.x&&e.y===player.y);if(!enemy)return;
 if(effects.portal>now()){
  const slot=prisonCells.find(cell=>!enemies.some(other=>other!==enemy&&other.inPrison&&other.x===cell.x&&other.y===cell.y))||prisonCells[enemy.id];
  enemy.x=slot.x;enemy.y=slot.y;enemy.inPrison=true;enemy.releaseAt=tick+85;effects.portal=0;
  setMessage("Portal Mágico! Antagonista teletransportado de volta à prisão central.");return;
 }
 if(effects.heart>now()){effects.heart=0;enemy.x=prisonCells[enemy.id].x;enemy.y=prisonCells[enemy.id].y;enemy.inPrison=true;enemy.releaseAt=tick+85;setMessage("Babe Heart protegeu Aoom!");return;}
 lives--;updateStats();
 if(lives<=0){stopGame();setMessage("Fim de jogo! Sua pontuação foi enviada ao ranking.");saveScore();return;}
 player={...start};enemies=enemyStarts.map((e,i)=>({...e,id:i,inPrison:true,releaseAt:tick+35+i*55}));setMessage("Aoom perdeu uma vida. Os antagonistas retornaram à prisão central.");
}
function step(){
 if(!running||paused)return;
 tick++;
 updatePowerups();
 const moves=effects.speed>now()?2:1;
 for(let i=0;i<moves;i++)moveDirection();
 const enemyCadence=Math.max(3,8-Math.floor((level-1)/2))+(effects.slow>now()?4:0);
 if(tick%enemyCadence===0)enemies.forEach(enemyMove);
 checkCollision();draw();
}
let direction={x:0,y:0},queuedDirection={x:0,y:0};
function requestDirection(next){queuedDirection=next;}
function moveDirection(){
 if(queuedDirection.x||queuedDirection.y){
  if(!playerBlocked(player.x+queuedDirection.x,player.y+queuedDirection.y)){
   direction={...queuedDirection};
   queuedDirection={x:0,y:0};
  }
 }
 if(direction.x||direction.y)move(direction.x,direction.y);
}
function startGame(){
 if(running){paused=false;draw();return;}
 score=0;lives=3;level=Math.max(1,Number(progress.highest_level)||1);gameSaved=false;direction={x:0,y:0};queuedDirection={x:0,y:0};buildLevel();running=true;paused=false;
 if(interval)clearInterval(interval);interval=setInterval(step,125);updateStats();setMessage("Deslize o dedo pelo labirinto para mover a Aoom. No computador, use as teclas direcionais ou WASD.");
}
function stopGame(){running=false;paused=false;if(interval)clearInterval(interval);interval=null;draw();}
function celebrateLevel(skinNumber,isNewSkin){
 const wrap=document.querySelector(".maze-canvas-wrap");if(!wrap)return;
 wrap.querySelector(".maze-celebration")?.remove();
 const overlay=document.createElement("div");overlay.className="maze-celebration";
 const icon=document.createElement("img");icon.src=skins[(skinNumber||selectedSkin)-1].src;icon.alt=isNewSkin?"Nova skin desbloqueada":"Aoom comemorando";
 const title=document.createElement("strong");title.textContent=isNewSkin?"Nova Aoom desbloqueada!":"Nível concluído!";
 const confetti=document.createElement("div");confetti.className="maze-confetti";
 for(let i=0;i<28;i++){const piece=document.createElement("i");piece.style.setProperty("--x",Math.random()*100+"%");piece.style.setProperty("--delay",Math.random()*.55+"s");piece.style.setProperty("--drift",(Math.random()*100-50)+"px");confetti.append(piece);}
 overlay.append(confetti,icon,title);wrap.append(overlay);
 window.setTimeout(()=>overlay.remove(),2100);
}
function completeLevel(){
 const completed=level;score+=100*level;
 let unlockedSkin=null;
 if(completed%2===0){const newSkin=Math.min(7,completed/2+1);if(!unlockedSkins.includes(newSkin)){unlockedSkins.push(newSkin);unlockedSkins.sort((a,b)=>a-b);unlockedSkin=newSkin;renderSkins();}}
 celebrateLevel(unlockedSkin||selectedSkin,!!unlockedSkin);
 level++;direction={x:0,y:0};queuedDirection={x:0,y:0};buildLevel();updateStats();saveProgress();
 setMessage(unlockedSkin?"Parabéns! Uma nova Aoom foi desbloqueada!":"Nível "+completed+" concluído! Vamos para o nível "+level+".");
}
$("maze-start").addEventListener("click",startGame);
$("maze-pause").addEventListener("click",()=>{if(!running)return;paused=!paused;draw();});
$("maze-restart").addEventListener("click",()=>{stopGame();startGame();});
// Controle por gestos: um deslize no labirinto define a direção da Aoom.
let swipeStart=null;
if(canvas){
 canvas.addEventListener("pointerdown",event=>{
  if(!running||paused)return;
  event.preventDefault();
  swipeStart={x:event.clientX,y:event.clientY,pointerId:event.pointerId};
  try{canvas.setPointerCapture(event.pointerId);}catch(_){}
 });
 canvas.addEventListener("pointerup",event=>{
  if(!swipeStart||swipeStart.pointerId!==event.pointerId)return;
  event.preventDefault();
  const dx=event.clientX-swipeStart.x,dy=event.clientY-swipeStart.y;
  swipeStart=null;
  if(Math.max(Math.abs(dx),Math.abs(dy))<22)return;
  if(Math.abs(dx)>Math.abs(dy))requestDirection({x:dx>0?1:-1,y:0});
  else requestDirection({x:0,y:dy>0?1:-1});
 });
 const clearSwipe=()=>{swipeStart=null;};
 canvas.addEventListener("pointercancel",clearSwipe);
 canvas.addEventListener("lostpointercapture",clearSwipe);
}
window.addEventListener("keydown",event=>{
 const map={ArrowUp:{x:0,y:-1},w:{x:0,y:-1},ArrowDown:{x:0,y:1},s:{x:0,y:1},ArrowLeft:{x:-1,y:0},a:{x:-1,y:0},ArrowRight:{x:1,y:0},d:{x:1,y:0}};
 const next=map[event.key];if(next&&gameArea&&!gameArea.hidden){event.preventDefault();requestDirection(next);}
 if(event.key===" "&&running&&!gameArea.hidden){event.preventDefault();paused=!paused;draw();}
});
async function openMaze(){
 showGame();renderSkins();updateStats();draw();await loadRanking();
}
window.addEventListener("babe-maze:open",openMaze);
playerImg.onload=()=>draw();skins.forEach(img=>img.onload=()=>draw());enemyImgs.forEach(img=>img.onload=()=>draw());
loadLocal();syncIdentity();showGame();buildLevel();renderSkins();updateStats();loadRanking();
