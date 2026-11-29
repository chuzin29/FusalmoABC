const L = require("./_lib");
/** Sin «equipo»: lista los equipos. Con «equipo»: devuelve sus datos tomados de GitHub (la fuente real). */
module.exports = L.manejar(async (b) => {
  await L.verificar(b.token);
  if (!b.equipo) {
    const lista = await L.gh("/contents/assets/js/datos?ref=" + encodeURIComponent(L.env().branch));
    const equipos = [];
    for (const f of lista.filter((x) => /^[a-z0-9]{2,12}\.js$/.test(x.name))) { const { datos } = L.extraer((await L.leerArchivo(f.path)).texto); equipos.push({ id: datos.id, nombre: datos.nombre }); }
    return { equipos };
  }
  if (!L.idOk(b.equipo)) throw new L.HttpError(400, "Equipo inválido.");
  const { texto } = await L.leerArchivo(L.rutaDatos(b.equipo));
  return { datos: L.extraer(texto).datos };
}, "POST");
