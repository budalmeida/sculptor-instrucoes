(function () {
  const C = window.CONTEUDO;
  const main = document.getElementById("conteudo");
  const doca = document.getElementById("doca");
  const topoProg = document.getElementById("topo-prog");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tempo = (t) => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  const pronto = (s) => s.estado === "pronto" && s.fonte;
  const seg = (d) => { if (!d) return 0; const [m, s] = d.split(":").map(Number); return m * 60 + (s || 0); };
  const horas = (t) => { const h = Math.floor(t / 3600), m = Math.round((t % 3600) / 60); return h ? `${h}h ${String(m).padStart(2, "0")}min` : `${m} min`; };

  const todas = [];
  C.modulos.forEach((m, mi) => m.secoes.forEach((s, si) => todas.push({ m, s, mi, si })));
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

  function proxima() {
    let a = P.ultimo && todas.find((x) => chave(x.m, x.s) === P.ultimo && pronto(x.s) && !visto(P.ultimo));
    return a || todas.find((x) => pronto(x.s) && !visto(chave(x.m, x.s)));
  }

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

  function topo() {
    const g = contar(todas);
    topoProg.innerHTML = `<span><strong>${g.feitos}/${g.total}</strong> <span class="txt-longo">aulas assistidas</span></span>${barra(g.feitos, g.total)}`;
  }

  function icone(s, k) {
    if (!pronto(s)) return `<span class="ic breve" aria-hidden="true"></span>`;
    if (visto(k)) return `<span class="ic ok" aria-label="assistida"></span>`;
    const r = P.videos[k], d = seg(s.duracao);
    if (r && r.pos > 5 && d) return `<span class="ic meio" style="--p:${Math.min(95, Math.round((r.pos / d) * 100))}%" aria-label="começada"></span>`;
    return `<span class="ic play" aria-hidden="true"></span>`;
  }

  function listaModulo(m, mi, atual) {
    const lista = m.secoes.map((s) => ({ m, s }));
    const c = contar(lista);
    const prog = c.total
      ? `<div class="mod-prog">${c.feitos === c.total ? "Concluído ✓" : `${c.feitos} de ${c.total} assistidas`}${barra(c.feitos, c.total)}</div>`
      : `<div class="mod-prog">Em breve</div>`;
    return `<section class="modulo" id="m-${m.id}">
      <div class="mod-topo"><div><span class="chip ${c.total ? "" : "cinza"}">Módulo ${mi + 1}</span><h3>${esc(m.nome)}</h3><p>${esc(m.resumo)}</p></div>${prog}</div>
      ${m.secoes.map((s) => {
        const k = chave(m, s);
        const cls = `aula ${pronto(s) ? "" : "breve"} ${atual === k ? "atual" : ""}`;
        const fim = pronto(s) ? `<span class="dur">${esc(s.duracao || "")}</span>` : `<span class="tag-breve">Em breve</span>`;
        const inner = `${icone(s, k)}<span class="nome">${esc(s.nome)}</span>${fim}`;
        return pronto(s) ? `<a class="${cls}" href="#/${k}"${atual === k ? ' aria-current="page"' : ""}>${inner}</a>` : `<div class="${cls}">${inner}</div>`;
      }).join("")}
    </section>`;
  }

  function montarDoca(ant, prox, naAula) {
    const alvo = proxima();
    const link = (x, txt, ic) => x ? `<a href="#/${chave(x.m, x.s)}">${ic}<span class="lbl">${txt}</span></a>` : `<a class="desab" aria-disabled="true">${ic}<span class="lbl">${txt}</span></a>`;
    doca.innerHTML = `<a class="doca-logo" href="#/" aria-label="Início">S.</a>
      <a href="#/" class="${naAula ? "" : "ativo"}">Início</a>
      <a href="#/aulas" class="${location.hash === "#/aulas" ? "ativo" : ""}">Aulas</a>
      ${naAula ? link(ant, "Anterior", "←") + link(prox, "Próxima", "→")
        : alvo ? `<a href="#/${chave(alvo.m, alvo.s)}">▶<span class="lbl">${contar(todas).feitos ? "Continuar" : "Começar"}</span></a>` : ""}`;
  }

  function inicio(rolarAulas) {
    const g = contar(todas);
    const durTotal = todas.filter((x) => pronto(x.s)).reduce((a, x) => a + seg(x.s.duracao), 0);
    const breves = todas.length - g.total;
    const alvo = proxima();
    const primeiro = todas.find((x) => pronto(x.s));
    const cta = alvo
      ? `<a class="btn-preto" href="#/${chave(alvo.m, alvo.s)}">${g.feitos ? "Continuar" : "Começar"} <small>${esc(alvo.s.nome)}</small></a>`
      : g.total ? `<span class="parabens">Você assistiu a todas as aulas disponíveis ✓</span>` : "";
    const capaAlvo = alvo || primeiro;
    main.innerHTML = `
      <section class="hero">
        <p class="rotulo">Instruções para a equipe do salão</p>
        <h1 class="display">Aprenda a usar<br>o Sculptor</h1>
        <p class="lead">Aulas curtas em vídeo, do cadastro do salão ao caixa. Siga na ordem e acompanhe o seu progresso.</p>
        <div class="meta"><span>${C.modulos.length} módulos</span><span>${g.total} aulas (${horas(durTotal)})</span>${breves ? `<span>${breves} em breve</span>` : ""}<span>${g.feitos} ${g.feitos === 1 ? "assistida" : "assistidas"}</span></div>
        ${cta}
      </section>
      ${capaAlvo ? `<div class="capa"><video muted playsinline preload="metadata" src="${esc(capaAlvo.s.fonte)}#t=8" aria-hidden="true"></video>
        <a href="#/${chave(capaAlvo.m, capaAlvo.s)}" aria-label="Assistir ${esc(capaAlvo.s.nome)}"><span class="play"></span><span class="legenda">Módulo ${capaAlvo.mi + 1} · ${esc(capaAlvo.s.nome)}</span></a></div>` : ""}
      <div class="secao-titulo" id="aulas">
        <div><p class="rotulo">Todas as instruções</p><h2 class="h2">Explore cada<br>módulo</h2></div>
        <p>As aulas marcadas como "em breve" aparecem aqui assim que ficarem prontas.</p>
      </div>
      ${C.modulos.map((m, mi) => listaModulo(m, mi, null)).join("")}
      <div class="rodape"><span>O progresso fica salvo neste navegador. Em outro aparelho, ele começa do zero.</span>${g.feitos ? `<button class="link-btn" id="zerar">Zerar meu progresso</button>` : ""}</div>`;
    const z = document.getElementById("zerar");
    if (z) z.addEventListener("click", () => {
      if (z.dataset.ok) { P = { videos: {} }; salvar(); rota(); }
      else { z.dataset.ok = "1"; z.textContent = "Clique de novo para confirmar"; }
    });
    montarDoca(null, null, false);
    if (rolarAulas) requestAnimationFrame(() => document.getElementById("aulas").scrollIntoView());
  }

  function secao(mid, sid) {
    const i = todas.findIndex((x) => x.m.id === mid && x.s.id === sid);
    if (i < 0) return inicio();
    const { m, s, mi, si } = todas[i];
    const k = chave(m, s);
    const prontas = todas.filter((x) => pronto(x.s));
    const pi = prontas.findIndex((x) => chave(x.m, x.s) === k);
    const ant = pi > 0 ? prontas[pi - 1] : null;
    const prox = pi >= 0 && pi < prontas.length - 1 ? prontas[pi + 1] : null;
    const nAv = (s.avisos || []).length;
    const avisos = nAv && pronto(s)
      ? `<section class="avisos"><h2>O que ainda vai mudar no sistema</h2><ul>${s.avisos.map((a) =>
          `<li><button data-t="${a.t}" aria-label="Ir para ${tempo(a.t)}">${tempo(a.t)}</button><span>${esc(a.texto)}</span></li>`).join("")}</ul></section>` : "";
    main.innerHTML = `<a class="voltar" href="#/aulas">Voltar às instruções</a>
      ${pronto(s) ? `<div class="player">${player(s)}</div><p id="retomar" class="retomar" hidden></p>` : `<div class="vazio">Esta aula está sendo preparada e aparece aqui em breve.</div>`}
      <div class="aula-cab">
        <div><span class="chip">Módulo ${mi + 1} · Aula ${si + 1}</span>
          <h1 class="h2">${esc(s.nome)}</h1>
          ${s.resumo ? `<p class="lead">${esc(s.resumo)}</p>` : ""}
          <div class="meta"><span>${esc(m.nome)}</span>${s.duracao ? `<span>${esc(s.duracao)}</span>` : ""}${nAv ? `<span>${nAv} ${nAv === 1 ? "aviso" : "avisos"} de mudança</span>` : ""}</div>
        </div>
        ${pronto(s) ? `<button id="visto" class="btn-visto"></button>` : ""}
      </div>
      ${avisos}
      <div class="neste"><p class="rotulo">Neste módulo</p>${listaModulo(m, mi, k)}</div>`;
    main.querySelectorAll(".avisos button").forEach((b) => b.addEventListener("click", () => pular(+b.dataset.t)));
    montarDoca(ant, prox, true);

    const bv = document.getElementById("visto");
    const atualizar = () => {
      topo();
      if (bv) {
        bv.classList.toggle("ok", visto(k));
        bv.setAttribute("aria-pressed", String(visto(k)));
        bv.textContent = visto(k) ? "✓ Assistida" : "Marcar como assistida";
      }
      const n = main.querySelector(".neste");
      if (n) n.innerHTML = `<p class="rotulo">Neste módulo</p>${listaModulo(m, mi, k)}`;
    };
    atualizar();
    if (bv) bv.addEventListener("click", () => { marcar(k, !visto(k)); atualizar(); });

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
      if (!visto(k) && v.duration && v.currentTime >= v.duration * 0.9) { marcar(k, true); atualizar(); return; }
      const now = Date.now();
      if (now - ultimoSalvo > 3000 && !visto(k)) { reg(k).pos = v.currentTime; salvar(); ultimoSalvo = now; }
    });
    v.addEventListener("pause", () => { if (!visto(k)) { reg(k).pos = v.currentTime; salvar(); } });
    v.addEventListener("ended", () => { if (!visto(k)) { marcar(k, true); atualizar(); } });
  }

  function rota() {
    const h = location.hash.replace(/^#\/?/, "");
    const [mid, sid] = h.split("/");
    topo();
    if (mid && sid) { secao(mid, sid); window.scrollTo(0, 0); }
    else { inicio(mid === "aulas"); if (mid !== "aulas") window.scrollTo(0, 0); }
    main.focus({ preventScroll: true });
  }

  document.title = C.titulo;
  window.addEventListener("hashchange", rota);
  rota();
})();
