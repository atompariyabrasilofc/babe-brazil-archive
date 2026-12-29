(() => {
  "use strict";
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#main-nav");
  if (!button || !menu) return;

  const isMobile = () => window.matchMedia("(max-width: 800px)").matches;
  const closeMenu = () => {
    menu.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Abrir menu");
  };
  const openMenu = () => {
    menu.classList.add("open");
    button.setAttribute("aria-expanded", "true");
    button.setAttribute("aria-label", "Fechar menu");
  };

  button.addEventListener("click", () => {
    if (menu.classList.contains("open")) closeMenu();
    else openMenu();
  });
  menu.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (!isMobile()) closeMenu();
  });
  closeMenu();
})();