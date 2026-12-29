(() => {
  "use strict";
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#main-nav");
  const sections = [...document.querySelectorAll("main > section[id]")];
  if (!button || !menu || !sections.length) return;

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

  const showPage = (hash, updateHistory = false) => {
    const id = (hash || "#inicio").slice(1);
    const selected = sections.find(section => section.id === id);
    const home = id === "inicio";
    sections.forEach(section => {
      const active = section === selected || (home && section.id === "perfil-aoom");
      section.classList.toggle("page-active", active);
      if (active) section.removeAttribute("aria-hidden");
      else section.setAttribute("aria-hidden", "true");
    });
    if (!selected) {
      const start = sections.find(section => section.id === "inicio");
      const profile = sections.find(section => section.id === "perfil-aoom");
      start?.classList.add("page-active");
      profile?.classList.add("page-active");
      start?.removeAttribute("aria-hidden");
      profile?.removeAttribute("aria-hidden");
    }
    if (updateHistory && location.hash !== (hash || "#inicio")) {
      history.pushState(null, "", hash || "#inicio");
    }
    closeMenu();
    window.scrollTo({top: 0, behavior: "auto"});
  };

  button.addEventListener("click", () => {
    menu.classList.contains("open") ? closeMenu() : openMenu();
  });
  menu.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const hash = link.getAttribute("href");
      if (!sections.some(section => section.id === hash.slice(1))) return;
      event.preventDefault();
      showPage(hash, true);
    });
  });
  window.addEventListener("popstate", () => showPage(location.hash));
  window.addEventListener("hashchange", () => showPage(location.hash));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 801px)").matches) closeMenu();
  });

  document.body.classList.add("page-mode");
  showPage(location.hash || "#inicio");
  document.body.classList.add("navigation-ready");
})();