/* Compartir la tarjeta como imagen para historias (1080×1920). Botón dentro del perfil de cada jugador/a. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {};
  var bar = document.querySelector(".pf-tools"), share = document.getElementById("pfShare");
  if (!bar || !share) return;
  function img(src) { return new Promise(function (ok) { if (!src) return ok(null); var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function key(j) { return j.numero == null ? "j" + J.indexOf(j) : j.numero; }
  function url(j) { return location.origin + location.pathname + (EQ.id ? "?e=" + EQ.id : "") + "#perfil-" + key(j); }
  var DISP = "'Barlow Condensed','Arial Narrow',Impact,sans-serif", UI = "'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif";
  var SCRIPT = "'Great Vibes','Snell Roundhand','Brush Script MT',cursive";
  /* Dibuja la misma tarjeta que la página (medidas en centésimas del ancho: 100 × 150). */
  async function dibujar(j) {
    try { await Promise.all([document.fonts.load("100px 'Great Vibes'"), document.fonts.load("italic 900 100px 'Barlow Condensed'"), document.fonts.load("italic 800 100px 'Barlow Condensed'"), document.fonts.load("700 100px 'Instrument Sans'")]); await document.fonts.ready; } catch (e) {}
    var W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
    var bg = await img("assets/tarjeta/fondo.svg"), logo = await img("assets/tarjeta/logo.png"), ph = await img(j.accion || j.foto);
    if (!bg) throw new Error("sin fondo");
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#102146"); g.addColorStop(.5, "#030D23"); g.addColorStop(1, "#081532"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    var X = 70, Y = 190, CW = 940, k = CW / 100;
    c.save(); c.shadowColor = "rgba(24,66,163,.8)"; c.shadowBlur = 90; rr(c, X, Y, CW, 150 * k, 3 * k); c.fillStyle = "#081532"; c.fill(); c.restore();
    c.save(); c.translate(X, Y); c.scale(k, k); rr(c, 0, 0, 100, 150, 3); c.clip(); c.drawImage(bg, 0, 0, 100, 150);
    function grad(y0, y1, stops) { var q = c.createLinearGradient(0, y0, 0, y1); stops.forEach(function (s) { q.addColorStop(s[0], s[1]); }); return q; }
    function txt(t, x, y, size, font, color, align, max, space) {
      /* El texto se mide a 10x para que el navegador no redondee tamaños pequeños. */
      c.save(); c.translate(x, y); c.scale(.1, .1); c.textAlign = align || "center"; c.textBaseline = "middle"; if (c.letterSpacing !== undefined) c.letterSpacing = (space || 0) * size * 10 + "px";
      var z = size * 10; c.font = font.replace("#", z + "px"); while (max && c.measureText(t).width > max * 10 && z > 10) { z -= 2; c.font = font.replace("#", z + "px"); }
      c.fillStyle = color; c.fillText(t, 0, 0); c.restore();
    }
    var D9 = "italic 900 # " + DISP, D8 = "italic 800 # " + DISP, U7 = "700 # " + UI;
    c.globalAlpha = .2; txt(j.nombre.charAt(0), 30, 51, 62, "# " + SCRIPT, "#5D6883"); c.globalAlpha = 1;
    if (ph) {
      /* La foto se desvanece hacia abajo en un lienzo aparte, para no dejar bordes sobre el fondo. */
      var o = document.createElement("canvas"); o.width = 920; o.height = 1140; var q = o.getContext("2d"); q.scale(10, 10);
      var full = j.modo === "foto", s = full ? Math.max(92 / ph.width, 114 / ph.height) : Math.min(92 / ph.width, 93 / ph.height), pw = ph.width * s, hh = ph.height * s;
      q.drawImage(ph, full ? (92 - pw) / 2 : 0, full ? 0 : 114 - hh, pw, hh);
      q.globalCompositeOperation = "destination-in"; q.fillStyle = grad(80, 114, [[0, "rgba(0,0,0,1)"], [1, "rgba(0,0,0,0)"]]); q.fillRect(0, 0, 92, 114);
      c.drawImage(o, 4, 5, 92, 114);
    }
    if (logo) c.drawImage(logo, 9, 10, 14, 14);
    txt("FUSALMO", 91, 17.2, 5.2, D9, "#E8EDF7", "right", 44, .18);
    c.save(); c.shadowColor = "rgba(3,13,35,.95)"; c.shadowBlur = 20;
    txt(j.nombre, 91, 72, 12.5, "# " + SCRIPT, "#D1D8E7", "right", 48);
    txt(j.apellido.toUpperCase(), 91, 83.5, 12.5, D9, "#E8EDF7", "right", 48);
    c.restore();
    if (j.numero != null) {
      var n = "#" + j.numero;
      [[1.2, "#030D23"], [.8, "#102146"], [.4, "#37496E"]].forEach(function (d) { txt(n, 90 + d[0], 101.5 + d[0], 25, D9, d[1], "right"); });
      c.save(); c.translate(90, 101.5); c.scale(.1, .1); c.textAlign = "right"; c.textBaseline = "middle"; c.font = "italic 900 250px " + DISP;
      c.fillStyle = grad(-105, 105, [[0, "#E8EDF7"], [.48, "#D1D8E7"], [.62, "#5D6883"], [1, "#E8EDF7"]]); c.fillText(n, 0, 0); c.restore();
    }
    var f = window.CAP.franja(j);
    c.fillStyle = "#37496E"; c.fillRect(9, 118.5, 82, .25); c.fillRect(9, 129.25, 82, .25);
    txt(f.a, 50, 122.2, 4.1, D9, "#E8EDF7", "center", 66, .08);
    txt(f.b, 50, 126.4, 2.4, "500 # " + UI, "#D1D8E7", "center", 72);
    if (f.mvp) { c.fillStyle = "#D1D8E7"; c.beginPath(); [[10, 122], [11.8, 123.5], [13.3, 121.4], [14.8, 123.5], [16.5, 122], [15.8, 126], [10.7, 126]].forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](p[0], p[1]); }); c.fill(); }
    txt("FUSALMO BASKETBALL CLUB", 50, 135.4, 4.1, D8, "#E8EDF7", "center", 80, .08);
    txt(((j.cat || EQ.corta || "") + (j.rol ? " · " + j.rol : "")).toUpperCase(), 50, 140, 2.5, U7, "#D1D8E7", "center", 78, .22);
    c.restore();
    txt2("Mira mi tarjeta", Y + 150 * k + 90, "800 66px " + UI, "#E8EDF7");
    txt2((EQ.categoria || "").split(" · ")[0] + " · " + (EQ.temporada || ""), Y + 150 * k + 160, "500 34px " + UI, "#D1D8E7");
    function txt2(t, y, font, color) { c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = font; c.fillStyle = color; c.fillText(t, W / 2, y); }
    return cv;
  }
  var btn = document.createElement("button"); btn.className = "pf-btn"; btn.id = "pfStory"; btn.type = "button"; btn.setAttribute("aria-label", "Compartir en historias"); btn.title = "Compartir en historias";
  btn.innerHTML = '<img src="assets/instagram.png" alt="" width="22" height="22" draggable="false" style="width:1.35em;height:1.35em;border-radius:6px;display:block">';
  share.parentNode.insertBefore(btn, share);
  function actual() { var m = /^#perfil-(\w+)$/.exec(location.hash); if (!m) return null; return J.filter(function (j) { return String(key(j)) === m[1]; })[0] || null; }
  var st = document.createElement("style");
  st.textContent = ".hg{position:fixed;inset:0;z-index:900;display:grid;place-items:end center;background:rgba(0,0,0,.6);padding:12px}.hg[hidden]{display:none}.hg-box{width:min(440px,100%);background:hsl(var(--surface));color:hsl(var(--foreground));border:1px solid hsl(var(--line));border-radius:22px;padding:20px 20px 22px;box-shadow:0 30px 80px rgba(0,0,0,.5)}.hg-box h3{margin:0 0 10px;font-size:1.15rem}.hg-box ol{margin:0 0 14px;padding-left:1.2rem;display:grid;gap:6px;font-size:.93rem;color:hsl(var(--muted-foreground))}.hg-row{display:flex;gap:8px}.hg-row input{flex:1;min-width:0;padding:.7rem .8rem;border-radius:12px;border:1px solid hsl(var(--line));background:hsl(var(--elevated));color:inherit;font:inherit;font-size:.85rem}.hg-row button,.hg-ok{padding:.7rem 1rem;border-radius:12px;border:0;background:hsl(var(--accent));color:var(--on-accent,#fff);font:inherit;font-weight:700;cursor:pointer}.hg-ok{width:100%;margin-top:10px;background:hsl(var(--elevated));color:inherit}";
  document.head.appendChild(st);
  var hg = document.createElement("div"); hg.className = "hg"; hg.hidden = true; hg.setAttribute("role", "dialog"); hg.setAttribute("aria-modal", "true"); hg.setAttribute("aria-label", "Subir a historias");
  hg.innerHTML = '<div class="hg-box"><h3>Ahora súbela a tu historia</h3><ol><li>En Instagram, elige la imagen de tu tarjeta.</li><li>Toca el sticker <b>Enlace</b> y pega este enlace.</li><li>Quien toque el sticker entrará a esta tarjeta.</li></ol><div class="hg-row"><input id="hgUrl" readonly><button id="hgCopy" type="button">Copiar</button></div><button class="hg-ok" id="hgOk" type="button">Listo</button></div>';
  document.body.appendChild(hg);
  hg.addEventListener("click", function (e) { if (e.target === hg || e.target.id === "hgOk") hg.hidden = true; });
  addEventListener("keydown", function (e) { if (e.key === "Escape") hg.hidden = true; });
  document.getElementById("hgCopy").addEventListener("click", function () {
    var i = document.getElementById("hgUrl"), b = this; i.select(); i.setSelectionRange(0, 999);
    var ok = function () { b.textContent = "Copiado"; setTimeout(function () { b.textContent = "Copiar"; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(i.value).then(ok, function () { try { document.execCommand("copy"); ok(); } catch (e) {} }); else { try { document.execCommand("copy"); ok(); } catch (e) {} }
  });
  function guia(link) { document.getElementById("hgUrl").value = link; document.getElementById("hgCopy").textContent = "Copiar"; hg.hidden = false; }
  var busy = false;
  btn.addEventListener("click", async function () {
    var j = actual(), t = document.getElementById("pfToast"); if (!j || busy) return; busy = true;
    var say = function (m) { if (!t) return; t.textContent = m; t.classList.add("on"); setTimeout(function () { t.classList.remove("on"); }, 3200); };
    try {
      var link = url(j); try { if (navigator.clipboard) navigator.clipboard.writeText(link); } catch (e) {}
      var cv = await dibujar(j), blob = await new Promise(function (ok) { cv.toBlob(ok, "image/png"); });
      var name = "tarjeta-" + (j.nombre + "-" + j.apellido).toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png", file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); guia(link); }
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); guia(link); }
    } catch (e) { if (e && e.name !== "AbortError") say("No se pudo crear la imagen"); }
    busy = false;
  });
})();
