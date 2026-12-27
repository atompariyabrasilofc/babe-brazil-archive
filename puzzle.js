import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";
(()=>{
const dialog=document.getElementById("puzzle-dialog"),root=document.getElementById("puzzle-app");
if(!dialog||!root)return;
const supabase=createClient("https://qqkgapwgtygovmvyttdd.supabase.co","sb_publishable_E90kC9anhVMDJGTzdOWbZg_t-sBXyO1");
const base="assets/Jogos/Quebra-cabeca-Babe/";
const photos={
 Aoom:["0AE2EB79-DF8F-4BD3-B707-A56652632507.jpeg","1408FEF1-80FE-4B96-9BD2-B0A8CFAF4F5C.jpeg","286F2914-B298-429E-AC6D-7133F52D09E8.jpeg","AC552E41-5CB1-4C60-9204-9F2094B7ACCC.jpeg","B695EA43-732B-45B3-971B-468A322E46E5.jpeg","IMG_4695.jpeg","IMG_4698.jpeg","IMG_4700.jpeg","IMG_4710.jpeg","IMG_4838.jpeg","IMG_4843.jpeg","IMG_5111.jpeg","IMG_5120.jpeg","IMG_5162.png","IMG_5209.jpeg","IMG_5216.jpeg","img_68_1798253801022.jpg","img_78_1798253884490.jpg","img_7_1798252440280.jpg","img_85_1798254453820.jpg"],
 MeenBabe:["29CC22A0-F5AB-4E55-B29D-52D482A4A03B.jpeg","IMG_4113.jpeg","IMG_4338.jpeg","IMG_4509.jpeg","IMG_4929.jpeg","IMG_4933.jpeg","IMG_4945.jpeg","IMG_4956.jpeg","IMG_5014.jpeg","IMG_5066.jpeg","IMG_5067.jpeg","IMG_5069.jpeg","IMG_5130.jpeg","IMG_5178.jpeg","IMG_5181.jpeg","IMG_5188.jpeg","IMG_5189.jpeg","IMG_5212.jpeg"],
 BoonBoem:["575259A5-0E5F-4966-81DA-9ECD779C3FEB.jpeg","93A1209F-2DAC-4432-BCD9-F39ADA9A113A.jpeg","AE8F79A1-3BB2-42FE-B319-D833E17D1AC8.jpeg","C82F314E-61A0-447A-82A5-75421C255CD5.jpeg","C9B16817-909F-4FF7-8F0E-8CA467C2DE1F.jpeg","F07B08F8-B045-4AD5-90A2-A2BA24E5D294.jpeg","IMG_4429.jpeg","IMG_4600.jpeg","IMG_4697.jpeg","IMG_4698.jpeg","IMG_5014.jpeg","IMG_5045.jpeg"]
};
const levels=[{n:2,label:"Muito fácil"},{n:3,label:"Fácil"},{n:4,label:"Médio"},{n:5,label:"Difícil"},{n:6,label:"Muito difícil"},{n:7,label:"Especial"},{n:8,label:"Extremo"}];
const STORAGE_KEY="babeMazeGuestV1";
let category="Aoom",selected=null,size=3,tiles=[],moves=0,first=null,startedAt=0,timer=null,finished=false,guestId="",nickname="",registered=false;
const $=id=>root.querySelector("#"+id);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const imageUrl=(cat,file)=>base+encodeURIComponent(cat)+"/"+encodeURIComponent(file);
const difficulty=()=>levels.find(x=>x.n===size)?.label||"Fácil";
function loadGuest(){
 try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");if(saved){guestId=saved.guestId||"";nickname=saved.nickname||"";registered=!!saved.registered;}}catch(_){}
 if(!guestId)guestId=crypto.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:(r&3|8)).toString(16)});
 $("puzzle-nickname").value=nickname;
 updatePlayer();
}
function saveGuest(){try{const old=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");localStorage.setItem(STORAGE_KEY,JSON.stringify({...old,guestId,nickname,registered}));}catch(_){}}
async function syncIdentity(){
 try{
  const {data:{session}}=await supabase.auth.getSession();
  if(!session?.user?.id)return;
  guestId=session.user.id;
  const {data:profile,error}=await supabase.from("player_profiles").select("nickname").eq("user_id",guestId).maybeSingle();
  if(error)throw error;
  nickname=profile?.nickname||"";registered=!!profile;
  $("puzzle-nickname").value=nickname;updatePlayer();saveGuest();
 }catch(error){console.warn("Não foi possível sincronizar o perfil do ranking:",error);}
}
function updatePlayer(){
 $("puzzle-player-status").textContent=registered&&nickname?"Participando como "+nickname:"Você pode jogar sem cadastro. Para entrar no ranking, escolha um apelido.";
 $("puzzle-nickname").disabled=registered;$("puzzle-register").disabled=registered;
 if(registered)$("puzzle-register").textContent="Nome registrado";
}
async function registerPlayer(){
 const name=$("puzzle-nickname").value.trim(),msg=$("puzzle-nickname-message");
 if(name.length<3||name.length>20){msg.textContent="Use um apelido de 3 a 20 caracteres.";return}
 const btn=$("puzzle-register");btn.disabled=true;msg.textContent="Registrando…";
 try{
  const {error}=await supabase.from("player_profiles").insert({user_id:guestId,nickname:name});
  if(error)throw error;
  nickname=name;registered=true;saveGuest();updatePlayer();msg.textContent="Apelido registrado! Suas próximas conclusões entrarão no ranking.";
 }catch(e){msg.textContent=e.code==="23505"?"Esse apelido já está em uso. Escolha outro.":(e.message||"Não foi possível registrar o apelido.");btn.disabled=false}
}
async function loadRanking(){
 const list=$("puzzle-ranking-list");list.innerHTML="<li>Carregando ranking…</li>";
 const {data:scores,error}=await supabase.from("puzzle_scores").select("user_id,moves,elapsed_seconds,created_at").eq("difficulty",difficulty()).eq("grid_size",size).order("moves",{ascending:true}).order("elapsed_seconds",{ascending:true}).limit(10);
 if(error){list.innerHTML="<li>Ranking indisponível no momento.</li>";return}
 if(!scores?.length){list.innerHTML="<li>Seja a primeira pessoa a concluir este nível!</li>";return}
 const ids=[...new Set(scores.map(x=>x.user_id))];
 const {data:profiles}=await supabase.from("player_profiles").select("user_id,nickname").in("user_id",ids);
 const names=new Map((profiles||[]).map(x=>[x.user_id,x.nickname]));
 list.innerHTML="";
 scores.forEach((row,i)=>{const li=make("li","puzzle-ranking-row");const who=make("strong","",names.get(row.user_id)||"Jogador");const stats=make("span","",row.moves+" movimentos · "+formatTime(row.elapsed_seconds));li.append(make("span","puzzle-rank-number",String(i+1)),who,stats);list.append(li)});
}
function formatTime(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function renderGallery(){
 const tabs=$("puzzle-categories");tabs.innerHTML="";
 Object.keys(photos).forEach(cat=>{const b=make("button","puzzle-tab"+(category===cat?" active":""),cat);b.type="button";b.onclick=()=>{category=cat;renderGallery()};tabs.append(b)});
 const gallery=$("puzzle-gallery");gallery.innerHTML="";
 photos[category].forEach(file=>{const b=make("button","puzzle-photo"+(selected&&selected.cat===category&&selected.file===file?" chosen":""));b.type="button";const img=make("img");img.src=imageUrl(category,file);img.alt=category+" — "+file;img.loading="lazy";b.append(img);b.onclick=()=>{selected={cat:category,file};renderGallery()};gallery.append(b)});
 $("puzzle-start").disabled=!selected;
}
function renderLevels(){
 const wrap=$("puzzle-levels");wrap.innerHTML="";
 levels.forEach(level=>{const b=make("button","puzzle-mode"+(size===level.n?" active":""),level.label+" · "+level.n+"×"+level.n);b.type="button";b.onclick=()=>{size=level.n;renderLevels();loadRanking()};wrap.append(b)});
}
function start(){
 if(!selected)return;
 moves=0;first=null;finished=false;startedAt=Date.now();
 const total=size*size;tiles=Array.from({length:total},(_,i)=>i);
 for(let i=tiles.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}
 if(tiles.every((v,i)=>v===i))[tiles[0],tiles[1]]=[tiles[1],tiles[0]];
 $("puzzle-setup").hidden=true;$("puzzle-board-wrap").hidden=false;$("puzzle-win").hidden=true;
 $("puzzle-current-level").textContent=difficulty()+" · "+size+"×"+size;
 $("puzzle-timer").textContent="0:00";
 clearInterval(timer);timer=setInterval(()=>$("puzzle-timer").textContent=formatTime(Math.floor((Date.now()-startedAt)/1000)),1000);
 draw();
}
function draw(){
 $("puzzle-moves").textContent=moves;
 const board=$("puzzle-board");board.innerHTML="";board.style.setProperty("--puzzle-size",size);
 const src=imageUrl(selected.cat,selected.file);
 tiles.forEach((piece,slot)=>{
  const b=make("button","puzzle-piece"+(first===slot?" selected":""));b.type="button";b.setAttribute("aria-label","Peça "+(piece+1));
  const row=Math.floor(piece/size),col=piece%size;
  b.style.backgroundImage='url("'+src+'")';b.style.backgroundSize=(size*100)+"% "+(size*100)+"%";
  b.style.backgroundPosition=(size===1?0:col/(size-1)*100)+"% "+(size===1?0:row/(size-1)*100)+"%";
  b.draggable=true;b.onclick=()=>choose(slot);b.ondragstart=e=>e.dataTransfer.setData("text/plain",String(slot));
  b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();swap(Number(e.dataTransfer.getData("text/plain")),slot)};board.append(b);
 });
 $("puzzle-message").textContent="Selecione duas peças para trocar suas posições ou arraste uma peça para outra.";
 if(!finished&&tiles.every((v,i)=>v===i))completeGame();
}
function choose(slot){if(first===null){first=slot;draw();return}if(first===slot){first=null;draw();return}swap(first,slot)}
function swap(a,b){if(finished||!Number.isInteger(a)||a<0||a>=tiles.length||a===b)return;[tiles[a],tiles[b]]=[tiles[b],tiles[a]];moves++;first=null;draw()}
async function completeGame(){
 finished=true;clearInterval(timer);const elapsed=Math.max(0,Math.floor((Date.now()-startedAt)/1000));
 $("puzzle-message").textContent="Você conseguiu! A imagem foi montada por completo.";
 $("puzzle-win").hidden=false;
 $("puzzle-win-summary").textContent="Parabéns! Você concluiu o nível "+difficulty()+" em "+moves+" movimentos e "+formatTime(elapsed)+".";
 $("puzzle-win-image").src=imageUrl(selected.cat,selected.file);
 $("puzzle-save-status").textContent=registered?"Salvando seu resultado no ranking…":"Para aparecer no ranking, registre um apelido acima. Sua conclusão foi registrada nesta partida.";
 if(registered){
  const {error}=await supabase.from("puzzle_scores").insert({user_id:guestId,difficulty:difficulty(),grid_size:size,moves,elapsed_seconds:elapsed,image_category:selected.cat});
  $("puzzle-save-status").textContent=error?"Não foi possível enviar ao ranking: "+error.message:"Resultado enviado ao ranking!";
  if(!error)await loadRanking();
 }
}
$("puzzle-start").onclick=start;$("puzzle-new").onclick=()=>{clearInterval(timer);$("puzzle-board-wrap").hidden=true;$("puzzle-setup").hidden=false;$("puzzle-win").hidden=true;first=null};
$("puzzle-register").onclick=registerPlayer;
dialog.querySelector(".game-dialog-close").onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.addEventListener("close",()=>{clearInterval(timer);$("puzzle-board-wrap").hidden=true;$("puzzle-setup").hidden=false});
loadGuest();syncIdentity();renderLevels();renderGallery();loadRanking();
window.addEventListener("babe-puzzle:open",()=>{if(!dialog.open)dialog.showModal();loadRanking()});
})();