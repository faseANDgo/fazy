/* Ściągawki z niderlandzkiego – treść.
   Każda ściągawka: {id, cat, icon, title, sub, html}. */

const D = (x) => `<span class="chip de">${x}</span>`;
const H = (x) => `<span class="chip het">${x}</span>`;
const tbl = (head, rows, cls = "") =>
  `<div class="tw"><table class="${cls}">` +
  (head ? `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` : "") +
  `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const h = (x) => `<h3>${x}</h3>`;
const tip = (x) => `<div class="tip">💡 ${x}</div>`;
const warn = (x) => `<div class="tip warn">⚠️ ${x}</div>`;
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const p = (x) => `<p>${x}</p>`;

const SHEETS = [
  /* ================= RZECZOWNIKI ================= */
  {
    id: "het-de", cat: "Rzeczowniki", icon: "🎯", title: "De czy het?",
    sub: "Reguły rodzajników",
    html:
      p(`Ok. <b>75%</b> rzeczowników to ${D("de")}, ok. <b>25%</b> to ${H("het")}. Liczba mnoga to zawsze ${D("de")}. <b>Gdy żadna reguła nie pasuje – strzelaj DE.</b>`) +
      h("DE") +
      tbl(["Reguła", "Przykład"], [
        ["Liczba mnoga", "<i>de huizen</i>"],
        ["Końcówka <b>-ing</b>", "<i>de wandeling</i>"],
        ["Końcówka <b>-heid</b>", "<i>de vrijheid, de gezondheid</i>"],
        ["Końcówki <b>-teit, -tie, -ie</b>", "<i>de universiteit, de situatie, de familie</i>"],
        ["Końcówki <b>-schap, -ling, -ij</b>", "<i>de vriendschap, de bakkerij</i>"],
        ["Osoby i zawody; końcówki <b>-er, -aar, -ist, -ster</b>", "<i>de leraar, de dokter</i>"],
        ["Dni, miesiące, pory roku", "<i>de maandag, de zomer</i>"],
        ["Owoce, drzewa, rośliny", "<i>de appel, de eik</i>"],
      ]) +
      h("HET") +
      tbl(["Reguła", "Przykład"], [
        ["Zdrobnienia <b>-je, -tje, -pje, -kje, -etje</b>", "<i>het meisje, het huisje</i>"],
        ["Końcówki <b>-ment, -sel, -isme, -um, -ium</b>", "<i>het appartement</i>"],
        ["Języki", "<i>het Nederlands, het Pools</i>"],
        ["Strony świata i metale", "<i>het noorden, het goud</i>"],
        ["Czasownik jako rzeczownik", "<i>het eten, het leven</i>"],
        ["Przedrostek <b>ge-</b> (zwykle)", "<i>het gebouw, het gezin</i>"],
        ["Kolory jako rzeczownik", "<i>het rood, het blauw</i>"],
      ]) +
      warn(`Zdrobnienie wygrywa z regułą osób: <i>het meisje</i> (dziewczynka), a nie <i>de meisje</i>.`) +
      h("Rzeczowniki złożone") +
      p(`Rodzajnik wyznacza <b>ostatni człon</b>: <i>het huis + de deur → de huisdeur</i>, <i>de tafel + het kleed → het tafelkleed</i>.`) +
      h("Zaimki wskazujące") +
      tbl(null, [[`${D("de")}-woord`, "<i>deze, die</i>"], [`${H("het")}-woord`, "<i>dit, dat</i>"]]),
  },
  {
    id: "meervoud", cat: "Rzeczowniki", icon: "➕", title: "Liczba mnoga",
    sub: "-en, -s, -'s, -eren",
    html:
      tbl(["Końcówka", "Kiedy", "Przykład"], [
        ["<b>-en</b>", "domyślnie (większość)", "<i>boek → boeken</i>"],
        ["<b>-s</b>", "-el, -em, -en, -er, -aar, -je", "<i>tafel → tafels, bakker → bakkers, meisje → meisjes</i>"],
        ["<b>-'s</b>", "kończy się na a, i, o, u, y", "<i>foto → foto's, baby → baby's, paraplu → paraplu's</i>"],
        ["<b>-eren</b>", "kilka słów (zapamiętać)", "<i>kind → kinderen, ei → eieren, blad → bladeren, volk → volkeren</i>"],
        ["<b>-eeën</b>", "-ee", "<i>zee → zeeën, idee → ideeën</i>"],
      ]) +
      h("Zmiany w pisowni") +
      tbl(["Reguła", "Przykład"], [
        ["Długa samogłoska: podwójna → pojedyncza", "<i>maan → manen, boom → bomen</i>"],
        ["Krótka samogłoska: spółgłoska podwójna", "<i>man → mannen, bed → bedden, zit → zitten</i>"],
        ["f → v", "<i>brief → brieven, hoef → hoeven</i>"],
        ["s → z", "<i>huis → huizen, reis → reizen</i>"],
      ]) +
      h("Nieregularne – warto znać") +
      tbl(null, [
        ["<i>stad → steden</i>", "<i>schip → schepen</i>"],
        ["<i>dag → dagen</i>", "<i>weg → wegen</i>"],
        ["<i>glas → glazen</i>", "<i>lid → leden</i>"],
        ["<i>man → mannen</i>", "<i>vrouw → vrouwen</i>"],
        ["<i>persoon → personen</i>", "<i>kind → kinderen</i>"],
      ]) +
      tip(`W liczbie mnogiej rodzajnik to zawsze ${D("de")}: <i>de huizen, de kinderen</i>.`),
  },
  {
    id: "verkleinwoord", cat: "Rzeczowniki", icon: "🔹", title: "Zdrobnienia",
    sub: "-je, -tje, -etje, -pje, -kje",
    html:
      p(`Zdrobnienie jest zawsze ${H("het")}. Liczba mnoga: <b>-s</b> (<i>huisjes</i>).`) +
      tbl(["Końcówka", "Po czym", "Przykład"], [
        ["<b>-je</b>", "większość spółgłosek (d, t, k, s, f, b...)", "<i>huis → huisje, hond → hondje, boek → boekje</i>"],
        ["<b>-tje</b>", "samogłoska, dyftong, <i>-el, -en, -er</i>, długa samogłoska + l/n/r", "<i>tafel → tafeltje, auto → autootje, tuin → tuintje, school → schooltje</i>"],
        ["<b>-etje</b>", "krótka samogłoska + l, n, r, ng", "<i>man → mannetje, bal → balletje, pan → pannetje, ring → ringetje</i>"],
        ["<b>-pje</b>", "po -m", "<i>boom → boompje, bloem → bloempje</i>"],
        ["<b>-kje</b>", "po -ing", "<i>koning → koninkje, woning → woninkje</i>"],
      ]) +
      tip(`Zdrobnień używa się też z czułością: <i>een kopje koffie</i>, <i>een momentje</i>, <i>een beetje</i>.`),
  },
  {
    id: "hoeveelheid", cat: "Rzeczowniki", icon: "⚖️", title: "Ilość i określniki",
    sub: "veel, weinig, alle, iets, niets...",
    html:
      tbl(["Holenderski", "Znaczenie"], [
        ["<i>veel / weinig</i>", "dużo / mało"],
        ["<i>een beetje</i>", "trochę"],
        ["<i>een paar</i>", "kilka"],
        ["<i>genoeg</i>", "dosyć"],
        ["<i>te veel / te weinig</i>", "za dużo / za mało"],
        ["<i>alle</i> + l.mn., <i>al het</i> + het-woord", "wszystkie, całe"],
        ["<i>elk</i> (het-woord), <i>elke</i> (de-woord)", "każdy"],
        ["<i>sommige, andere, beide</i>", "niektóre, inne, obaj"],
        ["<i>geen</i>", "żaden, brak"],
      ]) +
      h("Zaimki nieokreślone") +
      tbl(null, [
        ["<i>iemand / niemand / iedereen</i>", "ktoś / nikt / każdy"],
        ["<i>iets / niets / alles</i>", "coś / nic / wszystko"],
        ["<i>ergens / nergens / overal</i>", "gdzieś / nigdzie / wszędzie"],
      ]) +
      h("Częstotliwość") +
      tbl(null, [
        ["<i>altijd</i>", "zawsze"], ["<i>meestal</i>", "zwykle"], ["<i>vaak</i>", "często"],
        ["<i>soms</i>", "czasem"], ["<i>zelden</i>", "rzadko"], ["<i>nooit</i>", "nigdy"],
      ]),
  },

  /* ================= ZAIMKI ================= */
  {
    id: "persoonlijk", cat: "Zaimki", icon: "🧑", title: "Zaimki osobowe i dzierżawcze",
    sub: "ik, je, hij... mijn, jouw...",
    html:
      tbl(["Podmiot (akcent / słaby)", "Dopełnienie", "Dzierżawczy"], [
        ["<i>ik</i>", "<i>mij / me</i>", "<i>mijn</i>"],
        ["<i>jij / je</i>", "<i>jou / je</i>", "<i>jouw / je</i>"],
        ["<i>u</i> (formalnie)", "<i>u</i>", "<i>uw</i>"],
        ["<i>hij</i>", "<i>hem</i>", "<i>zijn</i>"],
        ["<i>zij / ze</i>", "<i>haar</i>", "<i>haar</i>"],
        ["<i>het</i>", "<i>het</i>", "<i>zijn</i>"],
        ["<i>wij / we</i>", "<i>ons</i>", "<i>ons</i> (het) / <i>onze</i> (de)"],
        ["<i>jullie</i>", "<i>jullie</i>", "<i>jullie</i>"],
        ["<i>zij / ze</i> (oni)", "<i>hen, hun / ze</i>", "<i>hun</i>"],
      ]) +
      tip(`<b>Je</b> do znajomych, <b>u</b> do nieznajomych, starszych i w urzędach. W razie wątpliwości na egzaminie: <b>u</b>.`) +
      tip(`W mowie i na egzaminie bezpiecznie używaj <i>ze</i> zamiast <i>hen/hun</i>.`) +
      warn(`<i>ons</i> przy ${H("het")}-woord, <i>onze</i> przy ${D("de")}-woord i liczbie mnogiej: <i>ons huis, onze auto</i>.`),
  },
  {
    id: "aanwijzend", cat: "Zaimki", icon: "👉", title: "Dit, dat, deze, die",
    sub: "Zaimki wskazujące",
    html:
      tbl(["", `${D("de")}-woord i l.mn.`, `${H("het")}-woord`], [
        ["Blisko (ten)", "<i>deze</i>", "<i>dit</i>"],
        ["Daleko (tamten)", "<i>die</i>", "<i>dat</i>"],
      ]) +
      tbl(null, [
        ["<i>Deze man is mijn buurman.</i>", "Ten pan jest moim sąsiadem."],
        ["<i>Dit boek is leuk.</i>", "Ta książka jest fajna."],
        ["<i>Die tas is van mij.</i>", "Tamta torba jest moja."],
        ["<i>Wat is dat?</i>", "Co to jest?"],
        ["<i>Wie is dat?</i>", "Kto to jest?"],
      ]) +
      tip(`Samo <i>dit</i> / <i>dat</i> (bez rzeczownika) używasz do rzeczy ogólnych: <i>Dit is mijn zus.</i>`),
  },
  {
    id: "wederkerend", cat: "Zaimki", icon: "🔄", title: "Zaimki zwrotne",
    sub: "me, je, zich, ons",
    html:
      tbl(["Osoba", "Zaimek", "Przykład"], [
        ["ik", "<b>me</b>", "<i>Ik schaam me.</i>"],
        ["jij", "<b>je</b>", "<i>Jij vergist je.</i>"],
        ["u", "<b>zich</b>", "<i>U haast zich.</i>"],
        ["hij / zij / het", "<b>zich</b>", "<i>Hij voelt zich ziek.</i>"],
        ["wij", "<b>ons</b>", "<i>Wij vergissen ons.</i>"],
        ["jullie", "<b>je</b>", "<i>Jullie haasten je.</i>"],
        ["zij (oni)", "<b>zich</b>", "<i>Zij herinneren zich dat.</i>"],
      ]) +
      h("Częste czasowniki zwrotne") +
      tbl(null, [
        ["<i>zich herinneren</i>", "pamiętać"],
        ["<i>zich vergissen</i>", "pomylić się"],
        ["<i>zich voelen</i>", "czuć się"],
        ["<i>zich haasten</i>", "spieszyć się"],
        ["<i>zich schamen</i>", "wstydzić się"],
        ["<i>zich afvragen</i>", "zastanawiać się"],
        ["<i>zich verheugen op</i>", "cieszyć się na"],
        ["<i>zich ergeren aan</i>", "irytować się czymś"],
      ]) +
      tip(`<i>wassen, aankleden, scheren</i> zwykle bez zaimka: <i>Ik was mijn handen / Ik kleed me aan.</i>`),
  },
  {
    id: "betrekkelijk", cat: "Zaimki", icon: "🔗", title: "Zaimki względne",
    sub: "die, dat, wat, waar",
    html:
      tbl(["Zaimek", "Kiedy", "Przykład"], [
        ["<b>die</b>", `po ${D("de")}-woord i l.mn.`, "<i>De man die daar staat, is mijn vader.</i>"],
        ["<b>dat</b>", `po ${H("het")}-woord`, "<i>Het boek dat ik lees, is leuk.</i>"],
        ["<b>wat</b>", "po <i>alles, iets, niets, veel, het enige</i> i do całego zdania", "<i>Alles wat je zegt, is waar.</i>"],
        ["<b>waar + przyimek</b>", "rzeczy po przyimku", "<i>Het huis waar ik in woon.</i>"],
        ["<b>przyimek + wie</b>", "osoby po przyimku", "<i>De man met wie ik werk.</i>"],
      ]) +
      warn(`W zdaniu względnym <b>czasownik stoi na końcu</b>: <i>...die ik gisteren zag.</i>`),
  },
  {
    id: "er", cat: "Zaimki", icon: "📍", title: "Słówko ER",
    sub: "4 użycia",
    html:
      tbl(["Użycie", "Przykład"], [
        ["1. <b>Tam</b> (miejsce już wspomniane)", "<i>Ga je naar Utrecht? Ja, ik ga er morgen heen.</i>"],
        ["2. <b>Jest / są</b>", "<i>Er is een probleem. Er staan drie auto's voor de deur.</i>"],
        ["3. <b>Ilość</b> (zastępuje rzeczownik)", "<i>Heb je broers? Ja, ik heb er twee.</i>"],
        ["4. <b>er + przyimek</b> (rzecz)", "<i>Ik wacht erop. Ik denk eraan.</i>"],
      ]) +
      h("Er + przyimek") +
      tbl(null, [
        ["<i>erop, eraan, ermee, ervoor</i>", "na tym, przy tym, tym, za to"],
        ["<i>erin, eruit, ernaar, erover</i>", "w tym, z tego, do tego, o tym"],
      ]) +
      tip(`O osobach nie używasz <i>er</i>: <i>Ik wacht op hem.</i> (nie <i>erop</i>).`) +
      tip(`Pytanie: <i>waar</i> + przyimek: <i>Waarop wacht je? Waarmee kom je?</i>`),
  },

  /* ================= CZASOWNIKI ================= */
  {
    id: "presens", cat: "Czasowniki", icon: "⏱️", title: "Czas teraźniejszy",
    sub: "Końcówki i inwersja",
    html:
      tbl(["Osoba", "Reguła", "werken"], [
        ["ik", "temat", "<i>ik werk</i>"],
        ["jij / u / hij / zij / het", "temat + <b>t</b>", "<i>jij werkt, hij werkt</i>"],
        ["wij / jullie / zij", "bezokolicznik (-en)", "<i>wij werken</i>"],
      ]) +
      tip(`Temat = bezokolicznik bez <i>-en</i>: <i>werken → werk</i>, <i>maken → maak</i>.`) +
      warn(`<b>Inwersja:</b> przy <i>jij</i> po czasowniku znika -t: <i>Werk je?</i> ale <i>Werkt u?</i> (u zachowuje -t).`) +
      h("Pisownia tematu") +
      tbl(null, [
        ["Temat na <b>-t</b> – bez drugiego t", "<i>hij zit, hij praat</i>"],
        ["Temat na <b>-d</b> – dochodzi t", "<i>hij vindt, hij wordt</i>"],
        ["v → f, z → s", "<i>leven → ik leef, lezen → ik lees</i>"],
      ]) +
      h("Najważniejsze nieregularne") +
      tbl(["", "ik", "jij / u", "hij", "wij"], [
        ["<b>zijn</b>", "ben", "bent", "is", "zijn"],
        ["<b>hebben</b>", "heb", "hebt", "heeft", "hebben"],
        ["<b>gaan</b>", "ga", "gaat", "gaat", "gaan"],
        ["<b>doen</b>", "doe", "doet", "doet", "doen"],
        ["<b>komen</b>", "kom", "komt", "komt", "komen"],
        ["<b>weten</b>", "weet", "weet", "weet", "weten"],
      ], "small") +
      tip(`Inwersja: <i>Ben je moe?</i>, <i>Heb je tijd?</i>, <i>Ga je mee?</i>`),
  },
  {
    id: "modaal", cat: "Czasowniki", icon: "🔑", title: "Czasowniki modalne",
    sub: "kunnen, moeten, willen, mogen, zullen",
    html:
      tbl(["Bezokol.", "ik", "jij / u", "hij", "wij", "Znaczenie"], [
        ["<b>kunnen</b>", "kan", "kunt / kan", "kan", "kunnen", "móc, umieć"],
        ["<b>moeten</b>", "moet", "moet", "moet", "moeten", "musieć"],
        ["<b>willen</b>", "wil", "wilt / wil", "wil", "willen", "chcieć"],
        ["<b>mogen</b>", "mag", "mag", "mag", "mogen", "wolno, móc"],
        ["<b>zullen</b>", "zal", "zult / zal", "zal", "zullen", "przyszłość / propozycja"],
      ], "small") +
      tbl(["Czasownik", "Przykład"], [
        ["<b>kunnen</b>", "<i>Ik kan zwemmen. Kunt u mij helpen?</i>"],
        ["<b>moeten</b>", "<i>Ik moet werken.</i>"],
        ["<b>willen</b>", "<i>Ik wil graag een kop koffie.</i>"],
        ["<b>mogen</b>", "<i>Mag ik binnenkomen? (wolno?)</i>"],
        ["<b>hoeven</b> (+niet)", "<i>Je hoeft niet te komen. (nie musisz)</i>"],
        ["<b>zullen</b>", "<i>Zal ik de deur openen?</i>"],
      ]) +
      warn(`Drugi czasownik jest <b>na końcu</b> w bezokoliczniku i <b>bez „te”</b>: <i>Ik moet morgen vroeg opstaan.</i>`) +
      tip(`Uprzejmie: <i>Zou u mij kunnen helpen?</i>, <i>Ik zou graag...</i>`),
  },
  {
    id: "scheidbaar", cat: "Czasowniki", icon: "✂️", title: "Czasowniki rozdzielne",
    sub: "opbellen, aankomen, meenemen",
    html:
      p(`Przedrostek odrywa się i ląduje <b>na końcu</b> zdania (w zdaniu głównym).`) +
      tbl(["Sytuacja", "Przykład"], [
        ["Teraźniejszy", "<i>Ik bel je morgen op.</i>"],
        ["Perfectum", "<i>Ik heb je opgebeld.</i> (<b>ge</b> w środku)"],
        ["Z modalnym", "<i>Ik moet je opbellen.</i> (razem)"],
        ["Zdanie podrzędne", "<i>..., omdat ik je opbel.</i> (razem)"],
        ["Rozkaz", "<i>Bel me op!</i>"],
      ]) +
      h("Często używane") +
      tbl(null, [
        ["<i>opstaan</i>", "wstać"], ["<i>aankomen</i>", "przyjechać"],
        ["<i>meenemen</i>", "zabrać ze sobą"], ["<i>uitgaan</i>", "wyjść"],
        ["<i>terugkomen</i>", "wrócić"], ["<i>binnenkomen</i>", "wejść"],
        ["<i>afspreken</i>", "umówić się"], ["<i>invullen</i>", "wypełnić"],
        ["<i>opruimen</i>", "posprzątać"], ["<i>schoonmaken</i>", "wyczyścić"],
      ]) +
      warn(`Nierozdzielne (stałe) przedrostki: <b>be-, ge-, er-, her-, ont-, ver-</b>: <i>Ik begrijp het.</i>, <i>Ik vertel het.</i>`),
  },
  {
    id: "perfectum", cat: "Czasowniki", icon: "⏮️", title: "Perfectum",
    sub: "hebben / zijn + voltooid deelwoord",
    html:
      p(`<b>hebben / zijn</b> (druga pozycja) + <b>imiesłów</b> (na końcu): <i>Ik heb gisteren gewerkt.</i>`) +
      h("Tworzenie imiesłowu") +
      tbl(["Reguła", "Przykład"], [
        ["<b>ge</b> + temat + <b>t / d</b>", "<i>werken → gewerkt, wonen → gewoond</i>"],
        ["Bez <b>ge-</b>: be-, ge-, er-, her-, ont-, ver-", "<i>vertellen → verteld, ontmoeten → ontmoet</i>"],
        ["Rozdzielne: <b>ge</b> w środku", "<i>opbellen → opgebeld</i>"],
      ]) +
      h("’t kofschip: t czy d?") +
      p(`Sprawdź <b>ostatnią literę tematu bezokolicznika</b> (przed -en). Jeśli to <b>t, k, f, s, ch, p</b> → końcówka <b>-t</b>. Inaczej → <b>-d</b>.`) +
      tbl(null, [
        ["<i>werken</i> (k)", "<i>gewerkt</i>"],
        ["<i>missen</i> (s)", "<i>gemist</i>"],
        ["<i>leven</i> (v)", "<i>geleefd</i>"],
        ["<i>reizen</i> (z)", "<i>gereisd</i>"],
        ["<i>wonen</i> (n)", "<i>gewoond</i>"],
      ]) +
      h("Hebben czy zijn?") +
      tbl(["Pomocniczy", "Kiedy"], [
        ["<b>zijn</b>", "ruch do celu / zmiana stanu: <i>gaan, komen, vertrekken, aankomen, blijven, worden, vallen, zijn</i>"],
        ["<b>hebben</b>", "cała reszta"],
      ]) +
      tbl(null, [
        ["<i>Ik ben naar huis gegaan.</i>", ""],
        ["<i>Ik heb gewerkt.</i>", ""],
        ["<i>Ik ben in Utrecht geweest.</i>", ""],
      ]) +
      tip(`W rozmowie używaj <b>perfectum</b>. Dla <i>zijn, hebben</i> i czasowników modalnych zawsze <b>imperfectum</b>: <i>Ik was ziek. Ik moest werken.</i>`),
  },
  {
    id: "imperfectum", cat: "Czasowniki", icon: "⏪", title: "Imperfectum",
    sub: "werkte, woonde, was, had",
    html:
      tbl(["", "Liczba poj.", "Liczba mn."], [
        ["Regularne (t)", "<i>ik werkte</i>", "<i>wij werkten</i>"],
        ["Regularne (d)", "<i>ik woonde</i>", "<i>wij woonden</i>"],
      ]) +
      tip(`Wybór <b>-te / -de</b> jak w ’t kofschip: sprawdź literę przed -en w bezokoliczniku. <i>leven → leefde</i>, <i>reizen → reisde</i>, <i>werken → werkte</i>.`) +
      h("Najważniejsze") +
      tbl(["Bezokol.", "Poj.", "Mn."], [
        ["<b>zijn</b>", "was", "waren"], ["<b>hebben</b>", "had", "hadden"],
        ["<b>gaan</b>", "ging", "gingen"], ["<b>komen</b>", "kwam", "kwamen"],
        ["<b>kunnen</b>", "kon", "konden"], ["<b>willen</b>", "wilde", "wilden"],
        ["<b>moeten</b>", "moest", "moesten"], ["<b>mogen</b>", "mocht", "mochten"],
        ["<b>zullen</b>", "zou", "zouden"],
      ]) +
      tip(`Użycie: opowieści, opisy, <i>was / had</i> i czasowniki modalne. Rozmowa o zakończonym zdarzeniu → perfectum.`),
  },
  {
    id: "onregelmatig", cat: "Czasowniki", icon: "📚", title: "Czasowniki nieregularne",
    sub: "Tabela 50 czasowników",
    html:
      p(`Skrót: <b>(z)</b> = pomocniczy <i>zijn</i>, reszta <i>hebben</i>.`) +
      tbl(["Bezokol.", "Impf. poj.", "Impf. mn.", "Imiesłów"], [
        ["zijn", "was", "waren", "geweest (z)"], ["hebben", "had", "hadden", "gehad"],
        ["worden", "werd", "werden", "geworden (z)"], ["gaan", "ging", "gingen", "gegaan (z)"],
        ["komen", "kwam", "kwamen", "gekomen (z)"], ["doen", "deed", "deden", "gedaan"],
        ["zien", "zag", "zagen", "gezien"], ["geven", "gaf", "gaven", "gegeven"],
        ["nemen", "nam", "namen", "genomen"], ["staan", "stond", "stonden", "gestaan"],
        ["zitten", "zat", "zaten", "gezeten"], ["liggen", "lag", "lagen", "gelegen"],
        ["lopen", "liep", "liepen", "gelopen"], ["eten", "at", "aten", "gegeten"],
        ["drinken", "dronk", "dronken", "gedronken"], ["schrijven", "schreef", "schreven", "geschreven"],
        ["lezen", "las", "lazen", "gelezen"], ["spreken", "sprak", "spraken", "gesproken"],
        ["vinden", "vond", "vonden", "gevonden"], ["denken", "dacht", "dachten", "gedacht"],
        ["brengen", "bracht", "brachten", "gebracht"], ["kopen", "kocht", "kochten", "gekocht"],
        ["weten", "wist", "wisten", "geweten"], ["kunnen", "kon", "konden", "gekund"],
        ["willen", "wilde", "wilden", "gewild"], ["moeten", "moest", "moesten", "gemoeten"],
        ["mogen", "mocht", "mochten", "gemogen"], ["blijven", "bleef", "bleven", "gebleven (z)"],
        ["beginnen", "begon", "begonnen", "begonnen (z)"], ["houden", "hield", "hielden", "gehouden"],
        ["laten", "liet", "lieten", "gelaten"], ["slapen", "sliep", "sliepen", "geslapen"],
        ["vallen", "viel", "vielen", "gevallen (z)"], ["vragen", "vroeg", "vroegen", "gevraagd"],
        ["krijgen", "kreeg", "kregen", "gekregen"], ["rijden", "reed", "reden", "gereden"],
        ["zoeken", "zocht", "zochten", "gezocht"], ["kiezen", "koos", "kozen", "gekozen"],
        ["verliezen", "verloor", "verloren", "verloren"], ["vertrekken", "vertrok", "vertrokken", "vertrokken (z)"],
        ["begrijpen", "begreep", "begrepen", "begrepen"], ["ontvangen", "ontving", "ontvingen", "ontvangen"],
        ["heten", "heette", "heetten", "geheten"], ["helpen", "hielp", "hielpen", "geholpen"],
        ["trekken", "trok", "trokken", "getrokken"], ["sluiten", "sloot", "sloten", "gesloten"],
        ["vliegen", "vloog", "vlogen", "gevlogen"], ["winnen", "won", "wonnen", "gewonnen"],
        ["zingen", "zong", "zongen", "gezongen"], ["zwemmen", "zwom", "zwommen", "gezwommen"],
        ["breken", "brak", "braken", "gebroken"], ["verkopen", "verkocht", "verkochten", "verkocht"],
      ], "small"),
  },
  {
    id: "toekomst", cat: "Czasowniki", icon: "🔮", title: "Przyszłość i czynność trwająca",
    sub: "gaan, zullen, aan het",
    html:
      tbl(["Konstrukcja", "Użycie", "Przykład"], [
        ["Teraźniejszy + czas", "plan z określonym czasem", "<i>Morgen werk ik thuis.</i>"],
        ["<b>gaan</b> + bezokol.", "plan, bliska przyszłość", "<i>Ik ga morgen werken. Het gaat regenen.</i>"],
        ["<b>zullen</b> + bezokol.", "obietnica, przypuszczenie, oferta", "<i>Ik zal je bellen. Zal ik helpen?</i>"],
        ["<b>aan het</b> + bezokol.", "robię teraz (trwa)", "<i>Ik ben aan het koken.</i>"],
        ["<b>zitten / staan / liggen / lopen te</b> + bezokol.", "robię w pozycji", "<i>Ik zit te lezen.</i>"],
        ["<b>bezig zijn met</b>", "zajęty czymś", "<i>Ik ben bezig met mijn huiswerk.</i>"],
      ]) +
      warn(`Czasownik w bezokoliczniku jest <b>na końcu</b>: <i>Ik ga morgen naar Utrecht reizen.</i>`),
  },
  {
    id: "gebiedend", cat: "Czasowniki", icon: "📣", title: "Tryb rozkazujący",
    sub: "Komendy i prośby",
    html:
      tbl(["Forma", "Reguła", "Przykład"], [
        ["Ty (jij)", "temat", "<i>Kom hier! Wacht even.</i>"],
        ["Pan/Pani (u)", "temat + <i>u</i> lub temat", "<i>Komt u binnen. / Kom binnen.</i>"],
        ["My", "<i>laten we</i> + bezokol.", "<i>Laten we gaan!</i>"],
        ["Zakaz", "<i>niet</i> + bezokol.", "<i>Niet roken! Niet rennen!</i>"],
        ["<b>zijn</b>", "wees", "<i>Wees stil! Wees voorzichtig!</i>"],
      ]) +
      h("Uprzejmie") +
      tbl(null, [
        ["<i>Kunt u ... alstublieft ...?</i>", "Czy mógłby Pan/Pani ... proszę?"],
        ["<i>Mag ik ...?</i>", "Czy mogę ...?"],
        ["<i>Zou u ... willen ...?</i>", "Czy zechciałby Pan/Pani ...?"],
        ["<i>Graag!</i>", "Chętnie!"],
      ]) +
      tip(`Dodaj <i>even</i>, <i>maar</i>, <i>alsjeblieft</i> – brzmi miękko: <i>Kom maar binnen.</i>`),
  },
  {
    id: "passief", cat: "Czasowniki", icon: "🔁", title: "Strona bierna",
    sub: "worden + imiesłów",
    html:
      tbl(["Czas", "Konstrukcja", "Przykład"], [
        ["Teraźniejszy", "<b>wordt / worden</b> + imiesłów", "<i>Het huis wordt gebouwd.</i>"],
        ["Imperfectum", "<b>werd / werden</b> + imiesłów", "<i>Het huis werd gebouwd.</i>"],
        ["Perfectum", "<b>is / zijn</b> + imiesłów", "<i>Het huis is gebouwd.</i>"],
      ]) +
      tbl(null, [
        ["Wykonawca: <b>door</b>", "<i>Het boek is geschreven door een Belg.</i>"],
        ["Bezosobowo: <b>er wordt</b>", "<i>Er wordt gewerkt. Hier wordt Nederlands gesproken.</i>"],
        ["Z modalnym", "<i>Het moet vandaag gedaan worden.</i>"],
      ]) +
      warn(`W perfectum nie pisz <i>geworden</i>: <i>De brief is verstuurd.</i> (nie <i>is verstuurd geworden</i>)`),
  },
  {
    id: "omte", cat: "Czasowniki", icon: "➡️", title: "Om te / te + bezokolicznik",
    sub: "Kiedy „te”",
    html:
      tbl(["Wzorzec", "Przykład"], [
        ["<b>om ... te</b> (cel: żeby)", "<i>Ik leer Nederlands om te kunnen werken.</i>"],
        ["<b>zonder ... te</b>", "<i>Hij ging weg zonder te groeten.</i>"],
        ["<b>in plaats van ... te</b>", "<i>In plaats van te bellen, stuurde ik een mail.</i>"],
        ["bezokol. po przymiotniku / rzeczowniku", "<i>Het is leuk om te leren.</i>"],
      ]) +
      h("Czasowniki Z „te”") +
      p(`<i>proberen, beginnen, vergeten, durven, besluiten, beloven, hopen, lijken, hoeven</i>`) +
      tbl(null, [["<i>Ik probeer te slapen. Je hoeft niet te komen.</i>"]]) +
      h("Czasowniki BEZ „te”") +
      p(`modalne, <i>gaan, komen, blijven, laten, horen, zien, voelen, helpen, leren</i>`) +
      tbl(null, [["<i>Ik moet werken. Ik hoor hem zingen. Ik leer fietsen.</i>"]]),
  },

  /* ================= ZDANIE ================= */
  {
    id: "zinsbouw", cat: "Zdanie", icon: "🧩", title: "Szyk zdania",
    sub: "V2, inwersja, TMP",
    html:
      tbl(["Typ", "Wzór", "Przykład"], [
        ["Oznajmujące", "podmiot + <b>V</b> + reszta", "<i>Ik werk in Utrecht.</i>"],
        ["Inwersja", "coś innego + <b>V</b> + podmiot", "<i>Morgen werk ik thuis.</i>"],
        ["Pytanie tak/nie", "<b>V</b> + podmiot", "<i>Werk je morgen?</i>"],
        ["Pytanie ze słowem pyt.", "pytajnik + <b>V</b> + podmiot", "<i>Waar werk je?</i>"],
        ["Dwa czasowniki", "<b>V odmienny</b> na 2. miejscu, reszta <b>na końcu</b>", "<i>Ik heb gisteren gewerkt. Ik moet morgen werken.</i>"],
        ["Zdanie podrzędne", "spójnik + podmiot ... <b>V na końcu</b>", "<i>..., omdat ik moe ben.</i>"],
      ]) +
      tip(`<b>Czasownik odmienny jest zawsze na drugim miejscu</b> w zdaniu głównym.`) +
      h("TMP: Tijd – Manier – Plaats") +
      tbl(null, [["<i>Ik ga morgen (T) met de trein (M) naar Utrecht (P).</i>"]]) +
      h("Zdanie podrzędne na początku") +
      tbl(null, [["<i>Omdat het regent, blijf ik thuis.</i> (po przecinku: V + podmiot!)"]]) +
      tip(`Zaimki (<i>hem, het, me</i>) stoją blisko czasownika, przed przysłówkami: <i>Ik zie hem morgen.</i>`),
  },
  {
    id: "voegwoorden", cat: "Zdanie", icon: "🔀", title: "Spójniki",
    sub: "want / omdat, als / toen",
    html:
      h("Nie zmieniają szyku (en, maar, of, want, dus)") +
      tbl(null, [
        ["<i>Ik ben moe, want ik heb weinig geslapen.</i>"],
        ["<i>Ik wil gaan, maar ik heb geen tijd.</i>"],
      ]) +
      h("Czasownik NA KOŃCU zdania") +
      tbl(["Spójnik", "Znaczenie"], [
        ["<b>omdat</b>", "ponieważ"], ["<b>dat</b>", "że"], ["<b>als</b>", "jeśli, kiedy (powtarzalnie)"],
        ["<b>toen</b>", "kiedy (przeszłość, raz)"], ["<b>terwijl</b>", "podczas gdy"],
        ["<b>hoewel</b>", "chociaż"], ["<b>zodat</b>", "aby, tak że"],
        ["<b>voordat</b>", "zanim"], ["<b>nadat</b>", "po tym jak"],
        ["<b>totdat</b>", "dopóki nie"], ["<b>of</b>", "czy (zależne)"],
      ]) +
      tbl(null, [
        ["<i>Ik blijf thuis, omdat ik ziek ben.</i>"],
        ["<i>Ik weet niet of hij komt.</i>"],
        ["<i>Hij zei dat hij moe was.</i>"],
      ]) +
      h("Als / toen / wanneer") +
      tbl(null, [
        ["<b>als</b>", "<i>Als het regent, blijf ik thuis.</i> (warunek lub zwyczaj)"],
        ["<b>toen</b>", "<i>Toen ik jong was, woonde ik in Polen.</i>"],
        ["<b>wanneer</b>", "<i>Wanneer kom je?</i> (pytanie) / formalnie ‘kiedy’"],
      ]) +
      tip(`Dwa czasowniki na końcu: <i>...omdat ik gisteren heb gewerkt</i> (lub <i>gewerkt heb</i>).`),
  },
  {
    id: "ontkenning", cat: "Zdanie", icon: "🚫", title: "Przeczenia: niet / geen",
    sub: "Kiedy które",
    html:
      tbl(["", "Kiedy", "Przykład"], [
        ["<b>geen</b>", "przed rzeczownikiem z <i>een</i> lub bez rodzajnika", "<i>Ik heb geen auto. Ik heb geen tijd.</i>"],
        ["<b>niet</b>", "reszta: czasownik, przymiotnik, rzeczownik z <i>de / het / mijn</i>", "<i>Ik ken hem niet. Het is niet duur. Ik heb de auto niet.</i>"],
      ]) +
      h("Gdzie postawić „niet”") +
      tbl(["Pozycja", "Przykład"], [
        ["Na końcu zdania", "<i>Ik werk niet.</i>"],
        ["Po dopełnieniu określonym", "<i>Ik ken hem niet.</i>"],
        ["Przed przymiotnikiem", "<i>Het is niet goed.</i>"],
        ["Przed przyimkiem", "<i>Ik woon niet in Amsterdam.</i>"],
        ["Przed imiesłowem / bezokolicznikiem", "<i>Ik heb het niet gezien. Ik wil niet komen.</i>"],
      ]) +
      h("Inne") +
      tbl(null, [
        ["<i>niet meer</i>", "już nie"], ["<i>nog niet</i>", "jeszcze nie"],
        ["<i>niet ... maar</i>", "nie ... tylko"], ["<i>niemand, niets, nooit, nergens</i>", "nikt, nic, nigdy, nigdzie"],
      ]),
  },
  {
    id: "vragen", cat: "Zdanie", icon: "❓", title: "Pytania",
    sub: "wie, wat, waar, wanneer...",
    html:
      tbl(["Pytajnik", "Znaczenie", "Przykład"], [
        ["<b>wie</b>", "kto", "<i>Wie is dat?</i>"], ["<b>wat</b>", "co", "<i>Wat doe je?</i>"],
        ["<b>waar</b>", "gdzie", "<i>Waar woon je?</i>"], ["<b>wanneer</b>", "kiedy", "<i>Wanneer begint het?</i>"],
        ["<b>waarom</b>", "dlaczego", "<i>Waarom ben je laat?</i>"], ["<b>hoe</b>", "jak", "<i>Hoe heet je?</i>"],
        ["<b>welk / welke</b>", "który (<i>welk</i> + het-woord)", "<i>Welke trein neem je?</i>"],
        ["<b>hoeveel</b>", "ile", "<i>Hoeveel kost dit?</i>"],
        ["<b>hoe laat</b>", "o której / która godzina", "<i>Hoe laat is het?</i>"],
        ["<b>hoe lang</b>", "jak długo", "<i>Hoe lang duurt het?</i>"],
        ["<b>wat voor</b>", "jaki", "<i>Wat voor werk doe je?</i>"],
      ]) +
      warn(`Szyk: pytajnik + <b>czasownik</b> + podmiot. Tak/nie: czasownik na początku: <i>Heb je honger?</i>`) +
      tip(`Odpowiedź: <i>ja, nee, jawel</i> (tak – na zaprzeczone pytanie), <i>welnee</i> (nie – na twierdzenie).`),
  },

  /* ================= PRZYMIOTNIKI I PRZYIMKI ================= */
  {
    id: "bijvoeglijk", cat: "Przymiotniki i przyimki", icon: "🎨", title: "Przymiotniki: końcówka -e",
    sub: "Kiedy dodać -e",
    html:
      tbl(["", `${D("de")}-woord`, `${H("het")}-woord`], [
        ["<i>de / dit / dat / mijn / ons...</i>", "<i>de grote man</i>", "<i>het grote huis</i>"],
        ["<i>een / geen</i>", "<i>een grote man</i>", "<i>een groot huis</i>"],
        ["bez rodzajnika (l.poj.)", "<i>koude koffie</i>", "<i>warm water</i>"],
        ["liczba mnoga", "<i>grote mannen</i>", "<i>grote huizen</i>"],
      ]) +
      tip(`<b>-e jest zawsze</b>, <u>poza jednym przypadkiem</u>: <b>${H("het")}-woord w l. poj. z <i>een, geen</i> lub bez rodzajnika</b> → bez -e.`) +
      tbl(null, [["<i>Het huis is groot.</i> (po <i>zijn</i> – nigdy -e)"]]) +
      h("Pisownia") +
      tbl(null, [
        ["<i>groot → grote</i>", "<i>lang → lange</i>"],
        ["<i>dik → dikke</i>", "<i>lief → lieve</i>"],
        ["<i>grijs → grijze</i>", "<i>nieuw → nieuwe</i>"],
      ]) +
      tip(`Po <i>iets, niets, wat, veel, weinig</i> przymiotnik dostaje <b>-s</b>: <i>iets moois, niets nieuws</i>.`),
  },
  {
    id: "trappen", cat: "Przymiotniki i przyimki", icon: "📈", title: "Stopniowanie",
    sub: "-er, -st, nieregularne",
    html:
      tbl(["Podstawowy", "Wyższy (-er)", "Najwyższy (-st)"], [
        ["groot", "groter", "grootst"], ["snel", "sneller", "snelst"],
        ["mooi", "mooier", "mooist"], ["duur", "duurder", "duurst"],
        ["<b>goed</b>", "beter", "best"], ["<b>veel</b>", "meer", "meest"],
        ["<b>weinig</b>", "minder", "minst"], ["<b>graag</b>", "liever", "liefst"],
      ]) +
      tip(`Po <b>-r</b> przed -er dochodzi <b>-d-</b>: <i>duur → duurder, ver → verder</i>. Długie wyrazy: <i>meer / meest + przymiotnik</i> (<i>meer intelligent</i>).`) +
      h("Porównania") +
      tbl(null, [
        ["<i>groter dan</i>", "większy niż"],
        ["<i>even groot als / net zo groot als</i>", "tak duży jak"],
        ["<i>niet zo groot als</i>", "nie tak duży jak"],
        ["<i>hoe meer, hoe beter</i>", "im więcej, tym lepiej"],
        ["<i>het mooist / de mooiste</i>", "najładniejszy"],
      ]),
  },
  {
    id: "voorzetsels", cat: "Przymiotniki i przyimki", icon: "📌", title: "Przyimki",
    sub: "Miejsce, czas, stałe połączenia",
    html:
      h("Miejsce") +
      tbl(null, [
        ["<i>in</i>", "w"], ["<i>op</i>", "na"], ["<i>aan</i>", "przy, na"], ["<i>bij</i>", "u, przy"],
        ["<i>naar</i>", "do"], ["<i>uit</i>", "z"], ["<i>van</i>", "od, z"],
        ["<i>onder / boven</i>", "pod / nad"], ["<i>voor / achter</i>", "przed / za"],
        ["<i>naast</i>", "obok"], ["<i>tussen</i>", "między"], ["<i>over</i>", "przez, o"],
      ]) +
      tbl(null, [
        ["<i>Ik woon in Polen. Ik kom uit Polen.</i>"],
        ["<i>Ik ga naar huis. Ik ben thuis.</i> (bez przyimka)"],
        ["<i>Ik werk bij een bedrijf. Ik ben bij de dokter.</i>"],
        ["<i>Ik ga met de trein / op de fiets.</i>"],
      ]) +
      h("Czas") +
      tbl(null, [
        ["<b>op</b>", "<i>op maandag, op 5 mei</i>"],
        ["<b>in</b>", "<i>in juli, in 2024, in de zomer</i>"],
        ["<b>om</b>", "<i>om negen uur</i>"],
        ["<b>over</b>", "<i>over een uur</i> (za godzinę)"],
        ["<b>geleden</b>", "<i>een uur geleden</i> (godzinę temu)"],
        ["<b>sinds, tot, na, voor</b>", "<i>sinds 2020, tot vrijdag, na het werk, voor zes uur</i>"],
        ["<b>van ... tot</b>", "<i>van negen tot vijf</i>"],
      ]) +
      h("Stałe połączenia") +
      tbl(null, [
        ["<i>wachten op</i>", "czekać na"], ["<i>denken aan / over</i>", "myśleć o / sądzić o"],
        ["<i>houden van</i>", "lubić, kochać"], ["<i>kijken naar</i>", "patrzeć na"],
        ["<i>luisteren naar</i>", "słuchać"], ["<i>zoeken naar</i>", "szukać"],
        ["<i>praten met / over</i>", "rozmawiać z / o"], ["<i>bellen met</i>", "dzwonić do"],
        ["<i>beginnen met</i>", "zaczynać od"], ["<i>bang zijn voor</i>", "bać się"],
        ["<i>trots zijn op</i>", "być dumnym z"], ["<i>afhankelijk van</i>", "zależny od"],
        ["<i>vragen naar / om</i>", "pytać o / prosić o"], ["<i>blij zijn met</i>", "cieszyć się z"],
      ]),
  },

  /* ================= PISOWNIA ================= */
  {
    id: "spelling1", cat: "Pisownia", icon: "✍️", title: "Pisownia 1: samogłoski i spółgłoski",
    sub: "Podwajanie, f/v, s/z, d/t",
    html:
      tbl(["Reguła", "Przykład"], [
        ["Sylaba <b>otwarta</b> = długa samogłoska, pojedyncza litera", "<i>ma-ken, lo-pen, ee-ten</i>"],
        ["Sylaba <b>zamknięta</b> = długa samogłoska, podwójna litera", "<i>maak, loop, eet, vuur</i>"],
        ["Krótka samogłoska → <b>podwójna spółgłoska</b> przed -en", "<i>man → mannen, zit → zitten, bed → bedden</i>"],
        ["Dwuznaki (ie, oe, eu, ui, ei, ij, ou, au) – bez podwajania", "<i>boek → boeken, tuin → tuinen</i>"],
      ]) +
      h("Końcówki f/s ↔ v/z") +
      tbl(null, [
        ["<i>brief → brieven</i>", "<i>huis → huizen</i>"],
        ["<i>leef → leven</i>", "<i>lees → lezen</i>"],
        ["<i>reis → reizen</i>", "<i>blijf → blijven</i>"],
      ]) +
      h("-b / -d na końcu") +
      p(`Na końcu słyszysz <b>p / t</b>, ale pisze się <b>b / d</b>. <b>Przedłuż wyraz</b>: <i>hand → handen</i> (d), <i>krab → krabben</i> (b), <i>hout → houten</i> (t).`) +
      h("Pisownia czasowników") +
      tbl(null, [
        ["<i>hij wordt, hij vindt</i>", "temat na -d + t"],
        ["<i>hij zit, hij praat</i>", "temat na -t, bez drugiego t"],
        ["<i>Werk je? / Werkt u?</i>", "po <i>jij</i> bez -t, po <i>u</i> z -t"],
      ]),
  },
  {
    id: "spelling2", cat: "Pisownia", icon: "🔤", title: "Pisownia 2: ei/ij, au/ou, wielkie litery",
    sub: "Trema, apostrof, złożenia",
    html:
      tbl(["Para", "Zasady / przykłady"], [
        ["<b>ei / ij</b> (brzmią tak samo)", "<b>ij</b>: <i>tijd, mijn, zijn, prijs, ijs, rijden, krijgen, blijven, -lijk</i><br><b>ei</b>: <i>ei, klein, trein, eigen, reis, meisje</i>"],
        ["<b>au / ou</b>", "<b>au</b>: <i>auto, pauze, augustus</i><br><b>ou</b>: <i>oud, koud, jou, hout, vrouw</i>"],
        ["<b>ch / g</b>", "<i>goed, geven</i> – g<br><i>lachen, nacht, echt</i> – ch"],
      ]) +
      h("Wielkie litery") +
      tbl(null, [
        ["WIELKĄ", "<i>Nederlands, Nederlander, Nederlandse</i>, nazwy własne, początek zdania"],
        ["<b>małą</b>", "<i>maandag, juni, ik, jij, u</i>"],
      ]) +
      h("Trema (¨) – oddziela samogłoski") +
      tbl(null, [["<i>ideeën, zeeën, België, Israël, geïnteresseerd, financiën</i>"]]) +
      h("Apostrof") +
      tbl(null, [
        ["<i>auto's, foto's, baby's</i>", "l. mnoga po a, i, o, u, y"],
        ["<i>'s morgens, 's avonds</i>", "pory dnia"],
      ]) +
      tip(`Rzeczowniki złożone pisz razem: <i>de tandarts, het zwembad, de fietsenstalling</i>.`),
  },

  /* ================= LICZBY I CZAS ================= */
  {
    id: "getallen", cat: "Liczby i czas", icon: "🔢", title: "Liczebniki",
    sub: "0 – 1000, porządkowe",
    html:
      tbl(null, [
        ["0 nul", "1 een", "2 twee", "3 drie"],
        ["4 vier", "5 vijf", "6 zes", "7 zeven"],
        ["8 acht", "9 negen", "10 tien", "11 elf"],
        ["12 twaalf", "13 dertien", "14 veertien", "15 vijftien"],
        ["16 zestien", "17 zeventien", "18 achttien", "19 negentien"],
        ["20 twintig", "30 dertig", "40 veertig", "50 vijftig"],
        ["60 zestig", "70 zeventig", "80 tachtig", "90 negentig"],
        ["100 honderd", "1000 duizend", "1 000 000 miljoen", ""],
      ], "small") +
      h("Złożone: jedności + en + dziesiątki") +
      tbl(null, [
        ["21 <i>eenentwintig</i>", "35 <i>vijfendertig</i>"],
        ["99 <i>negenennegentig</i>", "125 <i>honderdvijfentwintig</i>"],
      ]) +
      h("Porządkowe") +
      tbl(null, [
        ["1e <i>eerste</i>", "2e <i>tweede</i>", "3e <i>derde</i>"],
        ["4e <i>vierde</i>", "5e <i>vijfde</i>", "8e <i>achtste</i>"],
        ["12e <i>twaalfde</i>", "20e <i>twintigste</i>", "100e <i>honderdste</i>"],
      ]) +
      tip(`Od 20 porządkowe kończą się na <b>-ste</b>; 1–19 na <b>-de</b>, z wyjątkami: <i>eerste, derde, achtste</i>.`) +
      h("Cena") +
      tbl(null, [["€ 2,50 = <i>twee euro vijftig</i>"], ["€ 0,75 = <i>vijfenzeventig cent</i>"]]),
  },
  {
    id: "tijd", cat: "Liczby i czas", icon: "🕐", title: "Godziny, dni, daty",
    sub: "Half tien = 9:30!",
    html:
      h("Godziny") +
      tbl(["Godzina", "Holenderski"], [
        ["9:00", "<i>negen uur</i>"], ["9:05", "<i>vijf over negen</i>"], ["9:10", "<i>tien over negen</i>"],
        ["9:15", "<i>kwart over negen</i>"], ["9:20", "<i>tien voor half tien</i>"],
        ["9:25", "<i>vijf voor half tien</i>"], ["9:30", "<i>half tien</i>"],
        ["9:35", "<i>vijf over half tien</i>"], ["9:40", "<i>tien over half tien</i>"],
        ["9:45", "<i>kwart voor tien</i>"], ["9:50", "<i>tien voor tien</i>"],
      ]) +
      warn(`<b><i>half tien</i> = 9:30</b> (pół do dziesiątej, tak jak po polsku „wpół do”), a nie 10:30!`) +
      tbl(null, [
        ["<i>Hoe laat is het?</i>", "Która godzina?"],
        ["<i>Hoe laat begint het?</i>", "O której się zaczyna?"],
        ["<i>'s morgens, 's middags, 's avonds, 's nachts</i>", "rano, po południu, wieczorem, w nocy"],
      ]) +
      h("Dni tygodnia") +
      p(`<i>maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag</i>`) +
      h("Miesiące") +
      p(`<i>januari, februari, maart, april, mei, juni, juli, augustus, september, oktober, november, december</i>`) +
      h("Pory roku") +
      p(`<i>de lente, de zomer, de herfst, de winter</i>`) +
      h("Czas względny") +
      tbl(null, [
        ["<i>eergisteren, gisteren, vandaag, morgen, overmorgen</i>", "przedwczoraj, wczoraj, dziś, jutro, pojutrze"],
        ["<i>vorige week / volgende week</i>", "zeszły tydzień / następny tydzień"],
        ["<i>vorig jaar / volgend jaar</i>", "zeszły rok / przyszły rok"],
      ]) +
      h("Data") +
      tbl(null, [
        ["<i>Het is vandaag dinsdag 5 mei.</i>"],
        ["<i>Ik ben geboren op 3 maart 1990.</i>"],
        ["<i>De hoeveelste is het? – Het is de vijfde.</i>"],
      ]),
  },

  /* ================= PISANIE I MÓWIENIE ================= */
  {
    id: "brief", cat: "Pisanie i mówienie", icon: "✉️", title: "List / e-mail",
    sub: "Formalny i nieformalny",
    html:
      h("Formalny") +
      tbl(null, [
        ["Początek", "<i>Geachte heer / mevrouw Jansen,</i><br><i>Geachte heer/mevrouw,</i>"],
        ["Powód", "<i>Ik schrijf u naar aanleiding van...</i><br><i>Hierbij wil ik u vragen...</i>"],
        ["Prośba", "<i>Zou u mij kunnen laten weten...?</i><br><i>Ik wil graag een afspraak maken.</i>"],
        ["Zakończenie", "<i>Alvast bedankt voor uw hulp.</i><br><i>Ik hoop snel van u te horen.</i>"],
        ["Pożegnanie", "<i>Met vriendelijke groet,</i> + imię i nazwisko"],
      ]) +
      h("Nieformalny") +
      tbl(null, [
        ["Początek", "<i>Beste Anna, / Hoi Anna,</i>"],
        ["Start", "<i>Hoe gaat het met je?</i>"],
        ["Zakończenie", "<i>Groetjes, / Liefs, / Tot snel!</i>"],
      ]) +
      tip(`Pamiętaj: <b>Onderwerp</b> (temat), początek, powód pisma, prośba lub informacja, zakończenie. W formalnym zawsze <b>u / uw</b>.`),
  },
  {
    id: "zinnen", cat: "Pisanie i mówienie", icon: "💬", title: "Przydatne zwroty",
    sub: "Rozmowa, urząd, sklep",
    html:
      h("Nie rozumiem") +
      tbl(null, [
        ["<i>Kunt u dat herhalen?</i>", "Czy może Pan/Pani powtórzyć?"],
        ["<i>Kunt u langzamer praten?</i>", "Czy może Pan/Pani mówić wolniej?"],
        ["<i>Ik begrijp het niet.</i>", "Nie rozumiem."],
        ["<i>Wat betekent ...?</i>", "Co znaczy ...?"],
      ]) +
      h("Przedstawianie się") +
      tbl(null, [
        ["<i>Ik heet ... en ik kom uit Polen.</i>", "Nazywam się ... i pochodzę z Polski."],
        ["<i>Ik woon in ... sinds ...</i>", "Mieszkam w ... od ..."],
        ["<i>Aangenaam kennis te maken.</i>", "Miło mi poznać."],
      ]) +
      h("Opinia") +
      tbl(null, [
        ["<i>Ik vind dat ...</i>", "Uważam, że ..."],
        ["<i>Volgens mij ...</i>", "Moim zdaniem ..."],
        ["<i>Ik ben het (niet) met u eens.</i>", "(Nie) zgadzam się."],
        ["<i>Aan de ene kant ..., aan de andere kant ...</i>", "Z jednej strony ..., z drugiej ..."],
      ]) +
      h("Urząd / lekarz") +
      tbl(null, [
        ["<i>Ik wil graag een afspraak maken.</i>", "Chciałbym umówić wizytę."],
        ["<i>Ik heb een vraag.</i>", "Mam pytanie."],
        ["<i>Mag ik uw naam / adres / telefoonnummer?</i>", "Poproszę o imię / adres / telefon."],
        ["<i>Ik heb pijn aan mijn ...</i>", "Boli mnie ..."],
      ]),
  },
  {
    id: "linkwoorden", cat: "Pisanie i mówienie", icon: "🧵", title: "Słowa łączące",
    sub: "eerst, daarna, bovendien...",
    html:
      tbl(["Funkcja", "Słowa"], [
        ["Kolejność", "<i>eerst, daarna, vervolgens, tenslotte, uiteindelijk</i>"],
        ["Dodanie", "<i>ook, bovendien, daarnaast</i>"],
        ["Przeciwieństwo", "<i>maar, echter, toch, aan de andere kant</i>"],
        ["Powód i skutek", "<i>daarom, dus, omdat, doordat</i>"],
        ["Przykład", "<i>bijvoorbeeld, zoals</i>"],
        ["Wyjaśnienie", "<i>namelijk, dat wil zeggen</i>"],
        ["Podsumowanie", "<i>kortom, al met al, tot slot</i>"],
        ["Opinia", "<i>ik vind, volgens mij, naar mijn mening</i>"],
      ]) +
      warn(`Po <i>daarom, dus, bovendien, vervolgens</i> na początku zdania obowiązuje <b>inwersja</b>: <i>Daarom ga ik naar huis.</i>`),
  },
];
