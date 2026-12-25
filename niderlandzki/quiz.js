/* Pytania quizowe: [temat, pytanie (HTML), poprawna, [błędne...], wyjaśnienie] */
const Q = (t, q, c, w, e) => [t, q, c, w, e];
const QUIZ = [
  /* ---------- De / het ---------- */
  Q("De / het", "___ <b>vrijheid</b> (wolność)", "de", ["het"], "Końcówka <b>-heid</b> to zawsze <i>de</i>."),
  Q("De / het", "___ <b>appartement</b>", "het", ["de"], "Końcówka <b>-ment</b> → <i>het</i>."),
  Q("De / het", "___ <b>Nederlands</b> (język)", "het", ["de"], "Języki są rodzaju nijakiego: <i>het Nederlands</i>."),
  Q("De / het", "___ <b>appel</b> (jabłko)", "de", ["het"], "Owoce, drzewa i rośliny → <i>de</i>."),
  Q("De / het", "___ <b>eten</b> (jedzenie)", "het", ["de"], "Czasownik użyty jako rzeczownik → <i>het</i>."),
  Q("De / het", "___ <b>leraar</b> (nauczyciel)", "de", ["het"], "Osoby i zawody oraz końcówka <b>-aar</b> → <i>de</i>."),
  Q("De / het", "___ <b>gebouw</b> (budynek)", "het", ["de"], "Przedrostek <b>ge-</b> zwykle → <i>het</i>."),
  Q("De / het", "___ <b>situatie</b>", "de", ["het"], "Końcówka <b>-tie</b> → <i>de</i>."),
  Q("De / het", "___ <b>goud</b> (złoto)", "het", ["de"], "Metale → <i>het</i>."),
  Q("De / het", "___ <b>meisje</b> (dziewczynka)", "het", ["de"], "Zdrobnienie <b>-je</b> → zawsze <i>het</i>, nawet przy osobie."),
  Q("De / het", "___ <b>huisdeur</b> (huis + deur)", "de", ["het"], "Rodzajnik wyznacza <b>ostatni człon</b>: <i>de deur</i>."),
  Q("De / het", "___ <b>tafelkleed</b> (tafel + kleed)", "het", ["de"], "Ostatni człon: <i>het kleed</i>."),
  Q("De / het", "___ <b>universiteit</b>", "de", ["het"], "Końcówka <b>-teit</b> → <i>de</i>."),
  Q("De / het", "___ <b>noorden</b> (północ)", "het", ["de"], "Strony świata → <i>het</i>."),
  Q("De / het", "___ <b>wandeling</b> (spacer)", "de", ["het"], "Końcówka <b>-ing</b> → <i>de</i>."),
  Q("De / het", "___ <b>museum</b>", "het", ["de"], "Końcówka <b>-um</b> → <i>het</i>."),
  Q("De / het", "___ <b>vriendschap</b>", "de", ["het"], "Końcówka <b>-schap</b> → <i>de</i>."),
  Q("De / het", "___ <b>maandag</b>", "de", ["het"], "Dni tygodnia → <i>de</i>."),
  Q("De / het", "___ <b>kinderen</b> (dzieci, l. mn.)", "de", ["het"], "Liczba mnoga → zawsze <i>de</i>."),

  /* ---------- Liczba mnoga ---------- */
  Q("Liczba mnoga", "Liczba mnoga: <b>boek</b>", "boeken", ["boekken", "boeks", "boekeren"], "Domyślnie <b>-en</b>."),
  Q("Liczba mnoga", "Liczba mnoga: <b>tafel</b>", "tafels", ["tafelen", "tafelsen", "tafeln"], "Końcówka <b>-el</b> → <b>-s</b>."),
  Q("Liczba mnoga", "Liczba mnoga: <b>foto</b>", "foto's", ["fotos", "fotoen", "foto'en"], "Po samogłosce <b>-'s</b>."),
  Q("Liczba mnoga", "Liczba mnoga: <b>kind</b>", "kinderen", ["kinden", "kinds", "kinderen's"], "Nieregularne: <b>-eren</b>."),
  Q("Liczba mnoga", "Liczba mnoga: <b>man</b> (mężczyzna)", "mannen", ["manen", "mans", "manneren"], "Krótka samogłoska → podwójna spółgłoska."),
  Q("Liczba mnoga", "Liczba mnoga: <b>maan</b> (księżyc)", "manen", ["maanen", "mannen", "maans"], "Długa samogłoska → pojedyncza litera."),
  Q("Liczba mnoga", "Liczba mnoga: <b>huis</b>", "huizen", ["huisen", "huissen", "huizes"], "s → z."),
  Q("Liczba mnoga", "Liczba mnoga: <b>brief</b> (list)", "brieven", ["briefen", "briefs", "brievens"], "f → v."),
  Q("Liczba mnoga", "Liczba mnoga: <b>stad</b> (miasto)", "steden", ["stadden", "stads", "staden"], "Nieregularna: <i>stad → steden</i>."),
  Q("Liczba mnoga", "Liczba mnoga: <b>baby</b>", "baby's", ["babies", "babys", "babyen"], "Po <b>y</b> → <b>-'s</b>."),
  Q("Liczba mnoga", "Liczba mnoga: <b>idee</b>", "ideeën", ["ideen", "idees", "idee's"], "<b>-ee</b> → <b>-eeën</b> (z trema)."),
  Q("Liczba mnoga", "Liczba mnoga: <b>meisje</b>", "meisjes", ["meisjen", "meisjeren", "meissen"], "Zdrobnienie → <b>-s</b>."),

  /* ---------- Zdrobnienia ---------- */
  Q("Zdrobnienia", "Zdrobnienie: <b>huis</b>", "huisje", ["huistje", "huispje", "huisetje"], "Domyślnie <b>-je</b>."),
  Q("Zdrobnienia", "Zdrobnienie: <b>tafel</b>", "tafeltje", ["tafelje", "tafeletje", "tafelpje"], "Po <b>-el</b> → <b>-tje</b>."),
  Q("Zdrobnienia", "Zdrobnienie: <b>man</b>", "mannetje", ["manje", "mantje", "manetje"], "Krótka samogłoska + n → <b>-etje</b> z podwojeniem."),
  Q("Zdrobnienia", "Zdrobnienie: <b>boom</b> (drzewo)", "boompje", ["boomje", "boomtje", "boometje"], "Po <b>-m</b> → <b>-pje</b>."),
  Q("Zdrobnienia", "Zdrobnienie: <b>koning</b>", "koninkje", ["koningje", "koningtje", "koninketje"], "Po <b>-ing</b> → <b>-kje</b>."),

  /* ---------- Czas teraźniejszy ---------- */
  Q("Czas teraźniejszy", "Hij ___ (werken)", "werkt", ["werk", "werken", "werkd"], "hij + temat + <b>t</b>."),
  Q("Czas teraźniejszy", "Wij ___ (werken)", "werken", ["werkt", "werk", "werkten"], "wij → bezokolicznik."),
  Q("Czas teraźniejszy", "___ je morgen? (werken – pytanie)", "Werk", ["Werkt", "Werken", "Werkte"], "Po inwersji przy <i>jij/je</i> znika <b>-t</b>."),
  Q("Czas teraźniejszy", "Ik ___ moe. (zijn)", "ben", ["bent", "is", "zijn"], "ik ben."),
  Q("Czas teraźniejszy", "Jij ___ een auto. (hebben)", "hebt", ["heeft", "heb", "hebben"], "jij hebt; hij heeft."),
  Q("Czas teraźniejszy", "Hij ___ Nederlander. (worden)", "wordt", ["word", "worden", "wort"], "Temat na -d + t → <i>wordt</i>."),
  Q("Czas teraźniejszy", "Ik ___ een boek. (lezen)", "lees", ["lez", "leze", "leest"], "z → s w temacie."),
  Q("Czas teraźniejszy", "Ik ___ een taart. (maken)", "maak", ["mak", "maken", "maakt"], "Zamknięta sylaba: podwójne <b>aa</b>."),
  Q("Czas teraźniejszy", "Hij ___ op de bank. (zitten)", "zit", ["zitt", "zitten", "zitte"], "Temat na -t – bez drugiego t."),
  Q("Czas teraźniejszy", "Ik ___ zwemmen. (kunnen)", "kan", ["kun", "kunt", "kunnen"], "ik kan; jij kunt."),

  /* ---------- Perfectum ---------- */
  Q("Perfectum", "Ik heb gisteren ___ (werken)", "gewerkt", ["gewerkd", "gewerken", "geworkt"], "’t kofschip: k → <b>-t</b>."),
  Q("Perfectum", "Ik heb in Utrecht ___ (wonen)", "gewoond", ["gewoont", "gewonen", "gewoonde"], "n → <b>-d</b>."),
  Q("Perfectum", "Zij heeft lang ___ (leven)", "geleefd", ["geleeft", "geleven", "gelevd"], "Temat <i>leef</i>, ale w bezokoliczniku jest v → <b>-d</b>."),
  Q("Perfectum", "Wij hebben veel ___ (reizen)", "gereisd", ["gereist", "gereizd", "gereizen"], "z → <b>-d</b>, pisze się <i>s</i>: gereisd."),
  Q("Perfectum", "Ik heb een brief ___ (schrijven)", "geschreven", ["geschrijfd", "geschreeft", "geschrijven"], "Nieregularny."),
  Q("Perfectum", "Ik ben naar huis ___ (gaan)", "gegaan", ["gegaand", "gegaat", "gegaen"], "Nieregularny, z <i>zijn</i>."),
  Q("Perfectum", "Hij heeft het boek ___ (kopen)", "gekocht", ["gekoopt", "gekopen", "gekoopd"], "Nieregularny."),
  Q("Perfectum", "Wij zijn gisteren ___ (aankomen)", "aangekomen", ["geaankomen", "aankomen", "aangekomt"], "Rozdzielny: <b>ge</b> w środku."),
  Q("Perfectum", "Ik heb haar ___ (opbellen)", "opgebeld", ["geopbeld", "gebeld op", "opbelt"], "Rozdzielny: <i>op-ge-beld</i>."),
  Q("Perfectum", "Zij heeft het me ___ (vertellen)", "verteld", ["geverteld", "vertelt", "vertellen"], "Przedrostek <b>ver-</b> – bez <i>ge</i>."),
  Q("Perfectum", "Ik ___ in Amsterdam geweest.", "ben", ["heb", "ga", "had"], "<i>zijn</i> tworzy perfectum z <i>zijn</i>: <i>ik ben geweest</i>."),
  Q("Perfectum", "Wij ___ gisteren gewerkt.", "hebben", ["zijn", "waren", "worden"], "<i>werken</i> → <i>hebben</i>."),
  Q("Perfectum", "Hij is thuis ___ (blijven)", "gebleven", ["geblijfd", "geblijven", "blijven"], "Nieregularny, z <i>zijn</i>."),

  /* ---------- Imperfectum ---------- */
  Q("Imperfectum", "Ik ___ gisteren ziek. (zijn)", "was", ["waren", "ben", "wist"], "<i>was / waren</i>."),
  Q("Imperfectum", "Wij ___ in Polen. (zijn)", "waren", ["was", "wasten", "zijn"], "l. mn. → <i>waren</i>."),
  Q("Imperfectum", "Ik ___ in Utrecht. (werken)", "werkte", ["werkde", "werk", "gewerkt"], "k → <b>-te</b>."),
  Q("Imperfectum", "Ik ___ in Polen. (wonen)", "woonde", ["woonte", "woont", "woonden"], "n → <b>-de</b>."),
  Q("Imperfectum", "Hij ___ naar school. (gaan)", "ging", ["gaande", "gaat", "gaan"], "Nieregularne: ging / gingen."),
  Q("Imperfectum", "Zij ___ honger. (hebben)", "had", ["haad", "heeft", "hebde"], "<i>had / hadden</i>."),
  Q("Imperfectum", "Hij ___ niet komen. (kunnen)", "kon", ["kunde", "kan", "kunnen"], "<i>kon / konden</i>."),
  Q("Imperfectum", "Ik ___ lang. (leven)", "leefde", ["leefte", "leeft", "levede"], "v → <b>-de</b>."),

  /* ---------- Czasowniki modalne ---------- */
  Q("Modalne", "Je ___ niet te komen. (nie musisz)", "hoeft", ["moet", "mag", "kan"], "<i>hoeven</i> + <i>niet te</i> = nie musisz."),
  Q("Modalne", "Ik ___ naar huis. (muszę)", "moet", ["mag", "kan", "hoef"], "<i>moeten</i>."),
  Q("Modalne", "___ ik de deur openen? (propozycja)", "Zal", ["Moet", "Wil", "Is"], "<i>Zal ik ...?</i> – oferta."),
  Q("Modalne", "Ik moet morgen vroeg ___.", "opstaan", ["op te staan", "opgestaan", "staan op"], "Po modalnym bezokolicznik bez <i>te</i>."),

  /* ---------- Szyk zdania ---------- */
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Morgen werk ik thuis.", ["Morgen ik werk thuis.", "Ik morgen werk thuis.", "Morgen thuis werk ik."], "Inwersja: czasownik na 2. miejscu."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Ik blijf thuis, omdat ik ziek ben.", ["Ik blijf thuis, omdat ik ben ziek.", "Ik blijf thuis, omdat ben ik ziek.", "Ik blijf thuis, omdat ziek ik ben."], "Po <i>omdat</i> czasownik na końcu."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Ik heb gisteren gewerkt.", ["Ik gisteren heb gewerkt.", "Ik heb gewerkt gisteren.", "Heb ik gisteren gewerkt."], "Odmienny na 2., imiesłów na końcu."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Waar woon je?", ["Waar je woont?", "Waar woon jij je?", "Je woon waar?"], "Pytajnik + czasownik + podmiot."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Ik bel je morgen op.", ["Ik opbel je morgen.", "Ik bel op je morgen.", "Ik je morgen opbel."], "Czasownik rozdzielny: <i>op</i> na końcu."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Omdat het regent, blijf ik thuis.", ["Omdat het regent, ik blijf thuis.", "Omdat regent het, blijf ik thuis.", "Omdat het regent, thuis blijf ik."], "Po zdaniu podrzędnym: czasownik + podmiot."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Ik ga morgen met de trein naar Utrecht.", ["Ik ga naar Utrecht met de trein morgen.", "Ik ga met de trein morgen naar Utrecht.", "Morgen ik ga met de trein naar Utrecht."], "Kolejność TMP: czas – sposób – miejsce."),
  Q("Szyk zdania", "Wybierz poprawne zdanie.", "Ik moet morgen vroeg opstaan.", ["Ik moet opstaan morgen vroeg.", "Ik morgen moet vroeg opstaan.", "Ik moet morgen vroeg op te staan."], "Modalny na 2., bezokolicznik na końcu."),

  /* ---------- Spójniki ---------- */
  Q("Spójniki", "Ik ben moe, ___ ik heb slecht geslapen.", "want", ["omdat", "dat", "toen"], "<i>want</i> nie zmienia szyku."),
  Q("Spójniki", "Ik blijf thuis ___ ik ziek ben.", "omdat", ["want", "dus", "maar"], "Czasownik <i>ben</i> na końcu → <i>omdat</i>."),
  Q("Spójniki", "___ ik jong was, woonde ik in Polen.", "Toen", ["Als", "Wanneer", "Of"], "Jednorazowa przeszłość → <i>toen</i>."),
  Q("Spójniki", "___ het regent, blijf ik thuis.", "Als", ["Toen", "Want", "Dus"], "Warunek lub zwyczaj → <i>als</i>."),
  Q("Spójniki", "Ik weet niet ___ hij komt.", "of", ["als", "dat", "omdat"], "<i>of</i> = czy (pytanie zależne)."),
  Q("Spójniki", "Hij zei ___ hij moe was.", "dat", ["of", "want", "toen"], "<i>dat</i> = że."),

  /* ---------- Przeczenia ---------- */
  Q("Przeczenia", "Ik heb ___ auto.", "geen", ["niet", "nee", "niets"], "Przed rzeczownikiem z <i>een</i> → <i>geen</i>."),
  Q("Przeczenia", "Ik ken hem ___.", "niet", ["geen", "nee", "nooit"], "Po dopełnieniu określonym → <i>niet</i>."),
  Q("Przeczenia", "Het is ___ duur.", "niet", ["geen", "nee", "niets"], "Przed przymiotnikiem → <i>niet</i>."),
  Q("Przeczenia", "Ik heb ___ tijd.", "geen", ["niet", "nee", "nooit"], "Rzeczownik bez rodzajnika → <i>geen</i>."),
  Q("Przeczenia", "Ik heb het boek ___ gelezen.", "niet", ["geen", "nooit", "nee"], "<i>niet</i> przed imiesłowem."),

  /* ---------- Przymiotniki ---------- */
  Q("Przymiotniki", "een ___ huis (groot)", "groot", ["grote", "grotte", "groten"], "<i>een</i> + het-woord, l. poj. → bez -e."),
  Q("Przymiotniki", "het ___ huis (groot)", "grote", ["groot", "grotte", "groten"], "Po <i>het</i> zawsze -e."),
  Q("Przymiotniki", "een ___ man (groot)", "grote", ["groot", "grotte", "groten"], "<i>een</i> + de-woord → -e."),
  Q("Przymiotniki", "___ koffie (koud)", "koude", ["koud", "koudde", "kouden"], "Bez rodzajnika + de-woord → -e."),
  Q("Przymiotniki", "Het huis is ___ (groot)", "groot", ["grote", "grotte", "groten"], "Po <i>zijn</i> nigdy -e."),
  Q("Przymiotniki", "mijn ___ auto (nieuw)", "nieuwe", ["nieuw", "nieuwen", "nieuwde"], "Po zaimku dzierżawczym → -e."),
  Q("Przymiotniki", "twee ___ huizen (groot)", "grote", ["groot", "grotte", "groten"], "Liczba mnoga → zawsze -e."),
  Q("Przymiotniki", "___ water (warm)", "warm", ["warme", "warmme", "warmen"], "Bez rodzajnika + het-woord → bez -e."),

  /* ---------- Stopniowanie ---------- */
  Q("Stopniowanie", "groot → ___ (wyższy)", "groter", ["grootter", "meer groot", "grotter"], "Długa samogłoska → pojedyncza litera."),
  Q("Stopniowanie", "goed → ___", "beter", ["gooder", "goeder", "meer goed"], "Nieregularny."),
  Q("Stopniowanie", "veel → ___", "meer", ["veeler", "vele", "meest"], "Nieregularny."),
  Q("Stopniowanie", "duur → ___", "duurder", ["duurer", "duurrer", "meer duur"], "Po <b>-r</b> dochodzi <b>-d-</b>."),
  Q("Stopniowanie", "graag → ___ (wolę)", "liever", ["gragger", "graager", "beter"], "<i>graag – liever – liefst</i>."),
  Q("Stopniowanie", "Hij is ___ dan ik. (groot)", "groter", ["groot", "grootst", "meest groot"], "<i>dan</i> → stopień wyższy."),

  /* ---------- Przyimki ---------- */
  Q("Przyimki", "Ik woon ___ Polen.", "in", ["op", "aan", "uit"], "<i>in Polen</i>."),
  Q("Przyimki", "Ik kom ___ Polen.", "uit", ["in", "op", "naar"], "<i>Ik kom uit...</i> = pochodzę z."),
  Q("Przyimki", "Ik wacht ___ de bus.", "op", ["aan", "bij", "naar"], "<i>wachten op</i>."),
  Q("Przyimki", "Ik denk ___ jou.", "aan", ["op", "naar", "bij"], "<i>denken aan</i>."),
  Q("Przyimki", "Ik kijk ___ de tv.", "naar", ["op", "aan", "bij"], "<i>kijken naar</i>."),
  Q("Przyimki", "___ maandag heb ik vrij.", "Op", ["In", "Om", "Aan"], "Dni → <i>op</i>."),
  Q("Przyimki", "___ juli ga ik op vakantie.", "In", ["Op", "Om", "Aan"], "Miesiące → <i>in</i>."),
  Q("Przyimki", "De les begint ___ negen uur.", "om", ["op", "in", "aan"], "Godziny → <i>om</i>."),
  Q("Przyimki", "Ik ben bang ___ honden.", "voor", ["van", "op", "aan"], "<i>bang zijn voor</i>."),
  Q("Przyimki", "Ik hou ___ jou.", "van", ["voor", "aan", "op"], "<i>houden van</i>."),
  Q("Przyimki", "Ik ga ___ de trein naar Utrecht.", "met", ["op", "in", "aan"], "<i>met de trein</i>."),

  /* ---------- Zaimki ---------- */
  Q("Zaimki", "Het boek ___ ik lees, is leuk.", "dat", ["die", "wat", "wie"], "Po het-woord → <i>dat</i>."),
  Q("Zaimki", "De man ___ daar staat, is mijn vader.", "die", ["dat", "wat", "wie"], "Po de-woord → <i>die</i>."),
  Q("Zaimki", "___ boek is leuk. (ta książka, bliska)", "Dit", ["Deze", "Dat", "Die"], "het-woord, blisko → <i>dit</i>."),
  Q("Zaimki", "___ man is aardig. (ten pan, blisko)", "Deze", ["Dit", "Dat", "Die"], "de-woord, blisko → <i>deze</i>."),
  Q("Zaimki", "Ik schaam ___.", "me", ["mij", "zich", "ons"], "ik → <i>me</i>."),
  Q("Zaimki", "Hij voelt ___ ziek.", "zich", ["me", "hem", "je"], "hij → <i>zich</i>."),
  Q("Zaimki", "Wij vergissen ___.", "ons", ["zich", "we", "me"], "wij → <i>ons</i>."),
  Q("Zaimki", "Alles ___ je zegt, is waar.", "wat", ["dat", "die", "wie"], "Po <i>alles</i> → <i>wat</i>."),
  Q("Zaimki", "Ik heb broers. Ik heb ___ twee.", "er", ["het", "ze", "hen"], "<i>er</i> + ilość."),
  Q("Zaimki", "Ik wacht ___. (na to)", "erop", ["eraan", "ernaar", "erin"], "<i>er + op = erop</i>."),
  Q("Zaimki", "___ is een probleem.", "Er", ["Het", "Dat er", "Daar"], "<i>Er is</i> = jest."),

  /* ---------- Pytania ---------- */
  Q("Pytania", "___ kost dit? (ile)", "Hoeveel", ["Hoe laat", "Waar", "Wanneer"], "<i>hoeveel</i> = ile."),
  Q("Pytania", "___ laat is het? (która godzina)", "Hoe", ["Wat", "Waar", "Wie"], "<i>Hoe laat is het?</i>"),
  Q("Pytania", "___ woon je? (gdzie)", "Waar", ["Wanneer", "Waarom", "Wat"], "<i>waar</i> = gdzie."),
  Q("Pytania", "___ ben je laat? (dlaczego)", "Waarom", ["Waar", "Wanneer", "Wie"], "<i>waarom</i> = dlaczego."),

  /* ---------- Strona bierna ---------- */
  Q("Strona bierna", "Het huis ___ gebouwd. (teraz)", "wordt", ["werd", "is", "wil"], "<i>wordt</i> + imiesłów."),
  Q("Strona bierna", "Het huis ___ gebouwd. (dawniej)", "werd", ["wordt", "worden", "was"], "<i>werd</i> + imiesłów."),
  Q("Strona bierna", "Er ___ hard gewerkt.", "wordt", ["is", "heeft", "word"], "Bezosobowa bierna: <i>er wordt</i>."),

  /* ---------- Pisownia ---------- */
  Q("Pisownia", "Która pisownia jest poprawna?", "mannen", ["manen", "mannenn", "maanen"], "man → mannen (krótka samogłoska)."),
  Q("Pisownia", "Która pisownia jest poprawna?", "tijd", ["teid", "tijt", "teit"], "<i>tijd</i> – <b>ij</b>."),
  Q("Pisownia", "Która pisownia jest poprawna?", "klein", ["klijn", "kleijn", "kleen"], "<i>klein</i> – <b>ei</b>."),
  Q("Pisownia", "Która pisownia jest poprawna?", "vrouw", ["vrauw", "vrow", "vraw"], "<i>vrouw</i> – <b>ou</b>."),
  Q("Pisownia", "Która pisownia jest poprawna?", "auto", ["outo", "oto", "aoto"], "<i>auto</i> – <b>au</b>."),
  Q("Pisownia", "Która pisownia jest poprawna?", "ideeën", ["ideen", "idee'en", "ideëen"], "<b>-eeën</b> z trema na ostatnim e."),
  Q("Pisownia", "Która pisownia jest poprawna?", "Nederlands", ["nederlands", "Nederlans", "Nederlandts"], "Języki piszemy wielką literą."),
  Q("Pisownia", "Która pisownia jest poprawna?", "maandag", ["Maandag", "mandag", "maanddag"], "Dni tygodnia małą literą."),
  Q("Pisownia", "Która pisownia jest poprawna?", "hij wordt", ["hij word", "hij wort", "hij wordd"], "Temat na -d + t."),
  Q("Pisownia", "Która pisownia jest poprawna?", "brieven", ["briefen", "brievven", "breiven"], "f → v w liczbie mnogiej."),
  Q("Pisownia", "Która pisownia jest poprawna?", "hond", ["hont", "hondt", "hund"], "Przedłuż: <i>honden</i> → <b>d</b>."),

  /* ---------- Liczby i czas ---------- */
  Q("Liczby i czas", "21", "eenentwintig", ["twintigeen", "eenentwintigste", "tweeëntwintig"], "jedności + en + dziesiątki."),
  Q("Liczby i czas", "35", "vijfendertig", ["dertigvijf", "vijfdertig", "vijfentwintig"], "<i>vijf-en-dertig</i>."),
  Q("Liczby i czas", "80", "tachtig", ["achtig", "tachting", "tachtigste"], "<i>tachtig</i>."),
  Q("Liczby i czas", "3. (trzeci)", "derde", ["drie-de", "driede", "derte"], "Wyjątek: derde."),
  Q("Liczby i czas", "20. (dwudziesty)", "twintigste", ["twintigde", "twintigte", "tweede"], "Od 20 → <b>-ste</b>."),
  Q("Liczby i czas", "Godzina 9:30", "half tien", ["half negen", "tien over half", "negen half"], "<i>half tien</i> = pół do dziesiątej."),
  Q("Liczby i czas", "Godzina 9:15", "kwart over negen", ["kwart voor negen", "kwart over tien", "half negen"], "<i>kwart over</i> = po kwadransie."),
  Q("Liczby i czas", "Godzina 9:45", "kwart voor tien", ["kwart over tien", "kwart voor negen", "half tien"], "<i>kwart voor</i> = za kwadrans."),
  Q("Liczby i czas", "Godzina 8:20", "tien voor half negen", ["tien over half negen", "twintig voor negen", "tien voor negen"], "8:20 = 10 minut przed 8:30."),
  Q("Liczby i czas", "Godzina 7:30", "half acht", ["half zeven", "half negen", "zeven half"], "<i>half acht</i> = 7:30."),

  /* ---------- Zwroty ---------- */
  Q("Zwroty", "Jak poprosić o powtórzenie (formalnie)?", "Kunt u dat herhalen?", ["Mag ik dat herhalen?", "Ik herhaal dat.", "Wat is herhalen?"], "<i>Kunt u ... herhalen?</i>"),
  Q("Zwroty", "„Czy mogę...?” po holendersku", "Mag ik ...?", ["Moet ik ...?", "Kan ik niet ...?", "Zal u ...?"], "<i>Mag ik...?</i> = czy wolno mi."),
  Q("Zwroty", "Zakończenie formalnego listu", "Met vriendelijke groet", ["Groetjes", "Liefs", "Tot straks"], "<i>Met vriendelijke groet</i>."),
  Q("Zwroty", "Początek formalnego listu", "Geachte heer/mevrouw", ["Hoi", "Beste vriend", "Hallo jij"], "<i>Geachte heer / mevrouw</i>."),
  Q("Zwroty", "„Nie rozumiem.”", "Ik begrijp het niet.", ["Ik begrijp niet het.", "Ik weet het niet.", "Ik ken het niet."], "<i>begrijpen</i> = rozumieć."),
  Q("Zwroty", "„Dziękuję” (formalnie)", "Dank u wel", ["Graag gedaan", "Alstublieft", "Pardon"], "<i>Dank u wel</i>."),
];
