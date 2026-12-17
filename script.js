(() => {
  // Cada item do menu funciona como uma página; a HOME permanece enxuta.
  const main = document.querySelector("main");
  const pageIds = ["inicio","trajetoria","trabalhos","projetos","eventos","atualizacoes","arquivo","dicionario"];
  const pageSections = pageIds.map(id => document.getElementById(id)).filter(Boolean);
  const homeSections = ["inicio","perfil-aoom","home-projetos"].map(id => document.getElementById(id)).filter(Boolean);
  function showPage(hash) {
    const id = (hash || "#inicio").replace(/^#/, "");
    const isHome = !id || id === "inicio" || !document.getElementById(id);
    document.body.classList.add("page-mode");
    [...pageSections, ...homeSections].forEach(section => section.classList.remove("page-active"));
    (isHome ? homeSections : [document.getElementById(id)]).forEach(section => section?.classList.add("page-active"));
    if (main) window.scrollTo({top:0,behavior:"instant"});
  }
  showPage(window.location.hash);
  window.addEventListener("hashchange", () => showPage(window.location.hash));

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    }));
  }

  const workSearch = document.querySelector("#work-search");
  const workCards = [...document.querySelectorAll(".work-card")];
  const workEmpty = document.querySelector("#work-empty");
  let activeFilter = "todos";
  function filterWorks() {
    const query = (workSearch?.value || "").trim().toLocaleLowerCase("pt-BR");
    let visible = 0;
    workCards.forEach(card => {
      const categoryMatch = activeFilter === "todos" || card.dataset.category === activeFilter;
      const textMatch = (card.dataset.search + " " + card.textContent).toLocaleLowerCase("pt-BR").includes(query);
      const show = categoryMatch && textMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    if (workEmpty) workEmpty.hidden = visible !== 0;
  }
  workSearch?.addEventListener("input", filterWorks);
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
    filterWorks();
  }));

  const dictionarySearch = document.querySelector("#dictionary-search");
  const dictionaryCards = [...document.querySelectorAll(".dictionary-card")];
  const dictionaryEmpty = document.querySelector("#dictionary-empty");
  dictionarySearch?.addEventListener("input", () => {
    const query = dictionarySearch.value.trim().toLocaleLowerCase("pt-BR");
    let visible = 0;
    dictionaryCards.forEach(card => {
      const show = (card.dataset.search + " " + card.textContent).toLocaleLowerCase("pt-BR").includes(query);
      card.hidden = !show;
      if (show) visible++;
    });
    if (dictionaryEmpty) dictionaryEmpty.hidden = visible !== 0;
  });

  // BoonBoem: 13 poses originais fornecidas no repositório.
  const boonButton = document.querySelector("#boon-button");
  const boonImage = document.querySelector("#boon-image");
  if (boonButton && boonImage) {
    const poses = Array.from({length:13}, (_, index) => `assets/BoonBoem/${index+1}.png`);
    let poseIndex = 0;
    let holdTimer = null;
    let isHolding = false;
    let suppressClick = false;
    const showNextPose = () => {
      poseIndex = (poseIndex + 1) % poses.length;
      boonImage.src = poses[poseIndex];
    };
    const stopHold = () => {
      clearTimeout(holdTimer);
      holdTimer = null;
      if (isHolding) {
        isHolding = false;
        boonButton.classList.remove("is-held");
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 350);
      }
    };
    boonButton.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      isHolding = false;
      holdTimer = window.setTimeout(() => {
        isHolding = true;
        boonButton.classList.add("is-held");
      }, 260);
    });
    ["pointerup","pointercancel","pointerleave"].forEach(name => boonButton.addEventListener(name, stopHold));
    boonButton.addEventListener("click", event => {
      if (suppressClick) { event.preventDefault(); return; }
      showNextPose();
    });
    boonButton.addEventListener("contextmenu", event => event.preventDefault());
    boonButton.addEventListener("dragstart", event => event.preventDefault());
    window.setInterval(() => {
      if (!isHolding) showNextPose();
    }, 4500);
  }
})();