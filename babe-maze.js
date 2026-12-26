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
const authBox=$("maze-auth"), gameArea=$("maze-game-area"), authForm=$("maze-auth-form");
const authMessage=$("maze-auth-message"), authSubmit=$("maze-auth-submit");
const nicknameWrap=$("maze-nickname-wrap"), nicknameInput=$("maze-nickname");
const emailInput=$("maze-email"), passwordInput=$("maze-password");
const canvas=$("maze-canvas"), ctx=canvas?.getContext("2d");
const playerImg=new Image(), enemyImgs=[new Image(),new Image(),new Image()];
const skins=Array.from({length:7},(_,i)=>{const img=new Image();img.src="assets/Jogos/Babe-Maze/Aoom/Aoom%20pac%20man%20"+(i+1)+".png";return img;});
playerImg.src=skins[0].src;
enemyImgs[0].src="assets/Jogos/Babe-Maze/Bombay/Bombay.png";
enemyImgs[1].src="assets/Jogos/Babe-Maze/Jerry/Jerry.png";
enemyImgs[2].src="assets/Jogos/Babe-Maze/BoonBoem/BoonBoem%20.png";

const MAP=[
"#################",
"#.......#.......#",
"#.###.#.#.#.###.#",
"#.....#...#.....#",
"###.#.#####.#.###",
"#...#...#...#...#",
"#.#####.#.#####.#",
"#...............#",
"#.###.#####.###.#",
"#...#...#...#...#",
"###.#.#.#.#.#.###",
"#...............#",
"#################"
];
const W=17,H=13,CW=40,CH=40;
const start={x:1,y:1};
const enemyStarts=[{x:15,y:1},{x:15,y:11},{x:1,y:11}];
const powerDefs=[
 {id:"heart",label:"Babe Heart",icon:"♡",duration:6000},
 {id:"speed",label:"Supervelocidade",icon:"⚡",duration:7000},
 {id:"machat",label:"Poção Machat",icon:"🍵",duration:8000},
 {id:"stop",label:"Stop",icon:"✦",duration:5000},
 {id:"booster",label:"Booster",icon:"★",duration:0},
 {id:"portal",label:"Portal Mágico",icon:"◎",duration:0},
 {id:"slow",label:"Slow",icon:"◷",duration:5000}
];
let user=null,profile=null,progress=null,authMode="login",nicknameSetup=false;
let level=1,score=0,lives=3,player={...start},enemies=[],pellets=new Set(),powerups=[],running=false,paused=false,interval=null,tick=0;
let selectedSkin=1,unlockedSkins=[1],effects={heart:0,speed:0,machat:0,stop:0,slow:0};
let gameSaved=false;

function wall(x,y){return !MAP[y]||MAP[y][x]==="#";}
function key(x,y){return x+","+y;}
function now(){return Date.now();}
function setMessage(message){$("maze-game-message").textContent=message;}
function setAuthMessage(message){authMessage.textContent=message;}
function setAuthMode(mode){
 authMode=mode;nicknameSetup=false;nicknameWrap.hidden=mode!=="signup";
 document.querySelectorAll("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===mode));
 authSubmit.textContent=mode==="signup"?"Criar conta":"Entrar";
 setAuthMessage("");
}
document.querySelectorAll("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authTab)));
function showAuth(){authBox.hidden=false;gameArea.hidden=true;}
function showGame(){authBox.hidden=true;gameArea.hidden=false;}

async function ensureProfile(){
 const {data:{user:current}}=await supabase.auth.getUser();
 user=current;if(!user)return false;
 const {data,error}=await supabase.from("player_profiles").select("*").eq("user_id",user.id).maybeSingle();
 if(error)throw error;
 if(!data){
  let nickname=user.user_metadata?.nickname;
  if(!nickname){nickname=window.prompt("Escolha seu apelido no Babe Maze (3 a 20 caracteres):");}
  if(!nickname){showAuth();setAuthMessage("Escolha um apelido para concluir seu cadastro.");return false;}
  const {data:created,error:createError}=await supabase.from("player_profiles").upsert({user_id:user.id,nickname:nickname.trim()},{onConflict:"user_id"}).select().single();
  if(createError)throw createError;profile=created;
 }else profile=data;
 const {data:prog,error:progError}=await supabase.from("player_progress").select("*").eq("user_id",user.id).maybeSingle();
 if(progError)throw progError;
 if(!prog){
  const {data:created,error:createError}=await supabase.from("player_progress").upsert({user_id:user.id},{onConflict:"user_id"}).select().single();
  if(createError)throw createError;progress=created;
 }else progress=prog;
 level=Math.max(1,progress.highest_level||1);
 score=Number(progress.best_score||0);
 unlockedSkins=progress.unlocked_skins?.length?progress.unlocked_skins:[1];
 selectedSkin=progress.selected_skin||1;
 if(!unlockedSkins.includes(selectedSkin))selectedSkin=unlockedSkins[0];
 $("maze-player-name").textContent="Olá, "+profile.nickname+"!";
 renderSkins();await loadRanking();showGame();
 return true;
}

authForm.addEventListener("submit",async event=>{
 event.preventDefault();authSubmit.disabled=true;setAuthMessage("Aguarde…");
 try{
  if(authMode==="signup"){
   const nickname=nicknameInput.value.trim();
   if(nickname.length<3||nickname.length>20)throw new Error("O apelido precisa ter de 3 a 20 caracteres.");
   const {data,error}=await supabase.auth.signUp({email:emailInput.value.trim(),password:passwordInput.value,options:{data:{nickname},emailRedirectTo:window.location.href.split("#")[0]}});
   if(error)throw error;
   if(!data.session){setAuthMessage("Cadastro iniciado! Confira seu e-mail para confirmar a conta e depois entre.");return;}
  }else{
   const {error}=await supabase.auth.signInWithPassword({email:emailInput.value.trim(),password:passwordInput.value});
   if(error)throw error;
  }
  await ensureProfile();
 }catch(error){setAuthMessage(error.message||"Não foi possível entrar. Confira os dados e tente novamente.");}
 finally{authSubmit.disabled=false;}
});
$("maze-google").addEventListener("click",async()=>{
 setAuthMessage("Abrindo o Google…");
 const {error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.href.split("#")[0]+"#jogos"}});
 if(error)setAuthMessage(error.message);
});
$("maze-logout").addEventListener("click",async()=>{stopGame();await supabase.auth.signOut();user=null;profile=null;progress=null;showAuth();setAuthMessage("Você saiu da sua conta.");});
supabase.auth.onAuthStateChange(async(_event,session)=>{
 if(session?.user){try{await ensureProfile();}catch(error){showAuth();setAuthMessage(error.message);}}
 else if(!user)showAuth();
});

async function saveProgress(){
 if(!user||!progress)return;
 const payload={user_id:user.id,highest_level:Math.max(progress.highest_level||1,level),best_score:Math.max(Number(progress.best_score||0),score),unlocked_skins:unlockedSkins,selected_skin:selectedSkin,updated_at:new Date().toISOString()};
 const {data,error}=await supabase.from("player_progress").upsert(payload,{onConflict:"user_id"}).select().single();
 if(error){setMessage("Não foi possível salvar seu progresso: "+error.message);return;}
 progress=data;
}
async function saveScore(){
 if(!user||gameSaved)return;gameSaved=true;
 const {error}=await supabase.from("game_scores").insert({user_id:user.id,score,level_reached:level});
 if(error)setMessage("Sua pontuação não foi enviada ao ranking: "+error.message);
 await saveProgress();await loadRanking();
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
function buildLevel(){
 pellets=new Set();powerups=[];
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!wall(x,y)&&!(x===start.x&&y===start.y)&&!enemyStarts.some(e=>e.x===x&&e.y===y))pellets.add(key(x,y));
 const spots=[[3,1,0],[13,1,1],[8,3,2],[2,9,3],[14,9,4],[5,11,5],[11,11,6]];
 spots.forEach(([x,y,index])=>{if(!wall(x,y)){powerups.push({...powerDefs[index],x,y});pellets.delete(key(x,y));}});
 player={...start};enemies=enemyStarts.map((e,i)=>({...e,id:i,scared:false}));
 tick=0;effects={heart:0,speed:0,machat:0,stop:0,slow:0};draw();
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
 powerups.forEach(p=>{ctx.font="23px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(p.icon,p.x*CW+CW/2,p.y*CH+CH/2);});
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
 const nx=player.x+dx,ny=player.y+dy;if(wall(nx,ny))return false;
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
  const options=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!wall(x,y)&&!enemies.some(e=>e.x===x&&e.y===y))options.push({x,y});
  if(options.length)player=options[Math.floor(Math.random()*options.length)];
  setMessage("Portal Mágico: Aoom atravessou o labirinto!");
 }else{effects[power.id]=until;setMessage(power.label+" ativado!");}
 updateStats();
}
function updateStats(){$("maze-score").textContent=score.toLocaleString("pt-BR");$("maze-level").textContent=level;$("maze-lives").textContent="♥".repeat(lives)+"♡".repeat(3-lives);}
function enemyMove(enemy){
 if(effects.stop>now())return;
 const candidates=[[0,-1],[1,0],[0,1],[-1,0]].map(([dx,dy])=>({x:enemy.x+dx,y:enemy.y+dy})).filter(p=>!wall(p.x,p.y));
 if(!candidates.length)return;
 candidates.sort((a,b)=>{
  const da=Math.abs(a.x-player.x)+Math.abs(a.y-player.y),db=Math.abs(b.x-player.x)+Math.abs(b.y-player.y);
  return (effects.slow>now()?db-da:da-db)+(Math.random()-.5)*1.6;
 });
 const choice=candidates[0];enemy.x=choice.x;enemy.y=choice.y;
}
function checkCollision(){
 const enemy=enemies.find(e=>e.x===player.x&&e.y===player.y);if(!enemy)return;
 if(effects.heart>now()){effects.heart=0;enemy.x=enemyStarts[enemy.id].x;enemy.y=enemyStarts[enemy.id].y;setMessage("Babe Heart protegeu Aoom!");return;}
 lives--;updateStats();
 if(lives<=0){stopGame();setMessage("Fim de jogo! Sua pontuação foi enviada ao ranking.");saveScore();return;}
 player={...start};enemies=enemyStarts.map((e,i)=>({...e,id:i}));setMessage("Aoom perdeu uma vida. Continue!");
}
function step(){
 if(!running||paused)return;
 tick++;
 const moves=effects.speed>now()?2:1;
 for(let i=0;i<moves;i++)moveDirection();
 if(tick%3===0&&effects.slow<=now())enemies.forEach(enemyMove);
 else if(tick%6===0&&effects.slow>now())enemies.forEach(enemyMove);
 checkCollision();draw();
}
let direction={x:0,y:0};
function moveDirection(){if(direction.x||direction.y)move(direction.x,direction.y);}
function startGame(){
 if(running){paused=false;draw();return;}
 score=0;lives=3;level=Math.max(1,progress?.highest_level||1);gameSaved=false;direction={x:0,y:0};buildLevel();running=true;paused=false;
 if(interval)clearInterval(interval);interval=setInterval(step,125);updateStats();setMessage("Deslize o dedo pelo labirinto para mover a Aoom. No computador, use as teclas direcionais ou WASD.");
}
function stopGame(){running=false;paused=false;if(interval)clearInterval(interval);interval=null;draw();}
function completeLevel(){
 const completed=level;score+=100*level;
 if(completed%2===0){const newSkin=Math.min(7,completed/2+1);if(!unlockedSkins.includes(newSkin)){unlockedSkins.push(newSkin);unlockedSkins.sort((a,b)=>a-b);setMessage("Parabéns! Skin Aoom "+newSkin+" desbloqueada!");renderSkins();}}
 level++;direction={x:0,y:0};buildLevel();updateStats();saveProgress();setMessage("Nível "+completed+" concluído! Vamos para o nível "+level+".");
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
  if(Math.abs(dx)>Math.abs(dy))direction={x:dx>0?1:-1,y:0};
  else direction={x:0,y:dy>0?1:-1};
 });
 const clearSwipe=()=>{swipeStart=null;};
 canvas.addEventListener("pointercancel",clearSwipe);
 canvas.addEventListener("lostpointercapture",clearSwipe);
}
window.addEventListener("keydown",event=>{
 const map={ArrowUp:{x:0,y:-1},w:{x:0,y:-1},ArrowDown:{x:0,y:1},s:{x:0,y:1},ArrowLeft:{x:-1,y:0},a:{x:-1,y:0},ArrowRight:{x:1,y:0},d:{x:1,y:0}};
 const next=map[event.key];if(next&&gameArea&&!gameArea.hidden){event.preventDefault();direction=next;}
 if(event.key===" "&&running&&!gameArea.hidden){event.preventDefault();paused=!paused;draw();}
});
async function openMaze(){
 if(user){try{await ensureProfile();}catch(error){showAuth();setAuthMessage(error.message);}}
 else{const {data:{session}}=await supabase.auth.getSession();if(session?.user){try{await ensureProfile();}catch(error){showAuth();setAuthMessage(error.message);}}else showAuth();}
 if(gameArea&&!gameArea.hidden){renderSkins();updateStats();draw();}
}
window.addEventListener("babe-maze:open",openMaze);
window.addEventListener("load",async()=>{const {data:{session}}=await supabase.auth.getSession();if(session?.user){try{await ensureProfile();}catch(error){showAuth();setAuthMessage(error.message);}}});
playerImg.onload=()=>draw();skins.forEach(img=>img.onload=()=>draw());enemyImgs.forEach(img=>img.onload=()=>draw());
showAuth();buildLevel();updateStats();
