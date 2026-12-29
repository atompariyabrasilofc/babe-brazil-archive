(() => {
  "use strict";

  // Navegação isolada: continua funcionando mesmo se outro arquivo JavaScript falhar.
  const main = document.querySelector("main");
  if (!main) return;

  const sections = Array.from(main.children).filter(element => element.tagName === "SECTION");
  const homeIds = new Set(["inicio", "perfil-aoom"]);

  function showPage() {
    const requestedId = decodeURIComponent(window.location.hash.slice(1) || "inicio");
    const target = document.getElementById(requestedId);
    const isHome = !target || !sections.includes(target) || requestedId === "inicio";

    document.body.classList.add("page-mode");
    document.body.classList.toggle("home-active", isHome);

    sections.forEach(section => {
      const visible = isHome ? homeIds.has(section.id) : section === target;
      section.classList.toggle("page-active", visible);
      section.setAttribute("aria-hidden", String(!visible));
    });

    if (isHome && !window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search + "#inicio");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  showPage();
  document.body.classList.add("navigation-ready");
  window.addEventListener("hashchange", showPage);

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });
  }
})();