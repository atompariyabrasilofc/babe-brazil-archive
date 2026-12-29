(() => {
  // Navegação centralizada em navigation.js para evitar eventos duplicados.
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


  // Fotos da Trajetória carregadas do HTML local, mesmo se a API externa falhar.
  document.querySelectorAll(".timeline-era").forEach((era, eraIndex) => {
    const panel = era.querySelector(".era-bubbles");
    if (!panel || panel.dataset.photosReady === "true") return;
    const photos = [...era.querySelectorAll(".event-photo-gallery img")];
    photos.forEach((source, photoIndex) => {
      const photo = source.cloneNode(false);
      photo.className = "era-bubble bubble-dynamic";
      photo.alt = source.alt;
      photo.loading = "lazy";
      photo.draggable = false;
      photo.style.setProperty("--bubble-slot", String(photoIndex % 5));
      photo.style.setProperty("--bubble-delay", String(-((eraIndex * 2 + photoIndex) % 9)) + "s");
      panel.append(photo);
    });
    if (photos.length) panel.classList.add("has-dynamic-bubbles");
    panel.dataset.photosReady = "true";
  });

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
        let current = 0;
        window.setInterval(() => {
          current = (current + 1) % images.length;
          image.classList.add("is-changing");
          window.setTimeout(() => {
            image.src = repoImageUrl(images[current]);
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
    // Capas dos trabalhos musicais: miniatura oficial do YouTube.
    document.querySelectorAll(".work-card:not([data-folder])").forEach(card => {
      const link = [...card.querySelectorAll('.work-links a[href]')].find(a => /(?:youtube\\.com|youtu\\.be)/i.test(a.href));
      if (!link) return;
      const videoId = link.href.match(/[?&]v=([^&]+)/)?.[1] || link.href.match(/youtu\\.be\\/([^?&/]+)/)?.[1];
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
      const target = event.target.closest(".work-gallery img, .project-unlimited-gallery img, .project-photo-stack img, .project-record img, .fame-award-card img");
      if (!target) return;
      const workCard = target.closest(".work-card");
      const workGallery = target.closest(".work-gallery");
      const fameGallery = target.closest(".fame-gallery");
      if (fameGallery) {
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

  // Poses do BoonBoem: artes natalinas entram automaticamente em dezembro.
  const normalBoonPoses = [1,2,3,4,5,6,7,8,9,10,12,13].map(number => `assets/BoonBoem/${number}.png`);
  const christmasBoonPoses = [14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,41,42,43].map(number => `assets/BoonBoem/Natal/${number}.png`);
  const getBoonBoemPoses = () => new Date().getMonth() === 11
    ? [...normalBoonPoses, ...christmasBoonPoses]
    : normalBoonPoses;

  // BoonBoem do topo: troca automática e interação por toque/clique ou toque longo.
  const heroBoonButton = document.querySelector("#hero-boon-button");
  const heroBoonImage = document.querySelector("#hero-boon-image");
  if (heroBoonButton && heroBoonImage) {
    const heroPoses = getBoonBoemPoses();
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
    const poses = getBoonBoemPoses();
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
(() => {
  const dictionaries = {
    en: {
      "AGENDA · ENCONTROS · APARIÇÕES":"SCHEDULE · MEETINGS · APPEARANCES","Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"Follow Aoom’s schedule, filming days, releases and appearances.","AGENDA AOOM":"AOOM SCHEDULE","Mês":"Month","Semana":"Week","Lista":"List","Todos":"All","🌷 Aoom":"🌷 Aoom","🐈‍⬛ BoonBoem":"🐈‍⬛ BoonBoem","🌷🌻 MeenBabe":"🌷🌻 MeenBabe","COMPROMISSOS DO DIA":"EVENTS ON THIS DAY","Selecione uma data":"Select a date","Os horários divulgados na Tailândia são apresentados também no horário de Brasília (BRT), quando informados. A diferença considerada é de 10 horas.":"Times announced in Thailand are also shown in Brasília time (BRT), when available. The time difference is 10 hours.",
      "Início":"Home","Trajetória":"Career Journey","Trabalhos":"Screen & Stage","Projetos":"Projects","Agendas":"Schedules","Atualizações":"Updates","Dicionário":"Dictionary","Idioma":"Language",
      "Um espaço dedicado à Aoom.":"A space dedicated to Aoom.",
      "Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"Welcome to Aoom’s Brazilian archive — actress, beauty queen, CEO, singer, dancer and model. This space was lovingly created to introduce the artist, bring together her official channels and celebrate every new chapter of her journey with fans and admirers.",
      "Encontre Aoom nas redes sociais":"Find Aoom on social media","Acompanhe as publicações e novidades diretamente nos perfis da Aoom.":"Follow Aoom’s official profiles for her latest posts and updates.","Perfil da Aoom":"Aoom’s profile",
      "CAPÍTULO UM":"CHAPTER ONE","Explore os capítulos da caminhada da Aoom na ordem que preferir.":"Explore the chapters of Aoom’s journey in whichever order you prefer.","Visualizar trajetória":"Journey order","Crescente · mais antigo primeiro":"Ascending · oldest first","Decrescente · mais recente primeiro":"Descending · newest first","Os primeiros reconhecimentos":"Early recognition","Um capítulo importante desta trajetória":"An important chapter in this journey","O ano das grandes coroas":"A year of major titles","Participação como Miss Grand Chiang Mai Star.":"Competed as Miss Grand Chiang Mai Star.","Vencedora.":"Winner.","Classificada entre as dez semifinalistas do Miss Universe Thailand 2020.":"Placed among the Top 10 finalists at Miss Universe Thailand 2020.","Formação acadêmica e The Lost Soul":"Education and The Lost Soul","Graduação em Gestão de Recursos Humanos":"Bachelor’s degree in Human Resource Management","diploma recebido em 2022.":"graduated in 2022.","Um ano de títulos e reconhecimento":"A year of titles and recognition","Trabalhos e empreendedorismo":"Acting projects and business ventures","Apresentadora da etapa final do programa.":"Hosted the programme’s final round.","Apresentadora da cerimônia de premiação.":"Hosted the awards ceremony.","Ver trabalho completo ↗":"View full project ↗","Ver trabalhos ↗":"View projects ↗","Ver trabalho ↗":"View project ↗","Deslize para percorrer os anos":"Slide to explore the years","Use a barra horizontal ou selecione um ano para percorrer a trajetória. As fotografias flutuam dentro de cada época.":"Use the horizontal slider or choose a year to explore the journey. Photos float within each chapter.",
      "TELA · PALCO · PROJETOS":"SCREEN · STAGE · PROJECTS","Produções e participações reunidas em um só lugar.":"A collection of Aoom’s productions and appearances.","Buscar um trabalho...":"Search projects...","Filtrar trabalhos":"Filter projects","Todos":"All","Séries":"Series","Outros":"Other","Nenhum trabalho encontrado.":"No projects found.",
      "INICIATIVAS E CELEBRAÇÕES":"INITIATIVES & CELEBRATIONS","Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"Special projects created to celebrate and document Aoom’s journey.","Projetos da Aoom":"Aoom’s projects","Esta seção reunirá os projetos e iniciativas da própria Aoom. Novos registros serão adicionados aqui.":"This section will feature projects and initiatives by Aoom. New entries will be added here.",
      "ENCONTROS E APARIÇÕES":"MEETINGS & APPEARANCES","Participações, encontros com fãs, compromissos públicos e momentos especiais.":"Appearances, fan meetings, public engagements and special moments.","Novos registros em breve":"New entries coming soon","Esta seção será preenchida com datas, locais, materiais e links de referência de cada evento.":"This section will be updated with dates, locations, materials and reference links for each event.",
      "ACOMPANHE":"FOLLOW ALONG","Publicações e novidades organizadas para facilitar a consulta.":"Posts and updates, organised for easy browsing.","Publicações e stories públicos":"Public posts and stories","Vídeos e tendências":"Videos and trends","Posts e comunicados":"Posts and announcements","Os perfis oficiais e os links específicos serão adicionados após conferência.":"Official profiles and direct links will be added once verified.",
      "REVER · REBOBINAR · REVIVER":"REWATCH · REWIND · RELIVE","Um espaço para revisitar e preservar momentos da Aoom.":"A space to revisit and preserve moments with Aoom.","PROJETO DA BABE BRAZIL OFFICIAL":"A BABE BRAZIL OFFICIAL PROJECT","Projeto criado, moldado e administrado pela fanbase oficial brasileira Babe Brazil Official 🇧🇷":"A project created, shaped and managed by Brazil’s official fanbase, Babe Brazil Official 🇧🇷","O ReBoonBabe foi batizado assim porque é a escrita estilizada do ato de rebobinar, voltar ao passado e reassistir.":"The name ReBoonBabe is a playful take on rewinding, going back in time and watching again.","— ato de rebobinar, rever, dar replay e reassistir.":"— to rewind, look back, replay and watch again.","— referência ao BoonBoem.":"— a reference to BoonBoem.","— conexão com o apelido da Aoom: “Babe”.":"— a link to Aoom’s nickname, “Babe”.","Então, ReBoonBabe é mais que um nome: é uma paráfrase do ato de guardar, cuidar e reviver momentos especiais e ordinários da nossa artista, do casal dela, dos negócios dela e do mascote delas!":"ReBoonBabe is more than a name: it captures the idea of keeping, caring for and reliving both special and everyday moments from our artist, her couple, her businesses and their mascot!",
      "LIVES · TRADUÇÕES · RESUMOS":"LIVES · TRANSLATIONS · SUMMARIES","Arquivo de lives":"Live archive","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"Links to Aoom’s livestreams will be added here, along with translations and a summary of each stream.","As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"Each livestream will have its own entry, with access to the recording, translated subtitles and a summary.",
      "EXPRESSÕES · REFERÊNCIAS · CONTEXTO":"EXPRESSIONS · REFERENCES · CONTEXT","Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"A guide to terms, names and references found in the archived content.",
      "IDIOMA TAILANDÊS · TRATAMENTO":"THAI LANGUAGE · FORM OF ADDRESS","Tratamento usado para se referir a alguém mais velho ou mais experiente, indicando, entre outros sentidos, idade relativa, proximidade e respeito. É comum aparecer antes do nome da pessoa, como em P’Aoom.":"A Thai form of address for someone older or more experienced. Depending on the relationship, it can convey relative age, familiarity and respect. It commonly appears before a person’s name, as in P’Aoom.",
      "No ambiente de trabalho, pode funcionar de maneira semelhante ao tratamento de":"In a workplace, it can work much like the term","para alguém mais antigo ou experiente na equipe. A escolha depende da relação, da diferença de idade ou experiência e do contexto.":"for a more senior or experienced colleague. The choice depends on the relationship, age or experience difference, and context.",
      "É um tratamento usado para se referir a uma pessoa mais nova ou menos experiente. Também pode aparecer antes do nome, como forma de chamá-la com proximidade e carinho, respeitando a diferença de idade ou posição entre as pessoas.":"A Thai form of address for someone younger or less experienced. It can also come before a name as a warm, familiar way to address someone while acknowledging differences in age or seniority.",
      "No ambiente de trabalho, pode indicar um colega mais novo ou com menos tempo de experiência — alguém em posição de":"At work, it may refer to a younger colleague or someone with less experience — someone in a","em relação a quem o chama de Phi. Não significa necessariamente falta de respeito ou menor importância: é uma forma de tratamento relacional, cujo tom depende da intimidade e do contexto.":"position relative to the person addressing them as Phi. It does not imply disrespect or lesser importance; its tone depends on familiarity and context.",
      "TERMOS DE FANDOM · BL/YOAI":"FANDOM TERMS · BL/YAoi","Significado:":"Meaning:","papel receptivo na dinâmica do casal.":"the receptive role in a couple’s dynamic.","Termo usado em fandoms e obras BL/yaoi para identificar quem assume o papel receptivo na dinâmica romântica ou sexual representada. Não define, por si só, a personalidade ou a identidade de gênero da pessoa ou personagem.":"In BL/yaoi fandom and stories, this term identifies the person taking the receptive role in the romantic or sexual dynamic portrayed. It does not, by itself, define a person’s or character’s personality or gender identity.","papel ativo na dinâmica do casal.":"the active role in a couple’s dynamic.","Termo usado em fandoms e obras BL/yaoi para identificar quem assume o papel ativo na dinâmica romântica ou sexual representada. Não define, por si só, a personalidade ou a identidade de gênero da pessoa ou personagem.":"In BL/yaoi fandom and stories, this term identifies the person taking the active role in the romantic or sexual dynamic portrayed. It does not, by itself, define a person’s or character’s personality or gender identity.",
      "FANDOM SOLO · AOOM/BABE":"SOLO FANDOM · AOOM/BABE","FANDOM DO CASAL · AOOM E MEENA":"COUPLE FANDOM · AOOM & MEENA","Tradução aproximada:":"Approximate translation:","Tradução:":"Translation:","Em tailandês,":"In Thai,","é uma forma de se referir a uma criança de família rica ou privilegiada, como “jovem senhorita” ou “jovem senhor”. Com":"is a way to refer to a child from a wealthy or privileged family, similar to “young lady” or “young gentleman”. Combined with","(ลูก, filho ou filha), a expressão ganha um tom afetuoso: “meus filhos mimados”, “meus pequenos especiais”. Quando Aoom usa esse termo para os fãs, transmite carinho e a ideia de que eles são preciosos e merecem ser tratados com mimo.":"(ลูก, child), the expression takes on an affectionate tone, like “my pampered little ones”. When Aoom uses it for fans, it conveys warmth and the idea that they are precious and deserve to be cherished.",
      "É uma forma carinhosa de se referir aos fãs. A imagem do ouriço funciona como um apelido afetuoso, transformando os integrantes do fandom em pequenos ouriços queridos. No contexto da Aoom, Lukmen é uma maneira doce de chamar aqueles que a acompanham e demonstram carinho por ela.":"An affectionate name for fans. The hedgehog imagery turns members of the fandom into beloved little hedgehogs. In Aoom’s context, Lukmen is a sweet way to address those who follow and support her.",
      "HISTÓRIA TAILANDESA · REFERÊNCIA DO FANDOM":"THAI HISTORY · FANDOM REFERENCE","A referência aos":"The reference to the","carrega um significado muito bonito para um fandom: representa coragem, união, resistência e lealdade diante de uma situação difícil.":"carries a meaningful message for a fandom: courage, unity, resilience and loyalty in the face of hardship.","Para explicar por que a Aoom usa esse termo para se referir aos":"To understand why Aoom uses this term for",", é importante conhecer primeiro o episódio histórico tailandês — e separar o que é fato histórico do que se tornou lenda popular.":", it helps to first understand the Thai historical episode and distinguish documented history from popular legend.","O significado para os Lukmen":"What it means for Lukmen","A comparação não está relacionada à guerra em si, mas ao simbolismo de permanecer unido, demonstrar coragem, proteger aquilo que se ama e continuar ao lado uns dos outros diante das dificuldades.":"The comparison is not about war itself. It is about staying united, showing courage, protecting what you love and standing by one another through difficult times.","Porque a força de um grupo não está apenas no tamanho de cada pessoa, mas na união de todos.":"A group’s strength is not measured by each person individually, but by what they can achieve together.",
      "Uma dica para entender o fandom tailandês":"A tip for understanding Thai fandom","Nem toda expressão é uma gíria de uso geral. Algumas nascem em redes sociais, outras são memes, abreviações, trocadilhos ou brincadeiras entre fãs. O contexto da conversa — e a forma como a palavra é escrita — faz toda a diferença.":"Not every expression is widely used slang. Some begin on social media; others are memes, abbreviations, wordplay or inside jokes among fans. The conversation and the way a word is written make all the difference.",
      "BRAZIL ARCHIVE":"BRAZIL ARCHIVE","Feito com carinho para preservar cada capítulo.":"Made with love to preserve every chapter.","Projeto independente, feito de fã para fãs. Não possuimos vínculo oficial com a Aoom Thaweeporn, sua equipe, empresas ou representantes profissionais.":"An independent fan-made project, created by fans for fans. We are not officially affiliated with Aoom Thaweeporn, her team, companies or professional representatives."
    },
    es: {
      "AGENDA · ENCONTROS · APARIÇÕES":"AGENDA · ENCUENTROS · APARICIONES","Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"Consulta la agenda de Aoom: compromisos, grabaciones, lanzamientos y encuentros.","AGENDA AOOM":"AGENDA DE AOOM","Mês":"Mes","Semana":"Semana","Lista":"Lista","Todos":"Todos","🌷 Aoom":"🌷 Aoom","🐈‍⬛ BoonBoem":"🐈‍⬛ BoonBoem","🌷🌻 MeenBabe":"🌷🌻 MeenBabe","COMPROMISSOS DO DIA":"EVENTOS DEL DÍA","Selecione uma data":"Selecciona una fecha","Os horários divulgados na Tailândia são apresentados também no horário de Brasília (BRT), quando informados. A diferença considerada é de 10 horas.":"Los horarios anunciados en Tailandia también se muestran en horario de Brasilia (BRT), cuando están disponibles. La diferencia es de 10 horas.",
      "Início":"Inicio","Trajetória":"Trayectoria","Trabalhos":"Trabajos","Projetos":"Proyectos","Agendas":"Agendas","Atualizações":"Novedades","Dicionário":"Diccionario","Idioma":"Idioma",
      "Um espaço dedicado à Aoom.":"Un espacio dedicado a Aoom.",
      "Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"Bienvenidos al archivo brasileño de Aoom: actriz, reina de belleza, CEO, cantante, bailarina y modelo. Este espacio fue creado con mucho cariño para presentar a la artista, reunir sus canales oficiales y celebrar cada nuevo capítulo de su trayectoria junto a sus fans y admiradores.",
      "Encontre Aoom nas redes sociais":"Encuentra a Aoom en las redes sociales","Acompanhe as publicações e novidades diretamente nos perfis da Aoom.":"Sigue las publicaciones y novedades directamente en las cuentas oficiales de Aoom.","Perfil da Aoom":"Perfil de Aoom",
      "CAPÍTULO UM":"CAPÍTULO UNO","Explore os capítulos da caminhada da Aoom na ordem que preferir.":"Explora las etapas del recorrido de Aoom en el orden que prefieras.","Visualizar trajetória":"Orden de la trayectoria","Crescente · mais antigo primeiro":"Ascendente · primero lo más antiguo","Decrescente · mais recente primeiro":"Descendente · primero lo más reciente","Os primeiros reconhecimentos":"Los primeros reconocimientos","Um capítulo importante desta trajetória":"Un capítulo importante de esta trayectoria","O ano das grandes coroas":"El año de las grandes coronas","Participação como Miss Grand Chiang Mai Star.":"Participación como Miss Grand Chiang Mai Star.","Vencedora.":"Ganadora.","Classificada entre as dez semifinalistas do Miss Universe Thailand 2020.":"Quedó entre las diez semifinalistas de Miss Universe Thailand 2020.","Formação acadêmica e The Lost Soul":"Formación académica y The Lost Soul","Graduação em Gestão de Recursos Humanos":"Licenciatura en Gestión de Recursos Humanos","diploma recebido em 2022.":"se graduó en 2022.","Um ano de títulos e reconhecimento":"Un año de títulos y reconocimientos","Trabalhos e empreendedorismo":"Trabajos y emprendimientos","Apresentadora da etapa final do programa.":"Presentadora de la etapa final del programa.","Apresentadora da cerimônia de premiação.":"Presentadora de la ceremonia de premios.","Ver trabalho completo ↗":"Ver trabajo completo ↗","Ver trabalhos ↗":"Ver trabajos ↗","Ver trabalho ↗":"Ver trabajo ↗","Deslize para percorrer os anos":"Desliza para recorrer los años","Use a barra horizontal ou selecione um ano para percorrer a trajetória. As fotografias flutuam dentro de cada época.":"Usa la barra horizontal o selecciona un año para recorrer la trayectoria. Las fotografías flotan dentro de cada etapa.",
      "TELA · PALCO · PROJETOS":"PANTALLA · ESCENARIO · PROYECTOS","Produções e participações reunidas em um só lugar.":"Producciones y participaciones reunidas en un solo lugar.","Buscar um trabalho...":"Buscar un trabajo...","Filtrar trabalhos":"Filtrar trabajos","Todos":"Todos","Séries":"Series","Outros":"Otros","Nenhum trabalho encontrado.":"No se encontraron trabajos.",
      "INICIATIVAS E CELEBRAÇÕES":"INICIATIVAS Y CELEBRACIONES","Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"Proyectos especiales para celebrar y documentar la trayectoria de Aoom.","Projetos da Aoom":"Proyectos de Aoom","Esta seção reunirá os projetos e iniciativas da própria Aoom. Novos registros serão adicionados aqui.":"Esta sección reunirá los proyectos e iniciativas de la propia Aoom. Aquí se añadirán nuevas entradas.",
      "ENCONTROS E APARIÇÕES":"ENCUENTROS Y APARICIONES","Participações, encontros com fãs, compromissos públicos e momentos especiais.":"Participaciones, encuentros con fans, compromisos públicos y momentos especiales.","Novos registros em breve":"Nuevas entradas próximamente","Esta seção será preenchida com datas, locais, materiais e links de referência de cada evento.":"Esta sección incluirá fechas, lugares, materiales y enlaces de referencia de cada evento.",
      "ACOMPANHE":"SÍGUELA","Publicações e novidades organizadas para facilitar a consulta.":"Publicaciones y novedades organizadas para que sea fácil consultarlas.","Publicações e stories públicos":"Publicaciones e historias públicas","Vídeos e tendências":"Videos y tendencias","Posts e comunicados":"Publicaciones y comunicados","Os perfis oficiais e os links específicos serão adicionados após conferência.":"Los perfiles oficiales y sus enlaces directos se añadirán después de verificarlos.",
      "REVER · REBOBINAR · REVIVER":"VOLVER A VER · REBOBINAR · REVIVIR","Um espaço para revisitar e preservar momentos da Aoom.":"Un espacio para volver a ver y conservar momentos de Aoom.","PROJETO DA BABE BRAZIL OFFICIAL":"PROYECTO DE BABE BRAZIL OFFICIAL","Projeto criado, moldado e administrado pela fanbase oficial brasileira Babe Brazil Official 🇧🇷":"Proyecto creado, desarrollado y administrado por la comunidad oficial brasileña Babe Brazil Official 🇧🇷","O ReBoonBabe foi batizado assim porque é a escrita estilizada do ato de rebobinar, voltar ao passado e reassistir.":"ReBoonBabe recibe ese nombre como una forma estilizada de hablar de rebobinar, volver al pasado y mirar de nuevo.","— ato de rebobinar, rever, dar replay e reassistir.":"— rebobinar, volver a mirar y reproducir de nuevo.","— referência ao BoonBoem.":"— referencia a BoonBoem.","— conexão com o apelido da Aoom: “Babe”.":"— conexión con el apodo de Aoom: “Babe”.","Então, ReBoonBabe é mais que um nome: é uma paráfrase do ato de guardar, cuidar e reviver momentos especiais e ordinários da nossa artista, do casal dela, dos negócios dela e do mascote delas!":"Así, ReBoonBabe es mucho más que un nombre: representa la idea de guardar, cuidar y revivir momentos especiales y cotidianos de nuestra artista, de su pareja, de sus negocios y de su mascota.",
      "LIVES · TRADUÇÕES · RESUMOS":"TRANSMISIONES EN VIVO · TRADUCCIONES · RESÚMENES","Arquivo de lives":"Archivo de transmisiones en vivo","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"Aquí añadiremos los enlaces a las transmisiones en vivo, junto con sus traducciones y un resumen del contenido.","As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"Cada transmisión tendrá su propia entrada, con acceso a la grabación, los subtítulos traducidos y su resumen.",
      "EXPRESSÕES · REFERÊNCIAS · CONTEXTO":"EXPRESIONES · REFERENCIAS · CONTEXTO","Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"Un espacio para explicar términos, nombres y referencias que aparecen en los contenidos archivados.",
      "IDIOMA TAILANDÊS · TRATAMENTO":"IDIOMA TAILANDÉS · TRATAMIENTO","Tratamento usado para se referir a alguém mais velho ou mais experiente, indicando, entre outros sentidos, idade relativa, proximidade e respeito. É comum aparecer antes do nome da pessoa, como em P’Aoom.":"Tratamiento tailandés para dirigirse a alguien de mayor edad o experiencia. Según la relación, puede transmitir cercanía y respeto. Suele colocarse antes del nombre, como en P’Aoom.",
      "No ambiente de trabalho, pode funcionar de maneira semelhante ao tratamento de":"En el entorno laboral, puede funcionar de forma parecida al término","para alguém mais antigo ou experiente na equipe. A escolha depende da relação, da diferença de idade ou experiência e do contexto.":"para una persona con más antigüedad o experiencia en el equipo. Su uso depende de la relación, la diferencia de edad o experiencia y el contexto.",
      "É um tratamento usado para se referir a uma pessoa mais nova ou menos experiente. Também pode aparecer antes do nome, como forma de chamá-la com proximidade e carinho, respeitando a diferença de idade ou posição entre as pessoas.":"Tratamiento para dirigirse a una persona más joven o con menos experiencia. También puede ir antes del nombre como una forma cercana y afectuosa de llamarla, teniendo en cuenta la diferencia de edad o posición.",
      "No ambiente de trabalho, pode indicar um colega mais novo ou com menos tempo de experiência — alguém em posição de":"En el trabajo, puede indicar a un compañero más joven o con menos experiencia, alguien en una posición de","em relação a quem o chama de Phi. Não significa necessariamente falta de respeito ou menor importância: é uma forma de tratamento relacional, cujo tom depende da intimidade e do contexto.":"respecto a quien le llama Phi. No implica necesariamente falta de respeto ni menor importancia: el tono depende de la cercanía y del contexto.",
      "TERMOS DE FANDOM · BL/YOAI":"TÉRMINOS DE FANDOM · BL/YAoi","Significado:":"Significado:","papel receptivo na dinâmica do casal.":"el papel receptivo en la dinámica de pareja.","Termo usado em fandoms e obras BL/yaoi para identificar quem assume o papel receptivo na dinâmica romântica ou sexual representada. Não define, por si só, a personalidade ou a identidade de gênero da pessoa ou personagem.":"Término usado en fandoms y obras BL/yaoi para identificar a quien asume el papel receptivo en la dinámica romántica o sexual representada. Por sí solo, no define la personalidad ni la identidad de género de una persona o personaje.","papel ativo na dinâmica do casal.":"el papel activo en la dinámica de pareja.","Termo usado em fandoms e obras BL/yaoi para identificar quem assume o papel ativo na dinâmica romântica ou sexual representada. Não define, por si só, a personalidade ou a identidade de gênero da pessoa ou personagem.":"Término usado en fandoms y obras BL/yaoi para identificar a quien asume el papel activo en la dinámica romántica o sexual representada. Por sí solo, no define la personalidad ni la identidad de género de una persona o personaje.",
      "FANDOM SOLO · AOOM/BABE":"FANDOM INDIVIDUAL · AOOM/BABE","FANDOM DO CASAL · AOOM E MEENA":"FANDOM DE LA PAREJA · AOOM Y MEENA","Tradução aproximada:":"Traducción aproximada:","Tradução:":"Traducción:","Em tailandês,":"En tailandés,","é uma forma de se referir a uma criança de família rica ou privilegiada, como “jovem senhorita” ou “jovem senhor”. Com":"es una forma de referirse a un niño o niña de una familia rica o privilegiada, como “joven señorita” o “joven señor”. Al combinarse con","(ลูก, filho ou filha), a expressão ganha um tom afetuoso: “meus filhos mimados”, “meus pequenos especiais”. Quando Aoom usa esse termo para os fãs, transmite carinho e a ideia de que eles são preciosos e merecem ser tratados com mimo.":"(ลูก, hijo o hija), la expresión adquiere un tono cariñoso: “mis pequeños consentidos”. Cuando Aoom usa este término para sus fans, transmite afecto y la idea de que son especiales y merecen todo el cariño.",
      "É uma forma carinhosa de se referir aos fãs. A imagem do ouriço funciona como um apelido afetuoso, transformando os integrantes do fandom em pequenos ouriços queridos. No contexto da Aoom, Lukmen é uma maneira doce de chamar aqueles que a acompanham e demonstram carinho por ela.":"Es una forma cariñosa de llamar a los fans. La imagen del erizo funciona como un apodo afectuoso que convierte a los integrantes del fandom en pequeños erizos queridos. En el contexto de Aoom, Lukmen es una manera dulce de llamar a quienes la siguen y le demuestran cariño.",
      "HISTÓRIA TAILANDESA · REFERÊNCIA DO FANDOM":"HISTORIA TAILANDESA · REFERENCIA DEL FANDOM","O significado para os Lukmen":"Lo que significa para Lukmen","A comparação não está relacionada à guerra em si, mas ao simbolismo de permanecer unido, demonstrar coragem, proteger aquilo que se ama e continuar ao lado uns dos outros diante das dificuldades.":"La comparación no se refiere a la guerra en sí, sino al simbolismo de mantenerse unidos, mostrar valentía, proteger lo que se ama y acompañarse en los momentos difíciles.","Porque a força de um grupo não está apenas no tamanho de cada pessoa, mas na união de todos.":"Porque la fuerza de un grupo no está en el tamaño de cada persona, sino en la unión de todos.",
      "Uma dica para entender o fandom tailandês":"Una clave para entender el fandom tailandés","Nem toda expressão é uma gíria de uso geral. Algumas nascem em redes sociais, outras são memes, abreviações, trocadilhos ou brincadeiras entre fãs. O contexto da conversa — e a forma como a palavra é escrita — faz toda a diferença.":"No todas las expresiones son modismos de uso general. Algunas nacen en redes sociales; otras son memes, abreviaturas, juegos de palabras o bromas entre fans. El contexto de la conversación y la forma en que se escribe cada palabra hacen toda la diferencia.",
      "BRAZIL ARCHIVE":"BRAZIL ARCHIVE","Feito com carinho para preservar cada capítulo.":"Hecho con cariño para preservar cada capítulo.","Projeto independente, feito de fã para fãs. Não possuimos vínculo oficial com a Aoom Thaweeporn, sua equipe, empresas ou representantes profissionais.":"Proyecto independiente, hecho por fans para fans. No tenemos ningún vínculo oficial con Aoom Thaweeporn, su equipo, sus empresas ni sus representantes profesionales."
    },
    th: {
      "AGENDA · ENCONTROS · APARIÇÕES":"กำหนดการ · การพบปะ · การปรากฏตัว","Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"ติดตามกำหนดการ งานถ่ายทำ วันปล่อยผลงาน และกิจกรรมต่าง ๆ ของอุ้ม","AGENDA AOOM":"กำหนดการของอุ้ม","Mês":"เดือน","Semana":"สัปดาห์","Lista":"รายการ","Todos":"ทั้งหมด","🌷 Aoom":"🌷 อุ้ม","🐈‍⬛ BoonBoem":"🐈‍⬛ บุญเบิ้ม","🌷🌻 MeenBabe":"🌷🌻 มีนเบบ","COMPROMISSOS DO DIA":"กำหนดการประจำวัน","Selecione uma data":"เลือกวันที่","Os horários divulgados na Tailândia são apresentados também no horário de Brasília (BRT), quando informados. A diferença considerada é de 10 horas.":"เวลาที่ประกาศเป็นเวลาประเทศไทยจะแสดงเวลาในบราซิเลีย (BRT) ด้วยเมื่อมีข้อมูล โดยเวลาต่างกัน 10 ชั่วโมง",
      "Início":"หน้าแรก","Trajetória":"เส้นทางของอุ้ม","Trabalhos":"ผลงาน","Projetos":"โปรเจกต์","Agendas":"กำหนดการ","Atualizações":"อัปเดต","Dicionário":"พจนานุกรม","Idioma":"ภาษา",
      "Um espaço dedicado à Aoom.":"พื้นที่ที่จัดทำขึ้นเพื่ออุ้มโดยเฉพาะ",
      "Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"ยินดีต้อนรับสู่คลังข้อมูลของอุ้มจากแฟนคลับชาวบราซิล อุ้มเป็นนักแสดง นางงาม CEO นักร้อง นักเต้น และนางแบบ พื้นที่เล็ก ๆ แห่งนี้จัดทำขึ้นด้วยความรัก เพื่อแนะนำอุ้ม รวบรวมช่องทาง ოფიციალური และร่วมบันทึกทุกช่วงเวลาบนเส้นทางของเธอไปพร้อมกับแฟน ๆ",
      "Encontre Aoom nas redes sociais":"ติดตามอุ้มได้ทางโซเชียลมีเดีย","Acompanhe as publicações e novidades diretamente nos perfis da Aoom.":"ติดตามโพสต์และข่าวสารล่าสุดได้จากบัญชีทางการของอุ้ม","Perfil da Aoom":"บัญชีของอุ้ม",
      "CAPÍTULO UM":"บทที่หนึ่ง","Explore os capítulos da caminhada da Aoom na ordem que preferir.":"เลือกชมเรื่องราวบนเส้นทางของอุ้มตามลำดับที่คุณต้องการ","Visualizar trajetória":"เลือกลำดับการแสดงผล","Crescente · mais antigo primeiro":"เก่าไปใหม่","Decrescente · mais recente primeiro":"ใหม่ไปเก่า","Os primeiros reconhecimentos":"จุดเริ่มต้นของการได้รับการยอมรับ","Um capítulo importante desta trajetória":"อีกหนึ่งช่วงเวลาสำคัญบนเส้นทางนี้","O ano das grandes coroas":"ปีแห่งมงกุฎและความสำเร็จ","Participação como Miss Grand Chiang Mai Star.":"เข้าประกวดในฐานะ Miss Grand Chiang Mai Star","Vencedora.":"ผู้ชนะ","Classificada entre as dez semifinalistas do Miss Universe Thailand 2020.":"ผ่านเข้ารอบ 10 คนสุดท้ายในการประกวด Miss Universe Thailand 2020","Formação acadêmica e The Lost Soul":"การศึกษาและผลงาน The Lost Soul","Graduação em Gestão de Recursos Humanos":"สำเร็จการศึกษาด้านการจัดการทรัพยากรมนุษย์","diploma recebido em 2022.":"สำเร็จการศึกษาในปี 2022","Um ano de títulos e reconhecimento":"ปีแห่งตำแหน่งและการยอมรับ","Trabalhos e empreendedorismo":"ผลงานและธุรกิจ","Apresentadora da etapa final do programa.":"รับหน้าที่พิธีกรในรอบสุดท้ายของรายการ","Apresentadora da cerimônia de premiação.":"รับหน้าที่พิธีกรในงานประกาศรางวัล","Ver trabalho completo ↗":"ดูผลงานเพิ่มเติม ↗","Ver trabalhos ↗":"ดูผลงาน ↗","Ver trabalho ↗":"ดูผลงาน ↗","Deslize para percorrer os anos":"เลื่อนเพื่อดูเรื่องราวในแต่ละปี","Use a barra horizontal ou selecione um ano para percorrer a trajetória. As fotografias flutuam dentro de cada época.":"ใช้แถบเลื่อนแนวนอนหรือเลือกปีที่ต้องการเพื่อชมเส้นทางของอุ้ม ภาพถ่ายจะปรากฏอยู่ในแต่ละช่วงเวลา",
      "TELA · PALCO · PROJETOS":"หน้าจอ · เวที · โปรเจกต์","Produções e participações reunidas em um só lugar.":"รวบรวมผลงานและการปรากฏตัวของอุ้มไว้ในที่เดียว","Buscar um trabalho...":"ค้นหาผลงาน...","Filtrar trabalhos":"กรองผลงาน","Todos":"ทั้งหมด","Séries":"ซีรีส์","Outros":"อื่น ๆ","Nenhum trabalho encontrado.":"ไม่พบผลงานที่ค้นหา",
      "INICIATIVAS E CELEBRAÇÕES":"กิจกรรมและการเฉลิมฉลอง","Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"โปรเจกต์พิเศษเพื่อร่วมฉลองและบันทึกเส้นทางของอุ้ม","Projetos da Aoom":"โปรเจกต์ของอุ้ม","Esta seção reunirá os projetos e iniciativas da própria Aoom. Novos registros serão adicionados aqui.":"ส่วนนี้จะรวบรวมโปรเจกต์และกิจกรรมต่าง ๆ ของอุ้ม และจะเพิ่มข้อมูลใหม่ในภายหลัง",
      "ENCONTROS E APARIÇÕES":"การพบปะและการปรากฏตัว","Participações, encontros com fãs, compromissos públicos e momentos especiais.":"การร่วมงาน กิจกรรมพบปะแฟนคลับ งานสาธารณะ และช่วงเวลาพิเศษ","Novos registros em breve":"พบกับข้อมูลใหม่เร็ว ๆ นี้","Esta seção será preenchida com datas, locais, materiais e links de referência de cada evento.":"ส่วนนี้จะรวบรวมวันที่ สถานที่ ภาพและสื่อ รวมถึงลิงก์อ้างอิงของแต่ละงาน",
      "ACOMPANHE":"ติดตามอัปเดต","Publicações e novidades organizadas para facilitar a consulta.":"รวบรวมโพสต์และข่าวสารไว้ให้ค้นหาได้สะดวก","Publicações e stories públicos":"โพสต์และสตอรี่สาธารณะ","Vídeos e tendências":"วิดีโอและเทรนด์ต่าง ๆ","Posts e comunicados":"โพสต์และประกาศ","Os perfis oficiais e os links específicos serão adicionados após conferência.":"จะเพิ่มบัญชีทางการและลิงก์โดยตรงหลังจากตรวจสอบเรียบร้อยแล้ว",
      "REVER · REBOBINAR · REVIVER":"ย้อนดู · กรอกลับ · รำลึกอีกครั้ง","Um espaço para revisitar e preservar momentos da Aoom.":"พื้นที่สำหรับย้อนชมและเก็บรักษาช่วงเวลาต่าง ๆ ของอุ้ม","PROJETO DA BABE BRAZIL OFFICIAL":"โปรเจกต์โดย BABE BRAZIL OFFICIAL","Projeto criado, moldado e administrado pela fanbase oficial brasileira Babe Brazil Official 🇧🇷":"โปรเจกต์ที่สร้างสรรค์ พัฒนา และดูแลโดยแฟนเบสทางการของบราซิล Babe Brazil Official 🇧🇷","O ReBoonBabe foi batizado assim porque é a escrita estilizada do ato de rebobinar, voltar ao passado e reassistir.":"ชื่อ ReBoonBabe เป็นการเล่นคำจากการกรอเทปย้อนกลับ ย้อนคืนสู่อดีต และกลับมารับชมอีกครั้ง","— ato de rebobinar, rever, dar replay e reassistir.":"— การกรอกลับ ย้อนดู เปิดเล่นซ้ำ และรับชมอีกครั้ง","— referência ao BoonBoem.":"— อ้างอิงถึง BoonBoem","— conexão com o apelido da Aoom: “Babe”.":"— เชื่อมโยงกับชื่อเล่นของอุ้มว่า “Babe”","Então, ReBoonBabe é mais que um nome: é uma paráfrase do ato de guardar, cuidar e reviver momentos especiais e ordinários da nossa artista, do casal dela, dos negócios dela e do mascote delas!":"ดังนั้น ReBoonBabe จึงเป็นมากกว่าชื่อโปรเจกต์ แต่สื่อถึงการเก็บรักษา ดูแล และย้อนกลับไปสัมผัสทั้งช่วงเวลาพิเศษและช่วงเวลาธรรมดา ๆ ของศิลปินของเรา คู่ของเธอ ธุรกิจของเธอ และมาสคอตของพวกเธอ",
      "LIVES · TRADUÇÕES · RESUMOS":"ไลฟ์ · คำแปล · สรุปเนื้อหา","Arquivo de lives":"คลังไลฟ์","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"จะเพิ่มลิงก์ไลฟ์พร้อมคำแปลและสรุปเนื้อหาไว้ที่นี่","As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"ไลฟ์แต่ละครั้งจะแยกเป็นรายการ พร้อมลิงก์รับชมย้อนหลัง ซับไตเติลแปลภาษา และสรุปเนื้อหา",
      "EXPRESSÕES · REFERÊNCIAS · CONTEXTO":"สำนวน · ข้อมูลอ้างอิง · บริบท","Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"พื้นที่อธิบายคำศัพท์ ชื่อเรียก และข้อมูลอ้างอิงที่พบในเนื้อหาที่เก็บรวบรวมไว้",
      "IDIOMA TAILANDÊS · TRATAMENTO":"ภาษาไทย · คำเรียก","TERMOS DE FANDOM · BL/YOAI":"คำศัพท์ในแฟนด้อม · BL/YAoi","FANDOM SOLO · AOOM/BABE":"แฟนด้อมเดี่ยว · AOOM/BABE","FANDOM DO CASAL · AOOM E MEENA":"แฟนด้อมคู่ · AOOM และ MEENA","Significado:":"ความหมาย:","Tradução aproximada:":"คำแปลโดยประมาณ:","Tradução:":"คำแปล:","HISTÓRIA TAILANDESA · REFERÊNCIA DO FANDOM":"ประวัติศาสตร์ไทย · ที่มาของคำเรียกในแฟนด้อม","O significado para os Lukmen":"ความหมายสำหรับ Lukmen","Uma dica para entender o fandom tailandês":"เกร็ดเล็ก ๆ ในการทำความเข้าใจแฟนด้อมไทย","Nem toda expressão é uma gíria de uso geral. Algumas nascem em redes sociais, outras são memes, abreviações, trocadilhos ou brincadeiras entre fãs. O contexto da conversa — e a forma como a palavra é escrita — faz toda a diferença.":"ไม่ใช่ทุกคำจะเป็นสแลงที่ใช้กันทั่วไป บางคำเกิดขึ้นบนโซเชียลมีเดีย บางคำเป็นมีม คำย่อ การเล่นคำ หรือมุกเฉพาะกลุ่มแฟนคลับ บริบทของบทสนทนาและวิธีเขียนคำนั้นมีความสำคัญมาก",
      "BRAZIL ARCHIVE":"BRAZIL ARCHIVE","Feito com carinho para preservar cada capítulo.":"จัดทำขึ้นด้วยความรัก เพื่อเก็บรักษาทุกช่วงเวลา","Projeto independente, feito de fã para fãs. Não possuimos vínculo oficial com a Aoom Thaweeporn, sua equipe, empresas ou representantes profissionais.":"โปรเจกต์อิสระที่แฟนคลับจัดทำขึ้นเพื่อแฟนคลับ เราไม่มีความเกี่ยวข้องอย่างเป็นทางการกับ Aoom Thaweeporn ทีมงาน บริษัท หรือผู้แทนทางวิชาชีพของเธอ"
    }
  };

  // Idiomas adicionais: japonês e mandarim (chinês simplificado).
  dictionaries.ja = {};
  dictionaries.zh = {};
  Object.assign(dictionaries.ja, {
    "Início":"ホーム","Trajetória":"歩み","Trabalhos":"出演作品","Projetos":"プロジェクト","Agenda":"スケジュール","Agendas":"スケジュール","Atualizações":"最新情報","ReBoonBabe":"ReBoonBabe","Armário da Moda":"ファッションアーカイブ","Estante da Fama":"栄誉の記録","Jogos":"ゲーム","Dicionário":"用語集","Idioma":"言語","Selecionar idioma":"言語を選択",
    "Um espaço dedicado à Aoom.":"Aoomのためのアーカイブ。","Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"女優、ミスコン受賞者、CEO、歌手、ダンサー、モデルとして活躍するAoomのブラジルファンアーカイブへようこそ。アーティストを紹介し、公式チャンネルをまとめ、ファンの皆さんとともに歩みの新たな瞬間を祝うために、心を込めて作られた場所です。",
    "Encontre Aoom nas redes sociais":"Aoomの公式SNS","Acompanhe as publicações e novidades diretamente nos perfis da Aoom.":"Aoomの公式アカウントで投稿や最新情報をチェックしてください。","Perfil da Aoom":"Aoomのプロフィール",
    "Explore os acontecimentos da caminhada da Aoom organizados por ano e mês.":"Aoomの歩みを年・月ごとに振り返りましょう。","Primeiros reconhecimentos":"初期の評価","Os primeiros títulos":"初めてのタイトル","Capas de revista":"雑誌の表紙","Reconhecimento especial":"特別な評価","Apresentações e empreendedorismo":"司会活動と起業",
    "Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"Aoomの歩みを祝い、記録するための特別なプロジェクト。","Explore os projetos por ano e conheça os registros de cada iniciativa.":"年ごとにプロジェクトを閲覧し、それぞれの活動記録をご覧ください。","Projeto do Fanclube Brasileiro":"ブラジルファンクラブのプロジェクト","Iniciativa de apoio ao projeto Unlimited Love.":"Unlimited Loveプロジェクトを応援する取り組み。","Registros do projeto":"プロジェクトの記録","Fotos, comprovantes e descrições da ação.":"写真、証明書、活動内容。","Projetos e celebrações":"プロジェクトとお祝い",
    "Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"Aoomの予定、撮影、リリース、イベント情報をチェックしましょう。","NAVEGAR POR ANO":"年別に見る","Visualizar agendas":"スケジュールを見る","COMPROMISSOS DO DIA":"この日の予定","Selecione uma data":"日付を選択",
    "Publicações e novidades organizadas para facilitar a consulta.":"投稿や最新情報を見やすく整理しています。","Publicações e stories públicos":"公開投稿とストーリーズ","Vídeos e tendências":"動画とトレンド","Posts e comunicados":"投稿とお知らせ",
    "Um espaço para revisitar e preservar momentos da Aoom.":"Aoomとの思い出を振り返り、大切に保存する場所。","Arquivo de lives":"ライブ配信アーカイブ","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"ライブ配信のリンク、翻訳、内容の要約をこちらに追加します。","As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"各ライブ配信には、アーカイブ動画、翻訳字幕、概要を掲載します。",
    "ESTILO · PRODUÇÕES · MEMÓRIAS":"スタイル · コーディネート · 思い出","Um espaço para reunir os looks da Aoom, registrar cada produção e guardar as referências de estilo.":"Aoomのファッションを集め、各コーディネートとスタイルの参考資料を記録する場所。","COLEÇÃO DE LOOKS":"ルックコレクション","Cada look conta uma história.":"それぞれのルックに物語がある。","Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"カテゴリー別にAoomのコーディネートを見て、それぞれの時期のファッションを楽しみましょう。",
    "Uma estante especial para reunir os prêmios e reconhecimentos conquistados pela Aoom ao longo de sua trajetória.":"Aoomが歩みの中で受け取った賞や評価を集めた特別なアーカイブ。","CADA CONQUISTA TEM SEU LUGAR":"すべての功績に、それぞれの場所を。","Uma coleção de momentos para celebrar.":"祝福したい瞬間のコレクション。","Prêmios, coroas, títulos e reconhecimentos que marcaram a trajetória da Aoom e do Ship.":"AoomとShipの歩みを彩った賞、王冠、タイトル、評価。",
    "UM CANTINHO PARA BRINCAR":"遊びの小さな部屋","Entre no quarto da diversão e escolha um jogo na prateleira.":"遊びの部屋に入って、棚からゲームを選びましょう。","Memória de Fã":"ファンメモリー","Encontre os pares":"同じ絵柄を見つけよう","Quebra-cabeça Babe":"Babeパズル","Monte a imagem":"絵を完成させよう","Cuide do BoonBoem":"BoonBoemのお世話","Seu mascote virtual":"あなたのバーチャルペット","Ajude Aoom no labirinto":"迷路でAoomを助けよう",
    "Toque em um jogo na prateleira para abrir. O quarto tem movimento suave e se adapta à tela do celular.":"棚のゲームをタップして開きましょう。部屋はなめらかに動き、スマートフォンの画面にも対応しています。","Escolha uma foto":"写真を選択","Ranking de jogadores":"プレイヤーランキング","Participar do ranking":"ランキングに参加","Melhores resultados":"ベストスコア","Dificuldade":"難易度","Movimentos":"手数","Tempo":"時間","Escolher outra foto":"別の写真を選ぶ","Quebra-cabeça concluído!":"パズル完成！",
    "Meu BoonBoem":"わたしのBoonBoem","Aventura do BoonBoem":"BoonBoemの冒険","Oi! Vamos brincar? ♡":"こんにちは！一緒に遊ぼう ♡","BoonBoem está feliz!":"BoonBoemはうれしい！","Cuide dele e acompanhe sua rotina.":"お世話をして毎日の様子を見守りましょう。","🎾 Brincar":"🎾 遊ぶ","♡ Fazer carinho":"♡ なでる","BoonBoem está esperando por você!":"BoonBoemが待っています！",
    "Explore o jardim com BoonBoem! Encontre os 12 itens escondidos — tulipas, girassóis e estrelas. Use as setas na tela ou as teclas direcionais do teclado.":"BoonBoemと庭を探検しよう！チューリップ、ひまわり、星など、隠された12個のアイテムを見つけてね。画面上の矢印かキーボードの方向キーを使ってください。","Passos":"歩数","Itens":"アイテム","Colete os itens do jardim!":"庭のアイテムを集めよう！","Começar nova aventura":"新しい冒険を始める",
    "Encontre todos os pares com as imagens que você adicionou ao arquivo.":"アーカイブに追加された画像で、すべてのペアを見つけましょう。","Registrar apelido":"ニックネームを登録","Pares":"ペア","Jogadas":"手数","Você encontrou todos os pares!":"すべてのペアを見つけました！","Jogar novamente":"もう一度遊ぶ","Escolha seu jogo":"ゲームを選ぶ","Prepare-se para se divertir!":"楽しむ準備をしよう！","Modo visitante":"ゲストモード","Nome de usuário":"ユーザー名","Pontos":"ポイント","Nível":"レベル","Vidas":"ライフ","Começar partida":"ゲーム開始","Pausar":"一時停止","Recomeçar":"やり直す",
    "Deslize o dedo pelo labirinto para mover a Aoom.":"指で迷路をスワイプしてAoomを動かしましょう。","Skins da Aoom":"Aoomのスキン","Uma nova skin é desbloqueada a cada 2 níveis concluídos.":"2レベルクリアするごとに新しいスキンが解放されます。","Poderes":"パワーアップ","Ranking global":"世界ランキング",
    "Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"アーカイブ内に登場する言葉、名前、参考情報を解説するページ。","Significado:":"意味：","Tradução aproximada:":"おおよその訳：","Tradução:":"訳：","Fechar":"閉じる","Foto anterior":"前の写真","Próxima foto":"次の写真","Feito com carinho para preservar cada capítulo.":"一つひとつの章を大切に残すため、心を込めて。","Todos os looks":"すべてのルック","O catálogo está sendo preparado.":"カタログを準備中です。","Os looks serão adicionados e organizados aqui em ordem cronológica.":"ルックは追加後、時系列順に整理されます。","Eventos":"イベント","Casual":"カジュアル","Airport":"空港ファッション","Brand Events":"ブランドイベント","Accessories":"アクセサリー","Brand Directory":"ブランド一覧"
  });
  Object.assign(dictionaries.zh, {
    "Início":"首页","Trajetória":"成长历程","Trabalhos":"演艺作品","Projetos":"项目","Agenda":"日程","Agendas":"日程","Atualizações":"动态","ReBoonBabe":"ReBoonBabe","Armário da Moda":"时尚衣橱","Estante da Fama":"荣誉殿堂","Jogos":"游戏","Dicionário":"词汇表","Idioma":"语言","Selecionar idioma":"选择语言",
    "Um espaço dedicado à Aoom.":"一个专属于Aoom的档案空间。","Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"欢迎来到Aoom的巴西粉丝档案馆。Aoom是一位演员、选美佳丽、CEO、歌手、舞者和模特。这个空间用心打造，旨在介绍这位艺人、汇集她的官方平台，并与粉丝和支持者一起记录和庆祝她旅程中的每一个新时刻。",
    "Encontre Aoom nas redes sociais":"在社交媒体上关注Aoom","Acompanhe as publicações e novidades diretamente nos perfis da Aoom.":"通过Aoom的官方账号关注她的最新动态和发布内容。","Perfil da Aoom":"Aoom的个人主页",
    "Explore os acontecimentos da caminhada da Aoom organizados por ano e mês.":"按年份和月份回顾Aoom的成长历程。","Primeiros reconhecimentos":"早期认可","Os primeiros títulos":"最初的头衔","Capas de revista":"杂志封面","Reconhecimento especial":"特别荣誉","Apresentações e empreendedorismo":"主持活动与创业",
    "Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"为庆祝和记录Aoom的成长历程而准备的特别项目。","Explore os projetos por ano e conheça os registros de cada iniciativa.":"按年份浏览项目，了解每项活动的记录。","Projeto do Fanclube Brasileiro":"巴西粉丝俱乐部项目","Iniciativa de apoio ao projeto Unlimited Love.":"支持Unlimited Love项目的活动。","Registros do projeto":"项目记录","Fotos, comprovantes e descrições da ação.":"活动照片、凭证和介绍。","Projetos e celebrações":"项目与庆祝活动",
    "Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"关注Aoom的行程、拍摄、作品发布和见面活动。","NAVEGAR POR ANO":"按年份浏览","Visualizar agendas":"查看日程","COMPROMISSOS DO DIA":"当日活动","Selecione uma data":"选择日期",
    "Publicações e novidades organizadas para facilitar a consulta.":"整理发布内容和最新消息，方便查阅。","Publicações e stories públicos":"公开帖子和限时动态","Vídeos e tendências":"视频与热门趋势","Posts e comunicados":"帖子与公告",
    "Um espaço para revisitar e preservar momentos da Aoom.":"一个回顾并珍藏Aoom精彩时刻的空间。","Arquivo de lives":"直播存档","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"这里将添加直播链接、翻译内容和直播摘要。","As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"每场直播都会单独整理，并提供回放、翻译字幕和内容摘要。",
    "ESTILO · PRODUÇÕES · MEMÓRIAS":"风格 · 造型 · 回忆","Um espaço para reunir os looks da Aoom, registrar cada produção e guardar as referências de estilo.":"收集Aoom的造型，记录每一套穿搭，并保存时尚风格参考。","COLEÇÃO DE LOOKS":"造型合集","Cada look conta uma história.":"每一套造型都有自己的故事。","Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"按类别浏览Aoom的造型，探索每个时期的时尚灵感。",
    "Uma estante especial para reunir os prêmios e reconhecimentos conquistados pela Aoom ao longo de sua trajetória.":"特别整理Aoom一路走来获得的奖项与荣誉。","CADA CONQUISTA TEM SEU LUGAR":"每一份成就都有自己的位置","Uma coleção de momentos para celebrar.":"值得庆祝的时刻合集。","Prêmios, coroas, títulos e reconhecimentos que marcaram a trajetória da Aoom e do Ship.":"记录Aoom与Ship成长历程中的奖项、桂冠、头衔和荣誉。",
    "UM CANTINHO PARA BRINCAR":"欢乐小游戏角","Entre no quarto da diversão e escolha um jogo na prateleira.":"进入游戏小天地，从架子上选择一个游戏。","Memória de Fã":"粉丝记忆配对","Encontre os pares":"找出相同图案","Quebra-cabeça Babe":"Babe拼图","Monte a imagem":"拼出完整图片","Cuide do BoonBoem":"照顾BoonBoem","Seu mascote virtual":"你的虚拟宠物","Ajude Aoom no labirinto":"帮助Aoom走出迷宫",
    "Toque em um jogo na prateleira para abrir. O quarto tem movimento suave e se adapta à tela do celular.":"点击架子上的游戏即可开始。房间动画流畅，并适配手机屏幕。","Escolha uma foto":"选择照片","Ranking de jogadores":"玩家排行榜","Participar do ranking":"加入排行榜","Melhores resultados":"最佳成绩","Dificuldade":"难度","Movimentos":"步数","Tempo":"时间","Escolher outra foto":"选择另一张照片","Quebra-cabeça concluído!":"拼图完成！",
    "Meu BoonBoem":"我的BoonBoem","Aventura do BoonBoem":"BoonBoem大冒险","Oi! Vamos brincar? ♡":"你好！一起玩吧 ♡","BoonBoem está feliz!":"BoonBoem很开心！","Cuide dele e acompanhe sua rotina.":"照顾它，陪伴它的日常生活。","🎾 Brincar":"🎾 玩耍","♡ Fazer carinho":"♡ 抚摸","BoonBoem está esperando por você!":"BoonBoem正在等你！",
    "Explore o jardim com BoonBoem! Encontre os 12 itens escondidos — tulipas, girassóis e estrelas. Use as setas na tela ou as teclas direcionais do teclado.":"和BoonBoem一起探索花园！找出隐藏的12件物品——郁金香、向日葵和星星。使用屏幕上的方向键或键盘方向键移动。","Passos":"步数","Itens":"物品","Colete os itens do jardim!":"收集花园里的物品！","Começar nova aventura":"开始新的冒险",
    "Encontre todos os pares com as imagens que você adicionou ao arquivo.":"使用添加到档案中的图片，找出所有配对。","Registrar apelido":"登记昵称","Pares":"配对数","Jogadas":"步数","Você encontrou todos os pares!":"你找到了所有配对！","Jogar novamente":"再玩一次","Escolha seu jogo":"选择游戏","Prepare-se para se divertir!":"准备好享受乐趣吧！","Modo visitante":"访客模式","Nome de usuário":"用户名","Pontos":"分数","Nível":"等级","Vidas":"生命值","Começar partida":"开始游戏","Pausar":"暂停","Recomeçar":"重新开始",
    "Deslize o dedo pelo labirinto para mover a Aoom.":"在迷宫中滑动手指来移动Aoom。","Skins da Aoom":"Aoom角色外观","Uma nova skin é desbloqueada a cada 2 níveis concluídos.":"每完成2个关卡即可解锁一个新外观。","Poderes":"特殊能力","Ranking global":"全球排行榜",
    "Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"解释档案内容中出现的词语、名称和相关背景。","Significado:":"含义：","Tradução aproximada:":"大意：","Tradução:":"翻译：","Fechar":"关闭","Foto anterior":"上一张照片","Próxima foto":"下一张照片","Feito com carinho para preservar cada capítulo.":"用心保存每一个篇章。","Todos os looks":"所有造型","O catálogo está sendo preparado.":"造型目录正在整理中。","Os looks serão adicionados e organizados aqui em ordem cronológica.":"造型将陆续添加，并按时间顺序整理。","Eventos":"活动","Casual":"休闲","Airport":"机场造型","Brand Events":"品牌活动","Accessories":"配饰","Brand Directory":"品牌目录"
  });

  // Complete a navegação e os controles que não estavam no dicionário inicial.
  Object.assign(dictionaries.en, {
    "All Looks":"All Looks","Events":"Events","Casual":"Casual","Airport":"Airport","Brand Events":"Brand Events","Accessories":"Accessories","Brand Directory":"Brand Directory",
    "Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"Explore Aoom's looks by category and discover the fashion references behind each moment.",
    "Todos os looks":"All looks","O catálogo está sendo preparado.":"The catalog is being prepared.","Os looks serão adicionados e organizados aqui em ordem cronológica.":"Looks will be added and organized here in chronological order."
  });
  Object.assign(dictionaries.en, {
    "Agenda":"Schedule","Armário da Moda":"Fashion Closet","Estante da Fama":"Hall of Fame","Jogos":"Games",
    "Navegação principal":"Main navigation","Selecionar idioma":"Select language","Abrir menu":"Open menu",
    "Ordem de exibição da trajetória":"Journey display order","Navegar pelos anos da trajetória":"Browse the journey by year",
    "Fotos deste acontecimento":"Photos from this event","Fotografias desta etapa":"Photos from this chapter",
    "Nenhum termo encontrado.":"No terms found.","Nenhum trabalho encontrado.":"No projects found.",
    "Fechar":"Close","Foto anterior":"Previous photo","Próxima foto":"Next photo","Visualizador de fotos":"Photo viewer",
    "Reconhecimento da Kazz Magazine.":"Recognition by Kazz Magazine.",
    "Reconhecimento da Howe Awards.":"Recognition by the HOWE Awards.",
    "Reconhecimento da Sanook.":"Recognition by Sanook.",
    "Fevereiro de 2024":"February 2024","3ª colocada no Miss Grand Thailand.":"3rd place at Miss Grand Thailand.",
    "5ª colocada (5th runner-up).":"5th runner-up.","Título de 2017.":"2017 title.",
    "3ª colocada (3rd runner-up) e vencedora do prêmio Best National Costume, representando a Tailândia.":"3rd runner-up and winner of the Best National Costume award, representing Thailand."
  });

  Object.assign(dictionaries.es, {
    "All Looks":"Todos los looks","Events":"Eventos","Casual":"Casual","Airport":"Aeropuerto","Brand Events":"Eventos de marcas","Accessories":"Accesorios","Brand Directory":"Directorio de marcas",
    "Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"Explora los looks de Aoom por categoría y descubre las referencias de moda de cada momento.",
    "Todos os looks":"Todos los looks","O catálogo está sendo preparado.":"El catálogo está en preparación.","Os looks serão adicionados e organizados aqui em ordem cronológica.":"Los looks se añadirán y organizarán aquí en orden cronológico."
  });
  Object.assign(dictionaries.es, {
    "Agenda":"Agenda","Armário da Moda":"Armario de moda","Estante da Fama":"Galería de reconocimientos","Jogos":"Juegos",
    "Navegação principal":"Navegación principal","Selecionar idioma":"Seleccionar idioma","Abrir menu":"Abrir menú",
    "Ordem de exibição da trajetória":"Orden de la trayectoria","Navegar pelos anos da trajetória":"Explorar la trayectoria por año",
    "Fotos deste acontecimento":"Fotos de este acontecimiento","Fotografias desta etapa":"Fotografías de esta etapa",
    "Nenhum termo encontrado.":"No se encontraron términos.","Nenhum trabalho encontrado.":"No se encontraron trabajos.",
    "Fechar":"Cerrar","Foto anterior":"Foto anterior","Próxima foto":"Siguiente foto","Visualizador de fotos":"Visor de fotos",
    "Reconhecimento da Kazz Magazine.":"Reconocimiento de Kazz Magazine.",
    "Reconhecimento da Howe Awards.":"Reconocimiento de los HOWE Awards.",
    "Reconhecimento da Sanook.":"Reconocimiento de Sanook.",
    "Fevereiro de 2024":"Febrero de 2024","3ª colocada no Miss Grand Thailand.":"Tercer puesto en Miss Grand Thailand.",
    "5ª colocada (5th runner-up).":"Quinto puesto (5th runner-up).","Título de 2017.":"Título de 2017.",
    "3ª colocada (3rd runner-up) e vencedora do prêmio Best National Costume, representando a Tailândia.":"Tercer puesto (3rd runner-up) y ganadora del premio Best National Costume, representando a Tailandia.",
    "Feito com carinho para preservar cada capítulo.":"Hecho con cariño para preservar cada capítulo.",
    "Projeto independente, feito de fã para fãs. Não possuimos vínculo oficial com a Aoom Thaweeporn, sua equipe, empresas ou representantes profissionais.":"Proyecto independiente, creado por fans para fans. No tenemos vínculo oficial con Aoom Thaweeporn, su equipo, empresas ni representantes profesionales."
  });


  /* Cobertura complementar: textos das seções, projetos, jogos e conteúdos dinâmicos. */
  Object.assign(dictionaries.en, {
    "Um espaço dedicado à Aoom.":"A space dedicated to Aoom.",
    "Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"Welcome to Aoom’s Brazilian archive — actress, beauty queen, CEO, singer, dancer and model. This space was created with care to introduce the artist, gather her official channels and celebrate every new chapter of her journey with fans and admirers.",
    "Explore os acontecimentos da caminhada da Aoom organizados por ano e mês.":"Explore Aoom’s journey, with milestones organised by year and month.",
    "Primeiros reconhecimentos":"Early recognition","Os primeiros títulos":"Early titles","Miss Grand Thailand":"Miss Grand Thailand","Miss United Continents":"Miss United Continents",
    "Reconhecimento como “Estrela da Administração” da Universidade Suan Sunandha Rajabhat.":"Recognised as the “Administration Star” of Suan Sunandha Rajabhat University.",
    "Série tailandesa · 32 episódios":"Thai series · 32 episodes","Série tailandesa · 17 episódios · Resort staff · participação especial (Guest Role).":"Thai series · 17 episodes · Resort staff · guest role.",
    "Série tailandesa · 3 episódios · Im · papel principal (Main Role).":"Thai series · 3 episodes · Im · main role.",
    "Série tailandesa · 10 episódios · Ryu · participação especial (Guest Role).":"Thai series · 10 episodes · Ryu · guest role.",
    "Faculdade de Ciências da Gestão da Universidade Rajabhat Suan Sunandha · diploma recebido em 2022.":"College of Management Sciences, Suan Sunandha Rajabhat University · degree awarded in 2022.",
    "Vencedora.":"Winner.","Capas de revista":"Magazine covers","Ensaio editorial para a Kazz Magazine.":"Editorial photoshoot for Kazz Magazine.",
    "Ensaio editorial de Meena e Aoom para a Kazz Magazine.":"Editorial photoshoot of Meena and Aoom for Kazz Magazine.",
    "Ensaio editorial de Meena e Aoom para a Rizz Magazine.":"Editorial photoshoot of Meena and Aoom for Rizz Magazine.",
    "Reconhecimento especial":"Special recognition","Apresentações e empreendedorismo":"Hosting and entrepreneurship",
    "Lançamento da primeira empresa da Aoom, dedicada à criação e venda de roupas próprias.":"Launch of Aoom’s first company, focused on creating and selling her own clothing.",
    "Lançamento da segunda empresa da Aoom, em sociedade com Meena Rina, dedicada à maquiagem e à beleza.":"Launch of Aoom’s second company, co-founded with Meena Rina and focused on makeup and beauty.",
    "Terceira empresa da Aoom, em parceria com sua família, em Phetchaburi, Tailândia. Espaço de camping com opções para passar o dia ou se hospedar e viver experiências em meio à natureza.":"Aoom’s third business, established with her family in Phetchaburi, Thailand. A campsite offering day visits and overnight stays surrounded by nature.",
    "Quarta empresa da Aoom, em sociedade com a amiga Moohtong. Promove pop-ups mensais, geralmente no fim do mês, com diversos snacks e bebidas à base de matcha.":"Aoom’s fourth business, co-founded with her friend Moohtong. It hosts monthly pop-ups, usually towards the end of each month, offering matcha-based drinks and snacks.",
    "Lançamento do videoclipe oficial.":"Official music video release.","Série MeenBabe.":"MeenBabe series.",
    "Deslize para percorrer os meses":"Swipe to explore the months","Use a barra horizontal ou selecione um ano para percorrer os meses da trajetória. As fotografias flutuam dentro de cada época.":"Use the horizontal bar or select a year to explore the months of Aoom’s journey. Photos float within each period.",
    "Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"Special projects created to celebrate and document Aoom’s journey.",
    "Explore os projetos por ano e conheça os registros de cada iniciativa.":"Explore projects by year and discover the records of each initiative.",
    "Projeto do Fanclube Brasileiro":"Brazilian fan club project","Iniciativa de apoio ao projeto Unlimited Love.":"A support initiative for the Unlimited Love project.",
    "Registros do projeto":"Project records","Fotos, comprovantes e descrições da ação.":"Photos, receipts and descriptions of the initiative.",
    "Fotos de Unlimited Love":"Unlimited Love photos","Comprovantes do projeto":"Project receipts","Comprovante 1":"Receipt 1","Comprovante 2":"Receipt 2","Comprovante 3":"Receipt 3",
    "Projetos e celebrações":"Projects and celebrations","Projeto do Fanclube Thai.":"Thai fan club project.","Deslize para percorrer os anos":"Swipe to explore the years",
    "AGENDA · ENCONTROS · APARIÇÕES":"SCHEDULE · MEETINGS · APPEARANCES","Agendas":"Schedules",
    "Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"Follow Aoom’s engagements, filming, releases and meet-ups.",
    "NAVEGAR POR ANO":"BROWSE BY YEAR","Visualizar agendas":"View schedules","AGENDA AOOM":"AOOM SCHEDULE",
    "COMPROMISSOS DO DIA":"EVENTS ON THIS DAY","Selecione uma data":"Select a date",
    "Adicione compromissos individualmente ou baixe a agenda completa. Para sincronizar, assine a agenda no aplicativo de calendário; as atualizações são recebidas conforme a frequência de atualização do próprio aplicativo. Horários informados seguem o fuso da Tailândia (UTC+7); compromissos sem horário são tratados como eventos de dia inteiro.":"Add events individually or download the full calendar. To sync, subscribe to the calendar in your calendar app; updates arrive according to that app’s refresh schedule. Listed times follow Thailand time (UTC+7); events without a time are treated as all-day events.",
    "ACOMPANHE":"FOLLOW ALONG","Atualizações":"Updates","Publicações e novidades organizadas para facilitar a consulta.":"Posts and updates organised for easy browsing.",
    "Publicações e stories públicos":"Public posts and stories","Vídeos e tendências":"Videos and trends","Posts e comunicados":"Posts and announcements",
    "Os perfis oficiais e os links específicos serão adicionados após conferência.":"Official profiles and direct links will be added after verification.",
    "REVER · REBOBINAR · REVIVER":"REWATCH · REWIND · RELIVE","Um espaço para revisitar e preservar momentos da Aoom.":"A space to revisit and preserve moments with Aoom.",
    "PROJETO DA BABE BRAZIL OFFICIAL":"A BABE BRAZIL OFFICIAL PROJECT",
    "Projeto criado, moldado e administrado pela fanbase oficial brasileira Babe Brazil Official 🇧🇷":"A project created, shaped and managed by Brazil’s official fanbase, Babe Brazil Official 🇧🇷",
    "O ReBoonBabe foi batizado assim porque é a escrita estilizada do ato de rebobinar, voltar ao passado e reassistir.":"ReBoonBabe is a stylised play on rewinding, going back in time and watching again.",
    "— ato de rebobinar, rever, dar replay e reassistir.":"— the act of rewinding, looking back, replaying and watching again.",
    "— referência ao BoonBoem.":"— a reference to BoonBoem.","— conexão com o apelido da Aoom: “Babe”.":"— a connection to Aoom’s nickname, “Babe”.",
    "LIVES · TRADUÇÕES · RESUMOS":"LIVESTREAMS · TRANSLATIONS · SUMMARIES","Arquivo de lives":"Livestream archive",
    "Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"Links to livestreams will be added here, along with translations and a summary of each stream.",
    "Novos registros em breve":"New entries coming soon","As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"Each livestream will have its own entry, with access to the recording, translated subtitles and a summary.",
    "ESTILO · PRODUÇÕES · MEMÓRIAS":"STYLE · OUTFITS · MEMORIES","Um espaço para reunir os looks da Aoom, registrar cada produção e guardar as referências de estilo.":"A space to collect Aoom’s looks, document each outfit and preserve style references.",
    "ALL LOOKS":"ALL LOOKS","O catálogo está sendo preparado.":"The catalogue is being prepared.","Os looks serão adicionados e organizados aqui em ordem cronológica.":"Looks will be added and organised here in chronological order.",
    "COLEÇÃO DE LOOKS":"LOOK COLLECTION","Cada look conta uma história.":"Every look tells a story.","Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"Explore Aoom’s outfits by category and discover the fashion references behind each moment.",
    "CONQUISTAS · RECONHECIMENTOS · PRÊMIOS":"ACHIEVEMENTS · RECOGNITION · AWARDS",
    "Uma estante especial para reunir os prêmios e reconhecimentos conquistados pela Aoom ao longo de sua trajetória.":"A special collection of the awards and recognition Aoom has received throughout her journey.",
    "CADA CONQUISTA TEM SEU LUGAR":"EVERY ACHIEVEMENT HAS ITS PLACE","Uma coleção de momentos para celebrar.":"A collection of moments worth celebrating.",
    "Prêmios, coroas, títulos e reconhecimentos que marcaram a trajetória da Aoom e do Ship.":"Awards, crowns, titles and recognition that have marked Aoom’s and the Ship’s journey.",
    "Carregando as conquistas...":"Loading achievements...",
    "UM CANTINHO PARA BRINCAR":"A LITTLE PLAY CORNER","Babe Playroom":"Babe Playroom","Entre no quarto da diversão e escolha um jogo na prateleira.":"Enter the playroom and choose a game from the shelf.",
    "Memória de Fã":"Fan Memory","Encontre os pares":"Match the pairs","Quebra-cabeça Babe":"Babe Puzzle","Monte a imagem":"Complete the picture",
    "Cuide do BoonBoem":"Take care of BoonBoem","Seu mascote virtual":"Your virtual pet","Ajude Aoom no labirinto":"Help Aoom through the maze",
    "Vamos brincar?":"Shall we play?","Toque em um jogo na prateleira para abrir. O quarto tem movimento suave e se adapta à tela do celular.":"Tap a game on the shelf to open it. The room moves gently and adapts to your phone screen.",
    "Escolha uma foto e a dificuldade. Monte a imagem peça por peça e entre no ranking.":"Choose a photo and difficulty. Assemble the picture piece by piece and join the leaderboard.",
    "Escolha uma foto":"Choose a photo","Ranking de jogadores":"Player leaderboard","Participar do ranking":"Join the leaderboard",
    "Melhores resultados":"Best results","Dificuldade":"Difficulty","Fácil · 3×3":"Easy · 3×3","Movimentos":"Moves","Tempo":"Time",
    "Escolher outra foto":"Choose another photo","Quebra-cabeça concluído!":"Puzzle completed!",
    "Meu BoonBoem":"My BoonBoem","Aventura do BoonBoem":"BoonBoem’s adventure","SALA DE BRINCAR":"PLAYROOM",
    "Oi! Vamos brincar? ♡":"Hi! Shall we play? ♡","BoonBoem está feliz!":"BoonBoem is happy!","Cuide dele e acompanhe sua rotina.":"Take care of him and follow his daily routine.",
    "🎾 Brincar":"🎾 Play","♡ Fazer carinho":"♡ Give affection","BoonBoem está esperando por você!":"BoonBoem is waiting for you!",
    "Explore o jardim com BoonBoem! Encontre os 12 itens escondidos — tulipas, girassóis e estrelas. Use as setas na tela ou as teclas direcionais do teclado.":"Explore the garden with BoonBoem! Find the 12 hidden items — tulips, sunflowers and stars. Use the on-screen arrows or your keyboard arrow keys.",
    "Passos":"Steps","Itens":"Items","Colete os itens do jardim!":"Collect the garden items!","Começar nova aventura":"Start a new adventure",
    "Encontre todos os pares com as imagens que você adicionou ao arquivo.":"Find all the pairs using the images added to the archive.",
    "Entre no ranking":"Join the leaderboard","Você pode jogar sem cadastro. Para participar do ranking, escolha um apelido.":"You can play without registering. To join the leaderboard, choose a nickname.",
    "Registrar apelido":"Register nickname","Pares":"Pairs","Jogadas":"Moves","Você encontrou todos os pares!":"You found all the pairs!","Jogar novamente":"Play again",
    "Escolha seu jogo":"Choose your game","Prepare-se para se divertir!":"Get ready to have fun!","Modo visitante":"Guest mode","Nome de usuário":"Username",
    "Você pode jogar sem informar um nome.":"You can play without entering a name.","Pontos":"Score","Nível":"Level","Vidas":"Lives","Começar partida":"Start game","Pausar":"Pause","Recomeçar":"Restart",
    "Deslize o dedo pelo labirinto para mover a Aoom.":"Swipe to move Aoom through the maze.","Skins da Aoom":"Aoom skins","Uma nova skin é desbloqueada a cada 2 níveis concluídos.":"A new skin is unlocked every 2 completed levels.",
    "Poderes":"Power-ups","Ranking global":"Global leaderboard","Escolha sua skin e comece a jogar.":"Choose your skin and start playing.",
    "EXPRESSÕES · REFERÊNCIAS · CONTEXTO":"EXPRESSIONS · REFERENCES · CONTEXT",
    "Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"A space to explain terms, names and references found in archived content.",
    "IDIOMA TAILANDÊS · TRATAMENTO":"THAI LANGUAGE · FORMS OF ADDRESS","TERMOS DE FANDOM · BL/YOAI":"FANDOM TERMS · BL/YOAI",
    "FANDOM SOLO · AOOM/BABE":"SOLO FANDOM · AOOM/BABE","FANDOM DO CASAL · AOOM E MEENA":"COUPLE FANDOM · AOOM & MEENA",
    "GÍRIA DE INTERNET · MEME":"INTERNET SLANG · MEME","GÍRIA TAILANDESA · USO CONTEXTUAL":"THAI SLANG · CONTEXTUAL USE",
    "TRATAMENTO BRINCALHÃO · EXPRESSÃO DE FANDOM":"PLAYFUL FORM OF ADDRESS · FANDOM EXPRESSION",
    "HISTÓRIA TAILANDESA · REFERÊNCIA DO FANDOM":"THAI HISTORY · FANDOM REFERENCE",
    "Significado:":"Meaning:","Tradução aproximada:":"Approximate translation:","Tradução:":"Translation:",
    "Nenhum termo encontrado.":"No terms found.","Não foi possível carregar as imagens da Estante da Fama.":"Could not load the Hall of Fame images.",
    "As imagens ainda não foram encontradas na pasta da Estante da Fama.":"The images have not yet been found in the Hall of Fame folder.",
    "Não foi possível carregar as conquistas agora. Tente novamente mais tarde.":"Achievements could not be loaded right now. Please try again later.",
    "Foto ampliada":"Enlarged photo","Fechar":"Close","Foto anterior":"Previous photo","Próxima foto":"Next photo",
    "Feito com carinho para preservar cada capítulo.":"Made with care to preserve every chapter."
  });
  Object.assign(dictionaries.es, {
    "Um espaço dedicado à Aoom.":"Un espacio dedicado a Aoom.",
    "Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"Bienvenidos al archivo brasileño de Aoom — actriz, Miss, CEO, cantante, bailarina y modelo. Este espacio fue creado con cariño para presentar a la artista, reunir sus canales oficiales y celebrar cada nuevo capítulo de su trayectoria junto a sus fans y admiradores.",
    "Explore os acontecimentos da caminhada da Aoom organizados por ano e mês.":"Explora los acontecimientos de la trayectoria de Aoom, organizados por año y mes.",
    "Primeiros reconhecimentos":"Primeros reconocimientos","Os primeiros títulos":"Los primeros títulos","Capas de revista":"Portadas de revistas",
    "Reconhecimento como “Estrela da Administração” da Universidade Suan Sunandha Rajabhat.":"Reconocimiento como “Estrella de Administración” de la Universidad Rajabhat Suan Sunandha.",
    "Série tailandesa · 32 episódios":"Serie tailandesa · 32 episodios","Série tailandesa · 17 episódios · Resort staff · participação especial (Guest Role).":"Serie tailandesa · 17 episodios · Resort staff · papel especial (Guest Role).",
    "Série tailandesa · 3 episódios · Im · papel principal (Main Role).":"Serie tailandesa · 3 episodios · Im · papel principal (Main Role).",
    "Série tailandesa · 10 episódios · Ryu · participação especial (Guest Role).":"Serie tailandesa · 10 episodios · Ryu · papel especial (Guest Role).",
    "Faculdade de Ciências da Gestão da Universidade Rajabhat Suan Sunandha · diploma recebido em 2022.":"Facultad de Ciencias de la Gestión de la Universidad Rajabhat Suan Sunandha · título recibido en 2022.",
    "Vencedora.":"Ganadora.","Ensaio editorial para a Kazz Magazine.":"Sesión editorial para Kazz Magazine.",
    "Ensaio editorial de Meena e Aoom para a Kazz Magazine.":"Sesión editorial de Meena y Aoom para Kazz Magazine.",
    "Ensaio editorial de Meena e Aoom para a Rizz Magazine.":"Sesión editorial de Meena y Aoom para Rizz Magazine.",
    "Reconhecimento especial":"Reconocimiento especial","Apresentações e empreendedorismo":"Presentaciones y emprendimiento",
    "Lançamento da primeira empresa da Aoom, dedicada à criação e venda de roupas próprias.":"Lanzamiento de la primera empresa de Aoom, dedicada a crear y vender su propia ropa.",
    "Lançamento da segunda empresa da Aoom, em sociedade com Meena Rina, dedicada à maquiagem e à beleza.":"Lanzamiento de la segunda empresa de Aoom, junto con Meena Rina, dedicada al maquillaje y la belleza.",
    "Terceira empresa da Aoom, em parceria com sua família, em Phetchaburi, Tailândia. Espaço de camping com opções para passar o dia ou se hospedar e viver experiências em meio à natureza.":"Tercer negocio de Aoom, creado junto a su familia en Phetchaburi, Tailandia. Un espacio de camping con opciones para pasar el día o alojarse y disfrutar de la naturaleza.",
    "Quarta empresa da Aoom, em sociedade com a amiga Moohtong. Promove pop-ups mensais, geralmente no fim do mês, com diversos snacks e bebidas à base de matcha.":"Cuarto negocio de Aoom, junto a su amiga Moohtong. Organiza pop-ups mensuales, generalmente a finales de mes, con snacks y bebidas a base de matcha.",
    "Lançamento do videoclipe oficial.":"Lanzamiento del videoclip oficial.","Série MeenBabe.":"Serie MeenBabe.",
    "Deslize para percorrer os meses":"Desliza para recorrer los meses","Use a barra horizontal ou selecione um ano para percorrer os meses da trajetória. As fotografias flutuam dentro de cada época.":"Usa la barra horizontal o selecciona un año para recorrer los meses de la trayectoria. Las fotografías flotan en cada etapa.",
    "Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"Proyectos especiales para celebrar y documentar la trayectoria de Aoom.",
    "Explore os projetos por ano e conheça os registros de cada iniciativa.":"Explora los proyectos por año y descubre los registros de cada iniciativa.",
    "Projeto do Fanclube Brasileiro":"Proyecto del club de fans brasileño","Iniciativa de apoio ao projeto Unlimited Love.":"Iniciativa de apoyo al proyecto Unlimited Love.",
    "Registros do projeto":"Registros del proyecto","Fotos, comprovantes e descrições da ação.":"Fotos, comprobantes y descripciones de la iniciativa.",
    "Fotos de Unlimited Love":"Fotos de Unlimited Love","Comprovantes do projeto":"Comprobantes del proyecto","Comprovante 1":"Comprobante 1","Comprovante 2":"Comprobante 2","Comprovante 3":"Comprobante 3",
    "Projetos e celebrações":"Proyectos y celebraciones","Projeto do Fanclube Thai.":"Proyecto del club de fans tailandés.",
    "NAVEGAR POR ANO":"NAVEGAR POR AÑO","Visualizar agendas":"Ver agendas","Adicione compromissos individualmente ou baixe a agenda completa. Para sincronizar, assine a agenda no aplicativo de calendário; as atualizações são recebidas conforme a frequência de atualização do próprio aplicativo. Horários informados seguem o fuso da Tailândia (UTC+7); compromissos sem horário são tratados como eventos de dia inteiro.":"Añade eventos individualmente o descarga el calendario completo. Para sincronizarlo, suscríbete desde tu aplicación de calendario; las actualizaciones dependen de la frecuencia de actualización de esa aplicación. Los horarios siguen la hora de Tailandia (UTC+7); los eventos sin hora se consideran de día completo.",
    "ACOMPANHE":"SÍGUELA","Atualizações":"Novedades","Publicações e novidades organizadas para facilitar a consulta.":"Publicaciones y novedades organizadas para facilitar su consulta.",
    "Publicações e stories públicos":"Publicaciones e historias públicas","Vídeos e tendências":"Videos y tendencias","Posts e comunicados":"Publicaciones y comunicados",
    "Os perfis oficiais e os links específicos serão adicionados após conferência.":"Los perfiles oficiales y sus enlaces directos se añadirán después de verificarlos.",
    "Um espaço para revisitar e preservar momentos da Aoom.":"Un espacio para volver a visitar y conservar momentos de Aoom.",
    "Projeto criado, moldado e administrado pela fanbase oficial brasileira Babe Brazil Official 🇧🇷":"Proyecto creado, desarrollado y administrado por la comunidad oficial brasileña Babe Brazil Official 🇧🇷",
    "O ReBoonBabe foi batizado assim porque é a escrita estilizada do ato de rebobinar, voltar ao passado e reassistir.":"ReBoonBabe recibe ese nombre como una forma estilizada de hablar de rebobinar, volver al pasado y mirar de nuevo.",
    "— ato de rebobinar, rever, dar replay e reassistir.":"— rebobinar, volver a mirar y reproducir de nuevo.","— referência ao BoonBoem.":"— referencia a BoonBoem.","— conexão com o apelido da Aoom: “Babe”.":"— conexión con el apodo de Aoom: “Babe”.",
    "Arquivo de lives":"Archivo de transmisiones en vivo","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"Aquí añadiremos los enlaces a las transmisiones en vivo, junto con sus traducciones y un resumen del contenido.",
    "As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"Cada transmisión tendrá su propia entrada, con acceso a la grabación, los subtítulos traducidos y su resumen.",
    "ESTILO · PRODUÇÕES · MEMÓRIAS":"ESTILO · LOOKS · RECUERDOS","Um espaço para reunir os looks da Aoom, registrar cada produção e guardar as referências de estilo.":"Un espacio para reunir los looks de Aoom, documentar cada conjunto y guardar referencias de estilo.",
    "COLEÇÃO DE LOOKS":"COLECCIÓN DE LOOKS","Cada look conta uma história.":"Cada look cuenta una historia.","Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"Explora los looks de Aoom por categoría y descubre las referencias de moda de cada momento.",
    "CONQUISTAS · RECONHECIMENTOS · PRÊMIOS":"LOGROS · RECONOCIMIENTOS · PREMIOS",
    "Uma estante especial para reunir os prêmios e reconhecimentos conquistados pela Aoom ao longo de sua trajetória.":"Un espacio especial para reunir los premios y reconocimientos que Aoom ha recibido a lo largo de su trayectoria.",
    "CADA CONQUISTA TEM SEU LUGAR":"CADA LOGRO TIENE SU LUGAR","Uma coleção de momentos para celebrar.":"Una colección de momentos para celebrar.",
    "Prêmios, coroas, títulos e reconhecimentos que marcaram a trajetória da Aoom e do Ship.":"Premios, coronas, títulos y reconocimientos que marcaron la trayectoria de Aoom y del Ship.",
    "Carregando as conquistas...":"Cargando los logros...",
    "UM CANTINHO PARA BRINCAR":"UN RINCÓN PARA JUGAR","Entre no quarto da diversão e escolha um jogo na prateleira.":"Entra en la sala de juegos y elige un juego del estante.",
    "Memória de Fã":"Memoria de fans","Encontre os pares":"Encuentra las parejas","Quebra-cabeça Babe":"Rompecabezas Babe","Monte a imagem":"Arma la imagen",
    "Cuide do BoonBoem":"Cuida de BoonBoem","Seu mascote virtual":"Tu mascota virtual","Ajude Aoom no labirinto":"Ayuda a Aoom en el laberinto",
    "Toque em um jogo na prateleira para abrir. O quarto tem movimento suave e se adapta à tela do celular.":"Toca un juego en el estante para abrirlo. La sala tiene movimientos suaves y se adapta a la pantalla del móvil.",
    "Escolha uma foto e a dificuldade. Monte a imagem peça por peça e entre no ranking.":"Elige una foto y la dificultad. Arma la imagen pieza por pieza y participa en la clasificación.",
    "Escolha uma foto":"Elige una foto","Ranking de jogadores":"Clasificación de jugadores","Participar do ranking":"Participar en la clasificación",
    "Melhores resultados":"Mejores resultados","Dificuldade":"Dificultad","Fácil · 3×3":"Fácil · 3×3","Movimentos":"Movimientos","Tempo":"Tiempo",
    "Escolher outra foto":"Elegir otra foto","Quebra-cabeça concluído!":"¡Rompecabezas completado!",
    "Meu BoonBoem":"Mi BoonBoem","Aventura do BoonBoem":"Aventura de BoonBoem","SALA DE BRINCAR":"SALA DE JUEGOS",
    "Oi! Vamos brincar? ♡":"¡Hola! ¿Jugamos? ♡","BoonBoem está feliz!":"¡BoonBoem está feliz!","Cuide dele e acompanhe sua rotina.":"Cuídalo y acompaña su rutina.",
    "🎾 Brincar":"🎾 Jugar","♡ Fazer carinho":"♡ Dar cariño","BoonBoem está esperando por você!":"¡BoonBoem te está esperando!",
    "Explore o jardim com BoonBoem! Encontre os 12 itens escondidos — tulipas, girassóis e estrelas. Use as setas na tela ou as teclas direcionais do teclado.":"¡Explora el jardín con BoonBoem! Encuentra los 12 objetos escondidos — tulipanes, girasoles y estrellas. Usa las flechas en pantalla o las teclas de dirección.",
    "Passos":"Pasos","Itens":"Objetos","Colete os itens do jardim!":"¡Recoge los objetos del jardín!","Começar nova aventura":"Comenzar una nueva aventura",
    "Encontre todos os pares com as imagens que você adicionou ao arquivo.":"Encuentra todas las parejas con las imágenes que añadiste al archivo.",
    "Entre no ranking":"Entra en la clasificación","Você pode jogar sem cadastro. Para participar do ranking, escolha um apelido.":"Puedes jugar sin registrarte. Para participar en la clasificación, elige un apodo.",
    "Registrar apelido":"Registrar apodo","Pares":"Parejas","Jogadas":"Movimientos","Você encontrou todos os pares!":"¡Encontraste todas las parejas!","Jogar novamente":"Jugar de nuevo",
    "Escolha seu jogo":"Elige tu juego","Prepare-se para se divertir!":"¡Prepárate para divertirte!","Modo visitante":"Modo visitante","Nome de usuário":"Nombre de usuario",
    "Você pode jogar sem informar um nome.":"Puedes jugar sin indicar un nombre.","Pontos":"Puntos","Nível":"Nivel","Vidas":"Vidas","Começar partida":"Comenzar partida","Pausar":"Pausar","Recomeçar":"Reiniciar",
    "Deslize o dedo pelo labirinto para mover a Aoom.":"Desliza el dedo por el laberinto para mover a Aoom.","Skins da Aoom":"Aspectos de Aoom","Uma nova skin é desbloqueada a cada 2 níveis concluídos.":"Se desbloquea un nuevo aspecto cada 2 niveles completados.",
    "Poderes":"Poderes","Ranking global":"Clasificación global","Escolha sua skin e comece a jogar.":"Elige tu aspecto y comienza a jugar.",
    "Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"Un espacio para explicar términos, nombres y referencias que aparecen en los contenidos archivados.",
    "IDIOMA TAILANDÊS · TRATAMENTO":"IDIOMA TAILANDÉS · TRATAMIENTOS","TERMOS DE FANDOM · BL/YOAI":"TÉRMINOS DE FANDOM · BL/YOAI",
    "FANDOM SOLO · AOOM/BABE":"FANDOM INDIVIDUAL · AOOM/BABE","FANDOM DO CASAL · AOOM E MEENA":"FANDOM DE LA PAREJA · AOOM Y MEENA",
    "GÍRIA DE INTERNET · MEME":"JERGA DE INTERNET · MEME","GÍRIA TAILANDESA · USO CONTEXTUAL":"JERGA TAILANDESA · USO CONTEXTUAL",
    "TRATAMENTO BRINCALHÃO · EXPRESSÃO DE FANDOM":"TRATAMIENTO JUGUETÓN · EXPRESIÓN DE FANDOM",
    "HISTÓRIA TAILANDESA · REFERÊNCIA DO FANDOM":"HISTORIA TAILANDESA · REFERENCIA DEL FANDOM",
    "Significado:":"Significado:","Tradução aproximada:":"Traducción aproximada:","Tradução:":"Traducción:",
    "Não foi possível carregar as imagens da Estante da Fama.":"No se pudieron cargar las imágenes de la Galería de reconocimientos.",
    "As imagens ainda não foram encontradas na pasta da Estante da Fama.":"Todavía no se encontraron las imágenes en la carpeta de la Galería de reconocimientos.",
    "Não foi possível carregar as conquistas agora. Tente novamente mais tarde.":"No se pudieron cargar los logros ahora. Inténtalo de nuevo más tarde.",
    "Foto ampliada":"Foto ampliada","Fechar":"Cerrar","Foto anterior":"Foto anterior","Próxima foto":"Siguiente foto",
    "Feito com carinho para preservar cada capítulo.":"Hecho con cariño para preservar cada capítulo."
  });
  Object.assign(dictionaries.th, {
    "Um espaço dedicado à Aoom.":"พื้นที่ที่สร้างขึ้นเพื่อ Aoom โดยเฉพาะ",
    "Bem-vindos ao arquivo brasileiro da Aoom — atriz, Miss, CEO, cantora, dançarina e modelo. Este cantinho foi criado com muito carinho para apresentar a artista, reunir seus canais oficiais e celebrar cada novo momento de sua trajetória junto aos fãs e admiradores.":"ยินดีต้อนรับสู่คลังข้อมูล Aoom ของบราซิล — นักแสดง นางงาม CEO นักร้อง นักเต้น และนางแบบ พื้นที่แห่งนี้จัดทำขึ้นด้วยความรักเพื่อแนะนำศิลปิน รวบรวมช่องทาง официальของเธอ และร่วมฉลองทุกช่วงเวลาบนเส้นทางของเธอกับแฟน ๆ",
    "Explore os acontecimentos da caminhada da Aoom organizados por ano e mês.":"ย้อนชมเหตุการณ์สำคัญบนเส้นทางของ Aoom โดยจัดเรียงตามปีและเดือน",
    "Primeiros reconhecimentos":"การยอมรับครั้งแรก","Os primeiros títulos":"ตำแหน่งแรก ๆ","Capas de revista":"ปกนิตยสาร",
    "Reconhecimento como “Estrela da Administração” da Universidade Suan Sunandha Rajabhat.":"ได้รับการยกย่องเป็น “ดาวบริหาร” จากมหาวิทยาลัยราชภัฏสวนสุนันทา",
    "Série tailandesa · 32 episódios":"ซีรีส์ไทย · 32 ตอน","Série tailandesa · 17 episódios · Resort staff · participação especial (Guest Role).":"ซีรีส์ไทย · 17 ตอน · พนักงานรีสอร์ต · รับเชิญ (Guest Role)",
    "Série tailandesa · 3 episódios · Im · papel principal (Main Role).":"ซีรีส์ไทย · 3 ตอน · รับบท Im · บทนำ (Main Role)",
    "Série tailandesa · 10 episódios · Ryu · participação especial (Guest Role).":"ซีรีส์ไทย · 10 ตอน · รับบท Ryu · รับเชิญ (Guest Role)",
    "Faculdade de Ciências da Gestão da Universidade Rajabhat Suan Sunandha · diploma recebido em 2022.":"คณะวิทยาการจัดการ มหาวิทยาลัยราชภัฏสวนสุนันทา · สำเร็จการศึกษาในปี 2022",
    "Vencedora.":"ผู้ชนะ","Ensaio editorial para a Kazz Magazine.":"แฟชั่นเซตสำหรับ Kazz Magazine",
    "Ensaio editorial de Meena e Aoom para a Kazz Magazine.":"แฟชั่นเซตของ Meena และ Aoom สำหรับ Kazz Magazine",
    "Ensaio editorial de Meena e Aoom para a Rizz Magazine.":"แฟชั่นเซตของ Meena และ Aoom สำหรับ Rizz Magazine",
    "Reconhecimento especial":"การยอมรับพิเศษ","Apresentações e empreendedorismo":"งานพิธีกรและธุรกิจ",
    "Lançamento da primeira empresa da Aoom, dedicada à criação e venda de roupas próprias.":"เปิดตัวธุรกิจแรกของ Aoom ซึ่งมุ่งเน้นการออกแบบและจำหน่ายเสื้อผ้าของตนเอง",
    "Lançamento da segunda empresa da Aoom, em sociedade com Meena Rina, dedicada à maquiagem e à beleza.":"เปิดตัวธุรกิจที่สองของ Aoom ร่วมกับ Meena Rina โดยมุ่งเน้นด้านเครื่องสำอางและความงาม",
    "Terceira empresa da Aoom, em parceria com sua família, em Phetchaburi, Tailândia. Espaço de camping com opções para passar o dia ou se hospedar e viver experiências em meio à natureza.":"ธุรกิจที่สามของ Aoom ร่วมกับครอบครัวในจังหวัดเพชรบุรี ประเทศไทย เป็นสถานที่ตั้งแคมป์ที่สามารถมาเที่ยวแบบไปเช้าเย็นกลับหรือพักค้างคืนท่ามกลางธรรมชาติ",
    "Quarta empresa da Aoom, em sociedade com a amiga Moohtong. Promove pop-ups mensais, geralmente no fim do mês, com diversos snacks e bebidas à base de matcha.":"ธุรกิจที่สี่ของ Aoom ร่วมกับเพื่อนชื่อ Moohtong จัดป๊อปอัปทุกเดือน โดยทั่วไปช่วงปลายเดือน พร้อมของว่างและเครื่องดื่มมัทฉะหลากหลาย",
    "Lançamento do videoclipe oficial.":"เผยแพร่มิวสิกวิดีโออย่างเป็นทางการ","Série MeenBabe.":"ซีรีส์ MeenBabe",
    "Deslize para percorrer os meses":"เลื่อนเพื่อดูแต่ละเดือน","Use a barra horizontal ou selecione um ano para percorrer os meses da trajetória. As fotografias flutuam dentro de cada época.":"ใช้แถบเลื่อนแนวนอนหรือเลือกปีเพื่อดูแต่ละเดือนบนเส้นทางของ Aoom ภาพถ่ายจะปรากฏลอยอยู่ในแต่ละช่วงเวลา",
    "Projetos especiais preparados para celebrar e registrar a trajetória da Aoom.":"โปรเจกต์พิเศษเพื่อร่วมฉลองและบันทึกเส้นทางของ Aoom",
    "Explore os projetos por ano e conheça os registros de cada iniciativa.":"เลือกชมโปรเจกต์ตามปีและดูบันทึกของแต่ละกิจกรรม",
    "Projeto do Fanclube Brasileiro":"โปรเจกต์ของแฟนคลับบราซิล","Iniciativa de apoio ao projeto Unlimited Love.":"กิจกรรมสนับสนุนโปรเจกต์ Unlimited Love",
    "Registros do projeto":"บันทึกของโปรเจกต์","Fotos, comprovantes e descrições da ação.":"ภาพถ่าย หลักฐาน และคำอธิบายกิจกรรม",
    "Fotos de Unlimited Love":"ภาพถ่าย Unlimited Love","Comprovantes do projeto":"หลักฐานของโปรเจกต์","Comprovante 1":"หลักฐาน 1","Comprovante 2":"หลักฐาน 2","Comprovante 3":"หลักฐาน 3",
    "Projetos e celebrações":"โปรเจกต์และการเฉลิมฉลอง","Projeto do Fanclube Thai.":"โปรเจกต์ของแฟนคลับไทย",
    "Agendas":"ตารางกิจกรรม","Acompanhe os compromissos, gravações, lançamentos e encontros da Aoom.":"ติดตามตารางงาน การถ่ายทำ การเปิดตัวผลงาน และกิจกรรมพบปะของ Aoom",
    "NAVEGAR POR ANO":"เลือกดูตามปี","Visualizar agendas":"ดูตารางกิจกรรม","Adicione compromissos individualmente ou baixe a agenda completa. Para sincronizar, assine a agenda no aplicativo de calendário; as atualizações são recebidas conforme a frequência de atualização do próprio aplicativo. Horários informados seguem o fuso da Tailândia (UTC+7); compromissos sem horário são tratados como eventos de dia inteiro.":"เพิ่มกิจกรรมทีละรายการหรือดาวน์โหลดปฏิทินฉบับเต็ม หากต้องการซิงก์ ให้สมัครรับปฏิทินผ่านแอปปฏิทินของคุณ การอัปเดตขึ้นอยู่กับรอบการรีเฟรชของแอป เวลาที่ระบุใช้เวลาประเทศไทย (UTC+7) ส่วนกิจกรรมที่ไม่มีเวลาจะถือเป็นกิจกรรมตลอดทั้งวัน",
    "ACOMPANHE":"ติดตาม","Atualizações":"อัปเดต","Publicações e novidades organizadas para facilitar a consulta.":"รวบรวมโพสต์และข่าวสารไว้เพื่อให้ค้นหาได้ง่าย",
    "Publicações e stories públicos":"โพสต์และสตอรี่สาธารณะ","Vídeos e tendências":"วิดีโอและเทรนด์","Posts e comunicados":"โพสต์และประกาศ",
    "Os perfis oficiais e os links específicos serão adicionados após conferência.":"จะเพิ่มโปรไฟล์ทางการและลิงก์โดยตรงหลังจากตรวจสอบแล้ว",
    "Um espaço para revisitar e preservar momentos da Aoom.":"พื้นที่สำหรับย้อนชมและเก็บรักษาช่วงเวลาต่าง ๆ ของ Aoom",
    "Projeto criado, moldado e administrado pela fanbase oficial brasileira Babe Brazil Official 🇧🇷":"โปรเจกต์ที่สร้าง พัฒนา และดูแลโดยแฟนเบสทางการของบราซิล Babe Brazil Official 🇧🇷",
    "O ReBoonBabe foi batizado assim porque é a escrita estilizada do ato de rebobinar, voltar ao passado e reassistir.":"ชื่อ ReBoonBabe มาจากการเล่นคำอย่างมีสไตล์ของการกรอเทปย้อนกลับ กลับไปสู่อดีต และรับชมอีกครั้ง",
    "— ato de rebobinar, rever, dar replay e reassistir.":"— การกรอกลับ ย้อนดู กดเล่นซ้ำ และรับชมอีกครั้ง","— referência ao BoonBoem.":"— อ้างอิงถึง BoonBoem","— conexão com o apelido da Aoom: “Babe”.":"— เชื่อมโยงกับชื่อเล่นของ Aoom คือ “Babe”",
    "Arquivo de lives":"คลังไลฟ์","Aqui serão adicionados os links das lives, acompanhados das traduções e de um resumo do conteúdo.":"จะเพิ่มลิงก์ไลฟ์พร้อมคำแปลและสรุปเนื้อหาไว้ที่นี่",
    "As lives serão organizadas individualmente, com acesso à gravação, às legendas traduzidas e ao respectivo resumo.":"ไลฟ์แต่ละรายการจะมีหน้าแยก พร้อมลิงก์รับชมย้อนหลัง คำบรรยายแปล และสรุปเนื้อหา",
    "ESTILO · PRODUÇÕES · MEMÓRIAS":"สไตล์ · ลุค · ความทรงจำ","Um espaço para reunir os looks da Aoom, registrar cada produção e guardar as referências de estilo.":"พื้นที่รวบรวมลุคของ Aoom บันทึกการแต่งตัวแต่ละครั้ง และเก็บข้อมูลอ้างอิงด้านสไตล์",
    "COLEÇÃO DE LOOKS":"คอลเลกชันลุค","Cada look conta uma história.":"ทุกลุคมีเรื่องราว","Explore as produções da Aoom por categoria e descubra as referências de moda de cada momento.":"เลือกชมลุคของ Aoom ตามหมวดหมู่และค้นพบแรงบันดาลใจด้านแฟชั่นในแต่ละช่วงเวลา",
    "CONQUISTAS · RECONHECIMENTOS · PRÊMIOS":"ความสำเร็จ · การยอมรับ · รางวัล",
    "Uma estante especial para reunir os prêmios e reconhecimentos conquistados pela Aoom ao longo de sua trajetória.":"พื้นที่พิเศษสำหรับรวบรวมรางวัลและการยอมรับที่ Aoom ได้รับตลอดเส้นทางของเธอ",
    "CADA CONQUISTA TEM SEU LUGAR":"ทุกความสำเร็จมีที่ของตัวเอง","Uma coleção de momentos para celebrar.":"คอลเลกชันช่วงเวลาที่ควรค่าแก่การเฉลิมฉลอง",
    "Prêmios, coroas, títulos e reconhecimentos que marcaram a trajetória da Aoom e do Ship.":"รางวัล มงกุฎ ตำแหน่ง และการยอมรับที่เป็นส่วนหนึ่งของเส้นทางของ Aoom และ Ship",
    "Carregando as conquistas...":"กำลังโหลดความสำเร็จ...",
    "UM CANTINHO PARA BRINCAR":"มุมเล็ก ๆ สำหรับเล่นสนุก","Entre no quarto da diversão e escolha um jogo na prateleira.":"เข้ามาในห้องแห่งความสนุกและเลือกเกมจากชั้นวาง",
    "Memória de Fã":"เกมจับคู่ความทรงจำ","Encontre os pares":"จับคู่ภาพให้ครบ","Quebra-cabeça Babe":"จิ๊กซอว์ Babe","Monte a imagem":"ต่อภาพให้สมบูรณ์",
    "Cuide do BoonBoem":"ดูแล BoonBoem","Seu mascote virtual":"สัตว์เลี้ยงเสมือนจริงของคุณ","Ajude Aoom no labirinto":"ช่วย Aoom ผ่านเขาวงกต",
    "Toque em um jogo na prateleira para abrir. O quarto tem movimento suave e se adapta à tela do celular.":"แตะเกมบนชั้นวางเพื่อเปิดเล่น ห้องนี้มีการเคลื่อนไหวอย่างนุ่มนวลและปรับให้เหมาะกับหน้าจอโทรศัพท์",
    "Escolha uma foto e a dificuldade. Monte a imagem peça por peça e entre no ranking.":"เลือกรูปภาพและระดับความยาก ต่อภาพทีละชิ้นและเข้าร่วมอันดับคะแนน",
    "Escolha uma foto":"เลือกรูปภาพ","Ranking de jogadores":"อันดับผู้เล่น","Participar do ranking":"เข้าร่วมอันดับคะแนน",
    "Melhores resultados":"ผลลัพธ์ที่ดีที่สุด","Dificuldade":"ระดับความยาก","Fácil · 3×3":"ง่าย · 3×3","Movimentos":"จำนวนครั้งที่เดิน","Tempo":"เวลา",
    "Escolher outra foto":"เลือกรูปอื่น","Quebra-cabeça concluído!":"ต่อภาพสำเร็จแล้ว!",
    "Meu BoonBoem":"BoonBoem ของฉัน","Aventura do BoonBoem":"การผจญภัยของ BoonBoem","SALA DE BRINCAR":"ห้องเล่น",
    "Oi! Vamos brincar? ♡":"สวัสดี! มาเล่นกันไหม ♡","BoonBoem está feliz!":"BoonBoem มีความสุข!","Cuide dele e acompanhe sua rotina.":"ดูแลเขาและติดตามกิจวัตรประจำวัน",
    "🎾 Brincar":"🎾 เล่น","♡ Fazer carinho":"♡ ลูบหัว","BoonBoem está esperando por você!":"BoonBoem กำลังรอคุณอยู่!",
    "Explore o jardim com BoonBoem! Encontre os 12 itens escondidos — tulipas, girassóis e estrelas. Use as setas na tela ou as teclas direcionais do teclado.":"ออกสำรวจสวนกับ BoonBoem! ค้นหาไอเท็มที่ซ่อนอยู่ทั้ง 12 ชิ้น — ดอกทิวลิป ดอกทานตะวัน และดวงดาว ใช้ปุ่มลูกศรบนหน้าจอหรือแป้นลูกศรบนคีย์บอร์ด",
    "Passos":"จำนวนก้าว","Itens":"ไอเท็ม","Colete os itens do jardim!":"เก็บไอเท็มในสวนให้ครบ!","Começar nova aventura":"เริ่มการผจญภัยครั้งใหม่",
    "Encontre todos os pares com as imagens que você adicionou ao arquivo.":"จับคู่ภาพทั้งหมดจากรูปที่คุณเพิ่มไว้ในคลัง",
    "Entre no ranking":"เข้าร่วมอันดับคะแนน","Você pode jogar sem cadastro. Para participar do ranking, escolha um apelido.":"คุณสามารถเล่นได้โดยไม่ต้องสมัครสมาชิก หากต้องการเข้าร่วมอันดับคะแนน ให้เลือกชื่อเล่น",
    "Registrar apelido":"ลงทะเบียนชื่อเล่น","Pares":"คู่ภาพ","Jogadas":"จำนวนครั้งที่เล่น","Você encontrou todos os pares!":"คุณจับคู่ครบทั้งหมดแล้ว!","Jogar novamente":"เล่นอีกครั้ง",
    "Escolha seu jogo":"เลือกเกมของคุณ","Prepare-se para se divertir!":"เตรียมสนุกกันได้เลย!","Modo visitante":"โหมดผู้เยี่ยมชม","Nome de usuário":"ชื่อผู้ใช้",
    "Você pode jogar sem informar um nome.":"คุณสามารถเล่นได้โดยไม่ต้องระบุชื่อ","Pontos":"คะแนน","Nível":"ระดับ","Vidas":"จำนวนชีวิต","Começar partida":"เริ่มเกม","Pausar":"หยุดชั่วคราว","Recomeçar":"เริ่มใหม่",
    "Deslize o dedo pelo labirinto para mover a Aoom.":"เลื่อนนิ้วบนเขาวงกตเพื่อขยับ Aoom","Skins da Aoom":"ชุดตัวละครของ Aoom","Uma nova skin é desbloqueada a cada 2 níveis concluídos.":"ปลดล็อกชุดใหม่ทุกครั้งที่ผ่านครบ 2 ด่าน",
    "Poderes":"พลังพิเศษ","Ranking global":"อันดับคะแนนทั่วโลก","Escolha sua skin e comece a jogar.":"เลือกชุดตัวละครแล้วเริ่มเล่นได้เลย",
    "Um espaço para explicar termos, nomes e referências que aparecem nos conteúdos arquivados.":"พื้นที่อธิบายคำศัพท์ ชื่อ และการอ้างอิงที่ปรากฏในเนื้อหาที่เก็บไว้",
    "IDIOMA TAILANDÊS · TRATAMENTO":"ภาษาไทย · คำเรียกแทน","TERMOS DE FANDOM · BL/YOAI":"คำศัพท์แฟนด้อม · BL/YAoi",
    "FANDOM SOLO · AOOM/BABE":"แฟนด้อมเดี่ยว · AOOM/BABE","FANDOM DO CASAL · AOOM E MEENA":"แฟนด้อมคู่ · AOOM และ MEENA",
    "GÍRIA DE INTERNET · MEME":"สแลงอินเทอร์เน็ต · มีม","GÍRIA TAILANDESA · USO CONTEXTUAL":"สแลงภาษาไทย · ความหมายตามบริบท",
    "TRATAMENTO BRINCALHÃO · EXPRESSÃO DE FANDOM":"คำเรียกแบบหยอกล้อ · สำนวนแฟนด้อม",
    "HISTÓRIA TAILANDESA · REFERÊNCIA DO FANDOM":"ประวัติศาสตร์ไทย · การอ้างอิงในแฟนด้อม",
    "Significado:":"ความหมาย:","Tradução aproximada:":"คำแปลโดยประมาณ:","Tradução:":"คำแปล:",
    "Não foi possível carregar as imagens da Estante da Fama.":"ไม่สามารถโหลดภาพจากหอเกียรติยศได้",
    "As imagens ainda não foram encontradas na pasta da Estante da Fama.":"ยังไม่พบภาพในโฟลเดอร์หอเกียรติยศ",
    "Não foi possível carregar as conquistas agora. Tente novamente mais tarde.":"ไม่สามารถโหลดข้อมูลความสำเร็จได้ในขณะนี้ โปรดลองอีกครั้งภายหลัง",
    "Foto ampliada":"ภาพขยาย","Fechar":"ปิด","Foto anterior":"ภาพก่อนหน้า","Próxima foto":"ภาพถัดไป",
    "Feito com carinho para preservar cada capítulo.":"จัดทำด้วยความรักเพื่อเก็บรักษาทุกบททุกตอน"
  });

  Object.assign(dictionaries.en, {
    "Telão de promoção de Under Her Rules":"Under Her Rules promotional billboard",
    "Tuk-tuk para promover Under Her Rules":"Tuk-tuk promotion for Under Her Rules",
    "06–12 de novembro de 2026 · Ação de divulgação promovida pelo fandom tailandês da Aoom 🇹🇭.":"November 6–12, 2026 · Promotional campaign organized by Aoom’s Thai fandom 🇹🇭."
  });
  Object.assign(dictionaries.es, {
    "Telão de promoção de Under Her Rules":"Pantalla promocional de Under Her Rules",
    "Tuk-tuk para promover Under Her Rules":"Tuk-tuk promocional de Under Her Rules",
    "06–12 de novembro de 2026 · Ação de divulgação promovida pelo fandom tailandês da Aoom 🇹🇭.":"Del 6 al 12 de noviembre de 2026 · Campaña promocional organizada por el fandom tailandés de Aoom 🇹🇭."
  });
  Object.assign(dictionaries.th, {
    "Telão de promoção de Under Her Rules":"จอโฆษณาประชาสัมพันธ์ Under Her Rules",
    "Tuk-tuk para promover Under Her Rules":"รถตุ๊กตุ๊กประชาสัมพันธ์ Under Her Rules",
    "06–12 de novembro de 2026 · Ação de divulgação promovida pelo fandom tailandês da Aoom 🇹🇭.":"6–12 พฤศจิกายน 2026 · กิจกรรมประชาสัมพันธ์ที่จัดโดยแฟนด้อมไทยของ Aoom 🇹🇭"
  });
  Object.assign(dictionaries, {
    ja: {
      "Telão de promoção de Under Her Rules":"Under Her Rulesのプロモーション広告スクリーン",
      "Tuk-tuk para promover Under Her Rules":"Under Her Rulesを宣伝するトゥクトゥク",
      "06–12 de novembro de 2026 · Ação de divulgação promovida pelo fandom tailandês da Aoom 🇹🇭.":"2026年11月6日～12日 · Aoomのタイファンダムによるプロモーション活動 🇹🇭"
    },
    zh: {
      "Telão de promoção de Under Her Rules":"《Under Her Rules》宣传大屏",
      "Tuk-tuk para promover Under Her Rules":"宣传《Under Her Rules》的嘟嘟车",
      "06–12 de novembro de 2026 · Ação de divulgação promovida pelo fandom tailandês da Aoom 🇹🇭.":"2026年11月6日至12日 · 由Aoom泰国粉丝团发起的宣传活动 🇹🇭"
    }
  });

  const original = new Map();
  const originalAttrs = new Map();
  const languageSelect = document.getElementById("language-select");
  if (!languageSelect) return;
  const ignored = new Set(["SCRIPT","STYLE","NOSCRIPT"]);
  const attributes = ["placeholder","aria-label","title"];
  const storageKey = "babe-brazil-archive-language";

  const registerTree = root => {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.nodeValue.trim() && !original.has(root) && !root.parentElement?.closest("script,style,.language-control,[data-no-translate]")) original.set(root, root.nodeValue);
      return;
    }
    const scope = root.nodeType === Node.ELEMENT_NODE ? root : root.parentElement;
    if (scope && (ignored.has(scope.tagName) || scope.closest("script,style,.language-control,[data-no-translate]"))) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || ignored.has(parent.tagName) || parent.closest("script,style,.language-control,[data-no-translate]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!original.has(node)) original.set(node, node.nodeValue);
    }
    const elements = [];
    if (root.nodeType === Node.ELEMENT_NODE) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("*"));
    elements.forEach(el => {
      if (el.closest("script,style,.language-control,[data-no-translate]")) return;
      attributes.forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        let saved = originalAttrs.get(el);
        if (!saved) { saved = {}; originalAttrs.set(el, saved); }
        if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
      });
    });
  };

  registerTree(document.body);

  const apply = lang => {
    const safeLang = dictionaries[lang] ? lang : "pt";
    const dict = dictionaries[safeLang] || {};
    document.documentElement.lang = safeLang === "en" ? "en" : safeLang === "es" ? "es" : safeLang === "th" ? "th" : safeLang === "ja" ? "ja" : safeLang === "zh" ? "zh-CN" : "pt-BR";
    original.forEach((value, node) => {
      if (!node.isConnected) { original.delete(node); return; }
      const key = value.trim();
      const translated = dict[key];
      node.nodeValue = translated ? value.replace(key, translated) : value;
    });
    originalAttrs.forEach((saved, el) => {
      if (!el.isConnected) { originalAttrs.delete(el); return; }
      Object.entries(saved).forEach(([attr, value]) => {
        const translated = dict[value];
        el.setAttribute(attr, translated || value);
      });
    });
    const labels = {en:"Language",es:"Idioma",th:"ภาษา",ja:"言語",zh:"语言",pt:"Idioma"};
    languageSelect.setAttribute("aria-label", labels[safeLang] || "Idioma");
    document.title = safeLang === "en" ? "Babe Brazil Archive | Aoom Archive" : safeLang === "es" ? "Babe Brazil Archive | Archivo de Aoom" : safeLang === "ja" ? "Babe Brazil Archive | Aoomアーカイブ" : safeLang === "zh" ? "Babe Brazil Archive | Aoom档案馆" : "Babe Brazil Archive | Arquivo Aoom Brasil";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      safeLang === "en" ? "Babe Brazil Archive — a fan archive preserving Aoom Thaweeporn’s journey, work and moments." :
      safeLang === "es" ? "Babe Brazil Archive — archivo de fans para conservar la trayectoria, los trabajos y los momentos de Aoom Thaweeporn." :
      safeLang === "th" ? "Babe Brazil Archive — คลังแฟนคลับเพื่อเก็บรักษาเส้นทาง ผลงาน และช่วงเวลาต่าง ๆ ของ Aoom Thaweeporn" :
      safeLang === "ja" ? "Babe Brazil Archive — Aoom Thaweepornの歩み、出演作品、思い出を保存するファンアーカイブ。" :
      safeLang === "zh" ? "Babe Brazil Archive——珍藏Aoom Thaweeporn成长历程、演艺作品与精彩时刻的粉丝档案馆。" :
      "Babe Brazil Archive — Arquivo Aoom Brasil. Um espaço de fãs para preservar a trajetória, os trabalhos e os momentos de Aoom Thaweeporn.");
  };

  let currentLanguage = "pt";
  const savedLanguage = (() => {
    try { return localStorage.getItem(storageKey); } catch (_) { return null; }
  })();
  currentLanguage = dictionaries[savedLanguage] ? savedLanguage : (languageSelect.value || "pt");
  languageSelect.value = currentLanguage;
  apply(currentLanguage);

  languageSelect.addEventListener("change", () => {
    currentLanguage = dictionaries[languageSelect.value] ? languageSelect.value : "pt";
    try { localStorage.setItem(storageKey, currentLanguage); } catch (_) {}
    apply(currentLanguage);
  });

  // Tradução contínua para elementos adicionados depois do carregamento inicial.
  const translationObserver = new MutationObserver(records => {
    let hasNewContent = false;
    records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
        registerTree(node);
        hasNewContent = true;
      }
    }));
    if (hasNewContent) apply(currentLanguage);
  });
  translationObserver.observe(document.body, {childList:true, subtree:true});
})();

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
    "IMG_5376.jpeg", "IMG_5373.jpeg", "IMG_5370.jpeg", "IMG_5367.jpeg",
    "IMG_5364.jpeg", "IMG_5361.jpeg", "IMG_5359.jpeg", "IMG_5355.jpeg",
    "IMG_5354.jpeg", "IMG_5351.jpeg", "IMG_5350.jpeg", "IMG_5347.jpeg",
    "IMG_5344.jpeg"
  ];
  function renderFashionCategory(key, info) {
    fashionContent.innerHTML = '<div class="fashion-category-heading"><p class="eyebrow"></p><h3></h3></div><div class="fashion-empty-state"><span>✧</span><p></p><small></small></div>';
    fashionContent.querySelector(".eyebrow").textContent = info.eyebrow;
    fashionContent.querySelector("h3").textContent = info.title;
    fashionContent.querySelector(".fashion-empty-state p").textContent = info.title === "Todos os looks" ? "O catálogo está sendo preparado." : info.title;
    fashionContent.querySelector(".fashion-empty-state small").textContent = info.detail;
    if (key !== "all" && key !== "casual") return;
    const folder = "assets/Armario-da-Moda/Casual/";
    fashionContent.querySelector(".fashion-empty-state")?.remove();
    const grid = document.createElement("div");
    grid.className = "fashion-look-grid";
    casualLooks.forEach((filename, index) => {
      const card = document.createElement("article");
      card.className = "fashion-look-card";
      const image = document.createElement("img");
      image.src = "https://raw.githubusercontent.com/atompariyabrasilofc/babe-brazil-archive/main/" + folder + filename;
      image.alt = "Look casual " + String(index + 1).padStart(2, "0") + " de Aoom Thaweeporn";
      image.loading = "lazy";
      image.draggable = false;
      const caption = document.createElement("div");
      caption.className = "fashion-look-caption";
      const title = document.createElement("strong");
      title.textContent = "LOOK " + String(index + 1).padStart(2, "0");
      const note = document.createElement("small");
      note.textContent = "AOOM THAWEEPORN";
      caption.append(title, note);
      card.append(image, caption);
      grid.append(card);
    });
    fashionContent.append(grid);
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
   if(activeCategory!=="all"&&e.category!==activeCategory)return false;
   if(platform?.value&&platform.value!=="all"&&e.platform!==platform.value)return false;
   const hay=[e.title,e.description,e.translation,e.summary,e.platform,e.type,e.category,...(e.tags||[])].join(" ").toLocaleLowerCase();
   if(q&&!hay.includes(q))return false;
   const d=dateOf(e);if(start&&(!d||d<start))return false;if(end&&(!d||d>end))return false;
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
 [search,platform,period,sort,from,to].forEach(el=>{el?.addEventListener("input",()=>{if(custom)custom.classList.toggle("visible",period?.value==="custom");render()});el?.addEventListener("change",()=>{if(custom)custom.classList.toggle("visible",period?.value==="custom");render()})});
 const section=document.getElementById("reboonbabe");
 const observer=new MutationObserver(()=>refreshLabels());
 observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 fetch("data/reboonbabe.json").then(r=>{if(!r.ok)throw new Error("ReBoonBabe data not created");return r.json()}).then(data=>{entries=Array.isArray(data)?data:[];populatePlatforms();render()}).catch(()=>{entries=[];render()});
 refreshLabels();
})();