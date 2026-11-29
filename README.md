# Fusalmo BC · U16 Femenino

Página regalo para las jugadoras de Fusalmo (Liga de Desarrollo FESABAL, Clausura 2026). Mismo diseño y dinámica que Capitalinas y Salvadoreñas, con colores azul marino.

## Estado
- Página con varios equipos: elegir equipo en el inicio (`?e=16f`, `?e=14m`). Cada equipo tiene su archivo de datos en `assets/js/datos/<id>.js`; `assets/js/equipos.js` elige cuál mostrar.
- Fusalmo 16F (U16 Femenino): 11 jugadoras, juego 7 de FESABAL. MVP: Génesis Campos #33 (juego 6 vs Capitalinas, Ef 7).
- Fusalmo 14M (U14 Masculino): 10 jugadores. MVP: Mathías Rivas #21 (último juego vs Santa Tecla IMDELS 14M, 23-55, Ef 2; solo jugaron 5, según el box score). El número de juego (7) es una suposición: confirmar.
- La sección «MVP de la semana» muestra el MVP más reciente de cada equipo y permite cambiar de equipo.

## Pendiente
- **Fotos que faltan: todas.** 16F: Greidys Canales (#2), Alice Martínez (#5), Meli Guzmán (#12), Ileana Zavala (#15), Karina Escobar (#17), Daniela Peña (#4), Nicole Arias (#6), Emery López (#8), Karen Cuéllar (#9), Génesis Campos (#33), María Velis (#11). 14M: Lizandro Maravilla (#1), Matías López (#2), Kenneth Oviedo (#4), Mathías Rivas (#21), Axel Méndez (#30), Lucas Pineda, Guillermo Pineda, Iván Mejía, Marcos Cruz y Andrés Valladares. Mientras tanto salen sus iniciales.
- **Colores:** basados en el uniforme (azul marino y platinado), no en el naranja del logo; confirmar con el cliente cuando haya fotos con uniforme.
- **Compartir en historias:** probar en celulares reales con Instagram instalado (Android e iPhone); en iPhone puede no aparecer «Historias» directo.
- **Vista previa del enlace con imagen** (`og:image`): falta el dominio final de la página para poner el escudo.
- Fotos de jugadores (PNG transparente en `assets/fotos/`, luego `foto:` en el archivo del equipo).
- 14M: números de camiseta de Lucas Pineda, Guillermo Pineda, Iván Mejía, Marcos Cruz y Andrés Valladares (están en null).
- 16F: falta el MVP del juego 7 (vs Salvadoreñas): hace falta su box score.
- Roles, TL% (pestaña «Estadísticas de tiros»), Instagram.
- Más equipos: crear `assets/js/datos/<id>.js` (copiar uno) y agregar su `<script>` en `index.html`.
- Estadísticas automáticas desde FESABAL (ver README de Salvadoreñas).

## Actualizar después de cada juego
1. Pasar la tabla «Totales» (captura o página guardada) y actualizar `stats` y `ext` en el archivo del equipo (`assets/js/datos/`).
2. Jugadora de la semana: mayor eficiencia (Ef) del juego; desempata más puntos. Agregar la entrada en `semanas` del equipo.
3. Subir `?v=` en `index.html` de los archivos cambiados y escribir aquí el cambio.

## Cambios
- Versión inicial a partir del diseño de Capitalinas (recolorado), con el logo del equipo como ícono.
- Varios equipos: selector, datos por equipo y MVP por equipo; se agregó Fusalmo 14M.

## Derechos de autor
© 2026 chuzin29. Todos los derechos reservados (ver `LICENSE`). Aparece en el pie de la página y en las etiquetas meta. No quitarlo ni cambiarlo.
- Compartir en historias: botón en el perfil de cada jugador/a que crea una imagen 1080×1920 de su tarjeta (`assets/js/historia.js`) y abre el menú de compartir del celular. Instagram no deja agregar el enlace desde una web: queda copiado y se pega con el sticker «Enlace».
