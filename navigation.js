(() => {
  "use strict";

  // A navegação só ativa o modo de páginas depois de confirmar que a Home existe.
  // Se algo falhar, o conteúdo permanece visível em vez de deixar a tela em branco.
  const main = document.querySelector("main");
  if (!main) return;

  const sections = Array.from(main.children).filter(element => element.tagName === "SECTION");
  const homeIds = ["inicio", "perfil-aoom"];
  const homeSections = homeIds.map(id => sections.find(section => section.id === id));

  if (!sections.length || homeSections.some(section => !section)) {
    console.error("Babe Brazil Archive: estrutura da Home não encontrada; mantendo conteúdo visível.");
    return;
  }

  function showPage() {
    try {
      let requestedId = "inicio";
      try {
        requestedId = decodeURIComponent(window.location.hash.slice(1) || "inicio");
      } catch (_) {
        requestedId = "inicio";
      }

      const target = sections.find(section => section.id === requestedId);
      const isHome = !target || requestedId === "inicio";

      sections.forEach(section => {
        const visible = isHome ? homeIds.includes(section.id) : section === target;
        section.classList.toggle("page-active", visible);
        section.setAttribute("aria-hidden", String(!visible));
      });

      document.body.classList.add("page-mode");
      document.body.classList.toggle("home-active", isHome);
      document.body.classList.add("navigation-ready");

      if (isHome && !window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search + "#inicio");
      }

      try {
        window.scrollTo(0, 0);
      } catch (_) {
        // A rolagem não pode impedir a exibição da página.
      }
    } catch (error) {
      document.body.classList.remove("page-mode", "navigation-ready");
      sections.forEach(section => {
        section.classList.remove("page-active");
        section.removeAttribute("aria-hidden");
      });
      console.error("Babe Brazil Archive: falha na navegação; conteúdo mantido visível.", error);
    }
  }

  showPage();
  window.addEventListener("hashchange", showPage);

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (menuButton && nav && !menuButton.dataset.menuBound) {
    menuButton.dataset.menuBound = "true";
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
