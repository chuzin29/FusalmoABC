# Fusalmo BC · U16 Femenino

Página regalo para las jugadoras de Fusalmo (Liga de Desarrollo FESABAL, Clausura 2026). Mismo diseño y dinámica que Capitalinas y Salvadoreñas, con colores azul marino.

## Estado
- Página con varios equipos: elegir equipo en el inicio (`?e=16f`, `?e=14m`, `?e=21m`). Cada equipo tiene su archivo de datos en `assets/js/datos/<id>.js`; `assets/js/equipos.js` elige cuál mostrar.
- Fusalmo 16F (U16 Femenino): 11 jugadoras, juego 7 de FESABAL. MVP: Génesis Campos #33 (juego 6 vs Capitalinas, Ef 7).
- Fusalmo 14M (U14 Masculino): 10 jugadores. MVP: Mathías Rivas #21 (último juego vs Santa Tecla IMDELS 14M, 23-55, Ef 2; solo jugaron 5, según el box score). El número de juego (7) es una suposición: confirmar.
- Fusalmo 21M (U21 Masculino, FESABAL Sub-21 Clausura 2026): 13 jugadores. Solo se cargó el box score del 4 dic 2026 (San Salvador B.C. 60-40 Fusalmo), así que cada uno tiene pj 1 y sus números son de ese juego. MVP: Matteo Choto #8 (Ef 19). Sin datos de juego (sin número): Carlos Andino, Esaú Pleitez, Gabriel Prado, Jairo Viera, Lester Martínez.
- La sección «MVP de la semana» muestra el MVP más reciente de cada equipo y permite cambiar de equipo.

## Pendiente
- **21M:** falta la tabla de estadísticas de temporada (el archivo enviado solo traía la lista de jugadores y asistencias), los box scores de los otros 4 juegos (Fusalmo lleva 5 jugados, 2 ganados), los números de camiseta de los 5 sin dato, fotos y confirmar colores.
- **Fotos que faltan: todas.** 16F: Greidys Canales (#2), Alice Martínez (#5), Meli Guzmán (#12), Ileana Zavala (#15), Karina Escobar (#17), Daniela Peña (#4), Nicole Arias (#6), Emery López (#8), Karen Cuéllar (#9), Génesis Campos (#33), María Velis (#11). 14M: Matías López (#2), Kenneth Oviedo (#4), Mathías Rivas (#21), Axel Méndez (#30), Guillermo Pineda (#0), Iván Mejía (#11), Andrés Valladares (#12), Marcos Cruz (#14) y Lucas Pineda (#23). Mientras tanto salen sus iniciales.
- **Colores:** basados en el uniforme (azul marino y platinado), no en el naranja del logo; confirmar con el cliente cuando haya fotos con uniforme.
- **Compartir en historias:** probar en celulares reales con Instagram instalado (Android e iPhone); en iPhone puede no aparecer «Historias» directo.
- **Vista previa del enlace con imagen** (`og:image`): falta el dominio final de la página para poner el escudo.
- Fotos de jugadores (PNG transparente en `assets/fotos/`, luego `foto:` en el archivo del equipo).
- 16F: falta el MVP del juego 7 (vs Salvadoreñas): hace falta su box score.
- Roles, TL% (pestaña «Estadísticas de tiros»), Instagram.
- Más equipos: crear `assets/js/datos/<id>.js` (copiar uno) y agregar su `<script>` en `index.html`.
- Estadísticas automáticas desde FESABAL (ver README de Salvadoreñas).

## Panel de admin (`/admin`)
Editor para cambiar jugadores, estadísticas, frases, fotos y MVP sin tocar el código. Solo entra la cuenta de Google del administrador (`ADMIN_EMAIL`). Al guardar, una función de Vercel (`api/`) sube el cambio al repo de GitHub y Vercel republica en menos de un minuto. No usa base de datos: los datos siguen en `assets/js/datos/<equipo>.js` (JSON dentro de un `.js`), con historial en GitHub.

**Configuración (una sola vez):**
1. **Google:** Google Cloud Console → APIs y servicios → Pantalla de consentimiento (externa; agregar el correo del admin como usuario de prueba) → Credenciales → Crear ID de cliente OAuth → «Aplicación web». En «Orígenes de JavaScript autorizados» poner la dirección de la página (ej. `https://fusalmoabc.vercel.app`). Copiar el ID de cliente.
2. **GitHub:** Settings → Developer settings → Personal access tokens → Fine-grained. Solo este repositorio; permiso **Contents: Read and write**. Copiar el token (vence: renovarlo antes).
3. **Vercel:** Project → Settings → Environment Variables:
   - `GOOGLE_CLIENT_ID` = el ID de cliente
   - `ADMIN_EMAIL` = correo permitido (brandonespinoza562@gmail.com)
   - `GITHUB_TOKEN` = el token
   - `GITHUB_REPO` = `chuzin29/FusalmoABC`
   Luego **Redeploy**.
4. Entrar a `/admin` con Google.

**Seguridad:** cada petición revisa el token de Google (audiencia, correo verificado y que sea exactamente `ADMIN_EMAIL`); el servidor valida y limpia todos los datos antes de escribir, solo toca `assets/js/datos/<id>.js` y `assets/fotos/`, y las fotos se limitan a PNG/JPG de 900 KB. El token de GitHub nunca llega al navegador.

**Notas:** los números de camiseta no se pueden repetir; el MVP debe ser un número existente. Para agregar un equipo nuevo hay que crear su archivo en `assets/js/datos/` (copiar uno) y su `<script>` en `index.html`.

## Actualizar después de cada juego
1. Pasar la tabla «Totales» (captura o página guardada) y actualizar `stats` y `ext` en el archivo del equipo (`assets/js/datos/`).
2. Jugadora de la semana: mayor eficiencia (Ef) del juego; desempata más puntos. Agregar la entrada en `semanas` del equipo.
3. Subir `?v=` en `index.html` de los archivos cambiados y escribir aquí el cambio.

## Cambios
- 29/11/2026: 14M, tiros libres (TL%) y tiros de campo (TI%) de la pestaña «Estadísticas de tiros» de FESABAL. Sin intentos de tiro libre queda «—».
- 29/11/2026: foto de acción de Lizandro Maravilla (#1, 14M).
- Versión inicial a partir del diseño de Capitalinas (recolorado), con el logo del equipo como ícono.
- Varios equipos: selector, datos por equipo y MVP por equipo; se agregó Fusalmo 14M.

## Derechos de autor
Los derechos están descritos en `LICENSE`.
- Compartir en historias: botón en el perfil de cada jugador/a que crea una imagen 1080×1920 de su tarjeta (`assets/js/historia.js`) y abre el menú de compartir del celular. Instagram no deja agregar el enlace desde una web: queda copiado y se pega con el sticker «Enlace».
- Panel de admin en `/admin` con inicio de sesión de Google; guarda en GitHub (ver sección «Panel de admin»). Faltan configurar las variables en Vercel.
- Botón «Donaciones» en el inicio (`assets/js/apoyo.js`): enlace de pago de Niu y pasos para registrarse con el código de referido.

- Compartir en historias: si la jugadora fue MVP, ofrece elegir tarjeta MVP (linea del juego) o tarjeta normal.

- Triplete galactico: la seccion de MVP muestra siempre el top 3 del podio (1.o MVP al centro). Para ver puntos/rebotes/asistencias/robadas de la 2.a y 3.a, agrega `linea: { pts, reb, ast, rec }` a sus entradas del podio.

- Perfil: seccion "Su juego se parece al de..." (parecido.js). En Fusalmo 14M solo jugadores NBA. Sin fotos de profesionales (no se descargan fotos de figuras publicas): iniciales sobre un balon.

- Duos: ahora incluye tapones y "mejor duo por categoria" (anotacion, rebotes, pase, defensa). Fusalmo usa jugadores/jugadoras segun el equipo.
- Rediseño aplicado: portada tipo baraja, cartas raras para las MVP, rail de secciones, entrada más rápida y puesto del equipo en las historias.
- Nueva sección 'Las MVP de la temporada' (podio de 5) y 'Arma tu quinteto' disponible en las tres páginas.
- MVP de la temporada rediseñada: nota de impacto (eficiencia, aporte al equipo y reconocimientos), razones, barras de aporte y juego a juego.
- Compartir como MVP de la temporada (botón en la sección y opción al compartir tarjeta) e imágenes para historias con números y apellidos cromados.
- Nuevos: comparador frente a frente (gráfica de radar) y logros en el perfil de cada jugador.
