(()=>{
const dialog=document.getElementById("puzzle-dialog"),root=document.getElementById("puzzle-app");
if(!dialog||!root)return;
const base="assets/Jogos/Quebra-cabeca-Babe/";
const photos={
 Aoom:["0AE2EB79-DF8F-4BD3-B707-A56652632507.jpeg","1408FEF1-80FE-4B96-9BD2-B0A8CFAF4F5C.jpeg","286F2914-B298-429E-AC6D-7133F52D09E8.jpeg","AC552E41-5CB1-4C60-9204-9F2094B7ACCC.jpeg","B695EA43-732B-45B3-971B-468A322E46E5.jpeg","IMG_4695.jpeg","IMG_4698.jpeg","IMG_4700.jpeg","IMG_4710.jpeg","IMG_4838.jpeg","IMG_4843.jpeg","IMG_5111.jpeg","IMG_5120.jpeg","IMG_5162.png","IMG_5209.jpeg","IMG_5216.jpeg","img_68_1798253801022.jpg","img_78_1798253884490.jpg","img_7_1798252440280.jpg","img_85_1798254453820.jpg"],
 MeenBabe:["29CC22A0-F5AB-4E55-B29D-52D482A4A03B.jpeg","IMG_4113.jpeg","IMG_4338.jpeg","IMG_4509.jpeg","IMG_4929.jpeg","IMG_4933.jpeg","IMG_4945.jpeg","IMG_4956.jpeg","IMG_5014.jpeg","IMG_5066.jpeg","IMG_5067.jpeg","IMG_5069.jpeg","IMG_5130.jpeg","IMG_5178.jpeg","IMG_5181.jpeg","IMG_5188.jpeg","IMG_5189.jpeg","IMG_5212.jpeg"],
 BoonBoem:["575259A5-0E5F-4966-81DA-9ECD779C3FEB.jpeg","93A1209F-2DAC-4432-BCD9-F39ADA9A113A.jpeg","AE8F79A1-3BB2-42FE-B319-D833E17D1AC8.jpeg","C82F314E-61A0-447A-82A5-75421C255CD5.jpeg","C9B16817-909F-4FF7-8F0E-8CA467C2DE1F.jpeg","F07B08F8-B045-4AD5-90A2-A2BA24E5D294.jpeg","IMG_4429.jpeg","IMG_4600.jpeg","IMG_4697.jpeg","IMG_4698.jpeg","IMG_5014.jpeg","IMG_5045.jpeg"]
};
let category="Aoom",selected=null,size=3,tiles=[],moves=0,first=null;
const $=id=>root.querySelector("#"+id);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const imageUrl=(cat,file)=>base+encodeURIComponent(cat)+"/"+encodeURIComponent(file);
function renderGallery(){
 const tabs=$("puzzle-categories");tabs.innerHTML="";
 Object.keys(photos).forEach(cat=>{const b=make("button","puzzle-tab"+(category===cat?" active":""),cat);b.type="button";b.onclick=()=>{category=cat;renderGallery()};tabs.append(b)});
 const gallery=$("puzzle-gallery");gallery.innerHTML="";
 photos[category].forEach(file=>{const b=make("button","puzzle-photo"+(selected&&selected.cat===category&&selected.file===file?" chosen":""));b.type="button";const img=make("img");img.src=imageUrl(category,file);img.alt=category+" — "+file;img.loading="lazy";b.append(img);b.onclick=()=>{selected={cat:category,file};renderGallery()};gallery.append(b)});
 $("puzzle-start").disabled=!selected;
}
root.querySelectorAll("[data-puzzle-size]").forEach(b=>b.onclick=()=>{size=Number(b.dataset.puzzleSize);root.querySelectorAll("[data-puzzle-size]").forEach(x=>x.classList.toggle("active",x===b))});
function start(){
 if(!selected)return;
 moves=0;first=null;
 const total=size*size;tiles=Array.from({length:total},(_,i)=>i);
 for(let i=tiles.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}
 if(tiles.every((v,i)=>v===i))[tiles[0],tiles[1]]=[tiles[1],tiles[0]];
 $("puzzle-setup").hidden=true;$("puzzle-board-wrap").hidden=false;$("puzzle-win").hidden=true;draw();
}
function draw(){
 $("puzzle-moves").textContent=moves;
 const board=$("puzzle-board");board.innerHTML="";board.style.setProperty("--puzzle-size",size);
 const src=imageUrl(selected.cat,selected.file);
 tiles.forEach((piece,slot)=>{
  const b=make("button","puzzle-piece"+(first===slot?" selected":""));b.type="button";b.setAttribute("aria-label","Peça "+(piece+1));
  const row=Math.floor(piece/size),col=piece%size;
  b.style.backgroundImage='url("'+src+'")';
  b.style.backgroundSize=(size*100)+"% "+(size*100)+"%";
  b.style.backgroundPosition=(size===1?0:col/(size-1)*100)+"% "+(size===1?0:row/(size-1)*100)+"%";
  b.draggable=true;b.onclick=()=>choose(slot);
  b.ondragstart=e=>{e.dataTransfer.setData("text/plain",String(slot))};
  b.ondragover=e=>e.preventDefault();
  b.ondrop=e=>{e.preventDefault();swap(Number(e.dataTransfer.getData("text/plain")),slot)};
  board.append(b);
 });
 const complete=tiles.every((v,i)=>v===i);
 $("puzzle-message").textContent=complete?"Imagem montada! Parabéns!":"Selecione uma peça e depois o espaço onde deseja colocá-la. Também pode arrastar.";
 $("puzzle-win").hidden=!complete;
 if(complete)$("puzzle-win-summary").textContent="Você montou a imagem em "+moves+" movimentos.";
}
function choose(slot){if(first===null){first=slot;draw();return}if(first===slot){first=null;draw();return}swap(first,slot)}
function swap(a,b){if(!Number.isInteger(a)||a<0||a>=tiles.length||a===b)return;[tiles[a],tiles[b]]=[tiles[b],tiles[a]];moves++;first=null;draw()}
$("puzzle-start").onclick=start;
$("puzzle-new").onclick=()=>{$("puzzle-board-wrap").hidden=true;$("puzzle-setup").hidden=false;$("puzzle-win").hidden=true;first=null};
dialog.querySelector(".game-dialog-close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.addEventListener("close",()=>{$("puzzle-board-wrap").hidden=true;$("puzzle-setup").hidden=false});
renderGallery();
window.addEventListener("babe-puzzle:open",()=>{if(!dialog.open)dialog.showModal()});
})();