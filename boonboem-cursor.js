(() => {
  "use strict";
  if (window.__boonBoemCursorLoaded) return;
  window.__boonBoemCursorLoaded = true;

  const style = document.createElement("style");
  style.textContent = `
    .bb-cursor-toggle{position:fixed;right:18px;bottom:18px;z-index:99990;border:1px solid rgba(126,65,73,.22);border-radius:999px;padding:10px 15px;background:#fff0f4;color:#713b45;font:700 13px/1.2 system-ui,sans-serif;box-shadow:0 5px 22px #51232b22;cursor:pointer}
    .bb-cursor-toggle[aria-pressed="true"]{background:#ed79a0;color:#fff;border-color:#ed79a0}
    .bb-cursor-layer{position:fixed;inset:0;z-index:99989;pointer-events:none;overflow:hidden;display:none}
    .bb-cursor-layer.is-active{display:block}
    .bb-cursor-rat{position:absolute;width:34px;height:42px;left:0;top:0;transform:translate(-50%,-50%);filter:drop-shadow(0 2px 2px #30202744)}
    .bb-cursor-boem{position:absolute;width:76px;height:84px;left:0;top:0;object-fit:contain;transform:translate(-50%,-50%);filter:drop-shadow(0 4px 5px #30202733);will-change:transform}
    .bb-cursor-boem.is-happy{animation:bb-cursor-hop .42s ease}
    .bb-cursor-rat.is-clicked{animation:bb-rat-pop .28s ease}
    @keyframes bb-cursor-hop{0%,100%{margin-top:0}45%{margin-top:-18px}}
    @keyframes bb-rat-pop{50%{scale:1.18}}
    html.bb-cursor-on,html.bb-cursor-on body,html.bb-cursor-on body *{cursor:none!important}
    @media (pointer:coarse),(max-width:700px){.bb-cursor-toggle{bottom:12px;right:12px}.bb-cursor-boem{width:62px;height:70px}.bb-cursor-rat{width:28px;height:35px}}
    @media(prefers-reduced-motion:reduce){.bb-cursor-boem.is-happy,.bb-cursor-rat.is-clicked{animation:none}}
  `;
  document.head.appendChild(style);

  const toggle = document.createElement("button");
  toggle.className = "bb-cursor-toggle";
  toggle.type = "button";
  toggle.textContent = "🐭 BoonBoem Cursor: desligado";
  toggle.setAttribute("aria-pressed", "false");
  toggle.setAttribute("aria-label", "Ativar ou desativar o BoonBoem Cursor");
  document.body.appendChild(toggle);

  const layer = document.createElement("div");
  layer.className = "bb-cursor-layer";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = `
    <svg class="bb-cursor-rat" viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="16" cy="17" rx="12" ry="14" fill="#96999d" stroke="#666b70" stroke-width="3"/>
      <ellipse cx="48" cy="17" rx="12" ry="14" fill="#96999d" stroke="#666b70" stroke-width="3"/>
      <ellipse cx="16" cy="18" rx="6" ry="8" fill="#e9a6b3"/><ellipse cx="48" cy="18" rx="6" ry="8" fill="#e9a6b3"/>
      <ellipse cx="32" cy="43" rx="25" ry="27" fill="#aeb2b6" stroke="#666b70" stroke-width="3"/>
      <ellipse cx="23" cy="39" rx="3.5" ry="4.5" fill="#25272a"/><ellipse cx="41" cy="39" rx="3.5" ry="4.5" fill="#25272a"/>
      <path d="M28 47 Q32 43 36 47 Q32 53 28 47" fill="#d77b89"/>
      <path d="M32 51 Q28 57 23 54 M32 51 Q36 57 41 54" fill="none" stroke="#55595e" stroke-width="2" stroke-linecap="round"/>
      <path d="M9 48 L1 46 M10 53 L2 55 M55 48 L63 46 M54 53 L62 55" stroke="#666b70" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="68" rx="13" ry="5" fill="#858a8f"/>
    </svg>
    <img class="bb-cursor-boem" src="assets/BoonBoem/1.png" alt="">
  `;
  document.body.appendChild(layer);
  const rat = layer.querySelector(".bb-cursor-rat");
  const boem = layer.querySelector(".bb-cursor-boem");

  let active = false, x = innerWidth / 2, y = innerHeight / 2, walkFrame = 0, walkTimer = null;
  const walkFrames = Array.from({length:6}, (_,i) => `assets/BoonBoem/Animacoes/andando/${i+1}.png`);
  let bx = x + 50, by = y + 10, angle = 0, last = 0, raf = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animate(t) {
    if (!active) return;
    const dt = Math.min(40, t - (last || t)); last = t;
    angle += (reduced ? 0.0007 : 0.0022) * dt;
    const radiusX = 48, radiusY = 25;
    const tx = x + Math.cos(angle) * radiusX;
    const ty = y + Math.sin(angle) * radiusY + 8;
    bx += (tx - bx) * 0.16;
    by += (ty - by) * 0.16;
    rat.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    const facing = Math.sin(angle + 0.08) < 0 ? -1 : 1;
    boem.style.transform = `translate(${bx}px,${by}px) translate(-50%,-50%) scaleX(${facing})`;
    raf = requestAnimationFrame(animate);
  }
  function setActive(value) {
    active = value;
    document.documentElement.classList.toggle("bb-cursor-on", active);
    layer.classList.toggle("is-active", active);
    toggle.setAttribute("aria-pressed", String(active));
    toggle.textContent = active ? "🐭 BoonBoem Cursor: ligado" : "🐭 BoonBoem Cursor: desligado";
    if (active) { last = 0; walkFrame = 0; boem.src = walkFrames[0]; walkTimer = setInterval(() => { walkFrame = (walkFrame + 1) % walkFrames.length; boem.src = walkFrames[walkFrame]; }, 130); raf = requestAnimationFrame(animate); }
    else { cancelAnimationFrame(raf); if (walkTimer) clearInterval(walkTimer); walkTimer = null; boem.src = "assets/BoonBoem/1.png"; }
  }
  toggle.addEventListener("click", () => setActive(!active));
  window.addEventListener("pointermove", e => {
    if (!active) return;
    if (e.pointerType === "touch") { x = e.clientX + 30; y = e.clientY - 48; }
    else { x = e.clientX; y = e.clientY; }
  }, {passive:true});
  window.addEventListener("pointerdown", e => {
    if (!active) return;
    if (e.pointerType === "touch") { x = e.clientX + 30; y = e.clientY - 48; }
    rat.classList.remove("is-clicked");
    boem.classList.remove("is-happy");
    void rat.offsetWidth;
    rat.classList.add("is-clicked");
    boem.classList.add("is-happy");
  });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && active) setActive(false);
  });
  boem.addEventListener("error", () => { boem.style.display = "none"; });
  if (matchMedia("(pointer:coarse)").matches) toggle.title = "Toque para ativar; o BoonBoem acompanha seus movimentos na tela.";
})();