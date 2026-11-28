# Fusalmo BC · U16 Femenino

Página regalo para las jugadoras de Fusalmo (Liga de Desarrollo FESABAL, Clausura 2026). Mismo diseño y dinámica que Capitalinas y Salvadoreñas, con colores azul marino.

## Estado
- 11 jugadoras con estadísticas reales de FESABAL (juego 7), sin fotos todavía: las tarjetas muestran iniciales.
- Jugadora de la semana: juego 6 (Fusalmo 20 - 29 Capitalinas, 22 nov), Génesis Campos #33, Ef 7. Falta el juego 7 (vs Salvadoreñas): hace falta su tabla de box score.

## Pendiente
- Fotos de las jugadoras (PNG con fondo transparente en `assets/fotos/`, luego `foto:` en `assets/js/jugadoras.js`).
- Roles y posiciones, alturas, TL% (pestaña «Estadísticas de tiros»), Instagram del equipo.
- Estadísticas automáticas desde FESABAL (ver README de Salvadoreñas: falta la URL de la petición del widget).

## Actualizar después de cada juego
1. Pasar la tabla «Totales» (captura o página guardada) y actualizar `stats` y `ext` en `assets/js/jugadoras.js`.
2. Jugadora de la semana: mayor eficiencia (Ef) del juego; desempata más puntos. Agregar la entrada en `window.SEMANAS`.
3. Subir `?v=` en `index.html` de los archivos cambiados y escribir aquí el cambio.

## Cambios
- Versión inicial a partir del diseño de Capitalinas (recolorado), con el logo del equipo como ícono.
