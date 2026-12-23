(function () {
  const app = document.getElementById("app");
  const KEY = "nl-sciagi-umiem";
  let learned = {};
  try { learned = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(learned)); } catch (e) {} };

  // indeks wyszukiwania: tytuł + tekst ściągawki
  const strip = document.createElement("div");
  SHEETS.forEach((s, i) => {
    s.n = i + 1;
    strip.innerHTML = s.html;
    s.search = (s.title + " " + s.sub + " " + s.cat + " " + strip.textContent).toLowerCase();
  });

  const esc = (x) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let query = "";

  function renderList() {
    document.title = "Holenderski – ściągawki";
    const done = SHEETS.filter((s) => learned[s.id]).length;
    const q = query.trim().toLowerCase();
    const list = SHEETS.filter((s) => !q || s.search.includes(q));
    let body = "";
    if (!list.length) body = `<div class="empty">Nic nie znaleziono 🤷</div>`;
    let lastCat = "";
    list.forEach((s) => {
      if (s.cat !== lastCat) { body += `<div class="cat">${esc(s.cat)}</div>`; lastCat = s.cat; }
      body += `<a class="item" href="#/${s.id}">
        <span class="num">${s.n}</span><span class="ic">${s.icon}</span>
        <span class="tx"><div class="tt">${esc(s.title)}</div><div class="ss">${esc(s.sub)}</div></span>
        ${learned[s.id] ? '<span class="ck">✓</span>' : ""}</a>`;
    });
    const hadFocus = document.activeElement && document.activeElement.id === "q";
    app.innerHTML = `
      <header class="top"><div class="in">
        <h1>🇳🇱 Holenderski – ściągawki</h1>
        <div class="sub">Umiem: ${done} / ${SHEETS.length}</div>
        <div class="bar"><i style="width:${(done / SHEETS.length) * 100}%"></i></div>
        <input id="q" type="search" placeholder="Szukaj reguły (np. het, perfectum, godzina)" value="${esc(query)}" autocomplete="off">
      </div></header>
      <div class="wrap">${body}</div>`;
    const input = document.getElementById("q");
    input.addEventListener("input", () => { query = input.value; const pos = input.selectionStart; renderList(); const n = document.getElementById("q"); n.focus(); n.setSelectionRange(pos, pos); });
    if (hadFocus) input.focus();
  }

  function renderSheet(id) {
    const i = SHEETS.findIndex((s) => s.id === id);
    if (i < 0) { location.hash = ""; return; }
    const s = SHEETS[i], prev = SHEETS[i - 1], next = SHEETS[i + 1];
    document.title = s.title + " – ściągawki";
    app.innerHTML = `
      <div class="wrap">
        <button class="back" id="back">‹ Wszystkie ściągawki</button>
        <div class="dh"><span class="ic">${s.icon}</span><div><h2>${esc(s.title)}</h2><div class="sub">${s.n}/${SHEETS.length} · ${esc(s.cat)}</div></div></div>
        <article>${s.html}</article>
        <div class="act"><button class="btn ${learned[s.id] ? "done" : "primary"}" id="done">${learned[s.id] ? "✓ Umiem (kliknij, aby cofnąć)" : "Umiem to ✓"}</button></div>
        <div class="nav">
          <button class="btn" id="prev" ${prev ? "" : "disabled"}>‹ ${prev ? esc(prev.title) : ""}</button>
          <button class="btn" id="next" ${next ? "" : "disabled"}>${next ? esc(next.title) : ""} ›</button>
        </div>
      </div>`;
    document.getElementById("back").onclick = () => { location.hash = ""; };
    document.getElementById("done").onclick = () => { learned[s.id] = !learned[s.id]; if (!learned[s.id]) delete learned[s.id]; save(); renderSheet(id); };
    if (prev) document.getElementById("prev").onclick = () => { location.hash = "#/" + prev.id; };
    if (next) document.getElementById("next").onclick = () => { location.hash = "#/" + next.id; };
  }

  let listScroll = 0;
  function route() {
    const m = location.hash.match(/^#\/(.+)$/);
    if (m) { renderSheet(decodeURIComponent(m[1])); window.scrollTo(0, 0); }
    else { renderList(); window.scrollTo(0, listScroll); }
  }
  window.addEventListener("scroll", () => { if (!location.hash) listScroll = window.scrollY; }, { passive: true });
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
