(function () {
  const app = document.getElementById("app");
  const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const learned = LS("nl-sciagi-umiem", {});
  const best = LS("nl-quiz-best", {});
  const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const go = (h) => { location.hash = h; };

  // indeks wyszukiwania ściągawek
  const strip = document.createElement("div");
  SHEETS.forEach((s, i) => {
    s.n = i + 1;
    strip.innerHTML = s.html;
    s.search = (s.title + " " + s.sub + " " + s.cat + " " + strip.textContent).toLowerCase();
  });
  const allWords = VOCAB.flatMap((t) => t.words);
  const artChip = (a) => (a ? `<span class="chip ${a}">${a}</span> ` : "");

  /* ---------- powłoka z zakładkami ---------- */
  function shell(tab, header, body) {
    const T = (id, ic, lb, h) => `<a class="tab ${tab === id ? "on" : ""}" href="${h}"><span>${ic}</span>${lb}</a>`;
    app.innerHTML = `${header}<div class="wrap">${body}</div>
      <nav class="tabs">${T("s", "📘", "Ściągawki", "#/")}${T("v", "🔤", "Słownik", "#/v")}${T("q", "🎯", "Quiz", "#/q")}</nav>`;
  }
  const topHeader = (title, sub, extra = "") =>
    `<header class="top"><div class="in"><h1>${title}</h1><div class="sub">${sub}</div>${extra}</div></header>`;

  /* ---------- ŚCIĄGAWKI ---------- */
  let query = "";
  function renderSheets() {
    document.title = "Holenderski – ściągawki";
    const done = SHEETS.filter((s) => learned[s.id]).length;
    const q = query.trim().toLowerCase();
    const list = SHEETS.filter((s) => !q || s.search.includes(q));
    let body = list.length ? "" : `<div class="empty">Nic nie znaleziono 🤷</div>`, last = "";
    list.forEach((s) => {
      if (s.cat !== last) { body += `<div class="cat">${esc(s.cat)}</div>`; last = s.cat; }
      body += `<a class="item" href="#/s/${s.id}"><span class="num">${s.n}</span><span class="ic">${s.icon}</span>
        <span class="tx"><div class="tt">${esc(s.title)}</div><div class="ss">${esc(s.sub)}</div></span>
        ${learned[s.id] ? '<span class="ck">✓</span>' : ""}</a>`;
    });
    const had = document.activeElement && document.activeElement.id === "q";
    shell("s", topHeader("🇳🇱 Ściągawki", `Umiem: ${done} / ${SHEETS.length}`,
      `<div class="bar"><i style="width:${(done / SHEETS.length) * 100}%"></i></div>
       <input id="q" type="search" placeholder="Szukaj reguły (het, perfectum, godzina...)" value="${esc(query)}" autocomplete="off">`), body);
    const input = document.getElementById("q");
    input.addEventListener("input", () => { query = input.value; const p = input.selectionStart; renderSheets(); const n = document.getElementById("q"); n.focus(); n.setSelectionRange(p, p); });
    if (had) input.focus();
  }

  function renderSheet(id) {
    const i = SHEETS.findIndex((s) => s.id === id);
    if (i < 0) return go("#/");
    const s = SHEETS[i], prev = SHEETS[i - 1], next = SHEETS[i + 1];
    document.title = s.title + " – ściągawki";
    shell("s", "", `
      <button class="back" id="back">‹ Wszystkie ściągawki</button>
      <div class="dh"><span class="ic">${s.icon}</span><div><h2>${esc(s.title)}</h2><div class="sub">${s.n}/${SHEETS.length} · ${esc(s.cat)}</div></div></div>
      <article>${s.html}</article>
      <div class="act"><button class="btn ${learned[s.id] ? "done" : "primary"}" id="done">${learned[s.id] ? "✓ Umiem (kliknij, aby cofnąć)" : "Umiem to ✓"}</button></div>
      <div class="nav">
        <button class="btn" id="prev" ${prev ? "" : "disabled"}>‹ ${prev ? esc(prev.title) : ""}</button>
        <button class="btn" id="next" ${next ? "" : "disabled"}>${next ? esc(next.title) : ""} ›</button>
      </div>`);
    document.getElementById("back").onclick = () => go("#/");
    document.getElementById("done").onclick = () => { learned[s.id] = !learned[s.id]; if (!learned[s.id]) delete learned[s.id]; store("nl-sciagi-umiem", learned); renderSheet(id); };
    if (prev) document.getElementById("prev").onclick = () => go("#/s/" + prev.id);
    if (next) document.getElementById("next").onclick = () => go("#/s/" + next.id);
  }

  /* ---------- SŁOWNIK ---------- */
  function renderVocab() {
    document.title = "Słownik";
    let body = `<a class="item" href="#/q/vq:pl2nl:all"><span class="ic">🎲</span><span class="tx"><div class="tt">Szybki quiz ze słówek</div><div class="ss">15 losowych słów ze wszystkich tematów</div></span></a>`;
    VOCAB.forEach((t) => {
      body += `<a class="item" href="#/v/${t.id}"><span class="ic">${t.icon}</span><span class="tx"><div class="tt">${esc(t.title)}</div><div class="ss">${t.words.length} słów</div></span></a>`;
    });
    shell("v", topHeader("🔤 Słownik", `${allWords.length} słów w ${VOCAB.length} tematach`), body);
  }

  function renderTheme(id) {
    const t = VOCAB.find((x) => x.id === id);
    if (!t) return go("#/v");
    document.title = t.title + " – słownik";
    const rows = t.words.map((w) => `<tr><td>${artChip(w.art)}<b>${esc(w.word)}</b></td><td class="pl" tabindex="0">${esc(w.pl)}</td></tr>`).join("");
    shell("v", "", `
      <button class="back" id="back">‹ Słownik</button>
      <div class="dh"><span class="ic">${t.icon}</span><div><h2>${esc(t.title)}</h2><div class="sub">${t.words.length} słów</div></div></div>
      <div class="act" style="margin-top:10px">
        <button class="btn" id="hide">👁️ Ukryj polski (sprawdź się)</button>
      </div>
      <div class="tw"><table class="vt" id="vt"><thead><tr><th>Holenderski</th><th>Polski</th></tr></thead><tbody>${rows}</tbody></table></div>
      <h3 class="h3">Ćwicz ten temat</h3>
      <div class="act col">
        <a class="btn primary" href="#/q/vq:pl2nl:${t.id}">PL → NL</a>
        <a class="btn" href="#/q/vq:nl2pl:${t.id}">NL → PL</a>
        <a class="btn" href="#/q/vq:deHet:${t.id}">de / het</a>
      </div>`);
    document.getElementById("back").onclick = () => go("#/v");
    const vt = document.getElementById("vt");
    document.getElementById("hide").onclick = () => { vt.classList.toggle("hidepl"); document.getElementById("hide").textContent = vt.classList.contains("hidepl") ? "👁️ Pokaż polski" : "👁️ Ukryj polski (sprawdź się)"; };
    vt.addEventListener("click", (e) => { const td = e.target.closest("td.pl"); if (td) td.classList.toggle("show"); });
  }

  /* ---------- QUIZ ---------- */
  const topics = [...new Set(QUIZ.map((x) => x[0]))];
  const fromBank = (arr) => arr.map(([t, q, c, w, e]) => ({ q, correct: c, opts: shuffle([c, ...w]), expl: e }));
  function vocabQs(mode, themeId, n) {
    const pool = themeId === "all" ? allWords : VOCAB.find((t) => t.id === themeId).words;
    const base = themeId === "all" ? allWords : pool;
    const wrongsFor = (w, key) => {
      let cand = shuffle((pool.length >= 5 ? pool : allWords).filter((x) => x[key] !== w[key]));
      const seen = new Set([w[key]]), out = [];
      for (const c of cand) { if (!seen.has(c[key])) { seen.add(c[key]); out.push(c[key]); } if (out.length === 3) break; }
      return out;
    };
    if (mode === "deHet") {
      return shuffle(base.filter((w) => w.art)).slice(0, n).map((w) => ({
        q: `___ <b>${esc(w.word)}</b> <span class="sub">(${esc(w.pl)})</span>`, correct: w.art, opts: ["de", "het"], expl: `<i>${esc(w.nl)}</i> = ${esc(w.pl)}`,
      }));
    }
    return shuffle(base).slice(0, n).map((w) => {
      if (mode === "pl2nl") return { q: `Po holendersku: <b>${esc(w.pl)}</b>`, correct: w.nl, opts: shuffle([w.nl, ...wrongsFor(w, "nl")]), expl: `<i>${esc(w.nl)}</i> = ${esc(w.pl)}` };
      return { q: `Co znaczy: <b>${esc(w.nl)}</b>?`, correct: w.pl, opts: shuffle([w.pl, ...wrongsFor(w, "pl")]), expl: `<i>${esc(w.nl)}</i> = ${esc(w.pl)}` };
    });
  }

  function renderQuizMenu() {
    document.title = "Quiz";
    const sc = (k) => (best[k] ? `<span class="ck sm">najlepszy ${best[k]}</span>` : "");
    let body = `<div class="cat">Szybkie</div>
      <a class="item" href="#/q/mix"><span class="ic">🎲</span><span class="tx"><div class="tt">Mix gramatyki</div><div class="ss">15 losowych pytań z całej bazy (${QUIZ.length})</div></span>${sc("mix")}</a>
      <a class="item" href="#/q/vq:pl2nl:all"><span class="ic">🔤</span><span class="tx"><div class="tt">Słówka PL → NL</div><div class="ss">15 losowych słów</div></span>${sc("vq:pl2nl:all")}</a>
      <a class="item" href="#/q/vq:nl2pl:all"><span class="ic">🔁</span><span class="tx"><div class="tt">Słówka NL → PL</div><div class="ss">15 losowych słów</div></span>${sc("vq:nl2pl:all")}</a>
      <a class="item" href="#/q/vq:deHet:all"><span class="ic">🎯</span><span class="tx"><div class="tt">De czy het – ze słówek</div><div class="ss">15 losowych rzeczowników</div></span>${sc("vq:deHet:all")}</a>
      <div class="cat">Tematy gramatyczne</div>`;
    topics.forEach((t, i) => {
      const n = QUIZ.filter((x) => x[0] === t).length;
      body += `<a class="item" href="#/q/t:${i}"><span class="num">${i + 1}</span><span class="tx"><div class="tt">${esc(t)}</div><div class="ss">${n} pytań</div></span>${sc("t:" + i)}</a>`;
    });
    shell("q", topHeader("🎯 Quiz", "Wybierz zestaw pytań"), body);
  }

  let run = null;
  function startQuiz(key) {
    let qs, title;
    if (key === "mix") { qs = fromBank(shuffle(QUIZ).slice(0, 15)); title = "Mix gramatyki"; }
    else if (key.startsWith("t:")) { const t = topics[+key.slice(2)]; if (!t) return go("#/q"); qs = fromBank(shuffle(QUIZ.filter((x) => x[0] === t))); title = t; }
    else if (key.startsWith("vq:")) {
      const [, mode, th] = key.split(":");
      if (th !== "all" && !VOCAB.find((t) => t.id === th)) return go("#/q");
      qs = vocabQs(mode, th, 15);
      title = { pl2nl: "Słówka PL → NL", nl2pl: "Słówka NL → PL", deHet: "De czy het" }[mode] + (th === "all" ? "" : " · " + VOCAB.find((t) => t.id === th).title);
    } else return go("#/q");
    run = { key, title, qs, i: 0, score: 0, wrong: [], answered: false };
    renderQuestion();
  }

  function renderQuestion() {
    const r = run, q = r.qs[r.i];
    shell("q", "", `
      <button class="back" id="back">‹ Wyjdź z quizu</button>
      <div class="qh"><b>${esc(r.title)}</b><span>${r.i + 1} / ${r.qs.length} · ✓ ${r.score}</span></div>
      <div class="bar"><i style="width:${(r.i / r.qs.length) * 100}%"></i></div>
      <div class="qq">${q.q}</div>
      <div id="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
      <div id="fb"></div>`);
    document.getElementById("back").onclick = () => go("#/q");
    document.getElementById("opts").onclick = (e) => {
      const b = e.target.closest(".opt");
      if (!b || r.answered) return;
      r.answered = true;
      const pick = q.opts[+b.dataset.k], ok = pick === q.correct;
      if (ok) r.score++; else r.wrong.push({ q: q.q, correct: q.correct, pick, expl: q.expl });
      document.querySelectorAll(".opt").forEach((el) => {
        el.disabled = true;
        if (q.opts[+el.dataset.k] === q.correct) el.classList.add("good");
      });
      if (!ok) b.classList.add("bad");
      const last = r.i + 1 >= r.qs.length;
      document.getElementById("fb").innerHTML = `
        <div class="tip ${ok ? "ok" : "warn"}">${ok ? "✅ Dobrze!" : `❌ Poprawnie: <b>${esc(q.correct)}</b>`}${q.expl ? `<div class="ex">${q.expl}</div>` : ""}</div>
        <button class="btn primary" id="next">${last ? "Zobacz wynik" : "Dalej ›"}</button>`;
      document.getElementById("next").onclick = () => { r.i++; r.answered = false; last ? renderResult() : renderQuestion(); window.scrollTo(0, 0); };
      document.getElementById("next").scrollIntoView({ block: "nearest" });
    };
  }

  function renderResult() {
    const r = run, n = r.qs.length, pct = Math.round((r.score / n) * 100);
    const prev = best[r.key] ? +best[r.key].split("/")[0] : -1;
    if (r.score > prev) { best[r.key] = `${r.score}/${n}`; store("nl-quiz-best", best); }
    const emo = pct === 100 ? "🏆" : pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "💪";
    const wrong = r.wrong.map((w) => `<div class="wr"><div>${w.q}</div><div>❌ ${esc(w.pick)} → ✅ <b>${esc(w.correct)}</b></div>${w.expl ? `<div class="sub">${w.expl}</div>` : ""}</div>`).join("");
    shell("q", "", `
      <div class="score"><div class="big">${emo}</div><h2>${r.score} / ${n}</h2><div class="sub">${pct}% · ${esc(r.title)}</div></div>
      <div class="act"><button class="btn primary" id="again">Jeszcze raz</button><button class="btn" id="menu">Menu quizu</button></div>
      ${r.wrong.length ? `<h3 class="h3">Do powtórki (${r.wrong.length})</h3>${wrong}` : `<div class="tip ok">Bez błędów! 🎊</div>`}`);
    document.getElementById("again").onclick = () => startQuiz(r.key);
    document.getElementById("menu").onclick = () => go("#/q");
  }

  /* ---------- router ---------- */
  let listScroll = 0;
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    let m;
    if (!h) { renderSheets(); window.scrollTo(0, listScroll); return; }
    window.scrollTo(0, 0);
    if ((m = h.match(/^s\/(.+)$/))) return renderSheet(m[1]);
    if (h === "v") return renderVocab();
    if ((m = h.match(/^v\/(.+)$/))) return renderTheme(m[1]);
    if (h === "q") return renderQuizMenu();
    if ((m = h.match(/^q\/(.+)$/))) return startQuiz(m[1]);
    if (SHEETS.some((s) => s.id === h)) return renderSheet(h); // stare linki
    go("#/");
  }
  window.addEventListener("scroll", () => { if (!location.hash.replace("#", "").replace("/", "")) listScroll = window.scrollY; }, { passive: true });
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
