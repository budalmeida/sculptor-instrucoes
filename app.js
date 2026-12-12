(function () {
  const C = window.CONTEUDO;
  const menu = document.getElementById("menu");
  const main = document.getElementById("conteudo");
  const botaoMenu = document.querySelector(".abrir-menu");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tempo = (t) => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  const pronto = (s) => s.estado === "pronto" && s.fonte;

  // lista plana, para "anterior / próximo"
  const todas = [];
  C.modulos.forEach((m) => m.secoes.forEach((s) => todas.push({ m, s })));

  function youtubeId(url) {
    const r = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/.exec(url);
    return r && r[1];
  }
  function driveId(url) {
    const r = /drive\.google\.com\/file\/d\/([\w-]+)/.exec(url);
    return r && r[1];
  }

  function player(s) {
    const yt = youtubeId(s.fonte);
    if (yt) return `<iframe id="yt" src="https://www.youtube-nocookie.com/embed/${yt}?rel=0&enablejsapi=1" title="${esc(s.nome)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    const dr = driveId(s.fonte);
    if (dr) return `<iframe src="https://drive.google.com/file/d/${dr}/preview" title="${esc(s.nome)}" allow="fullscreen" allowfullscreen></iframe>`;
    return `<video id="vid" controls preload="metadata" src="${esc(s.fonte)}"></video>`;
  }

  function pular(t) {
    const v = document.getElementById("vid");
    if (v) { v.currentTime = t; v.play(); return; }
    const y = document.getElementById("yt");
    if (y) {
      y.contentWindow.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [t, true] }), "*");
      y.contentWindow.postMessage(JSON.stringify({ event: "command", func: "playVideo", args: [] }), "*");
    }
  }

  function montarMenu(atual) {
    menu.innerHTML = `<a href="#/" ${!atual ? 'aria-current="page"' : ""}>Início</a>` +
      C.modulos.map((m) => `<h2>${esc(m.nome)}</h2>` + m.secoes.map((s) => {
        const href = `#/${m.id}/${s.id}`;
        const cur = atual === m.id + "/" + s.id ? ' aria-current="page"' : "";
        const tag = pronto(s) ? `<span class="etiqueta dur">${esc(s.duracao || "")}</span>` : `<span class="etiqueta breve">em breve</span>`;
        return `<a href="${href}"${cur} class="${pronto(s) ? "" : "breve"}"><span>${esc(s.nome)}</span>${tag}</a>`;
      }).join("")).join("");
  }

  function inicio() {
    const total = todas.length, prontos = todas.filter((x) => pronto(x.s)).length;
    main.innerHTML = `<h1>Como usar o Sculptor</h1>
      <p class="lead">Vídeos curtos, por módulo, para a equipe do salão. Comece pelos primeiros passos e siga a ordem dos cadastros.</p>
      <p class="progresso">${prontos} de ${total} vídeos prontos.</p>
      <div class="grade">${C.modulos.map((m) => {
        const p = m.secoes.filter(pronto).length;
        const alvo = m.secoes.find(pronto) || m.secoes[0];
        const info = p ? `${p} ${p === 1 ? "vídeo" : "vídeos"}${p < m.secoes.length ? ` · ${m.secoes.length - p} em breve` : ""}` : "Em breve";
        return `<a class="card ${p ? "" : "breve"}" href="#/${m.id}/${alvo.id}"><h3>${esc(m.nome)}</h3><p>${esc(m.resumo)}</p><span class="info">${info}</span></a>`;
      }).join("")}</div>`;
  }

  function secao(mid, sid) {
    const i = todas.findIndex((x) => x.m.id === mid && x.s.id === sid);
    if (i < 0) return inicio();
    const { m, s } = todas[i];
    const ant = todas[i - 1], prox = todas[i + 1];
    const avisos = (s.avisos || []).length && pronto(s)
      ? `<section class="avisos"><h2>O que ainda vai mudar no sistema</h2><ul>${s.avisos.map((a) =>
          `<li><button data-t="${a.t}" aria-label="Ir para ${tempo(a.t)}">${tempo(a.t)}</button>${esc(a.texto)}</li>`).join("")}</ul></section>` : "";
    main.innerHTML = `<div class="trilha"><a href="#/">Início</a> · ${esc(m.nome)}</div>
      <h1>${esc(s.nome)}</h1>
      ${s.resumo ? `<p class="lead">${esc(s.resumo)}</p>` : ""}
      ${pronto(s) ? `<div class="player">${player(s)}</div>` : `<div class="vazio">Este vídeo está sendo preparado e aparece aqui em breve.</div>`}
      ${avisos}
      <div class="navega">
        ${ant ? `<a href="#/${ant.m.id}/${ant.s.id}"><small>Anterior</small>${esc(ant.s.nome)}</a>` : "<span></span>"}
        ${prox ? `<a class="prox" href="#/${prox.m.id}/${prox.s.id}"><small>Próximo</small>${esc(prox.s.nome)}</a>` : "<span></span>"}
      </div>`;
    main.querySelectorAll(".avisos button").forEach((b) => b.addEventListener("click", () => pular(+b.dataset.t)));
  }

  function rota() {
    const [mid, sid] = location.hash.replace(/^#\/?/, "").split("/");
    montarMenu(mid && sid ? mid + "/" + sid : null);
    if (mid && sid) secao(mid, sid); else inicio();
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
  });
  document.title = C.titulo;
  window.addEventListener("hashchange", rota);
  rota();
})();
