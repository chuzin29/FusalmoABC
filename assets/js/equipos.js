/* Elige el equipo (?e=16f, ?e=14m) y deja listos los datos para el resto de la página. */
(function () {
  var T = window.EQUIPOS || [], q = new URLSearchParams(location.search).get("e");
  var cur = T.filter(function (t) { return t.id === q; })[0] || T[0];
  T.forEach(function (t) { t.jugadoras.forEach(function (j) { j.cat = t.corta; }); });
  window.EQUIPO = { nombre: "Fusalmo BC", lema: cur.corta, categoria: cur.categoria, corta: cur.corta, temporada: cur.temporada, genero: cur.genero, id: cur.id, instagram: "", platino: true };
  window.JUGADORAS = cur.jugadoras; window.SEMANAS = cur.semanas || []; window.TODOS = T;
  var w = cur.genero === "f" ? "jugadoras" : "jugadores";
  var set = function (sel, v) { [].forEach.call(document.querySelectorAll(sel), function (e) { e.textContent = v; }); };
  set("[data-eq=categoria]", cur.categoria); set("[data-eq=corta]", cur.corta); set("[data-eq=jugadores]", w); set("[data-eq=nombre]", cur.nombre);
  set("[data-eq=cat]", cur.corta.split(" ")[0]);
  document.title = cur.nombre + " · " + cur.corta;
  var pick = document.getElementById("eqPick");
  if (pick) pick.innerHTML = T.map(function (t) {
    return '<a class="eq-tile' + (t === cur ? " on" : "") + '" href="?e=' + t.id + '#equipos"' + (t === cur ? ' aria-current="true"' : "") + '><img src="assets/logo.png" alt="" width="40" height="40">' +
      '<span><b>' + t.nombre + '</b><small>' + t.corta + " · " + t.jugadoras.length + " " + (t.genero === "f" ? "jugadoras" : "jugadores") + "</small></span></a>";
  }).join("");
})();
