(() => {
 const dialog=document.getElementById("game-dialog");
 if(!dialog)return;
 const games={
  memory:["Memória de Fã","Encontre os pares de cartas com Aoom, Meena e BoonBoem.","♡"],
  puzzle:["Quebra-cabeça Babe","Monte a imagem peça por peça e escolha seu nível de dificuldade.","▧"],
  adventure:["Aventura do BoonBoem","Ajude BoonBoem a coletar tulipas, girassóis e estrelas pelo caminho.","🌷"],
  pet:["Cuide do BoonBoem","Alimente, dê carinho, brinque e acompanhe o humor do seu mascote.","🐈‍⬛"],
  silhouette:["Desafio das Silhuetas","Observe a silhueta e descubra quem ou o que está escondido.","?"]
 };
 document.querySelectorAll(".shelf-game").forEach(button=>button.addEventListener("click",()=>{
  if(button.dataset.game==="puzzle"){
   window.dispatchEvent(new CustomEvent("babe-puzzle:open"));
   return;
  }
  if(button.dataset.game==="babe-maze"){
   document.getElementById("babe-maze-dialog")?.showModal();
   window.dispatchEvent(new CustomEvent("babe-maze:open"));
   return;
  }
  const game=games[button.dataset.game];if(!game)return;
  document.getElementById("game-dialog-title").textContent=game[0];
  document.getElementById("game-dialog-copy").textContent=game[1];
  document.getElementById("game-dialog-art").textContent=game[2];
  dialog.showModal();
 }));
 dialog.querySelector(".game-dialog-close").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
 const mazeDialog=document.getElementById("babe-maze-dialog");
 document.getElementById("babe-maze-close")?.addEventListener("click",()=>mazeDialog?.close());
 mazeDialog?.addEventListener("click",event=>{if(event.target===mazeDialog)mazeDialog.close();});
})();