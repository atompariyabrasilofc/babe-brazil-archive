(() => {
  "use strict";
  // Âncoras nativas: não esconde seções nem intercepta a navegação.
  const menu=document.querySelector(".mobile-navigation");
  if(menu) menu.querySelectorAll("a[href^='#']").forEach(link=>{
    link.addEventListener("click",()=>{menu.open=false;});
  });
})();