(() => {
  const W = WRAPPED, $ = (q, r = document) => r.querySelector(q);
  const palco = $("#palco"), casa = $("#schermate"), tacche = $("#tacche");
  const C = { blu: "#1546E0", pomodoro: "#FF4B22", rosa: "#FFB5DB", lime: "#E6F04F", bosco: "#07332D" };
  const fermo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = n => n >= 1000 ? Math.floor(n / 1000) + "." + String(n % 1000).padStart(3, "0") : String(n);

  // Contatore a rulli: ogni cifra gira e si ferma dopo la precedente
  const rulli = t => [...t].map((c, i) => c === "." ? "<span>.</span>" : `<span class="rullo" style="--i:${i}"><i style="--giri:${10 + +c}">${Array.from({ length: 11 + +c }, (_, n) => `<b>${n % 10}</b>`).join("")}</i></span>`).join("");

  // Conti fatti sulle date vere
  const g = d => Date.parse(d) / 864e5;
  const giorni = g(W.natale) - g(W.insieme);
  const attesa = g(W.insieme) - g(W.primoBacio);
  let weekend = 0;
  for (let d = g(W.insieme); d <= g(W.natale); d++) if (new Date(d * 864e5).getUTCDay() === 0) weekend++;
  const natali = new Date(W.natale).getUTCFullYear() - new Date(W.insieme).getUTCFullYear() + 1;
  const kmAuto = 30, kmTreno = 94, km = kmAuto + kmTreno; // Caorle-San Donà in auto, San Donà-Vicenza in treno

  /* Ogni schermata: fondo, inchiostro e posizione dei due cerchi
     [x in % larghezza, y in % altezza dal centro, diametro in % larghezza, colore, y extra in % larghezza] */
  const S = [];
  const add = (id, cls, fondo, ink, uno, due, html, extra = {}) => S.push({ id, cls, fondo, ink, uno, due, html, ...extra });

  const pose = [
    ["lime",     "bosco", [-20, -20, 74, "pomodoro"], [24, -6, 58, "rosa"]],
    ["blu",      "rosa",  [-30, -4, 96, "lime"],      [30, -24, 44, "pomodoro"]],
    ["rosa",     "bosco", [-17, -10, 62, "blu"],      [17, -10, 62, "pomodoro"]],
    ["pomodoro", "bosco", [22, -26, 50, "lime"],      [-12, -4, 82, "rosa"]],
    ["bosco",    "rosa",  [0, -12, 86, "pomodoro"],   [0, -12, 50, "rosa"]],
    ["blu",      "lime",  [-24, -26, 40, "rosa"],     [14, -8, 78, "lime"]],
    ["lime",     "bosco", [-32, -10, 64, "blu"],      [32, -10, 64, "pomodoro"]],
    ["rosa",     "bosco", [0, -24, 66, "pomodoro"],   [0, -2, 66, "lime"]],
    ["pomodoro", "bosco", [-14, -16, 88, "rosa"],     [28, 0, 42, "blu"]],
    ["lime",     "bosco", [-12, -12, 66, "pomodoro"], [12, -12, 66, "rosa"]],
    ["blu",      "rosa",  [-10, -10, 72, "pomodoro"], [16, -10, 72, "rosa"]]
  ];
  // Ogni parola sale da dietro il bordo della riga
  const parole = t => t.split(" ").map((p, i) => `<span aria-hidden="true"><i style="--i:${i}">${esc(p)}</i></span>`).join(" ");
  const chiavi = Object.keys(W.foto);
  const foto = k => {
    const f = W.foto[k], su = ([x, y, d, c]) => [x, Math.min(y, 4 - .29 * d), d, c]; // cerchi sempre sopra il testo
    const [fondo, ink, a, b] = pose[chiavi.indexOf(k) % pose.length], p = [fondo, ink, su(a), su(b)];
    const immagine = (file, fuoco) => `<img data-file="${file}" alt="${esc("Fil e Ale, " + f.data)}" style="object-position:${fuoco || "50% 50%"};${f.taglio ? "aspect-ratio:" + f.taglio : ""}">`;
    add(k, "f giu e" + chiavi.indexOf(k) % 3 + " " + (f.file2 ? "intera doppia" : f.intera ? "intera" : f.testo === "alto" ? "alto" : ""), ...p, `
      <figure>${immagine(f.file, f.fuoco)}${f.file2 ? immagine(f.file2, f.fuoco2) : ""}</figure>
      ${f.intera || f.file2 ? "" : `<div class="bollo" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="giro-${k}" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0"/></defs><text><textPath href="#giro-${k}" textLength="228">FIL + ALE ✦ WRAPPED ✦</textPath></text></svg><b>♥</b></div>`}
      <p class="quando sale"><b class="mini" aria-hidden="true"><i></i><i></i></b><span>${esc(f.data)}</span></p>
      <h2 class="parole" aria-label="${esc(f.didascalia)}">${parole(f.didascalia)}</h2>`, { foto: f });
  };

  add("copertina", "cop", "blu", "rosa", [-16, -23, 78, "pomodoro"], [16, 23, 78, "rosa"], `
    <img class="faccia uno" src="foto/00-copertina-fil.jpg" alt="Fil">
    <img class="faccia due" src="foto/00-copertina-ale.jpg" alt="Ale">
    <h1><span class="largo">Fil</span><b> e </b><span class="largo">Ale</span></h1>
    <p class="wr"><span>Wrapped</span><span>2023–2026</span></p>
    <p class="via sale dopo">Tocca per iniziare</p>`);
  add("primobacio", "data giu", "rosa", "bosco", [-25, -18, 50, "pomodoro"], [25, -18, 50, "blu"], `
    <img class="tondo" src="foto/${W.fotoPrimoBacio}.jpg" alt="Fil e Ale si baciano">
    <h2 class="largo"><span>6 luglio</span><span>2023</span></h2>
    <p class="sale">Il primo bacio.</p>`);
  add("insieme", "data giu", "pomodoro", "bosco", [-13, -16, 62, "lime"], [13, -16, 62, "rosa"], `
    <h2 class="largo"><span>9 agosto</span><span>2023</span></h2>
    <p class="sale">${attesa} giorni dopo quel bacio, siamo diventati noi.</p>`);
  add("giorni", "giorni", "lime", "bosco", [-20, 46, 84, "pomodoro"], [24, 50, 70, "blu"], `
    <div class="n conta" role="img" aria-label="${num(giorni)}">${rulli(num(giorni))}</div>
    <h2>giorni insieme</h2>
    <p class="sale tardi">Uno, due, tre, quattro: perfino i numeri si sono messi in fila per noi.</p>`);
  // Le foto entrano nell'ordine di contenuti.js, fino a quella indicata compresa
  let prossima = 0;
  const fotoFino = k => { const fine = k ? chiavi.indexOf(k) : chiavi.length - 1; while (prossima <= fine) foto(chiavi[prossima++]); };
  fotoFino("segreto");
  add("distanza", "dist giu", "bosco", "rosa", [36, -36, 18, "rosa"], [-36, 20, 18, "pomodoro"], `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="rotaia" pathLength="1" d="M86 14 C96 50 88 58 60 57 S14 54 14 70"/>
      <path class="treno" pathLength="1" d="M86 14 C96 50 88 58 60 57 S14 54 14 70"/>
    </svg>
    <span class="luogo caorle">Caorle</span><span class="luogo sandona"><i></i>San Donà di Piave</span><span class="tratta auto">${kmAuto} km in auto</span><span class="tratta treni">${kmTreno} km in treno</span><span class="luogo vicenza">Vicenza</span>
    <div class="n"><span data-conta="${km}">${km}</span><small>km</small></div>
    <p class="sale dopo">Questi sono i km che ci distanziano, ma siamo più uniti che mai.</p>`);
  fotoFino("linguacce");
  add("weekend", "week", "rosa", "bosco", [-60, 60, 0, "blu"], [60, 60, 0, "pomodoro"], `
    <div class="griglia" aria-hidden="true">${Array.from({ length: weekend }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
    <h2 class="largo">${weekend} weekend</h2>
    <p class="sale">Un pallino per ognuno, e tanti treni per arrivarci.</p>`);
  fotoFino("viola");
  add("dueanni", "data giu", "lime", "bosco", [-12, -16, 66, "pomodoro"], [12, -16, 66, "rosa"], `
    <h2 class="largo"><span>Due anni</span><span>di noi</span></h2>
    <p class="sale">9 agosto 2025, giorno ${num(g("2025-08-09") - g(W.insieme))}.</p>`);
  fotoFino();

  const tappa = (id, nome) => `<li><button type="button" data-vai="${id}"><i${W.fotoTappe[id] ? ` style="background-image:url(foto/${W.fotoTappe[id]}.jpg)"` : ""}></i>${esc(nome)}</button></li>`;
  const anni = { 2023: tappa("primobacio", "Il bacio") + tappa("insieme", "Insieme"), 2024: "", 2025: "", 2026: "" };
  chiavi.filter(k => W.foto[k].tappa).forEach(k => { anni[W.foto[k].anno] += tappa(k, W.foto[k].tappa); });
  anni[2025] += tappa("dueanni", "Due anni");
  anni[2026] += tappa("finale", "Oggi");
  add("tempo", "tempo", "blu", "rosa", [-60, -60, 0, "pomodoro"], [60, 60, 0, "rosa"], `
    <h2>Tutte le nostre fermate</h2>
    <ol>${Object.entries(anni).map(([a, t]) => `<li><span class="anno">${a}</span><ul>${t}</ul></li>`).join("")}</ol>`);
  add("somma", "somma", "pomodoro", "bosco", [46, -34, 60, "rosa"], [44, 36, 74, "lime"], `
    <p class="testata">Il nostro Wrapped</p>
    <img class="copertina-somma" src="foto/26-trevi.jpg" alt="Fil e Ale a Roma">
    <dl>${[[giorni, "giorni"], [weekend, "weekend"], [km, "chilometri"], [natali, "Natali"]]
      .map(([n, t], i) => `<div style="--i:${i}"><dt>${t}</dt><dd class="n" data-conta="${n}">${num(n)}</dd></div>`).join("")}</dl>`);
  const frase = W.fraseDiPhill.trim();
  const FINE = "E il più bello è sempre il prossimo, con te.";
  const d = 40, o = d * Math.SQRT1_2 / 2; // cuore = due cerchi + un quadrato ruotato
  add("finale", "fine", "bosco", "rosa", [-o, -22, d, "pomodoro", -o], [o, -22, d, "rosa", -o], `
    <h2><span>Buon</span> <span>Natale</span></h2>
    <div class="n conta" role="img" aria-label="${num(giorni)} giorni">${rulli(num(giorni))}<small>giorni</small></div>
    <p class="frase parole" aria-label="${esc(frase || FINE)}" style="--corpo:${frase.length > 220 ? 4.6 : frase.length > 110 ? 5.6 : 7}cqw">${parole(frase || FINE)}</p>
    ${frase ? `<p class="firma sale tardi">${esc(W.firma)}</p>` : ""}
    <button class="ancora" type="button" data-vai="copertina">Rivediamolo</button>`, { cuore: true });

  // Costruzione
  $("#duo").insertAdjacentHTML("beforebegin", `<div id="volo" aria-hidden="true">${W.fotoCuore.map((f, i) => `<i style="--a:${i * 360 / W.fotoCuore.length}deg;--i:${i};background-image:url(foto/${f}.jpg)"></i>`).join("")}</div>
    <div id="cuoricini" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<svg viewBox="0 0 20 18" style="--x:${(i * 37 + 6) % 94}cqw;--d:${(i * 1.7) % 6}s;--t:${6 + i % 4}s;--g:${4 + (i * 3) % 5}cqw;color:${[C.pomodoro, C.rosa, C.lime][i % 3]}"><path fill="currentColor" d="M10 18 1.6 9.6a5 5 0 0 1 7-7L10 4l1.4-1.4a5 5 0 0 1 7 7z"/></svg>`).join("")}</div>`);
  $("#duo").insertAdjacentHTML("beforeend", `<b class="scoppio">${Array.from({ length: 16 }, (_, i) => `<s style="--a:${i * 22.5}deg;--r:${i % 2 ? 46 : 36}cqw;--c:${[C.rosa, C.lime, C.pomodoro][i % 3]}"></s>`).join("")}</b>`);
  const indice = Object.fromEntries(S.map((s, i) => [s.id, i]));
  S.forEach(s => {
    s.el = document.createElement("section");
    s.el.className = "s " + s.cls;
    s.el.inert = true;
    s.el.innerHTML = s.html;
    casa.append(s.el);
    tacche.append(document.createElement("i"));
  });
  $("#quadro").style.cssText = `background:${C.pomodoro};transform:translateY(-22cqh) rotate(45deg) scale(${d / 100})`;

  // Foto: prova le estensioni una alla volta
  casa.querySelectorAll("img[data-file]").forEach(img => {
    const s = S.find(x => x.el.contains(img)), est = ["jpg", "jpeg", "png", "webp"];
    let n = 0;
    const prova = () => { img.src = `foto/${img.dataset.file}.${est[n]}`; };
    img.onload = () => {
      s.el.classList.add("pronta");
      const bollo = $(`[data-vai="${s.id}"] i`);
      if (bollo) bollo.style.backgroundImage = `url("${img.getAttribute("src")}")`;
      if (S[ora] === s) suFoto(s);
    };
    img.onerror = () => { if (++n < est.length) prova(); };
    (s.prove = s.prove || []).push(prova);
  });

  // Numeri che salgono
  let giro = 0;
  const conta = el => {
    const fine = +el.dataset.conta, mio = giro, t0 = performance.now(), durata = 1900;
    if (fermo) return;
    const passo = t => {
      if (mio !== giro) { el.textContent = num(fine); return; }
      const p = Math.min(1, Math.max(0, (t - t0) / durata));
      el.textContent = num(Math.round(fine * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };

  // Navigazione
  let ora = -1, ritorno = null, pulizia = 0;
  const cerchio = (el, [x, y, diam, col, yw = 0]) => {
    el.style.transform = `translate(${x}cqw, calc(${y}cqh + ${yw}cqw)) scale(${diam / 100})`;
    el.style.backgroundColor = C[col];
  };
  const suFoto = s => palco.classList.toggle("su-foto", s.el.classList.contains("pronta") && !s.el.classList.contains("intera"));
  const vai = i => {
    if (i < 0 || i >= S.length || i === ora) return;
    const prima = S[ora];
    S.forEach(x => x.el.classList.remove("esce"));
    if (prima) {
      prima.el.classList.remove("attiva");
      prima.el.classList.add("esce");
      prima.el.inert = true;
      clearTimeout(pulizia);
      pulizia = setTimeout(() => prima.el.classList.remove("esce"), 800);
    }
    palco.style.setProperty("--verso", i > ora ? 1 : -1);
    ora = i; giro++;
    const s = S[i];
    s.el.inert = false;
    s.el.classList.add("attiva");
    palco.style.setProperty("--fondo", C[s.fondo]);
    palco.style.setProperty("--ink", C[s.ink]);
    palco.classList.toggle("cuore", !!s.cuore);
    suFoto(s);
    // Grafica di sfondo a rotazione e fasce colorate tra una schermata e l'altra
    const piena = s.el.classList.contains("f") && !s.el.classList.contains("intera");
    const fissa = ["week", "tempo", "somma", "dist", "fine"].some(c => s.el.classList.contains(c));
    palco.dataset.motivo = piena || fissa ? "" : ["anelli", "strisce", "raggi", "scacchi", "onde"][i % 5];
    palco.style.setProperty("--a", C[s.uno[3]]);
    palco.style.setProperty("--b", C[s.due[3]]);
    if (prima && !fermo) {
      const fasce = $("#fasce");
      fasce.classList.remove("via");
      void fasce.offsetWidth; // fa ripartire l'animazione
      fasce.classList.add("via");
    }
    cerchio($("#uno"), s.uno); cerchio($("#due"), s.due);
    [...tacche.children].forEach((t, n) => t.classList.toggle("vista", n <= i));
    $('meta[name="theme-color"]').content = C[s.fondo];
    $("#numero").hidden = !W.mostraNumeri;
    $("#numero").textContent = `${i + 1}/${S.length}`;
    $("#annuncio").textContent = `Schermata ${i + 1} di ${S.length}`;
    s.el.querySelectorAll("[data-conta]").forEach(conta);
    // Decodifica in anticipo le prossime foto, così la transizione non scatta
    [i + 1, i + 2, i - 1].forEach(n => S[n] && S[n].el.querySelectorAll("img[src]").forEach(m => m.decode().catch(() => {})));
  };
  // Dopo un salto dalla linea del tempo, il tocco successivo ci riporta lì
  const muovi = passo => {
    if (ritorno !== null) { const r = ritorno; ritorno = null; vai(r); } else vai(ora + passo);
  };

  let x0 = null, y0 = 0, scorso = false;
  palco.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; scorso = false; });
  // Parallasse: foto, testo e cerchi seguono il dito a velocità diverse
  const trascina = dx => palco.style.setProperty("--dito", dx);
  palco.addEventListener("pointermove", e => {
    if (x0 === null || fermo) return;
    palco.classList.add("tira");
    trascina(Math.max(-1, Math.min(1, (e.clientX - x0) / palco.clientWidth)));
  });
  const molla = () => { palco.classList.remove("tira"); trascina(0); };
  palco.addEventListener("pointerup", e => {
    molla();
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { scorso = true; muovi(dx < 0 ? 1 : -1); }
  });
  palco.addEventListener("pointercancel", () => { x0 = null; molla(); });
  palco.addEventListener("click", e => {
    if (scorso) { scorso = false; return; }
    const salto = e.target.closest("[data-vai]");
    if (salto) {
      const meta = indice[salto.dataset.vai];
      ritorno = S[ora].id === "tempo" && salto.dataset.vai !== "finale" ? ora : null;
      vai(meta);
    } else if (e.target.closest(".indietro")) muovi(-1);
    else if (e.target.closest(".avanti")) muovi(1);
  });
  addEventListener("keydown", e => {
    if (e.key === "ArrowRight") muovi(1);
    if (e.key === "ArrowLeft") muovi(-1);
  });

  // index.html#5 apre direttamente la quinta schermata, comodo per i ritocchi
  vai(Math.min(S.length, Math.max(1, parseInt(location.hash.slice(1), 10) || 1)) - 1);
  // Prima le foto più vicine alla schermata aperta
  S.slice(ora).concat(S.slice(0, ora)).forEach(s => (s.prove || []).forEach(p => p()));
})();
