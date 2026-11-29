const L = require("./_lib");
module.exports = L.manejar(async (b) => {
  const email = await L.verificar(b.token);
  if (!L.idOk(b.equipo)) throw new L.HttpError(400, "Equipo inválido.");
  const datos = L.limpiar(b.datos, b.equipo);
  const actual = await L.leerArchivo(L.rutaDatos(b.equipo));
  const { cabecera } = L.extraer(actual.texto);
  await L.escribirArchivo(L.rutaDatos(b.equipo), L.armar(cabecera, datos), "Admin: actualizar " + datos.nombre + " (" + email + ")", actual.sha);
  return { ok: true };
}, "POST");
