(() => {
  // Cada item do menu funciona como uma página; a HOME permanece enxuta.
  const main = document.querySelector("main");
  const pageIds = ["inicio","trajetoria","trabalhos","projetos","reboonbabe","eventos","atualizacoes","dicionario"];
  const pageSections = pageIds.map(id => document.getElementById(id)).filter(Boolean);
  const homeSections = ["inicio","perfil-aoom"].map(id => document.getElementById(id)).filter(Boolean);
  function showPage(hash) {
    const id = (hash || "#inicio").replace(/^#/, "");
    const isHome = !id || id === "inicio" || !document.getElementById(id);
    document.body.classList.add("page-mode");
    document.body.classList.toggle("home-active", isHome);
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


  // Fotos da Aoom na página inicial: alternância automática entre as imagens do perfil.
  const aoomHomePhoto = document.querySelector("#aoom-home-photo");
  if (aoomHomePhoto) {
    const aoomHomePhotos = [
      "IMG_0225.jpeg",
      "IMG_1537.jpeg",
      "IMG_3559.jpeg",
      "IMG_3685.jpeg",
      "IMG_4527.jpeg",
      "IMG_4639.png",
      "IMG_9997.jpeg"
    ];
    aoomHomePhotos.forEach(src => { const preload = new Image(); preload.src = src; });
    let aoomPhotoIndex = 0;
    window.setInterval(() => {
      aoomHomePhoto.classList.add("photo-changing");
      window.setTimeout(() => {
        aoomPhotoIndex = (aoomPhotoIndex + 1) % aoomHomePhotos.length;
        aoomHomePhoto.src = aoomHomePhotos[aoomPhotoIndex];
        aoomHomePhoto.classList.remove("photo-changing");
      }, 250);
    }, 6000);
  }

  // Carrega automaticamente as fotos adicionadas às pastas individuais no GitHub.
  async function loadWorkGalleries() {
    const cards = [...document.querySelectorAll(".work-card[data-folder]")];
    if (!cards.length) return;
    try {
      const response = await fetch("https://api.github.com/repos/atompariyabrasilofc/babe-brazil-archive/git/trees/main?recursive=1");
      if (!response.ok) throw new Error("Falha ao consultar as pastas de trabalhos.");
      const tree = await response.json();
      const imagePattern = /\.(avif|gif|jpe?g|png|webp)$/i;
      const allImages = (tree.tree || []).filter(item => item.type === "blob" && imagePattern.test(item.path));
      // A linha do tempo usa todas as fotos de cada trabalho, sem limite de três bolhas.
      const eraFolders = {
        "2018": "assets/Trabalhos/cha-cha-cha-tah-ruk",
        "2022": "assets/Trabalhos/the-lost-soul",
        "2024": "assets/Trabalhos/delete-your-past",
        "2025": "assets/Trabalhos/unlimited-love",
        "2026": "assets/Trabalhos/under-her-rules"
      };
      document.querySelectorAll(".timeline-era").forEach(era => {
        const folder = eraFolders[era.dataset.year];
        if (!folder) return;
        const bubbleArea = era.querySelector(".era-bubbles");
        if (!bubbleArea) return;
        const images = allImages
          .filter(item => item.path.startsWith(folder + "/"))
          .sort((a,b) => a.path.localeCompare(b.path, "en"));
        if (!images.length) return;
        bubbleArea.replaceChildren();
        const count = images.length;
        const columns = Math.ceil(Math.sqrt(count * 1.5));
        const rows = Math.ceil(count / columns);
        const mobile = window.matchMedia("(max-width: 700px)").matches;
        images.forEach((item, index) => {
          const image = document.createElement("img");
          image.className = "era-bubble bubble-dynamic";
          image.src = "https://raw.githubusercontent.com/atompariyabrasilofc/babe-brazil-archive/main/" + item.path;
          image.alt = "Aoom — " + item.path.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
          image.loading = "lazy";
          image.draggable = false;
          const column = index % columns;
          const row = Math.floor(index / columns);
          const left = columns === 1 ? 50 : 10 + (column / (columns - 1)) * 80;
          const top = rows === 1 ? 50 : 25 + (row / (rows - 1)) * 50;
          const desktopSizes = [176, 138, 112, 154, 126, 166, 104, 144];
          const mobileSizes = [104, 88, 76, 96, 82, 100, 72, 90];
          const sizes = mobile ? mobileSizes : desktopSizes;
          const size = sizes[index % sizes.length];
          image.style.width = size + "px";
          image.style.height = size + "px";
          image.style.left = left + "%";
          image.style.top = top + "%";
          image.style.transform = "translate(-50%, -50%)";
          image.style.animationDelay = (-index * 0.8) + "s";
          bubbleArea.append(image);
        });
      });
      cards.forEach(card => {
        const folder = card.dataset.folder + "/";
        const images = (tree.tree || [])
          .filter(item => item.type === "blob" && item.path.startsWith(folder) && imagePattern.test(item.path))
          .map(item => "https://raw.githubusercontent.com/atompariyabrasilofc/babe-brazil-archive/main/" + item.path)
          .sort((a,b) => a.localeCompare(b, "en"));
        if (!images.length) return;
        const gallery = document.createElement("div");
        gallery.className = "work-gallery";
        const image = document.createElement("img");
        image.src = images[0];
        image.alt = "Fotos de " + (card.querySelector("h3")?.textContent || "trabalho da Aoom");
        image.loading = "lazy";
        image.draggable = false;
        gallery.append(image);
        if (images.length > 1) {
          const count = document.createElement("span");
          count.className = "gallery-count";
          count.textContent = "1 / " + images.length;
          gallery.append(count);
          let current = 0;
          window.setInterval(() => {
            current = (current + 1) % images.length;
            image.classList.add("is-changing");
            window.setTimeout(() => {
              image.src = images[current];
              count.textContent = (current + 1) + " / " + images.length;
              image.classList.remove("is-changing");
            }, 180);
          }, 6000);
        }
        const art = card.querySelector(".work-art");
        if (art) art.remove();
        card.insertBefore(gallery, card.firstChild);
        card.classList.add("has-work-gallery");
      });
    } catch (error) { console.warn("Galerias dos trabalhos:", error); }
  }
  loadWorkGalleries();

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

  // BoonBoem do topo: troca automática e interação por toque/clique ou toque longo.
  const heroBoonButton = document.querySelector("#hero-boon-button");
  const heroBoonImage = document.querySelector("#hero-boon-image");
  if (heroBoonButton && heroBoonImage) {
    const heroPoses = [1,2,3,4,5,6,7,8,9,10,12,13].map(number => `assets/BoonBoem/${number}.png`);
    heroPoses.forEach(src => { const preload = new Image(); preload.src = src; });
    let heroPoseIndex = 0;
    let heroHoldTimer = null;
    let heroIsHolding = false;
    let heroSuppressClick = false;
    const showNextHeroPose = () => {
      heroPoseIndex = (heroPoseIndex + 1) % heroPoses.length;
      heroBoonImage.src = heroPoses[heroPoseIndex];
    };
    heroBoonButton.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      heroIsHolding = false;
      heroBoonButton.setPointerCapture?.(event.pointerId);
      clearTimeout(heroHoldTimer);
      heroHoldTimer = window.setTimeout(() => {
        heroIsHolding = true;
        heroBoonButton.classList.add("is-held");
      }, 220);
    });
    const finishHeroHold = () => {
      clearTimeout(heroHoldTimer);
      if (heroIsHolding) {
        heroSuppressClick = true;
        window.setTimeout(() => { heroSuppressClick = false; }, 450);
      }
      heroIsHolding = false;
      heroBoonButton.classList.remove("is-held");
    };
    ["pointerup","pointercancel","lostpointercapture"].forEach(name => heroBoonButton.addEventListener(name, finishHeroHold));
    heroBoonButton.addEventListener("click", event => {
      if (heroSuppressClick) { event.preventDefault(); return; }
      showNextHeroPose();
    });
    heroBoonButton.addEventListener("contextmenu", event => event.preventDefault());
    heroBoonButton.addEventListener("dragstart", event => event.preventDefault());
    window.setInterval(() => {
      if (!heroIsHolding) showNextHeroPose();
    }, 3500);
  }

  // BoonBoem: poses, arrastar e posição lembrada neste navegador.
  const boonWidget = document.querySelector(".boon-widget");
  const boonButton = document.querySelector("#boon-button");
  const boonImage = document.querySelector("#boon-image");
  if (boonWidget && boonButton && boonImage) {
    const poses = [1,2,3,4,5,6,7,8,9,10,12,13].map(number => `assets/BoonBoem/${number}.png`);
    const positionKey = "babe-brazil-boonboem-position";
    let poseIndex = 0;
    let holdTimer = null;
    let isHolding = false;
    let isDragging = false;
    let suppressClick = false;
    let pointerStart = null;
    let widgetStart = null;

    const showNextPose = () => {
      poseIndex = (poseIndex + 1) % poses.length;
      boonImage.src = poses[poseIndex];
    };
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const placeWidget = (left, top, save = false) => {
      const maxLeft = Math.max(0, window.innerWidth - boonWidget.offsetWidth);
      const maxTop = Math.max(0, window.innerHeight - boonWidget.offsetHeight);
      left = clamp(left, 0, maxLeft);
      top = clamp(top, 0, maxTop);
      boonWidget.style.left = `${left}px`;
      boonWidget.style.top = `${top}px`;
      boonWidget.style.right = "auto";
      boonWidget.style.bottom = "auto";
      if (save) {
        try {
          localStorage.setItem(positionKey, JSON.stringify({
            x: maxLeft ? left / maxLeft : 1,
            y: maxTop ? top / maxTop : 1
          }));
        } catch (_) {}
      }
    };

    try {
      const saved = JSON.parse(localStorage.getItem(positionKey) || "null");
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
        requestAnimationFrame(() => {
          const maxLeft = Math.max(0, window.innerWidth - boonWidget.offsetWidth);
          const maxTop = Math.max(0, window.innerHeight - boonWidget.offsetHeight);
          placeWidget(saved.x * maxLeft, saved.y * maxTop);
        });
      }
    } catch (_) {}

    boonButton.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerStart = {x:event.clientX, y:event.clientY};
      const rect = boonWidget.getBoundingClientRect();
      widgetStart = {x:rect.left, y:rect.top};
      isDragging = false;
      isHolding = false;
      boonButton.setPointerCapture?.(event.pointerId);
      holdTimer = window.setTimeout(() => {
        if (!isDragging) {
          isHolding = true;
          boonButton.classList.add("is-held");
        }
      }, 260);
    });

    boonButton.addEventListener("pointermove", event => {
      if (!pointerStart || !widgetStart) return;
      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;
      if (!isDragging && Math.hypot(dx,dy) > 7) {
        isDragging = true;
        clearTimeout(holdTimer);
        if (isHolding) boonButton.classList.remove("is-held");
        isHolding = false;
      }
      if (isDragging) {
        event.preventDefault();
        placeWidget(widgetStart.x + dx, widgetStart.y + dy);
      }
    });

    const finishPointer = () => {
      clearTimeout(holdTimer);
      if (isDragging) {
        const rect = boonWidget.getBoundingClientRect();
        placeWidget(rect.left, rect.top, true);
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 350);
      } else if (isHolding) {
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 350);
      }
      isHolding = false;
      isDragging = false;
      pointerStart = null;
      widgetStart = null;
      boonButton.classList.remove("is-held");
    };
    ["pointerup","pointercancel","lostpointercapture"].forEach(name => boonButton.addEventListener(name, finishPointer));
    boonButton.addEventListener("click", event => {
      if (suppressClick) { event.preventDefault(); return; }
      showNextPose();
    });
    boonButton.addEventListener("contextmenu", event => event.preventDefault());
    boonButton.addEventListener("dragstart", event => event.preventDefault());
    window.addEventListener("resize", () => {
      const rect = boonWidget.getBoundingClientRect();
      placeWidget(rect.left, rect.top, true);
    });
    window.setInterval(() => {
      if (!isHolding && !isDragging) showNextPose();
    }, 4500);
  }
})();
/* Trajetória: BoonBoem é o próprio puxador da barra horizontal. */
(() => {
 const viewport=document.querySelector(".timeline-viewport");
 const track=document.getElementById("timeline-track");
 const range=document.getElementById("timeline-range");
 const nav=document.querySelector(".timeline-year-nav");
 const orderSelect=document.getElementById("timeline-order");
 if(!viewport||!track||!range||!nav||!orderSelect)return;
 const originalEras=Array.from(track.querySelectorAll(".timeline-era"));
 const originalButtons=Array.from(nav.querySelectorAll("[data-era-index]"));
 const buttonByYear=new Map(originalButtons.map(button=>[button.textContent.trim(),button]));
 const boonByYear=new Map(originalEras.map((era,i)=>[era.dataset.year,"assets/BoonBoem/"+(i+1)+".png"]));
 let eras=originalEras.slice();
 let distance=0;
 const updateThumb=year=>{
  const src=boonByYear.get(year)||boonByYear.get(originalEras[0]?.dataset.year);
  if(src)range.style.setProperty("--boon-thumb-image","url('"+src+"')");
 };
 const updateActive=value=>{
  const index=Math.min(eras.length-1,Math.max(0,Math.round(distance?value/distance*(eras.length-1):0)));
  const year=eras[index]?.dataset.year;
  originalButtons.forEach(button=>{
   const active=button.textContent.trim()===year;
   button.classList.toggle("active",active);
   if(active)button.setAttribute("aria-current","step");
   else button.removeAttribute("aria-current");
  });
  updateThumb(year);
 };
 const measure=()=>{
  distance=Math.max(0,track.scrollWidth-viewport.clientWidth);
  range.max=String(Math.max(1,Math.round(distance)));
  const value=Math.min(Number(range.value)||0,distance);
  range.value=String(Math.round(value));
  track.style.transform="translate3d("+(-value)+"px,0,0)";
  updateActive(value);
 };
 const goToYear=year=>{
  const index=eras.findIndex(era=>era.dataset.year===year);
  if(index<0)return;
  const value=distance*(index/Math.max(1,eras.length-1));
  range.value=String(Math.round(value));
  track.style.transform="translate3d("+(-value)+"px,0,0)";
  updateActive(value);
 };
 range.addEventListener("input",()=>{
  const value=Number(range.value);
  track.style.transform="translate3d("+(-value)+"px,0,0)";
  updateActive(value);
 });
 originalButtons.forEach(button=>button.addEventListener("click",()=>goToYear(button.textContent.trim())));
 orderSelect.addEventListener("change",()=>{
  const ordered=orderSelect.value==="desc"?eras.slice().reverse():eras.slice().sort((a,b)=>Number(a.dataset.year)-Number(b.dataset.year));
  eras=ordered;
  eras.forEach(era=>track.appendChild(era));
  eras.forEach(era=>{
   const button=buttonByYear.get(era.dataset.year);
   if(button)nav.appendChild(button);
  });
  range.value="0";
  measure();
 });
 window.addEventListener("resize",measure);
 measure();
})();
