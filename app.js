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
  const chave = (m, s) => m.id + "/" + s.id;

  // ---------- progresso (salvo neste navegador) ----------
  const LS = "sculptor-progresso-v1";
  let P;
  try { P = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { P = {}; }
  P.videos = P.videos || {};
  const salvar = () => { try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) {} };
  const reg = (k) => (P.videos[k] = P.videos[k] || { pos: 0, visto: false });
  const visto = (k) => !!(P.videos[k] && P.videos[k].visto);
  function marcar(k, v) { reg(k).visto = v; if (v) P.videos[k].pos = 0; salvar(); }
  function contar(lista) {
    const prontas = lista.filter((x) => pronto(x.s));
    return { feitos: prontas.filter((x) => visto(chave(x.m, x.s))).length, total: prontas.length };
  }
  const barra = (f, t) => `<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${f}"><span style="width:${t ? Math.round((f / t) * 100) : 0}%"></span></div>`;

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
    const g = contar(todas);
    menu.innerHTML = `<a href="#/" ${!atual ? 'aria-current="page"' : ""}>Início</a>
      <div class="menu-prog"><span>${g.feitos} de ${g.total} assistidos</span>${barra(g.feitos, g.total)}</div>` +
      C.modulos.map((m) => `<h2>${esc(m.nome)}</h2>` + m.secoes.map((s) => {
        const k = chave(m, s);
        const cur = atual === k ? ' aria-current="page"' : "";
        const tag = pronto(s) ? `<span class="etiqueta dur">${esc(s.duracao || "")}</span>` : `<span class="etiqueta breve">em breve</span>`;
        const ic = pronto(s) ? `<span class="check ${visto(k) ? "ok" : ""}" aria-label="${visto(k) ? "assistido" : "não assistido"}">${visto(k) ? "✓" : ""}</span>` : `<span class="check vazio-ic"></span>`;
        return `<a href="#/${k}"${cur} class="${pronto(s) ? "" : "breve"}">${ic}<span class="nome">${esc(s.nome)}</span>${tag}</a>`;
      }).join("")).join("");
  }

  function inicio() {
    const g = contar(todas);
    const total = todas.length;
    // continuar: o último aberto que não terminou; senão o primeiro não assistido
    let alvo = P.ultimo && todas.find((x) => chave(x.m, x.s) === P.ultimo && pronto(x.s) && !visto(P.ultimo));
    if (!alvo) alvo = todas.find((x) => pronto(x.s) && !visto(chave(x.m, x.s)));
    const continuar = alvo
      ? `<a class="continuar" href="#/${chave(alvo.m, alvo.s)}">${g.feitos ? "Continuar" : "Começar"}: ${esc(alvo.s.nome)}</a>`
      : g.total ? `<p class="parabens">Você assistiu a todos os vídeos disponíveis. Quando sair um vídeo novo, ele aparece aqui.</p>` : "";
    main.innerHTML = `<h1>Como usar o Sculptor</h1>
      <p class="lead">Vídeos curtos, por módulo, para a equipe do salão. Comece pelos primeiros passos e siga a ordem dos cadastros.</p>
      <div class="geral">
        <div class="geral-txt"><strong>${g.feitos} de ${g.total}</strong> vídeos assistidos${g.total < total ? ` · ${total - g.total} em breve` : ""}</div>
        ${barra(g.feitos, g.total)}
        ${continuar}
      </div>
      <div class="grade">${C.modulos.map((m) => {
        const lista = m.secoes.map((s) => ({ m, s }));
        const c = contar(lista);
        const alvoM = m.secoes.find((s) => pronto(s) && !visto(chave(m, s))) || m.secoes.find(pronto) || m.secoes[0];
        const breves = m.secoes.length - c.total;
        const info = c.total
          ? `${c.feitos} de ${c.total} assistidos${breves ? ` · ${breves} em breve` : ""}`
          : "Em breve";
        return `<a class="card ${c.total ? "" : "breve"} ${c.total && c.feitos === c.total ? "completo" : ""}" href="#/${chave(m, alvoM)}">
          <h3>${esc(m.nome)}${c.total && c.feitos === c.total ? ' <span class="selo">✓ concluído</span>' : ""}</h3>
          <p>${esc(m.resumo)}</p>${c.total ? barra(c.feitos, c.total) : ""}<span class="info">${info}</span></a>`;
      }).join("")}</div>
      ${g.feitos ? `<p class="zerar"><button id="zerar">Zerar meu progresso</button></p>` : ""}
      <p class="nota">O progresso fica salvo neste navegador. Em outro celular ou computador, ele começa do zero.</p>`;
    const z = document.getElementById("zerar");
    if (z) z.addEventListener("click", () => {
      if (z.dataset.ok) { P = { videos: {} }; salvar(); rota(); }
      else { z.dataset.ok = "1"; z.textContent = "Clique de novo para confirmar"; }
    });
  }

  function secao(mid, sid) {
    const i = todas.findIndex((x) => x.m.id === mid && x.s.id === sid);
    if (i < 0) return inicio();
    const { m, s } = todas[i];
    const k = chave(m, s);
    const ant = todas[i - 1], prox = todas[i + 1];
    const avisos = (s.avisos || []).length && pronto(s)
      ? `<section class="avisos"><h2>O que ainda vai mudar no sistema</h2><ul>${s.avisos.map((a) =>
          `<li><button data-t="${a.t}" aria-label="Ir para ${tempo(a.t)}">${tempo(a.t)}</button>${esc(a.texto)}</li>`).join("")}</ul></section>` : "";
    const btnVisto = pronto(s) ? `<button id="visto" class="btn-visto ${visto(k) ? "ok" : ""}" aria-pressed="${visto(k)}">${visto(k) ? "✓ Assistido" : "Marcar como assistido"}</button>` : "";
    main.innerHTML = `<div class="trilha"><a href="#/">Início</a> · ${esc(m.nome)}</div>
      <div class="titulo-linha"><h1>${esc(s.nome)}</h1>${btnVisto}</div>
      ${s.resumo ? `<p class="lead">${esc(s.resumo)}</p>` : ""}
      ${pronto(s) ? `<div class="player">${player(s)}</div><p id="retomar" class="retomar" hidden></p>` : `<div class="vazio">Este vídeo está sendo preparado e aparece aqui em breve.</div>`}
      ${avisos}
      <div class="navega">
        ${ant ? `<a href="#/${chave(ant.m, ant.s)}"><small>Anterior</small>${esc(ant.s.nome)}</a>` : "<span></span>"}
        ${prox ? `<a class="prox" href="#/${chave(prox.m, prox.s)}"><small>Próximo</small>${esc(prox.s.nome)}</a>` : "<span></span>"}
      </div>`;
    main.querySelectorAll(".avisos button").forEach((b) => b.addEventListener("click", () => pular(+b.dataset.t)));

    const bv = document.getElementById("visto");
    const atualizarBotao = () => {
      if (!bv) return;
      bv.classList.toggle("ok", visto(k));
      bv.setAttribute("aria-pressed", String(visto(k)));
      bv.textContent = visto(k) ? "✓ Assistido" : "Marcar como assistido";
    };
    if (bv) bv.addEventListener("click", () => { marcar(k, !visto(k)); atualizarBotao(); montarMenu(k); });

    if (!pronto(s)) return;
    P.ultimo = k; salvar();

    const v = document.getElementById("vid");
    if (!v) return;
    const r = P.videos[k];
    if (r && !r.visto && r.pos > 5) {
      v.addEventListener("loadedmetadata", () => {
        if (r.pos < v.duration - 5) {
          v.currentTime = r.pos;
          const aviso = document.getElementById("retomar");
          aviso.hidden = false;
          aviso.innerHTML = `Continuando de ${tempo(r.pos)}. <button id="do-inicio">Ver do início</button>`;
          document.getElementById("do-inicio").addEventListener("click", () => { v.currentTime = 0; aviso.hidden = true; });
        }
      }, { once: true });
    }
    let ultimoSalvo = 0;
    v.addEventListener("timeupdate", () => {
      const now = Date.now();
      if (!visto(k) && v.duration && v.currentTime >= v.duration * 0.9) {
        marcar(k, true); atualizarBotao(); montarMenu(k); return;
      }
      if (now - ultimoSalvo > 3000 && !visto(k)) { reg(k).pos = v.currentTime; salvar(); ultimoSalvo = now; }
    });
    v.addEventListener("pause", () => { if (!visto(k)) { reg(k).pos = v.currentTime; salvar(); } });
    v.addEventListener("ended", () => { if (!visto(k)) { marcar(k, true); atualizarBotao(); montarMenu(k); } });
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
