(() => {
  // Navegação centralizada em navigation.js para evitar eventos duplicados.
  // Temporizadores de galerias: só funcionam enquanto a galeria está visível e a aba está ativa.
  const visibilityTasks = new Set();
  const syncVisibilityTasks = () => visibilityTasks.forEach(task => task.sync());
  document.addEventListener("visibilitychange", syncVisibilityTasks);
  function runOnlyWhenVisible(element, start, stop) {
    let intersects = !("IntersectionObserver" in window), running = false;
    const task = {sync() {const shouldRun=intersects&&document.visibilityState==="visible";if(shouldRun===running)return;running=shouldRun;(running?start:stop)();}};
    visibilityTasks.add(task);
    if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{intersects=entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>0.05);task.sync();},{threshold:[0,0.05]});observer.observe(element);}
    task.sync();return ()=>{intersects=false;task.sync();visibilityTasks.delete(task);};
  }
  // Slideshow da Aoom: pausa fora da tela e reinicia na primeira foto ao retornar.
  const aoomHomePhoto=document.querySelector("#aoom-home-photo");
  if(aoomHomePhoto){
    const aoomHomePhotos=["IMG_0225.jpeg","IMG_1537.jpeg","IMG_3559.jpeg","IMG_3685.jpeg","IMG_4527.jpeg","IMG_4639.png","IMG_9997.jpeg"].map(name=>name);
    let index=0,timer=null;
    const stop=()=>{if(timer)clearInterval(timer);timer=null;index=0;aoomHomePhoto.src=aoomHomePhotos[0];aoomHomePhoto.classList.remove("photo-changing");};
    const start=()=>{stop();timer=setInterval(()=>{aoomHomePhoto.classList.add("photo-changing");setTimeout(()=>{index=(index+1)%aoomHomePhotos.length;aoomHomePhoto.src=aoomHomePhotos[index];aoomHomePhoto.classList.remove("photo-changing");},250);},6000);};
    runOnlyWhenVisible(aoomHomePhoto,start,stop);
  }


  // As bolhas e as fotos da Trajetória são montadas uma única vez em loadWorkGalleries().
  // Carrega automaticamente as fotos adicionadas às pastas individuais no GitHub.
  // Manifesto local: não consulta a API do GitHub durante a abertura do site.
  const galleryManifest = {"assets/Trabalhos/revistas/kazz-magazine-aoom-thaweeporn-2023":["assets/Trabalhos/revistas/kazz-magazine-aoom-thaweeporn-2023/IMG_5312.jpeg","assets/Trabalhos/revistas/kazz-magazine-aoom-thaweeporn-2023/IMG_5313.jpeg"],"assets/Trabalhos/revistas/kazz-magazine-meena-aoom-2023":["assets/Trabalhos/revistas/kazz-magazine-meena-aoom-2023/IMG_5311.jpeg"],"assets/Trabalhos/revistas/rizz-magazine-meena-aoom-2025":["assets/Trabalhos/revistas/rizz-magazine-meena-aoom-2025/7229EB24-0608-4F30-A67A-A6EA9AB5EF74.jpeg","assets/Trabalhos/revistas/rizz-magazine-meena-aoom-2025/C1D40D2E-47ED-4F47-B241-53062FE55688.jpeg"],"assets/Trabalhos/revistas/kazz-magazine-meena-aoom-2026-versao-a":["assets/Trabalhos/revistas/kazz-magazine-meena-aoom-2026-versao-a/IMG_5304.jpeg"],"assets/Trabalhos/revistas/kazz-magazine-meena-aoom-2026-versao-b":["assets/Trabalhos/revistas/kazz-magazine-meena-aoom-2026-versao-b/IMG_5305.jpeg"],"assets/Trabalhos/cha-cha-cha-tah-ruk":["assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4180.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4181.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4182.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4231.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4235.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4236.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4237.jpeg","assets/Trabalhos/cha-cha-cha-tah-ruk/IMG_4242.jpeg"],"assets/Trabalhos/the-lost-soul":["assets/Trabalhos/the-lost-soul/IMG_4173.webp"],"assets/Trabalhos/delete-your-past":["assets/Trabalhos/delete-your-past/0FC01C0F-7E30-480D-8D91-8D2005F737F1.jpeg","assets/Trabalhos/delete-your-past/IMG_4177.jpeg"],"assets/Trabalhos/under-her-rules":["assets/Trabalhos/under-her-rules/IMG_2971.jpeg","assets/Trabalhos/under-her-rules/IMG_3467.jpeg","assets/Trabalhos/under-her-rules/IMG_3768.jpeg","assets/Trabalhos/under-her-rules/IMG_4152.jpeg","assets/Trabalhos/under-her-rules/IMG_4155.jpeg","assets/Trabalhos/under-her-rules/IMG_4156.jpeg"],"assets/Trabalhos/unlimited-love":["assets/Trabalhos/unlimited-love/54B77E24-7A5A-4DD3-82EB-7742D897C44A.jpeg","assets/Trabalhos/unlimited-love/EEBDEB4B-2860-43D6-BA38-183E2E93969D.jpeg","assets/Trabalhos/unlimited-love/IMG_4174.jpeg"],"assets/Trajetoria/2015/03-estrela-da-administracao":[],"assets/Trajetoria/2017/04-miss-grand-chiang-mai-star":["assets/Trajetoria/2017/04-miss-grand-chiang-mai-star/IMG_5153.jpeg","assets/Trajetoria/2017/04-miss-grand-chiang-mai-star/IMG_5154.jpeg","assets/Trajetoria/2017/04-miss-grand-chiang-mai-star/IMG_5155.jpeg","assets/Trajetoria/2017/04-miss-grand-chiang-mai-star/IMG_5483.jpeg"],"assets/Trajetoria/2017/04-miss-grand-chanthaburi":["assets/Trajetoria/2017/04-miss-grand-chanthaburi/IMG_5156.jpeg","assets/Trajetoria/2017/04-miss-grand-chanthaburi/IMG_5157.jpeg"],"assets/Trajetoria/2017/06-miss-grand-thailand":["assets/Trajetoria/2017/06-miss-grand-thailand/IMG_4906.jpeg","assets/Trajetoria/2017/06-miss-grand-thailand/IMG_4910.jpeg","assets/Trajetoria/2017/06-miss-grand-thailand/IMG_5042.jpeg","assets/Trajetoria/2017/06-miss-grand-thailand/IMG_5043.jpeg","assets/Trajetoria/2017/06-miss-grand-thailand/IMG_5044.jpeg"],"assets/Trajetoria/2017/09-miss-united-continents":["assets/Trajetoria/2017/09-miss-united-continents/IMG_4907.jpeg","assets/Trajetoria/2017/09-miss-united-continents/IMG_5479.jpeg","assets/Trajetoria/2017/09-miss-united-continents/IMG_5486.jpeg","assets/Trajetoria/2017/09-miss-united-continents/IMG_5488.jpeg"],"assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk":["assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4180.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4181.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4182.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4231.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4235.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4236.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4237.jpeg","assets/Trajetoria/2018/09-cha-cha-cha-tah-ruk/IMG_4242.jpeg"],"assets/Trajetoria/2019/01-lifeford-paris-enchanted-princess-bridal-makeup-contest":["assets/Trajetoria/2019/01-lifeford-paris-enchanted-princess-bridal-makeup-contest/IMG_5475.jpeg","assets/Trajetoria/2019/01-lifeford-paris-enchanted-princess-bridal-makeup-contest/IMG_5477.png","assets/Trajetoria/2019/01-lifeford-paris-enchanted-princess-bridal-makeup-contest/IMG_5478.png"],"assets/Trajetoria/2020/10-miss-universe-thailand":["assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5030.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5031.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5032.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5033.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5034.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5035.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5036.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5037.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5038.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5039.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5040.jpeg","assets/Trajetoria/2020/10-miss-universe-thailand/IMG_5041.jpeg"],"assets/Trajetoria/2022/05-the-lost-soul":["assets/Trajetoria/2022/05-the-lost-soul/IMG_4173.webp"],"assets/Trajetoria/2022/mes-nao-informado-formacao-academica":["assets/Trajetoria/2022/mes-nao-informado-formacao-academica/IMG_4902.jpeg","assets/Trajetoria/2022/mes-nao-informado-formacao-academica/IMG_4903.jpeg","assets/Trajetoria/2022/mes-nao-informado-formacao-academica/IMG_4904.jpeg","assets/Trajetoria/2022/mes-nao-informado-formacao-academica/IMG_4905.jpeg"],"assets/Trajetoria/2022/12-miss-grand-chumphon":["assets/Trajetoria/2022/12-miss-grand-chumphon/8FD057B4-3D2F-41FF-88AD-8D1CEF1B2FD1.jpeg","assets/Trajetoria/2022/12-miss-grand-chumphon/C1F0F618-659B-443C-B8EC-BBD9810A9A19.jpeg","assets/Trajetoria/2022/12-miss-grand-chumphon/FE2BEBDA-9CA5-453D-A2C5-2BC163F91026.jpeg","assets/Trajetoria/2022/12-miss-grand-chumphon/IMG_5152.jpeg","assets/Trajetoria/2022/12-miss-grand-chumphon/IMG_5484.jpeg"],"assets/Trajetoria/2023/04-miss-grand-thailand":["assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4837.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4838.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4839.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4840.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4841.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4842.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4843.jpeg","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4844.webp","assets/Trajetoria/2023/04-miss-grand-thailand/IMG_4845.webp"],"assets/Trajetoria/2023/05-kazz-magazine-aoom-thaweeporn":["assets/Trajetoria/2023/05-kazz-magazine-aoom-thaweeporn/IMG_5312.jpeg","assets/Trajetoria/2023/05-kazz-magazine-aoom-thaweeporn/IMG_5313.jpeg"],"assets/Trajetoria/2023/05-kazz-magazine-meena-aoom":["assets/Trajetoria/2023/05-kazz-magazine-meena-aoom/IMG_5311.jpeg"],"assets/Trajetoria/2023/10-miss-grand-international":["assets/Trajetoria/2023/10-miss-grand-international/IMG_5118.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5119.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5120.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5121.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5122.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5123.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5124.jpeg","assets/Trajetoria/2023/10-miss-grand-international/IMG_5126.jpeg"],"assets/Trajetoria/2023/mes-nao-informado-kazz-awards":["assets/Trajetoria/2023/mes-nao-informado-kazz-awards/188CBF66-0B1A-4A91-BEDB-2ECFEBA92CD7.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/1F5D0BCF-83C1-4B79-91D6-F28BDB64A336.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/6934748E-DC79-4F32-A682-D44B9ED41D92.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/82A40273-F7F9-4C68-9AE3-52B146DC5D4C.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/A6BA83EB-693F-4FF2-A52C-6DE093F00210.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/ABB2D235-D3D6-4BD4-BFFC-8B39CE630C88.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/F1CE07EA-0649-4AC2-9411-FA26F9E2BFB7.jpeg","assets/Trajetoria/2023/mes-nao-informado-kazz-awards/IMG_5129.jpeg"],"assets/Trajetoria/2023/mes-nao-informado-howe-awards":["assets/Trajetoria/2023/mes-nao-informado-howe-awards/IMG_5135.jpeg"],"assets/Trajetoria/2024/02-sanook-sut-jat-thi-sut-haeng-pi":["assets/Trajetoria/2024/02-sanook-sut-jat-thi-sut-haeng-pi/IMG_5137.jpeg"],"assets/Trajetoria/2024/05-grand-dancer":[],"assets/Trajetoria/2024/05-kazz-awards":["assets/Trajetoria/2024/05-kazz-awards/IMG_5127.jpeg"],"assets/Trajetoria/2024/05-babe-official":["assets/Trajetoria/2024/05-babe-official/425311756_719148360356464_2069050252365028936_n.jpg","assets/Trajetoria/2024/05-babe-official/IMG_5073.jpeg","assets/Trajetoria/2024/05-babe-official/IMG_5074.jpeg","assets/Trajetoria/2024/05-babe-official/IMG_5099.jpeg","assets/Trajetoria/2024/05-babe-official/IMG_5101.jpeg","assets/Trajetoria/2024/05-babe-official/IMG_5102.jpeg","assets/Trajetoria/2024/05-babe-official/IMG_5103.jpeg"],"assets/Trajetoria/2024/06-delete-your-past":["assets/Trajetoria/2024/06-delete-your-past/0FC01C0F-7E30-480D-8D91-8D2005F737F1.jpeg","assets/Trajetoria/2024/06-delete-your-past/IMG_4177.jpeg"],"assets/Trajetoria/2025/03-ames-official":["assets/Trajetoria/2025/03-ames-official/475847529_2065661350621352_2832847036459740046_n.jpg","assets/Trajetoria/2025/03-ames-official/IMG_5082.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5083.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5084.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5085.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5086.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5087.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5088.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5090.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5091.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5092.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5093.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5094.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5095.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5096.jpeg","assets/Trajetoria/2025/03-ames-official/IMG_5098.jpeg"],"assets/Trajetoria/2025/04-rizz-magazine-meena-aoom":["assets/Trajetoria/2025/04-rizz-magazine-meena-aoom/7229EB24-0608-4F30-A67A-A6EA9AB5EF74.jpeg","assets/Trajetoria/2025/04-rizz-magazine-meena-aoom/C1D40D2E-47ED-4F47-B241-53062FE55688.jpeg"],"assets/Trajetoria/2025/05-nine-entertain-awards":[],"assets/Trajetoria/2025/05-delete-your-past":["assets/Trajetoria/2025/05-delete-your-past/0FC01C0F-7E30-480D-8D91-8D2005F737F1.jpeg","assets/Trajetoria/2025/05-delete-your-past/IMG_4177.jpeg"],"assets/Trajetoria/2025/10-unlimited-love":["assets/Trajetoria/2025/10-unlimited-love/54B77E24-7A5A-4DD3-82EB-7742D897C44A.jpeg","assets/Trajetoria/2025/10-unlimited-love/EEBDEB4B-2860-43D6-BA38-183E2E93969D.jpeg","assets/Trajetoria/2025/10-unlimited-love/IMG_4174.jpeg"],"assets/Trajetoria/2025/11-najour-camping-river-side":["assets/Trajetoria/2025/11-najour-camping-river-side/573445367_17844260637603912_2915748115527209166_n.jpg","assets/Trajetoria/2025/11-najour-camping-river-side/IMG_5075.jpeg","assets/Trajetoria/2025/11-najour-camping-river-side/IMG_5076.jpeg","assets/Trajetoria/2025/11-najour-camping-river-side/IMG_5077.jpeg","assets/Trajetoria/2025/11-najour-camping-river-side/IMG_5078.jpeg","assets/Trajetoria/2025/11-najour-camping-river-side/IMG_5079.jpeg","assets/Trajetoria/2025/11-najour-camping-river-side/IMG_5081.jpeg"],"assets/Trajetoria/2026/02-machat-matcha":["assets/Trajetoria/2026/02-machat-matcha/642495553_18051403952704472_1559629956304307182_n.jpg","assets/Trajetoria/2026/02-machat-matcha/IMG_5110.jpeg","assets/Trajetoria/2026/02-machat-matcha/IMG_5111.jpeg","assets/Trajetoria/2026/02-machat-matcha/IMG_5112.jpeg","assets/Trajetoria/2026/02-machat-matcha/IMG_5113.jpeg","assets/Trajetoria/2026/02-machat-matcha/IMG_5114.jpeg","assets/Trajetoria/2026/02-machat-matcha/IMG_5115.jpeg","assets/Trajetoria/2026/02-machat-matcha/IMG_5117.jpeg"],"assets/Trajetoria/2026/10-under-my-rules-mv-official":[],"assets/Trajetoria/2026/11-kazz-magazine-meena-aoom-versao-a":["assets/Trajetoria/2026/11-kazz-magazine-meena-aoom-versao-a/IMG_5304.jpeg"],"assets/Trajetoria/2026/11-kazz-magazine-meena-aoom-versao-b":["assets/Trajetoria/2026/11-kazz-magazine-meena-aoom-versao-b/IMG_5305.jpeg"],"assets/Trajetoria/2026/11-under-her-rules":["assets/Trajetoria/2026/11-under-her-rules/IMG_2971.jpeg","assets/Trajetoria/2026/11-under-her-rules/IMG_3467.jpeg","assets/Trajetoria/2026/11-under-her-rules/IMG_3768.jpeg","assets/Trajetoria/2026/11-under-her-rules/IMG_4152.jpeg","assets/Trajetoria/2026/11-under-her-rules/IMG_4155.jpeg","assets/Trajetoria/2026/11-under-her-rules/IMG_4156.jpeg"],"assets/Trajetoria/2026/11-whats-between-us":[]};
  const repoImageUrl = path => path.split("/").map(encodeURIComponent).join("/");
  function loadWorkGalleries() {
    const cards = [...document.querySelectorAll(".work-card[data-folder]")];
    document.querySelectorAll(".era-copy li[data-gallery-folder]").forEach(eventItem => {
      const folder = eventItem.dataset.galleryFolder;
      const gallery = eventItem.querySelector(".event-photo-gallery");
      if (!folder || !gallery) return;
      const images = galleryManifest[folder] || [];
      const era = eventItem.closest(".timeline-era");
      const bubblePanel = era?.querySelector(".era-bubbles");
      gallery.replaceChildren();
      if (bubblePanel) bubblePanel.replaceChildren();
      if (!images.length) {
        gallery.remove();
        if (bubblePanel) bubblePanel.classList.remove("has-dynamic-bubbles");
        return;
      }
      images.forEach((path, photoIndex) => {
        const image = document.createElement("img");
        image.src = repoImageUrl(path);
        image.alt = "Foto deste acontecimento — " + path.split("/").pop().replace(/\\.[^.]+$/, "").replace(/[-_]/g, " ");
        image.loading = "lazy";
        image.decoding = "async";
        image.draggable = false;
        gallery.append(image);
        if (bubblePanel) {
          const bubble = image.cloneNode(false);
          bubble.className = "era-bubble bubble-dynamic";
          bubble.style.setProperty("--bubble-slot", String(photoIndex % 5));
          bubble.style.setProperty("--bubble-delay", String(-((era?.dataset.key?.length || 0) + photoIndex) % 9) + "s");
          bubblePanel.append(bubble);
        }
      });
      if (bubblePanel) {
        bubblePanel.classList.add("has-dynamic-bubbles");
        bubblePanel.dataset.photosReady = "true";
      }
    });
    cards.forEach(card => {
      const folder = card.dataset.folder;
      const images = galleryManifest[folder] || [];
      if (!images.length) return;
      const gallery = document.createElement("div");
      gallery.className = "work-gallery";
      gallery.dataset.galleryImages = JSON.stringify(images.map(repoImageUrl));
      gallery.dataset.galleryIndex = "0";
      const image = document.createElement("img");
      image.src = repoImageUrl(images[0]);
      image.alt = "Fotos de " + (card.querySelector("h3")?.textContent || "trabalho da Aoom");
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      gallery.append(image);
      if (images.length > 1) {
        const count = document.createElement("span");
        count.className = "gallery-count";
        count.textContent = "1 / " + images.length;
        gallery.append(count);
        let current=0,galleryTimer=null;
        const stopGallery=()=>{if(galleryTimer)clearInterval(galleryTimer);galleryTimer=null;current=0;image.src=repoImageUrl(images[0]);count.textContent="1 / "+images.length;image.classList.remove("is-changing");};
        const startGallery=()=>{stopGallery();galleryTimer=setInterval(()=>{current=(current+1)%images.length;image.classList.add("is-changing");setTimeout(()=>{image.src=repoImageUrl(images[current]);count.textContent=(current+1)+" / "+images.length;image.classList.remove("is-changing");},180);},6000);};
        requestAnimationFrame(()=>runOnlyWhenVisible(gallery,startGallery,stopGallery));
      }
      const art = card.querySelector(".work-art");
      if (art) art.remove();
      card.insertBefore(gallery, card.firstChild);
      card.classList.add("has-work-gallery");
    });
    // Capas dos trabalhos musicais: miniatura oficial do YouTube.
    document.querySelectorAll(".work-card:not([data-folder])").forEach(card => {
      const link = [...card.querySelectorAll('.work-links a[href]')].find(a => /(?:youtube\.com|youtu\.be)/i.test(a.href));
      if (!link) return;
      const videoId = link.href.match(/[?&]v=([^&]+)/)?.[1] || link.href.match(/youtu\.be\/([^?&/]+)/)?.[1];
      if (!videoId) return;
      const gallery = document.createElement("div");
      gallery.className = "work-gallery youtube-cover";
      const image = document.createElement("img");
      image.src = "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg";
      image.alt = "Capa do vídeo de " + (card.querySelector("h3")?.textContent || "trabalho musical");
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      image.onerror = () => { image.src = "https://img.youtube.com/vi/" + videoId + "/0.jpg"; };
      gallery.append(image);
      const art = card.querySelector(".work-art");
      if (art) art.remove();
      card.insertBefore(gallery, card.firstChild);
      card.classList.add("has-work-gallery");
    });
  }
  loadWorkGalleries();

  // Estante da Fama: reúne automaticamente os PNGs da pasta de premiações.
  function loadFameGallery() {
    const gallery = document.querySelector("#fame-gallery");
    if (!gallery) return;
    const awards = [
      {file:"Miss Grand Chiang Mai Star 2017.png", title:"Miss Grand Chiang Mai Star", year:"2017", detail:"Título de 2017."},
      {file:"Miss Grand Chantaburi - 2017.png", title:"Miss Grand Chanthaburi", year:"2017", detail:"Vencedora."},
      {file:"3rd Miss Grand Thailand 2023.png", title:"3rd Runner-up · Miss Grand Thailand", year:"2017", detail:"3ª colocada no Miss Grand Thailand."},
      {file:"Girls of The Year - Kazz Magazine 2023.png", title:"Kazz Girls of the Year", year:"2023", detail:"Reconhecimento da Kazz Magazine."},
      {file:"Howe Shining Female - 2023.png", title:"HOWE Shining Female", year:"2023", detail:"Reconhecimento da Howe Awards."},
      {file:"Miss Grand Chumphon 2023.png", title:"Miss Grand Chumphon", year:"2023", detail:"Vencedora."},
      {file:"Miss Grand Thailand 2023.png", title:"Miss Grand Thailand", year:"2023", detail:"Vencedora."},
      {file:"Miss Grand International- 2023.png", title:"Miss Grand International", year:"2023", detail:"5ª colocada (5th runner-up)."},
      {file:"Inspiration Beauty Queen of the Year 2023 - Sanook 2024.png", title:"Sanook Inspiration Beauty Queen of the Year 2023", year:"Fevereiro de 2024", detail:"Reconhecimento da Sanook."}
    ];
    const base = "assets/Estante-da-Fama/";
    gallery.replaceChildren();
    awards.forEach(item => {
      const card = document.createElement("article");
      card.className = "fame-award-card";
      const image = document.createElement("img");
      image.src = repoImageUrl(base + item.file);
      image.alt = item.title;
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      const copy = document.createElement("div");
      copy.className = "fame-award-copy";
      const title = document.createElement("h3");
      title.textContent = item.title;
      const year = document.createElement("span");
      year.className = "fame-award-year";
      year.textContent = item.year;
      const detail = document.createElement("p");
      detail.textContent = item.detail;
      copy.append(title, year, detail);
      card.append(image, copy);
      gallery.append(card);
    });
  }
  loadFameGallery();

  // Visualizador ampliado compartilhado por Trabalhos e Projetos.
  (() => {
    const overlay = document.createElement("div");
    overlay.className = "photo-lightbox";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Visualizador de fotos");
    overlay.innerHTML = '<button class="photo-lightbox-close" type="button" aria-label="Fechar">×</button><button class="photo-lightbox-prev" type="button" aria-label="Foto anterior">‹</button><figure class="photo-lightbox-figure"><img alt=""><figcaption></figcaption></figure><button class="photo-lightbox-next" type="button" aria-label="Próxima foto">›</button>';
    document.body.appendChild(overlay);
    const photo = overlay.querySelector("img");
    const caption = overlay.querySelector("figcaption");
    const previous = overlay.querySelector(".photo-lightbox-prev");
    const next = overlay.querySelector(".photo-lightbox-next");
    let images = [], index = 0, returnFocus = null, touchStartX = 0;
    const render = () => {
      const item = images[index];
      if (!item) return;
      photo.src = item.src;
      photo.alt = item.alt || "Foto ampliada";
      caption.textContent = (index + 1) + " / " + images.length;
      const multiple = images.length > 1;
      previous.hidden = next.hidden = !multiple;
    };
    const close = () => {
      if (overlay.hidden) return;
      overlay.hidden = true;
      document.body.classList.remove("photo-lightbox-open");
      photo.removeAttribute("src");
      returnFocus?.focus?.();
    };
    const move = step => {
      if (images.length < 2) return;
      index = (index + step + images.length) % images.length;
      render();
    };
    document.addEventListener("click", event => {
      const target = event.target.closest(".work-gallery img, .project-unlimited-gallery img, .project-photo-stack img, .project-record img, .fame-award-card img, .fashion-look-card img");
      if (!target) return;
      const workCard = target.closest(".work-card");
      const workGallery = target.closest(".work-gallery");
      const fameGallery = target.closest(".fame-gallery");
      const fashionGallery = target.closest(".fashion-look-grid");
      if (fashionGallery) {
        const fashionImages = [...fashionGallery.querySelectorAll(".fashion-look-card img")];
        images = fashionImages.map(img => ({src:img.currentSrc || img.src,alt:img.alt}));
        index = Math.max(0, fashionImages.indexOf(target));
      } else if (fameGallery) {
        const fameImages = [...fameGallery.querySelectorAll(".fame-award-card img")];
        images = fameImages.map(img => ({src:img.currentSrc || img.src,alt:img.alt}));
        index = Math.max(0, fameImages.indexOf(target));
      } else if (workCard && workGallery?.dataset.galleryImages) {
        try { images = JSON.parse(workGallery.dataset.galleryImages).map(src => ({src,alt:target.alt})); }
        catch { images = [{src:target.src,alt:target.alt}]; }
        index = Number(workGallery.dataset.galleryIndex || 0);
      } else {
        const projectGallery = target.closest(".project-photo-bubbles, .project-receipt-grid, .project-records");
        const projectImages = projectGallery ? [...projectGallery.querySelectorAll("img")] : [target];
        images = projectImages.map(img => ({src:img.currentSrc || img.src,alt:img.alt}));
        index = Math.max(0, projectImages.indexOf(target));
      }
      if (!images.length) return;
      returnFocus = target;
      render();
      overlay.hidden = false;
      document.body.classList.add("photo-lightbox-open");
      overlay.querySelector(".photo-lightbox-close").focus();
    });
    overlay.addEventListener("click", event => {
      if (event.target === overlay || event.target.closest(".photo-lightbox-close")) close();
      else if (event.target.closest(".photo-lightbox-prev")) move(-1);
      else if (event.target.closest(".photo-lightbox-next")) move(1);
    });
    document.addEventListener("keydown", event => {
      if (overlay.hidden) return;
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") move(-1);
      else if (event.key === "ArrowRight") move(1);
    });
    overlay.addEventListener("touchstart", event => { touchStartX = event.changedTouches[0]?.clientX || 0; }, {passive:true});
    overlay.addEventListener("touchend", event => {
      const delta = (event.changedTouches[0]?.clientX || 0) - touchStartX;
      if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
    }, {passive:true});
  })();

  const workSearch = document.querySelector("#work-search");
  const workCards = [...document.querySelectorAll(".work-card")].sort((a,b) => {
    const dateA = a.dataset.date || ((a.querySelector(".art-label")?.textContent.trim().match(/\d{4}/)?.[0] || "0000") + "-01-01");
    const dateB = b.dataset.date || ((b.querySelector(".art-label")?.textContent.trim().match(/\d{4}/)?.[0] || "0000") + "-01-01");
    return dateA.localeCompare(dateB);
  });
  const workGrid = workCards[0]?.parentElement;
  workCards.forEach(card => workGrid?.appendChild(card));
  const workEmpty = document.querySelector("#work-empty");
  let activeFilter = "todos";
  function filterWorks() {
    const query = (workSearch?.value || "").trim().toLocaleLowerCase("pt-BR");
    let visible = 0;
    workCards.forEach(card => {
      const categories = (card.dataset.category || "").split(/\s+/).filter(Boolean);
      const categoryMatch = activeFilter === "todos" || categories.includes(activeFilter);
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

  // BoonBoem fora do jogo: poses individuais, interação e mascote flutuante.
  // As animações sequenciais de cuidado continuam exclusivas do jogo.
  const normalBoonPoses = [1,2,3,4,5,6,7,8,9,10,12,13].map(number => `assets/BoonBoem/${number}.png`);
  const christmasBoonPoses = [14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,41,42,43].map(number => `assets/BoonBoem/Natal/${number}.png`);
  const boonPoses = new Date().getMonth() === 11 ? [...normalBoonPoses, ...christmasBoonPoses] : normalBoonPoses;
  const reducedBoonMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mascote da abertura: muda de pose sozinho e também responde ao toque/clique.
  const heroBoonButton = document.querySelector("#hero-boon-button");
  const heroBoonImage = document.querySelector("#hero-boon-image");
  if (heroBoonButton && heroBoonImage) {
    let poseIndex = 0, holdTimer = null, holding = false, suppressClick = false;
    const nextPose = () => { poseIndex = (poseIndex + 1) % boonPoses.length; heroBoonImage.src = boonPoses[poseIndex]; };
    heroBoonImage.src = boonPoses[0];
    heroBoonButton.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      holding = false;
      try { heroBoonButton.setPointerCapture(event.pointerId); } catch (_) {}
      clearTimeout(holdTimer);
      holdTimer = window.setTimeout(() => { holding = true; heroBoonButton.classList.add("is-held"); }, 220);
    });
    const finishHeroHold = () => {
      clearTimeout(holdTimer);
      if (holding) { suppressClick = true; window.setTimeout(() => { suppressClick = false; }, 450); }
      holding = false;
      heroBoonButton.classList.remove("is-held");
    };
    ["pointerup","pointercancel","lostpointercapture"].forEach(name => heroBoonButton.addEventListener(name, finishHeroHold));
    heroBoonButton.addEventListener("click", event => { if (suppressClick) { event.preventDefault(); return; } nextPose(); });
    heroBoonButton.addEventListener("contextmenu", event => event.preventDefault());
    heroBoonButton.addEventListener("dragstart", event => event.preventDefault());
    if (!reducedBoonMotion) window.setInterval(() => { if (document.visibilityState === "visible" && !holding) nextPose(); }, 3500);
  }

  // Mascote flutuante nas demais seções: troca poses, reage ao toque e pode ser arrastado.
  const boonWidget = document.querySelector(".boon-widget");
  const boonButton = document.querySelector("#boon-button");
  const boonImage = document.querySelector("#boon-image");
  if (boonWidget && boonButton && boonImage) {
    const positionKey = "babe-brazil-boonboem-position";
    let poseIndex = 0, holdTimer = null, holding = false, dragging = false;
    let suppressClick = false, pointerStart = null, widgetStart = null;
    const nextPose = () => { poseIndex = (poseIndex + 1) % boonPoses.length; boonImage.src = boonPoses[poseIndex]; };
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const placeWidget = (left, top, save = false) => {
      const maxLeft = Math.max(0, window.innerWidth - boonWidget.offsetWidth);
      const maxTop = Math.max(0, window.innerHeight - boonWidget.offsetHeight);
      left = clamp(left, 0, maxLeft); top = clamp(top, 0, maxTop);
      boonWidget.style.left = left + "px"; boonWidget.style.top = top + "px";
      boonWidget.style.right = "auto"; boonWidget.style.bottom = "auto";
      if (save) try { localStorage.setItem(positionKey, JSON.stringify({x:maxLeft?left/maxLeft:1,y:maxTop?top/maxTop:1})); } catch (_) {}
    };
    boonImage.src = boonPoses[0];
    try {
      const saved = JSON.parse(localStorage.getItem(positionKey) || "null");
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
        requestAnimationFrame(() => placeWidget(saved.x * Math.max(0,innerWidth-boonWidget.offsetWidth), saved.y * Math.max(0,innerHeight-boonWidget.offsetHeight)));
      }
    } catch (_) {}
    boonButton.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerStart = {x:event.clientX,y:event.clientY};
      const rect = boonWidget.getBoundingClientRect(); widgetStart = {x:rect.left,y:rect.top};
      dragging = false; holding = false;
      try { boonButton.setPointerCapture(event.pointerId); } catch (_) {}
      clearTimeout(holdTimer);
      holdTimer = window.setTimeout(() => { if (!dragging) { holding = true; boonButton.classList.add("is-held"); } }, 260);
    });
    boonButton.addEventListener("pointermove", event => {
      if (!pointerStart || !widgetStart) return;
      const dx = event.clientX-pointerStart.x, dy = event.clientY-pointerStart.y;
      if (!dragging && Math.hypot(dx,dy)>7) { dragging = true; clearTimeout(holdTimer); holding = false; boonButton.classList.remove("is-held"); }
      if (dragging) { event.preventDefault(); placeWidget(widgetStart.x+dx,widgetStart.y+dy); }
    });
    const finishPointer = () => {
      clearTimeout(holdTimer);
      if (dragging || holding) { suppressClick = true; window.setTimeout(() => { suppressClick = false; }, 400); }
      if (dragging) { const rect = boonWidget.getBoundingClientRect(); placeWidget(rect.left,rect.top,true); }
      dragging = false; holding = false; pointerStart = null; widgetStart = null;
      boonButton.classList.remove("is-held");
    };
    ["pointerup","pointercancel","lostpointercapture"].forEach(name => boonButton.addEventListener(name,finishPointer));
    boonButton.addEventListener("click",event => { if(suppressClick){event.preventDefault();return;} nextPose(); });
    boonButton.addEventListener("contextmenu",event=>event.preventDefault());
    boonButton.addEventListener("dragstart",event=>event.preventDefault());
    window.addEventListener("resize",()=>{const rect=boonWidget.getBoundingClientRect();placeWidget(rect.left,rect.top,true);});
    if (!reducedBoonMotion) window.setInterval(()=>{if(document.visibilityState==="visible"&&!holding&&!dragging)nextPose();},4500);
  }
})();
/* Trajetória: navegação mensal, agrupada por ano. */
(() => {
 const viewport=document.querySelector(".timeline-viewport");
 const track=document.getElementById("timeline-track");
 const range=document.getElementById("timeline-range");
 const nav=document.querySelector(".timeline-year-nav");
 const orderSelect=document.getElementById("timeline-order");
 if(!viewport||!track||!range||!nav||!orderSelect)return;
 const originalEras=Array.from(track.querySelectorAll(".timeline-era"));
 const originalButtons=Array.from(nav.querySelectorAll("[data-era-index]"));
 let eras=originalEras.slice().reverse();
 orderSelect.value="desc";
 eras.forEach(era=>track.appendChild(era));
 let distance=0;
 const yearOf=era=>era.dataset.year;
 const firstEraForYear=year=>eras.findIndex(era=>yearOf(era)===year);
 const updateThumb=index=>{
  const year=yearOf(eras[index]);
  const yearIndex=[...new Set(originalEras.map(yearOf))].indexOf(year);
  const src="assets/BoonBoem/"+(yearIndex+1)+".png";
  range.style.setProperty("--boon-thumb-image","url('"+src+"')");
 };
 const updateActive=value=>{
  const index=Math.min(eras.length-1,Math.max(0,Math.round(distance?value/distance*(eras.length-1):0)));
  const year=yearOf(eras[index]);
  originalButtons.forEach(button=>{
   const active=button.textContent.trim()===year;
   button.classList.toggle("active",active);
   if(active)button.setAttribute("aria-current","step");
   else button.removeAttribute("aria-current");
  });
  updateThumb(index);
  const label=document.getElementById("timeline-progress-label");
  if(label)label.textContent=eras[index]?.querySelector(".timeline-year")?.textContent||year;
 };
 const measure=()=>{
  // A seção pode estar em display:none na carga inicial. Não calcule
  // a distância até que a página Trajetória esteja realmente visível.
  if(!viewport.getClientRects().length || viewport.clientWidth<=0)return;
  const previousDistance=distance;
  const previousValue=Number(range.value)||0;
  const progress=previousDistance>0?Math.min(1,Math.max(0,previousValue/previousDistance)):0;
  distance=Math.max(0,track.scrollWidth-viewport.clientWidth);
  range.min="0";
  range.max=String(Math.max(1,Math.ceil(distance)));
  const value=Math.round(distance*progress);
  range.value=String(value);
  track.style.transform="translate3d("+(-value)+"px,0,0)";
  updateActive(value);
 };
 const scheduleMeasure=()=>{
  // Dois quadros permitem que display, fontes e dimensões sejam aplicados.
  requestAnimationFrame(()=>requestAnimationFrame(measure));
 };
 // Recalcula ao abrir a seção e sempre que seu tamanho efetivo mudar.
 const trajectorySection=document.getElementById("trajetoria");
 if(trajectorySection && "ResizeObserver" in window){
  const resizeObserver=new ResizeObserver(scheduleMeasure);
  resizeObserver.observe(trajectorySection);
  resizeObserver.observe(viewport);
 }
 if(trajectorySection && "MutationObserver" in window){
  const visibilityObserver=new MutationObserver(scheduleMeasure);
  visibilityObserver.observe(trajectorySection,{attributes:true,attributeFilter:["class","style"]});
 }
 window.addEventListener("hashchange",scheduleMeasure);
 window.addEventListener("pageshow",scheduleMeasure);
 if(document.fonts?.ready)document.fonts.ready.then(scheduleMeasure);
 const goToIndex=index=>{
  if(index<0||index>=eras.length)return;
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
 originalButtons.forEach(button=>button.addEventListener("click",()=>goToIndex(firstEraForYear(button.textContent.trim()))));
 let swipeStart=null;
 viewport.addEventListener("pointerdown",event=>{
  if(event.pointerType==="mouse" || event.target.closest("a,button,input,select"))return;
  swipeStart={x:event.clientX,y:event.clientY};
 },{passive:true});
 viewport.addEventListener("pointerup",event=>{
  if(!swipeStart)return;
  const dx=event.clientX-swipeStart.x,dy=event.clientY-swipeStart.y;
  swipeStart=null;
  if(Math.abs(dx)<45 || Math.abs(dx)<Math.abs(dy)*1.25)return;
  const currentIndex=Math.round((Number(range.value)||0)/Math.max(1,distance)*(eras.length-1));
  goToIndex(Math.max(0,Math.min(eras.length-1,currentIndex+(dx<0?1:-1))));
 },{passive:true});
 viewport.addEventListener("pointercancel",()=>{swipeStart=null;},{passive:true});
 orderSelect.addEventListener("change",()=>{
  eras=orderSelect.value==="desc"?originalEras.slice().reverse():originalEras.slice();
  eras.forEach(era=>track.appendChild(era));
  range.value="0";
  measure();
 });
 window.addEventListener("resize",scheduleMeasure);
 scheduleMeasure();
})();


/* Idiomas do arquivo: traduções naturais por região, aplicadas também ao conteúdo dinâmico. */


/* Calendário funcional da agenda Aoom — horários da Tailândia e de Brasília. */
(() => {
  const root=document.getElementById("events-calendar");
  if(!root)return;
  const events=[
    {date:"2025-11-07",title:"Live · Hya & VitC",time:"19:30",end:"20:30",place:"Não informado",groups:["aoom"],people:"🌷",note:"Live com Hya & VitC. Horário informado na Tailândia.",timeNote:""},
    {date:"2025-11-14",title:"ELLE Fashion Week 2025 · Merge",time:"15:00",end:"",place:"River Park at ICONSIAM",groups:["aoom"],people:"🌷",note:"Evento presencial. É permitido comparecer para apoiar a artista.",timeNote:""},
    {date:"2025-12-11",title:"Live · Kathy Labz",time:"20:00",end:"21:00",place:"Kathy Labz",groups:["aoom"],people:"🌷",note:"Live com Kathy Labz. Horário informado na Tailândia.",timeNote:""},
    {date:"2025-12-19",title:"Private Event · Atipa Fashion Show",time:"",end:"",place:"Evento privado",groups:["aoom"],people:"🌷",note:"Evento privado.",timeNote:""},
    {date:"2025-12-19",title:"Live · Atipa",time:"18:00",end:"19:30",place:"Atipa",groups:["aoom"],people:"🌷",note:"Live com Atipa. Horário informado na Tailândia.",timeNote:""},
    {date:"2025-12-20",title:"Grand Sport Day 2025 & Party Concert",time:"10:00",end:"",place:"MGI Hall, Bravo BKK",groups:["aoom"],people:"🌷",note:"A partir das 10h, conforme a agenda oficial.",timeNote:""},
    {date:"2025-12-21",title:"Open House MGI",time:"10:00",end:"",place:"MGI Hall, Bravo BKK",groups:["aoom"],people:"🌷",note:"A partir das 10h, conforme a agenda oficial.",timeNote:""},
    {date:"2025-12-22",title:"Aoomtwp Live no TikTok",time:"20:00",end:"21:00",place:"The Ritz",groups:["aoom"],people:"🌷",note:"Compromisso solo da Aoom. Horário informado na Tailândia.",timeNote:""},
    {date:"2026-05-01",title:"Live · 7th Street",time:"19:30",end:"20:30",place:"7th Street",groups:["aoom"],people:"🌷",note:"Live. Horário informado na Tailândia.",timeNote:""},
    {date:"2026-05-14",title:"Kazz Awards 2026",time:"17:00",end:"",place:"BITEC Bangna",groups:["aoom"],people:"🌷",note:"A partir das 17h. A arte informa que fãs podem participar.",timeNote:""},
    {date:"2026-05-18",title:"Charlotte Tilbury · Pillow Talk",time:"14:00",end:"15:00",place:"CentralWorld, Zone Beacon 3",groups:["aoom"],people:"🌷",note:"A arte informa que fãs podem participar.",timeNote:""},
    {date:"2026-06-16",title:"Fitting · Under Her Rules The Series",time:"",end:"",place:"Não informado",groups:["aoom"],people:"🌷",note:"Fitting da série. Local e horário não divulgados na arte.",timeNote:""},
    {date:"2026-06-25",title:"Private Shooting (Vlog)",time:"",end:"",place:"Não informado",groups:["aoom"],people:"🌷",note:"Sessão privada. Local e horário não divulgados na arte.",timeNote:""},

    {date:"2026-08-02",title:"Home Sweet Home · MeenBabe",time:"18:30",end:"",place:"Chapter Market, Sukhumvit 26",groups:["aoom","couple"],people:"🌷🌻",note:"Evento aberto para fãs; é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-05",title:"Cerimônia de bênção · Under Her Rules",time:"09:00",end:"",place:"CentralWorld",groups:["aoom","couple"],people:"🌷🌻",note:"É permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-06",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-10",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-11",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-13",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-14",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-18",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-20",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-25",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-26",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-28",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-29",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-08-31",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação privada. Não é permitido comparecer para apoiar as artistas.",timeNote:""},
    {date:"2026-09-02",title:"Gravação · Under Her Rules (último Q)",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação da série.",timeNote:""},
    {date:"2026-09-04",title:"Work Review",time:"",end:"",place:"Compromisso profissional",groups:["aoom"],people:"🌷",note:"",timeNote:""},
    {date:"2026-09-10",title:"Treinamento vocal",time:"",end:"",place:"Treinamento",groups:["aoom"],people:"🌷",note:"Atividade marcada como privada na agenda.",timeNote:""},
    {date:"2026-09-11",title:"Treinamento vocal",time:"",end:"",place:"Treinamento",groups:["aoom"],people:"🌷",note:"Atividade marcada como privada na agenda.",timeNote:""},
    {date:"2026-09-14",title:"Sessão de gravação · OST Under Her Rules",time:"",end:"",place:"Estúdio de gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Gravação da trilha sonora.",timeNote:""},
    {date:"2026-09-22",title:"Gravação · conteúdo especial",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Conteúdo especial de Under Her Rules.",timeNote:""},
    {date:"2026-09-23",title:"Coletiva de imprensa · Miss Grand International",time:"",end:"",place:"Coletiva de imprensa",groups:["aoom"],people:"🌷",note:"",timeNote:""},
    {date:"2026-09-24",title:"Compromisso reservado",time:"",end:"",place:"Não divulgado",groups:["aoom"],people:"🌷",note:"A agenda original identifica a atividade como secreta.",timeNote:""},
    {date:"2026-09-25",title:"Gravação · Kazz Magazine",time:"",end:"",place:"Sessão fotográfica",groups:["aoom"],people:"🌷",note:"",timeNote:""},
    {date:"2026-09-26",title:"Evento",time:"",end:"",place:"Não informado",groups:["aoom"],people:"🌷",note:"A arte original não permite identificar com segurança os detalhes do evento.",timeNote:""},
    {date:"2026-09-30",title:"Robinson Super Jeans Week 2026",time:"14:00",end:"16:00",place:"Cascata, Future Park Rangsit",groups:["aoom"],people:"🌷",note:"Participação pública.",timeNote:""},
    {date:"2026-10-07",title:"Gravação de conteúdo especial · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-08",title:"Gravação · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-09",title:"BIFW 2026",time:"18:00",end:"21:00",place:"Siam Paragon",groups:["aoom"],people:"🌷",note:"Participação pública.",timeNote:""},
    {date:"2026-10-12",title:"Lançamento de novo pôster · Under Her Rules",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-13",title:"Ensaio de dança · Under Her Rules",time:"",end:"",place:"Ensaio",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-14",title:"Ensaio de dança · Under Her Rules",time:"",end:"",place:"Ensaio",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-15",title:"Gravação da OST · Under Her Rules",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-16",title:"MeenBabe Special Drop",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-20",title:"Dia de produção de conteúdo",time:"",end:"",place:"Produção de conteúdo",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-21",title:"Dia de produção de conteúdo",time:"",end:"",place:"Produção de conteúdo",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-22",title:"Dia de produção de conteúdo",time:"",end:"",place:"Produção de conteúdo",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-23",title:"Lançamento do trailer oficial · Under Her Rules",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-25",title:"Elle Fashion Week 2026",time:"16:00",end:"",place:"River Park, ICONSIAM",groups:["aoom"],people:"🌷",note:"Participação pública a partir das 16h.",timeNote:""},
    {date:"2026-10-27",title:"Revelação do MV da OST · Under Her Rules",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-28",title:"Teaser do MV da OST · Under Her Rules",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-30",title:"Lançamento do MV da OST · Under Her Rules",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-10-31",title:"Estreia do EP. 0 · Under Her Rules",time:"",end:"",place:"iQIYI",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-01",title:"Abertura da venda de ingressos · Fan Screening do EP. 1",time:"",end:"",place:"Venda online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-06",title:"Lançamento do pôster do EP. 1 e pôsteres dos personagens",time:"",end:"",place:"Divulgação online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-07",title:"EP. 1 · Exibição e Fan Screening",time:"20:00",end:"",place:"iQIYI · IQ.com / Fan Screening",groups:["aoom","couple"],people:"🌷🌻",note:"Exibição semanal da versão sem cortes. Horário da Tailândia.",timeNote:""},
    {date:"2026-11-11",title:"Reaction do EP. 1 · Under Her Rules",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-12",title:"Behind the Scenes · Under Her Rules",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-13",title:"Live Talk · Under Her Rules",time:"",end:"",place:"Live online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-14",title:"EP. 2 · Under Her Rules",time:"20:00",end:"",place:"iQIYI · IQ.com",groups:["aoom","couple"],people:"🌷🌻",note:"Exibição semanal da versão sem cortes. Horário da Tailândia.",timeNote:""},
    {date:"2026-11-17",title:"Entrevista · A Day Myself + Behind the Scenes",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-18",title:"Reaction do EP. 2 · Under Her Rules",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-19",title:"Behind the Scenes · Under Her Rules",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-20",title:"Live Talk · Under Her Rules",time:"",end:"",place:"Live online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-21",title:"EP. 3 · Under Her Rules",time:"20:00",end:"",place:"iQIYI · IQ.com",groups:["aoom","couple"],people:"🌷🌻",note:"Exibição semanal da versão sem cortes. Horário da Tailândia.",timeNote:""},
    {date:"2026-11-25",title:"Reaction do EP. 3 · Under Her Rules",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-26",title:"Behind the Scenes · Under Her Rules",time:"",end:"",place:"Conteúdo online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-27",title:"Live Talk · Under Her Rules",time:"",end:"",place:"Live online",groups:["aoom","couple"],people:"🌷🌻",note:"",timeNote:""},
    {date:"2026-11-28",title:"EP. 4 · Under Her Rules",time:"20:00",end:"",place:"iQIYI · IQ.com",groups:["aoom","couple"],people:"🌷🌻",note:"Exibição semanal da versão sem cortes. Horário da Tailândia.",timeNote:""},
    {date:"2026-12-11",title:"TikTok LIVE · Atipa Shop",time:"19:00",end:"",place:"TikTok · Atipa Shop",groups:["aoom"],people:"🌷",note:"Horário divulgado na Tailândia.",timeNote:""},
    {date:"2026-12-18",title:"ZOOM · Evento no CentralWorld",time:"11:00",end:"22:00",place:"CentralWorld, Bangkok",groups:["aoom"],people:"🌷",note:"Evento presencial.",timeNote:""},
    {date:"2026-12-19",title:"Grand Sport Day & Party Concert",time:"10:00",end:"",place:"MGI Hall, Bravo BKK",groups:["aoom","boon"],people:"🌷 🐈‍⬛",note:"A agenda informa início a partir das 10h. Fãs podem participar mediante ingresso.",timeNote:""},
    {date:"2026-12-20",title:"MGI Beyond Rockstars Party 2026",time:"18:00",end:"22:00",place:"MGI Hall, Bravo BKK",groups:["aoom"],people:"🌷",note:"Fãs podem participar mediante ingresso.",timeNote:""},
    {date:"2026-12-22",title:"Gravação do reaction · Under Her Rules EP. 6",time:"",end:"",place:"Gravação",groups:["aoom","couple"],people:"🌷🌻",note:"Aoom & Meena.",timeNote:""},
    {date:"2026-12-23",title:"Gravação · Under Her Rules Merry Melody",time:"",end:"",place:"Gravação",groups:["aoom","couple","boon"],people:"🌷🌻 🐈‍⬛",note:"Aoom, Meena & BoonBoem.",timeNote:""},
    {date:"2026-12-24",title:"Media Junket · iQIYI",time:"",end:"",place:"Evento de imprensa",groups:["aoom","couple"],people:"🌷🌻",note:"Compromisso de MeenBabe (Aoom & Meena).",timeNote:""},
    {date:"2026-12-25",title:"Lançamento musical · Under Her Rules Merry Melody",time:"09:00",end:"",place:"YouTube · canal MGI Beyond",groups:["aoom","couple","boon"],people:"🌷🌻 🐈‍⬛",note:"Aoom, Meena & BoonBoem.",timeNote:""},
    {date:"2026-01-01",title:"Confraternização Universal",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-04-03",title:"Paixão de Cristo",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-04-21",title:"Tiradentes",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-05-01",title:"Dia Mundial do Trabalho",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-09-07",title:"Independência do Brasil",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-10-12",title:"Nossa Senhora Aparecida",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-11-02",title:"Finados",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-11-15",title:"Proclamação da República",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-11-20",title:"Dia Nacional de Zumbi e da Consciência Negra",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-12-25",title:"Natal",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2026-01-01",title:"Ano-Novo",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-01-02",title:"Feriado adicional de Ano-Novo",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Dia adicional de feriado público na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-03-03",title:"Dia de Makha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público budista na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-04-06",title:"Dia da Dinastia Chakri",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-04-13",title:"Songkran · Ano-Novo tailandês",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-04-14",title:"Songkran · Ano-Novo tailandês",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-04-15",title:"Songkran · Ano-Novo tailandês",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-05-04",title:"Dia da Coroação",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-05-31",title:"Dia de Visakha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público budista na Tailândia; cai em um domingo.",holiday:true,holidayCountry:"th"},
    {date:"2026-06-01",title:"Feriado substitutivo de Visakha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Dia de folga substitutivo oficial na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-06-03",title:"Aniversário da Rainha Suthida",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-07-28",title:"Aniversário do Rei Maha Vajiralongkorn",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-07-29",title:"Dia de Asarnha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público budista na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-07-30",title:"Início da Quaresma Budista (Khao Phansa)",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público budista na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-08-12",title:"Aniversário da Rainha-Mãe Sirikit · Dia das Mães",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-10-13",title:"Dia da Memória do Rei Bhumibol",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-10-23",title:"Dia de Chulalongkorn",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-12-05",title:"Aniversário do Rei Bhumibol · Dia Nacional e Dia dos Pais",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia; cai em um sábado.",holiday:true,holidayCountry:"th"},
    {date:"2026-12-07",title:"Feriado substitutivo do Dia Nacional e Dia dos Pais",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Dia de folga substitutivo oficial na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-12-10",title:"Dia da Constituição",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2026-12-31",title:"Véspera de Ano-Novo",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},

    {date:"2027-01-01",title:"Confraternização Universal · Ano-Novo",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-01-01",title:"New Year's Day · Ano-Novo",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-01-30",title:"Evento MeenBabe",time:"",end:"",place:"Não informado",groups:["aoom","couple"],people:"🌷🌻",note:"Evento com Aoom & Meena. Mais informações a confirmar.",timeNote:""},
    {date:"2027-02-22",title:"Feriado substitutivo de Makha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público substitutivo na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-03-17",title:"Aniversário da Aoom",time:"",end:"",place:"Tailândia",groups:["aoom"],people:"🌷",note:"Aniversário da Aoom. Data considerada no calendário da Tailândia."},
    {date:"2027-03-26",title:"Paixão de Cristo",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-04-06",title:"Dia da Dinastia Chakri",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-04-13",title:"Songkran · Ano-Novo tailandês",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-04-14",title:"Songkran · Ano-Novo tailandês",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-04-15",title:"Songkran · Ano-Novo tailandês",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-04-21",title:"Tiradentes",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-05-01",title:"Dia Mundial do Trabalho",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-05-03",title:"Feriado substitutivo do Dia Nacional do Trabalho",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público substitutivo na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-05-04",title:"Dia da Coroação",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-05-20",title:"Dia de Visakha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público budista na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-06-03",title:"Aniversário da Rainha Suthida",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-07-19",title:"Feriado substitutivo de Asarnha Bucha",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público substitutivo na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-07-28",title:"Aniversário do Rei Maha Vajiralongkorn",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-08-12",title:"Aniversário da Rainha-Mãe Sirikit · Dia das Mães",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-09-07",title:"Independência do Brasil",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-10-12",title:"Nossa Senhora Aparecida",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-10-13",title:"Dia da Memória do Rei Bhumibol",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-10-25",title:"Feriado substitutivo do Dia de Chulalongkorn",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público substitutivo na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-11-02",title:"Finados",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-11-15",title:"Proclamação da República",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-11-20",title:"Dia Nacional de Zumbi e da Consciência Negra",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-12-06",title:"Feriado substitutivo do Dia Nacional e Dia dos Pais",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público substitutivo na Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-12-10",title:"Dia da Constituição",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"},
    {date:"2027-12-25",title:"Natal",time:"",end:"",place:"Brasil",groups:["holiday-br"],people:"🇧🇷",note:"Feriado nacional brasileiro.",holiday:true,holidayCountry:"br"},
    {date:"2027-12-31",title:"Véspera de Ano-Novo",time:"",end:"",place:"Tailândia",groups:["holiday-th"],people:"🇹🇭",note:"Feriado público nacional da Tailândia.",holiday:true,holidayCountry:"th"}
  ];
  const copy={
    pt:{months:["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],days:["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"],month:"Mês",week:"Semana",list:"Lista",today:"Hoje",all:"Todos",agenda:"COMPROMISSOS DO DIA",empty:"Nenhum compromisso registrado para esta data.",noMonth:"Nenhum compromisso neste mês.",time:"Horário",place:"Local",people:"Participantes",monthView:"Visualização mensal",weekView:"Visualização semanal",listView:"Lista de eventos",th:"Tailândia",br:"Brasília",from:"a partir das",at:"às",filming:"Gravação",press:"Evento de imprensa",release:"Lançamento"},
    en:{months:["January","February","March","April","May","June","July","August","September","October","November","December"],days:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],month:"Month",week:"Week",list:"List",today:"Today",all:"All",agenda:"EVENTS ON THIS DAY",empty:"No events recorded for this date.",noMonth:"No events this month.",time:"Time",place:"Location",people:"With",monthView:"Month view",weekView:"Week view",listView:"Event list",th:"Thailand",br:"Brasília",from:"from",at:"at",filming:"Filming",press:"Press event",release:"Release"},
    es:{months:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],days:["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],month:"Mes",week:"Semana",list:"Lista",today:"Hoy",all:"Todos",agenda:"EVENTOS DEL DÍA",empty:"No hay eventos registrados para esta fecha.",noMonth:"No hay eventos este mes.",time:"Horario",place:"Lugar",people:"Participantes",monthView:"Vista mensual",weekView:"Vista semanal",listView:"Lista de eventos",th:"Tailandia",br:"Brasilia",from:"desde las",at:"a las",filming:"Grabación",press:"Evento de prensa",release:"Lanzamiento"},
    th:{months:["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"],days:["จ.","อ.","พ.","พฤ.","ศ.","ส.","อา."],month:"เดือน",week:"สัปดาห์",list:"รายการ",today:"วันนี้",all:"ทั้งหมด",agenda:"กำหนดการประจำวัน",empty:"ไม่มีรายการในวันนี้",noMonth:"ไม่มีรายการในเดือนนี้",time:"เวลา",place:"สถานที่",people:"ผู้ร่วมงาน",monthView:"มุมมองรายเดือน",weekView:"มุมมองรายสัปดาห์",listView:"รายการกิจกรรม",th:"ประเทศไทย",br:"บราซิเลีย",from:"เริ่ม",at:"เวลา",filming:"ถ่ายทำ",press:"งานสื่อมวลชน",release:"วันปล่อยเพลง"}
  };
  const $=id=>document.getElementById(id);
  const initialDate=new Date();
  const initialDateKey=[initialDate.getFullYear(),String(initialDate.getMonth()+1).padStart(2,"0"),String(initialDate.getDate()).padStart(2,"0")].join("-");
  let cursor=new Date(initialDate.getFullYear(),initialDate.getMonth(),1),selected=initialDateKey,view="month",filter="all";
  const hiddenHolidayCountries=new Set();
  const lang=()=>copy[document.documentElement.lang==="pt-BR"?"pt":document.documentElement.lang]||copy.pt;
  const parse=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
  const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  const sameMonth=(a,b)=>a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear();
  const visible=()=>events.filter(e=>(filter==="all"||e.groups.includes(filter))&&!(e.holiday&&hiddenHolidayCountries.has(e.holidayCountry)));
  const fmtDate=(s,opts={weekday:"long",day:"numeric",month:"long",year:"numeric"})=>parse(s).toLocaleDateString(document.documentElement.lang==="th"?"th-TH":document.documentElement.lang==="es"?"es-ES":document.documentElement.lang==="en"?"en-GB":"pt-BR",opts);
  const timeLabel=e=>{
    if(!e.time)return "";
    const [hh,mm]=e.time.split(":").map(Number);
    const br=String((hh+14)%24).padStart(2,"0")+":"+String(mm).padStart(2,"0");
    const brEnd=e.end?String((Number(e.end.slice(0,2))+14)%24).padStart(2,"0")+":"+e.end.slice(3):"";
    const thai=e.end?e.time+"–"+e.end:e.time;
    const brasil=e.end?br+"–"+brEnd:br;
    return "🇹🇭 "+thai+" · 🇧🇷 "+brasil;
  };
  const eventCard=(e,compact=false)=>{
    const date=parse(e.date),l=lang();
    const time=timeLabel(e);
    const place=e.place==="Gravação"?(l.filming):e.place==="Evento de imprensa"?(l.press):e.place==="Lançamento"?(l.release):e.place;
    const note=e.note==="Aoom & Meena."?"Aoom & Meena.":e.note==="Aoom, Meena & BoonBoem."?"Aoom, Meena & BoonBoem.":e.note==="Compromisso de divulgação com a imprensa."?(document.documentElement.lang==="en"?"Press and media appearance.":document.documentElement.lang==="es"?"Compromiso de promoción ante la prensa.":"Compromisso de divulgação com a imprensa."):e.note==="Evento presencial."?(document.documentElement.lang==="en"?"In-person event.":document.documentElement.lang==="es"?"Evento presencial.":"Evento presencial."):e.note==="Fãs podem participar mediante ingresso."?(document.documentElement.lang==="en"?"Fans may attend with a ticket.":document.documentElement.lang==="es"?"Los fans pueden asistir con entrada.":"Fãs podem participar mediante ingresso."):e.note==="A agenda informa início a partir das 10h. Fãs podem participar mediante ingresso."?(document.documentElement.lang==="en"?"The schedule lists a 10:00 start. Fans may attend with a ticket.":document.documentElement.lang==="es"?"La agenda indica que comienza a las 10:00. Los fans pueden asistir con entrada.":"A agenda informa início a partir das 10h. Fãs podem participar mediante ingresso."):e.note;
    const addLabel=document.documentElement.lang==="en"?"Add to calendar":document.documentElement.lang==="es"?"Añadir al calendario":document.documentElement.lang==="th"?"เพิ่มลงในปฏิทิน":"Adicionar à agenda";
    return '<article class="calendar-event-card'+(compact?' compact':'')+(e.holiday?' calendar-holiday':'')+'"><div class="calendar-event-date"><strong>'+date.getDate()+'</strong><span>'+l.months[date.getMonth()].slice(0,3).toUpperCase()+'</span></div><div class="calendar-event-content"><h4>'+e.title+'</h4><div class="calendar-event-meta">'+(e.holiday?'<span>'+(e.holidayCountry==="br"?"🇧🇷 Feriado nacional":"🇹🇭 Feriado público")+'</span><span>'+place+'</span>':(time?'<span>◷ '+time+'</span>':'<span>◷ '+(document.documentElement.lang==="en"?"Time to be announced":document.documentElement.lang==="es"?"Horario por confirmar":"Horário a confirmar")+'</span>')+'<span>⌖ '+place+'</span><span>'+e.people+'</span>')+'</div>'+(note?'<p class="calendar-event-note">'+note+'</p>':'')+'<button type="button" class="calendar-add-event" data-add-event="'+events.indexOf(e)+'">＋ '+addLabel+'</button></div></article>';
  };
  const icsEscape=value=>String(value||"").replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");
  const icsDate=date=>date.replace(/-/g,"");
  const icsUtc=(date,time)=>{
    const [y,m,d]=date.split("-").map(Number),[hh,mm]=time.split(":").map(Number);
    return new Date(Date.UTC(y,m-1,d,hh-7,mm)).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  };
  const makeICS=items=>{
    const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
    const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Babe Brazil Archive//Schedule//PT-BR","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:Babe Brazil Archive — Schedule","X-WR-TIMEZONE:Asia/Bangkok"];
    items.forEach((e,i)=>{
      lines.push("BEGIN:VEVENT","UID:"+icsEscape(e.date+"-"+i+"-"+e.title.toLowerCase().replace(/[^a-z0-9]+/g,"-"))+"@babebrazilarchive.github.io","DTSTAMP:"+stamp);
      if(e.time){
        lines.push("DTSTART:"+icsUtc(e.date,e.time));
        if(e.end)lines.push("DTEND:"+icsUtc(e.date,e.end));
      }else{
        const next=new Date(parse(e.date));next.setDate(next.getDate()+1);
        lines.push("DTSTART;VALUE=DATE:"+icsDate(e.date),"DTEND;VALUE=DATE:"+icsDate(key(next)));
      }
      lines.push("SUMMARY:"+icsEscape(e.title));
      if(e.place)lines.push("LOCATION:"+icsEscape(e.place));
      const description=[e.note,e.people?"Participantes: "+e.people:"",e.time?"Horário informado na Tailândia (UTC+7).":""].filter(Boolean).join("\n");
      if(description)lines.push("DESCRIPTION:"+icsEscape(description));
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n")+"\r\n";
  };
  const downloadICS=(items,name)=>{
    const blob=new Blob([makeICS(items)],{type:"text/calendar;charset=utf-8"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  };
  $("calendar-event-list").addEventListener("click",e=>{
    const b=e.target.closest("[data-add-event]");if(!b)return;
    const item=events[Number(b.dataset.addEvent)];
    if(item)downloadICS([item],"babe-brazil-"+item.date+"-"+item.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".ics");
  });
  $("calendar-download-all")?.addEventListener("click",()=>downloadICS(events,"babe-brazil-archive-schedule.ics"));
  const dayEvents=s=>visible().filter(e=>e.date===s);
  const dayTone=s=>{
    const list=dayEvents(s);
    const aoomSolo=list.some(e=>e.groups.includes("aoom")&&!e.groups.includes("boon")&&!e.groups.includes("couple"));
    const boonSolo=list.some(e=>e.groups.includes("boon")&&!e.groups.includes("aoom")&&!e.groups.includes("couple"));
    if(list.length>1&&aoomSolo&&boonSolo)return "day-tone-aoom-boon";
    if(aoomSolo)return "day-tone-aoom";
    if(boonSolo)return "day-tone-boon";
    if(list.some(e=>e.groups.includes("couple")))return "day-tone-couple";
    if(list.some(e=>e.groups.includes("aoom")))return "day-tone-aoom";
    if(list.some(e=>e.groups.includes("boon")))return "day-tone-boon";
    return "";
  };
  const renderAgenda=()=>{
    const l=lang(),list=dayEvents(selected);
    $("calendar-selected-date").textContent=fmtDate(selected);
    $("calendar-event-list").className="calendar-agenda-events";
    $("calendar-event-list").innerHTML=list.length?list.map(e=>eventCard(e)).join():'<div class="calendar-empty">'+l.empty+'</div>';
    $("calendar-agenda").querySelector(".calendar-agenda-heading .eyebrow").textContent=l.agenda;
  };
  const renderMonth=()=>{
    const l=lang(),first=new Date(cursor.getFullYear(),cursor.getMonth(),1),start=new Date(first),offset=(first.getDay()+6)%7;
    start.setDate(first.getDate()-offset);
    $("calendar-month-title").textContent=l.months[cursor.getMonth()]+" "+(document.documentElement.lang==="th"?cursor.getFullYear()+543:cursor.getFullYear());
    $("calendar-weekdays").innerHTML=l.days.map(x=>"<span>"+x+"</span>").join("");
    const today=key(new Date()),days=[];
    for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);days.push(d);}
    $("calendar-month-grid").className="calendar-month-grid";
    $("calendar-month-grid").innerHTML=days.map(d=>{
      const k=key(d),list=dayEvents(k),weekend=d.getDay()===6?"week-saturday":d.getDay()===0?"week-sunday":"",cl=[sameMonth(d,cursor)?"":"outside-month",k===selected?"selected":"",k===today?"is-today":"",weekend,dayTone(k)].filter(Boolean).join(" ");
      const people=Array.from(new Set(list.map(e=>e.people).filter(Boolean))).slice(0,3).map(person=>'<span class="calendar-day-person">'+person+'</span>').join("");
      const titles=list.map(e=>e.title).join(", ");
      return '<button type="button" class="calendar-day '+cl+(list.length?' has-events':'')+'" data-calendar-day="'+k+'" aria-label="'+fmtDate(k)+(titles?': '+titles:'')+'"><span class="calendar-day-number">'+d.getDate()+'</span><span class="calendar-day-people">' +people+'</span>'+(list.length>3?'<span class="calendar-day-more">+'+(list.length-3)+'</span>':"")+'</button>';
    }).join("");
  };
  const renderWeek=()=>{
    const l=lang(),d=parse(selected),start=new Date(d);start.setDate(d.getDate()-(d.getDay()+6)%7);
    $("calendar-month-title").textContent=l.week+" · "+fmtDate(key(start),{day:"numeric",month:"short"})+" – "+fmtDate(key(new Date(start.getFullYear(),start.getMonth(),start.getDate()+6)),{day:"numeric",month:"short",year:"numeric"});
    $("calendar-weekdays").innerHTML="";
    $("calendar-month-grid").className="calendar-week-view";
    $("calendar-month-grid").innerHTML=Array.from({length:7},(_,i)=>{const day=new Date(start);day.setDate(start.getDate()+i);const k=key(day),list=dayEvents(k);return '<button type="button" class="calendar-week-column '+(k===selected?"selected ":"")+(i===5?"week-saturday ":i===6?"week-sunday ":"")+(dayTone(k)||"")+'" data-calendar-day="'+k+'"><strong><span class="week-day-name">'+l.days[i]+'</span><span class="week-day-number">'+day.getDate()+'</span></strong>'+list.map(e=>'<span class="calendar-day-event '+(e.holiday?'group-holiday':e.groups.includes("boon")?'group-boon':e.groups.includes("couple")?'group-couple':'group-aoom')+'">'+e.people+' '+e.title+'</span>').join("")+'</button>';}).join("");
  };
  const renderList=()=>{
    const l=lang(),items=visible().filter(e=>sameMonth(parse(e.date),cursor)).sort((a,b)=>a.date.localeCompare(b.date));
    $("calendar-month-title").textContent=l.months[cursor.getMonth()]+" "+(document.documentElement.lang==="th"?cursor.getFullYear()+543:cursor.getFullYear());
    $("calendar-weekdays").innerHTML="";
    $("calendar-month-grid").className="calendar-list-view";
    $("calendar-month-grid").innerHTML=items.length?items.map(e=>eventCard(e,true)).join(""):'<div class="calendar-empty">'+l.noMonth+'</div>';
  };
  const render=()=>{
    renderAgendaTimeline();
    $("calendar-today").textContent=lang().today;
    document.querySelectorAll("[data-calendar-view]").forEach(b=>{b.classList.toggle("active",b.dataset.calendarView===view);b.setAttribute("aria-label",({month:lang().monthView,week:lang().weekView,list:lang().listView})[b.dataset.calendarView]);b.textContent=lang()[b.dataset.calendarView];});
    document.querySelectorAll("[data-calendar-filter]").forEach(b=>{const key=b.dataset.calendarFilter,isHoliday=key==="holiday-br"||key==="holiday-th";b.classList.toggle("active",isHoliday?hiddenHolidayCountries.has(key==="holiday-br"?"br":"th"):key===filter);b.setAttribute("aria-pressed",String(isHoliday?hiddenHolidayCountries.has(key==="holiday-br"?"br":"th"):key===filter));});
    if(view==="month")renderMonth();else if(view==="week")renderWeek();else renderList();
    renderAgenda();
  };
  $("calendar-prev").addEventListener("click",()=>{if(view==="week"){const d=parse(selected);d.setDate(d.getDate()-7);selected=key(d);cursor=new Date(d.getFullYear(),d.getMonth(),1);}else{cursor=new Date(cursor.getFullYear(),cursor.getMonth()-1,1);const match=visible().filter(e=>sameMonth(parse(e.date),cursor)).sort((a,b)=>a.date.localeCompare(b.date))[0];selected=match?match.date:key(cursor);}render();});
  $("calendar-next").addEventListener("click",()=>{if(view==="week"){const d=parse(selected);d.setDate(d.getDate()+7);selected=key(d);cursor=new Date(d.getFullYear(),d.getMonth(),1);}else{cursor=new Date(cursor.getFullYear(),cursor.getMonth()+1,1);const match=visible().filter(e=>sameMonth(parse(e.date),cursor)).sort((a,b)=>a.date.localeCompare(b.date))[0];selected=match?match.date:key(cursor);}render();});
  $("calendar-today").addEventListener("click",()=>{const d=new Date();selected=key(d);cursor=new Date(d.getFullYear(),d.getMonth(),1);render();});
  document.querySelectorAll("[data-calendar-view]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.calendarView;render();}));
  document.querySelectorAll("[data-calendar-filter]").forEach(b=>b.addEventListener("click",()=>{
    const chosen=b.dataset.calendarFilter;
    if(chosen==="holiday-br"||chosen==="holiday-th"){const country=chosen==="holiday-br"?"br":"th";if(hiddenHolidayCountries.has(country))hiddenHolidayCountries.delete(country);else hiddenHolidayCountries.add(country);}
    else filter=chosen;
    const inMonth=visible().filter(e=>sameMonth(parse(e.date),cursor)).sort((a,b)=>a.date.localeCompare(b.date));
    if(!dayEvents(selected).length && inMonth.length) selected=inMonth[0].date;
    else if(!dayEvents(selected).length && !inMonth.length){
      const first=visible().slice().sort((a,b)=>a.date.localeCompare(b.date))[0];
      if(first){selected=first.date;const firstDate=parse(selected);cursor=new Date(firstDate.getFullYear(),firstDate.getMonth(),1);}
    }
    render();
  }));
  $("calendar-month-grid").addEventListener("click",e=>{const b=e.target.closest("[data-calendar-day]");if(!b)return;selected=b.dataset.calendarDay;const d=parse(selected);if(!sameMonth(d,cursor))cursor=new Date(d.getFullYear(),d.getMonth(),1);render();});
  /* Linha do tempo horizontal das agendas, integrada ao calendário existente. */
  const agendaYearNav=$("agenda-year-nav"),agendaYearRange=$("agenda-year-range"),agendaOrder=$("agenda-timeline-order");
  let agendaYears=[...new Set(events.map(e=>Number(e.date.slice(0,4))))].sort((a,b)=>a-b);
  let agendaYearOrder="asc";
  const orderedAgendaYears=()=>agendaYearOrder==="desc"?agendaYears.slice().reverse():agendaYears.slice();
  const renderAgendaTimeline=()=>{
    if(!agendaYearNav||!agendaYearRange||!agendaOrder)return;
    const ordered=orderedAgendaYears(),activeYear=Number(selected.slice(0,4)),activeIndex=Math.max(0,ordered.indexOf(activeYear));
    agendaYearNav.innerHTML=ordered.map((year,i)=>'<button type="button" class="'+(year===activeYear?'active':'')+'" data-agenda-year="'+year+'" aria-label="Ir para '+year+'"'+(year===activeYear?' aria-current="step"':'')+'>'+year+'</button>').join("");
    agendaYearRange.min="0";agendaYearRange.max=String(Math.max(0,ordered.length-1));agendaYearRange.step="1";agendaYearRange.value=String(activeIndex);
    agendaYearRange.style.setProperty("--boon-thumb-image","url('assets/BoonBoem/"+Math.min(activeIndex+1,9)+".png')");
  };
  const goToAgendaYear=year=>{
    const matching=visible().filter(e=>Number(e.date.slice(0,4))===year).sort((a,b)=>a.date.localeCompare(b.date));
    const fallback=events.filter(e=>Number(e.date.slice(0,4))===year).sort((a,b)=>a.date.localeCompare(b.date));
    const first=matching[0]||fallback[0];
    selected=first?first.date:key(new Date(year,0,1));
    cursor=new Date(year,first?parse(first.date).getMonth():0,1);
    render();
  };
  agendaYearNav?.addEventListener("click",e=>{
    const button=e.target.closest("[data-agenda-year]");
    if(button)goToAgendaYear(Number(button.dataset.agendaYear));
  });
  agendaYearRange?.addEventListener("input",()=>{
    const year=orderedAgendaYears()[Number(agendaYearRange.value)];
    if(Number.isFinite(year))goToAgendaYear(year);
  });
  agendaOrder?.addEventListener("change",()=>{
    agendaYearOrder=agendaOrder.value;
    renderAgendaTimeline();
  });
  $("language-select")?.addEventListener("change",render);
  render();
})();

/* Os cards de projetos são independentes e não dependem da navegação por ano. */

/* Navegação do Armário da Moda */
document.addEventListener("DOMContentLoaded", () => {
  const fashionNav = document.querySelector(".fashion-category-nav");
  const fashionContent = document.getElementById("fashion-category-content");
  if (!fashionNav || !fashionContent) return;
  const categoryInfo = {
    all: { eyebrow: "ALL LOOKS", title: "Todos os looks", detail: "Os looks serão adicionados e organizados aqui em ordem cronológica." },
    events: { eyebrow: "EVENTS", title: "Events", detail: "As produções usadas em eventos serão reunidas nesta categoria." },
    casual: { eyebrow: "CASUAL", title: "Casual", detail: "Os looks casuais da Aoom serão reunidos nesta categoria." },
    airport: { eyebrow: "AIRPORT", title: "Airport", detail: "Os looks de aeroporto serão reunidos nesta categoria." },
    "brand-events": { eyebrow: "BRAND EVENTS", title: "Brand Events", detail: "As produções e aparições em eventos de marcas serão reunidas aqui." },
    accessories: { eyebrow: "ACCESSORIES", title: "Accessories", detail: "Acessórios e detalhes dos looks serão organizados nesta categoria." },
    brands: { eyebrow: "BRAND DIRECTORY", title: "Brand Directory", detail: "Um índice das marcas identificadas nas produções da Aoom será organizado aqui." }
  };
  const casualLooks = [
    { filename: "IMG_5376.jpeg", date: "2026-06-04", url: "https://www.instagram.com/share/IdSn0rRTl" },
    { filename: "IMG_5373.jpeg", date: "2026-06-10", url: "https://www.instagram.com/share/IqfbLAHq_" },
    { filename: "IMG_5370.jpeg", date: "2023-06-22", url: "https://www.instagram.com/share/FzKhncNc2" },
    { filename: "IMG_5367.jpeg", date: "2026-07-14", url: "https://www.instagram.com/share/FJL3VX1he" },
    { filename: "IMG_5364.jpeg", date: "2026-07-23", url: "https://www.instagram.com/share/ESJjftzdB" },
    { filename: "IMG_5361.jpeg", date: "2026-08-01", url: "https://www.instagram.com/share/Iq9OUNtKI" },
    { filename: "IMG_5359.jpeg", date: "2026-08-14", url: "https://www.instagram.com/share/FingmuK8s" },
    { filename: "IMG_5355.jpeg", date: "2026-08-21", url: "https://www.instagram.com/share/IIefUOTzb" },
    { filename: "IMG_5354.jpeg", date: "2026-12-16", url: "https://www.instagram.com/share/HL5HJwmQj" },
    { filename: "IMG_5351.jpeg", date: "2026-12-08", url: "https://www.instagram.com/share/EUvt6Nq6Y" },
    { filename: "IMG_5350.jpeg", date: "2026-11-14", url: "https://www.instagram.com/share/Ggj7D_rKI" },
    { filename: "IMG_5347.jpeg", date: "2026-10-06", url: "https://www.instagram.com/share/BrSv8z68H9" },
    { filename: "IMG_5344.jpeg", date: "2026-10-19", url: "https://www.instagram.com/share/EGhJ-swgL" }
  ].sort((a, b) => a.date.localeCompare(b.date));
  let fashionDateFrom = "";
  let fashionDateTo = "";
  function renderFashionCategory(key, info) {
    fashionContent.innerHTML = '<div class="fashion-category-heading"><p class="eyebrow"></p><h3></h3></div><div class="fashion-empty-state"><span>✧</span><p></p><small></small></div>';
    fashionContent.querySelector(".eyebrow").textContent = info.eyebrow;
    fashionContent.querySelector("h3").textContent = info.title;
    fashionContent.querySelector(".fashion-empty-state p").textContent = info.title === "Todos os looks" ? "O catálogo está sendo preparado." : info.title;
    fashionContent.querySelector(".fashion-empty-state small").textContent = info.detail;
    if (key !== "all" && key !== "casual") return;
    const folder = "assets/Armario-da-Moda/Casual/";
    fashionContent.querySelector(".fashion-empty-state")?.remove();

    const filters = document.createElement("div");
    filters.className = "fashion-date-filters";
    filters.innerHTML = '<label>Data inicial<input type="date" class="fashion-date-from" aria-label="Filtrar looks a partir desta data"></label><label>Data final<input type="date" class="fashion-date-to" aria-label="Filtrar looks até esta data"></label><button type="button" class="fashion-date-clear">Limpar datas</button><p class="fashion-date-count" role="status"></p>';
    const fromInput = filters.querySelector(".fashion-date-from");
    const toInput = filters.querySelector(".fashion-date-to");
    const count = filters.querySelector(".fashion-date-count");
    fromInput.value = fashionDateFrom;
    toInput.value = fashionDateTo;

    const grid = document.createElement("div");
    grid.className = "fashion-look-grid";
    const renderLooks = () => {
      fashionDateFrom = fromInput.value;
      fashionDateTo = toInput.value;
      const filtered = casualLooks.filter(look =>
        (!fashionDateFrom || look.date >= fashionDateFrom) &&
        (!fashionDateTo || look.date <= fashionDateTo)
      );
      grid.replaceChildren();
      filtered.forEach((look) => {
        const chronologicalNumber = casualLooks.indexOf(look) + 1;
        const card = document.createElement("article");
        card.className = "fashion-look-card";
        const image = document.createElement("img");
        image.src = "https://raw.githubusercontent.com/atompariyabrasilofc/babe-brazil-archive/main/" + folder + look.filename;
        image.alt = "Look " + String(chronologicalNumber).padStart(2, "0") + " de Aoom Thaweeporn";
        image.loading = "lazy";
        image.draggable = false;
        const caption = document.createElement("div");
        caption.className = "fashion-look-caption";
        const title = document.createElement("strong");
        title.textContent = "LOOK " + String(chronologicalNumber).padStart(2, "0");
        const note = document.createElement("small");
        note.textContent = "AOOM THAWEEPORN";
        const date = document.createElement("small");
        date.textContent = look.date.split("-").reverse().join("/");
        const source = document.createElement("a");
        source.href = look.url;
        source.textContent = "Instagram";
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        caption.append(title, note, date, source);
        card.append(image, caption);
        grid.append(card);
      });
      count.textContent = filtered.length + (filtered.length === 1 ? " look encontrado" : " looks encontrados");
      if (!filtered.length) {
        const empty = document.createElement("p");
        empty.className = "fashion-date-empty";
        empty.textContent = "Nenhum look encontrado nesse período.";
        grid.append(empty);
      }
    };
    fromInput.addEventListener("change", renderLooks);
    toInput.addEventListener("change", renderLooks);
    filters.querySelector(".fashion-date-clear").addEventListener("click", () => {
      fromInput.value = "";
      toInput.value = "";
      renderLooks();
    });
    fashionContent.append(filters, grid);
    renderLooks();
  }
  fashionNav.addEventListener("click", event => {
    const button = event.target.closest("[data-fashion-category]");
    if (!button) return;
    const key = button.dataset.fashionCategory;
    const info = categoryInfo[key];
    if (!info) return;
    fashionNav.querySelectorAll("[data-fashion-category]").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderFashionCategory(key, info);
  });
  renderFashionCategory("all", categoryInfo.all);
});


/* Projetos: cards com altura uniforme; navegação isolada abaixo da exibição. */
(()=>{
 const viewport=document.getElementById("projects-timeline-viewport");
 const track=document.getElementById("projects-timeline-track");
 const range=document.getElementById("projects-range");
 if(!viewport||!track||!range)return;
 const cards=Array.from(track.querySelectorAll(":scope > .project-card"));
 if(!cards.length)return;
 let distance=0;
 const updateActive=value=>{
  const progress=distance>0?Math.max(0,Math.min(1,value/distance)):0;
  const index=Math.min(cards.length-1,Math.max(0,Math.round(progress*(cards.length-1))));
  const label=document.getElementById("projects-progress-label");
  const count=document.getElementById("projects-progress-count");
  const fill=document.getElementById("projects-progress-fill");
  if(label)label.textContent=cards[index]?.querySelector("h3")?.textContent||"Projeto";
  if(count)count.textContent=String(index+1).padStart(2,"0")+" / "+String(cards.length).padStart(2,"0");
  if(fill)fill.style.width=(progress*100)+"%";
 };
 const measure=()=>{
  if(!viewport.getClientRects().length||viewport.clientWidth<=0)return;
  const previousProgress=distance>0?(Number(range.value)||0)/distance:0;
  cards.forEach(card=>card.style.setProperty("--projects-card-height","auto"));
  const mobile=window.matchMedia("(max-width:760px)").matches;
  const minHeight=mobile?820:720;
  const maxHeight=Math.max(minHeight,...cards.map(card=>Math.ceil(Math.max(card.scrollHeight,card.getBoundingClientRect().height))));
  cards.forEach(card=>card.style.setProperty("--projects-card-height",maxHeight+"px"));
  viewport.style.height=maxHeight+"px";
  track.style.height=maxHeight+"px";
  distance=Math.max(0,track.scrollWidth-viewport.clientWidth);
  range.min="0";
  range.max=String(Math.max(1,Math.ceil(distance)));
  const value=Math.round(distance*Math.min(1,Math.max(0,previousProgress)));
  range.value=String(value);
  track.style.transform="translate3d("+(-value)+"px,0,0)";
  updateActive(value);
 };
 const scheduleMeasure=()=>requestAnimationFrame(()=>requestAnimationFrame(measure));
 const section=document.getElementById("projetos");
 if(section&&"ResizeObserver"in window){
  const ro=new ResizeObserver(scheduleMeasure);
  ro.observe(section);
  ro.observe(viewport);
 }
 if(section&&"MutationObserver"in window){
  const mo=new MutationObserver(scheduleMeasure);
  mo.observe(section,{attributes:true,attributeFilter:["class","style"]});
 }
 window.addEventListener("resize",scheduleMeasure);
 window.addEventListener("hashchange",scheduleMeasure);
 window.addEventListener("pageshow",scheduleMeasure);
 if(document.fonts?.ready)document.fonts.ready.then(scheduleMeasure);
 range.addEventListener("input",()=>{
  const value=Math.max(0,Math.min(distance,Number(range.value)||0));
  track.style.transform="translate3d("+(-value)+"px,0,0)";
  updateActive(value);
 });
 scheduleMeasure();
})();

/* ReBoonBabe archive — data model ready for future manual records. */
(()=>{
 const grid=document.getElementById("reboon-card-grid");
 if(!grid)return;
 const buttons=[...document.querySelectorAll("[data-reboon-category]")];
 const viewButtons=[...document.querySelectorAll("[data-reboon-view]")];
 const platform=document.getElementById("reboon-platform");
 const search=document.getElementById("reboon-search");
 const period=document.getElementById("reboon-period");
 const year=document.getElementById("reboon-year");
 const exactDate=document.getElementById("reboon-date");
 const sort=document.getElementById("reboon-sort");
 const from=document.getElementById("reboon-from");
 const to=document.getElementById("reboon-to");
 const custom=document.getElementById("reboon-custom-dates");
 const count=document.getElementById("reboon-results-count");
 const labels={
  pt:{all:"Todos",aoom:"Aoom",couple:"MeenBabe",business:"Negócios",boonboem:"BoonBoem",cards:"Cards",table:"Tabela",platform:"Todas",search:"Título, descrição, tradução, tags...",any:"Qualquer data",d30:"Últimos 30 dias",d90:"Últimos 3 meses",year:"Este ano",custom:"Período personalizado",newest:"Mais recentes",oldest:"Mais antigos",count:"registros",empty:"Nenhum registro encontrado",soon:"Novos registros em breve",emptyText:"Os cards aparecerão aqui conforme as lives, vídeos e momentos forem adicionados ao arquivo.",date:"Data",category:"Categoria",type:"Tipo",title:"Título",open:"Abrir registro",watch:"Assistir",translation:"Tradução"},
  en:{all:"All",aoom:"Aoom",couple:"MeenBabe",business:"Businesses",boonboem:"BoonBoem",cards:"Cards",table:"Table",platform:"All platforms",search:"Title, description, translation, tags...",any:"Any date",d30:"Last 30 days",d90:"Last 3 months",year:"This year",custom:"Custom range",newest:"Newest first",oldest:"Oldest first",count:"records",empty:"No records found",soon:"New entries coming soon",emptyText:"Cards will appear here as livestreams, videos and moments are added to the archive.",date:"Date",category:"Category",type:"Type",title:"Title",open:"Open entry",watch:"Watch",translation:"Translation"},
  es:{all:"Todos",aoom:"Aoom",couple:"MeenBabe",business:"Negocios",boonboem:"BoonBoem",cards:"Tarjetas",table:"Tabla",platform:"Todas las plataformas",search:"Título, descripción, traducción, etiquetas...",any:"Cualquier fecha",d30:"Últimos 30 días",d90:"Últimos 3 meses",year:"Este año",custom:"Período personalizado",newest:"Más recientes",oldest:"Más antiguos",count:"registros",empty:"No se encontraron registros",soon:"Nuevos registros próximamente",emptyText:"Las tarjetas aparecerán aquí cuando se añadan transmisiones, vídeos y momentos al archivo.",date:"Fecha",category:"Categoría",type:"Tipo",title:"Título",open:"Abrir registro",watch:"Ver",translation:"Traducción"},
  th:{all:"ทั้งหมด",aoom:"Aoom",couple:"MeenBabe",business:"ธุรกิจ",boonboem:"BoonBoem",cards:"การ์ด",table:"ตาราง",platform:"ทุกแพลตฟอร์ม",search:"ชื่อเรื่อง คำอธิบาย คำแปล แท็ก...",any:"ทุกวัน",d30:"30 วันที่ผ่านมา",d90:"3 เดือนที่ผ่านมา",year:"ปีนี้",custom:"กำหนดช่วงเวลา",newest:"ใหม่ล่าสุดก่อน",oldest:"เก่าที่สุดก่อน",count:"รายการ",empty:"ไม่พบรายการ",soon:"เร็ว ๆ นี้จะมีรายการใหม่",emptyText:"การ์ดจะแสดงที่นี่เมื่อมีการเพิ่มไลฟ์ วิดีโอ และช่วงเวลาต่าง ๆ ลงในคลัง",date:"วันที่",category:"หมวดหมู่",type:"ประเภท",title:"ชื่อเรื่อง",open:"เปิดรายการ",watch:"รับชม",translation:"คำแปล"},
  ja:{all:"すべて",aoom:"Aoom",couple:"MeenBabe",business:"ビジネス",boonboem:"BoonBoem",cards:"カード",table:"表",platform:"すべてのプラットフォーム",search:"タイトル、説明、翻訳、タグ...",any:"すべての日付",d30:"過去30日",d90:"過去3か月",year:"今年",custom:"期間を指定",newest:"新しい順",oldest:"古い順",count:"件",empty:"記録が見つかりません",soon:"新しい記録を近日追加",emptyText:"ライブ配信、動画、思い出が追加されると、ここにカードが表示されます。",date:"日付",category:"カテゴリー",type:"種類",title:"タイトル",open:"記録を開く",watch:"視聴",translation:"翻訳"},
  zh:{all:"全部",aoom:"Aoom",couple:"MeenBabe",business:"商业",boonboem:"BoonBoem",cards:"卡片",table:"表格",platform:"所有平台",search:"标题、描述、翻译、标签...",any:"不限日期",d30:"最近30天",d90:"最近三个月",year:"今年",custom:"自定义日期",newest:"最新优先",oldest:"最早优先",count:"条记录",empty:"没有找到记录",soon:"即将添加新记录",emptyText:"添加直播、视频和精彩时刻后，卡片将在此显示。",date:"日期",category:"类别",type:"类型",title:"标题",open:"打开记录",watch:"观看",translation:"翻译"}
 };
 const lang=()=>{const raw=(document.documentElement.lang||"pt").toLowerCase();return raw.startsWith("pt")?"pt":raw.startsWith("es")?"es":raw.startsWith("th")?"th":raw.startsWith("ja")?"ja":raw.startsWith("zh")?"zh":"en"};
 const t=k=>labels[lang()][k]||labels.pt[k]||k;
 let entries=[];
 let activeCategory="all",activeView="cards";
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const dateOf=e=>String(e.date||e.published_at||"").slice(0,10);
 function refreshLabels(){
  buttons.forEach(b=>b.textContent=t(b.dataset.reboonCategory));
  viewButtons.forEach(b=>b.textContent=t(b.dataset.reboonView));
  if(search)search.placeholder=t("search");
  if(platform&&platform.options.length)platform.options[0].textContent=t("platform");
  const opts=period?.options||[];
  if(opts.length){opts[0].textContent=t("any");opts[1].textContent=t("d30");opts[2].textContent=t("d90");opts[3].textContent=t("year");opts[4].textContent=t("custom")}
  if(sort?.options.length){sort.options[0].textContent=t("newest");sort.options[1].textContent=t("oldest")}
  render();
 }
 function populatePlatforms(){
  if(!platform)return;
  const selected=platform.value||"all";
  const all=[...new Set(entries.map(e=>e.platform).filter(Boolean))].sort();
  platform.innerHTML='<option value="all">'+esc(t("platform"))+'</option>'+all.map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join("");
  platform.value=all.includes(selected)?selected:"all";
  if(year){const chosen=year.value||"all";const years=[...new Set(entries.map(e=>dateOf(e).slice(0,4)).filter(v=>/^\d{4}$/.test(v)))].sort((a,b)=>b.localeCompare(a));year.innerHTML='<option value="all">Todos os anos</option>'+years.map(v=>'<option value="'+v+'">'+v+'</option>').join("");year.value=years.includes(chosen)?chosen:"all"}
 }
 function render(){
  const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  let start="",end="";
  if(period?.value==="30d"){const d=new Date(today);d.setDate(d.getDate()-29);start=d.toISOString().slice(0,10);end=today.toISOString().slice(0,10)}
  if(period?.value==="90d"){const d=new Date(today);d.setDate(d.getDate()-89);start=d.toISOString().slice(0,10);end=today.toISOString().slice(0,10)}
  if(period?.value==="year"){start=today.getFullYear()+"-01-01";end=today.toISOString().slice(0,10)}
  if(period?.value==="custom"){start=from?.value||"";end=to?.value||""}
  const q=(search?.value||"").trim().toLocaleLowerCase();
  let list=entries.filter(e=>{
   const entryCategories=Array.isArray(e.categories)?e.categories:String(e.category||"").split(/\s+/);\n   if(activeCategory!=="all"&&!entryCategories.includes(activeCategory))return false;
   if(platform?.value&&platform.value!=="all"&&e.platform!==platform.value)return false;
   const hay=[e.title,e.description,e.translation,e.summary,e.platform,e.type,e.category,...(e.categories||[]),...(e.tags||[]),...(e.participants||[])].join(" ").toLocaleLowerCase();
   if(q&&!hay.includes(q))return false;
   const d=dateOf(e);if(year?.value&&year.value!=="all"&&d.slice(0,4)!==year.value)return false;if(exactDate?.value&&d!==exactDate.value)return false;if(start&&(!d||d<start))return false;if(end&&(!d||d>end))return false;
   return true;
  });
  list.sort((a,b)=>sort?.value==="oldest"?dateOf(a).localeCompare(dateOf(b)):dateOf(b).localeCompare(dateOf(a)));
  if(count)count.textContent=list.length+" "+t("count");
  if(!list.length){grid.innerHTML='<div class="empty-panel reboon-empty"><span>✧</span><h3>'+esc(entries.length?t("empty"):t("soon"))+'</h3><p>'+esc(t("emptyText"))+'</p></div>';return}
  if(activeView==="table"){
   grid.innerHTML='<div class="reboon-table-wrap"><table class="reboon-table"><thead><tr><th>'+t("date")+'</th><th>'+t("category")+'</th><th>'+t("type")+'</th><th>'+t("title")+'</th><th>'+t("platform")+'</th></tr></thead><tbody>'+list.map(e=>'<tr><td>'+esc(dateOf(e))+'</td><td>'+esc(e.category)+'</td><td>'+esc(e.type)+'</td><td>'+(e.url?'<a href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer">'+esc(e.title)+'</a>':esc(e.title))+'</td><td>'+esc(e.platform||"—")+'</td></tr>').join("")+'</tbody></table></div>';
   return;
  }
  grid.innerHTML=list.map(e=>{
   const cover=e.thumbnail?'<img src="'+esc(e.thumbnail)+'" alt="'+esc(e.title)+'" loading="lazy">':'<div class="reboon-card-placeholder">♡</div>';
   const tags=(e.tags||[]).map(x=>'<span>'+esc(x)+'</span>').join("");
   const links=[e.url?'<a href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer">'+esc(e.type==="live"?t("watch"):t("open"))+' ↗</a>':"",e.translation_url?'<a href="'+esc(e.translation_url)+'" target="_blank" rel="noopener noreferrer">'+esc(t("translation"))+' ↗</a>':""].filter(Boolean).join("");
   return '<article class="reboon-card"><a class="reboon-card-cover" href="'+esc(e.url||"#")+'" '+(e.url?'target="_blank" rel="noopener noreferrer"':'')+'>'+cover+'</a><div class="reboon-card-body"><div class="reboon-card-meta"><span>'+esc(e.category||"")+'</span><span>'+esc(dateOf(e))+'</span></div><h4>'+esc(e.title)+'</h4><p class="reboon-card-description">'+esc(e.description||e.summary||"")+'</p><div class="reboon-card-tags">'+tags+'</div><div class="reboon-card-links">'+links+'</div></div></article>';
  }).join("");
 }
 buttons.forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.reboonCategory;buttons.forEach(x=>{const on=x===b;x.classList.toggle("active",on);x.setAttribute("aria-pressed",String(on))});render()}));
 viewButtons.forEach(b=>b.addEventListener("click",()=>{activeView=b.dataset.reboonView;viewButtons.forEach(x=>{const on=x===b;x.classList.toggle("active",on);x.setAttribute("aria-pressed",String(on))});render()}));
 [search,platform,year,exactDate,period,sort,from,to].forEach(el=>{el?.addEventListener("input",()=>{if(custom)custom.classList.toggle("visible",period?.value==="custom");render()});el?.addEventListener("change",()=>{if(custom)custom.classList.toggle("visible",period?.value==="custom");render()})});
 const section=document.getElementById("reboonbabe");
 const observer=new MutationObserver(()=>refreshLabels());
 observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 fetch("data/reboonbabe.json").then(r=>{if(!r.ok)throw new Error("ReBoonBabe data not created");return r.json()}).then(data=>{entries=Array.isArray(data)?data:[];populatePlatforms();render()}).catch(()=>{entries=[];render()});
 refreshLabels();
})();