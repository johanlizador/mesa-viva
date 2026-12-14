# Mesa Viva 1.0.7

Juegos de mesa con videoconferencia WebRTC, sin cuenta. Proyecto independiente de ViolinViola.

## Probar en Mac

Descomprime el ZIP, abre Terminal en la carpeta `mesa-viva` y ejecuta `python3 -m http.server 8080`. Abre http://localhost:8080 en Chrome o Safari. También puedes ejecutar `bash Iniciar.command` desde la carpeta. Prueba los juegos sin entrar a una sala. Para probar una reunión, crea una sala y comparte su enlace con otra ventana o perfil; usa auriculares o desactiva un micrófono para evitar acoples. Un enlace localhost solo funciona en la computadora que sirve la página.

## Publicar en GitHub Pages

Crea un repositorio nuevo, por ejemplo `mesa-viva`. Sube los archivos de esta carpeta directamente a la raíz de la rama `main`. En Settings > Pages, selecciona Deploy from a branch, rama `main`, carpeta `/ (root)`. Abre el enlace HTTPS que GitHub genera. No se modifica el repositorio violinviola.

## Uso

- El anfitrión crea la sala, elige el juego y puede reiniciar. Los demás entran automáticamente al abrir el enlace, o manualmente por código. No se necesita nombre: se asigna Player 1, Player 2, etc., en orden de llegada, sin reutilizar números durante la sala. Se puede cambiar el nombre en cualquier momento. Cámara y micrófono empiezan apagados y se activan mediante sus botones. Hasta seis personas; quienes no tengan asiento observan. Los asientos vacíos pueden ser ocupados. El anfitrión debe permanecer conectado; no se conserva la partida al cerrar la sala.
- Vista Orador: agranda automáticamente a la persona cuya voz predomina. Pulsa un vídeo para fijarlo o Automático para volver al seguimiento. Galería: todos los vídeos con tamaño similar.
- Audio Orador: solo reproduce el audio de quien se detecta hablando. La detección necesita una breve ventana de voz y puede cortar el comienzo de una frase. Audio Todos: permite escuchar conversaciones simultáneas, como en una reunión Zoom normal. La elección de vista y audio es local.
- Damas inglesas 8×8: captura obligatoria, saltos múltiples, coronación y empate tras 80 medias jugadas sin captura ni coronación. No incluye todas las reglas de torneos.
- Damas chinas: 121 huecos, 2/3/4/6 jugadores, pasos y saltos consecutivos sin capturar, gana al completar el triángulo opuesto. Sin reglas anti-bloqueo de torneos.
- Ajedrez: motor local con movimientos legales, jaque mate, enroque, captura al paso, promoción y tablas por ahogado, material insuficiente, repetición triple o 50 movimientos (automáticas en esta versión). Sin reloj ni IA.

## Red y privacidad

PeerJS 1.5.5 se carga desde jsDelivr y usa el servicio público de señalización de PeerJS. Los juegos locales no necesitan ese servicio. Audio/vídeo se transmite entre participantes mediante malla WebRTC. No se graba ni almacena la reunión. Cualquiera que tenga el enlace aleatorio puede entrar: no es autenticación fuerte. Se requiere HTTPS o localhost para medios. Las redes NAT restrictivas pueden requerir TURN, no incluido. Para producción configura señalización propia y un TURN con credenciales temporales; no publiques contraseñas permanentes en GitHub. La malla está limitada a seis participantes para reducir carga. No se garantiza disponibilidad de servicios públicos.

Se han probado reglas de juegos y sintaxis JS. La videollamada real entre redes no se ha verificado porque el entorno de creación no puede acceder al CDN ni a PeerJS. Es necesario probar desde dos dispositivos con Internet antes de usarla en una reunión real.

## Audio de juegos y de la sala

- Los efectos se generan con Web Audio, sin archivos externos. Se reproducen al confirmar una jugada, tanto en local como en la sala, y se pueden desactivar o ajustar junto al tablero.
- El anfitrión abre Audio de la sala, selecciona un archivo de su dispositivo y pulsa reproducir. Puede pausar, avanzar y quitar el archivo. El volumen para todos regula la señal enviada; Mi volumen regula únicamente la escucha local. Los invitados pueden ajustar su propio volumen o dejarlo a cero.
- El audio se transmite como flujo independiente de WebRTC a cada invitado, no por micrófono, y no entra en el detector de orador. No se sube a GitHub ni se guarda en servidor; los invitados reciben el audio en vivo, no una copia del archivo. El anfitrión debe seguir conectado y mantener la pestaña activa. Usa auriculares para evitar que el micrófono recoja la música ambiental.
- MP3, WAV, M4A y otros formatos dependen del soporte del navegador. Los navegadores móviles pueden bloquear audio hasta que se pulse Activar sonido; si se pierde la conexión de música, pulsa Reconectar audio. Los invitados que llegan durante una pista escuchan desde el punto actual, con el pequeño retraso de red. La reproducción no tiene sincronización musical de precisión.
- Las conexiones nuevas de audio usan PeerJS; pueden necesitar TURN en redes restrictivas. Se requiere actualizar todos los participantes a 1.0.3.

## 1.0.4 — Orientación y colores
- Ajedrez y damas: «Voltear tablero» gira únicamente tu vista, sin cambiar movimientos ni turnos. «Mi lado» recupera la orientación automática.
- El anfitrión puede cambiar los colores antes de empezar, incluso si aún no ha llegado el rival. Los invitados ocupan el asiento libre automáticamente. Si ya hay jugadas, se pide confirmación para reiniciar e intercambiar los colores.
- Nueva partida conserva los asientos; al cambiar entre ajedrez y damas se conservan también. La orientación automática sigue el asiento asignado. Las damas mantienen las fichas rojas y negras de las versiones anteriores.
- Actualiza todos los navegadores antes de volver a crear una sala.

## 1.0.5 — Copiar enlace

En una sala, usa **Copiar enlace** para enviar la URL directamente al portapapeles y pegarla en cualquier aplicación. El botón muestra «✓ Copiado» cuando se completa. **Compartir enlace** sigue abriendo el menú del dispositivo (o copia el enlace si no existe ese menú). Si el navegador impide copiar, se ofrece la URL para copiar manualmente.

## 1.0.6 — Videoconferencia más intuitiva

- Botones grandes con iconos, texto y estado de cámara/micrófono; mensajes de permiso específicos. Ambos comienzan apagados.
- Probar mi cámara antes de crear la sala (prueba privada); Mi cámara dentro de la llamada (muestra la imagen local).
- Ampliar llamada oculta el tablero sin cerrar la partida; Volver al juego lo restaura. Vista del orador y galería siguen disponibles.
- Escuchar: Solo al orador o A todos. Si el navegador bloquea la reproducción aparece Activar sonido de llamada.
- Si una conexión no tiene un canal multimedia que permita sustituir una pista, se solicita recrear la conexión de vídeo/voz sin reiniciar la partida.
- No hay cambio de servidor ni de permisos predeterminados. Se mantiene la limitación de redes sin TURN y la necesidad de probar en Safari real.

## 1.0.7 — Vídeo junto al tablero

- La misma videoconferencia permanece conectada junto a todos los juegos; los elementos de vídeo no se trasladan ni se recrean cuando cambia la orientación o el modo de vista.
- Escritorio y tablet horizontal: tablero y vídeo lado a lado. Celular horizontal: distribución lateral compacta. Tablet y celular vertical: tira de vídeo justo encima del tablero, con desplazamiento horizontal de participantes y posición adhesiva durante el desplazamiento por la zona de juego.
- «Centrar partida» en pantallas pequeñas lleva a la zona del tablero y vídeo; «Ampliar llamada» oculta el tablero y permite regresar. Cámara y micrófono siempre accesibles en el panel; galería, fijación/automático y vista previa en «Más opciones de llamada». Chat, música y ajustes en un panel separado.
- Se conserva la asignación de colores, el giro de tablero, invitaciones, audio compartido, efectos y todos los juegos.
- Pruebas: sintaxis JavaScript, IDs y estructura HTML; composición estática en Chromium con seis participantes simulados (320×640, 390×844, 768×1024, 1024×768, 844×390 y 1440×900). No es una prueba real de WebRTC. Safari/iOS y conexiones reales requieren validación en dispositivos; la navegación local completa fue bloqueada por la política del entorno de pruebas.

## 1.0.8 — Liberar la cámara al apagarla

- Apagar cámara detiene las pistas físicas de vídeo con `MediaStreamTrack.stop()` y las retira del flujo local. La vista previa se limpia. No se altera el micrófono ni el audio compartido.
- Se sustituye la pista de vídeo de los participantes por una pista sintética sin cámara, o `null` si el navegador no admite `captureStream`. Al encender se solicita una nueva pista de cámara. Si no se puede sustituir, se solicita renovar la conexión multimedia sin reiniciar la partida.
- Si el usuario abandona la sala mientras espera el permiso, se descarta y detiene la pista cuando llega.
- La liberación del indicador físico depende de que ninguna otra pestaña o aplicación esté usando la cámara.
- Validación: sintaxis y simulación de pistas y conexiones; prueba de hardware y llamadas reales pendiente.

## 1.0.9 — Rastro de la última jugada de ajedrez

- Resalta las casillas de origen y destino en tonos dorados hasta la siguiente jugada válida; no cambia la lógica de juego.
- Se deriva del historial sincronizado `game.moves`, por lo que funciona para anfitrión, invitados y espectadores, también con el tablero volteado o al entrar a una partida en curso.
- Una nueva partida elimina el rastro; las selecciones y destinos legales siguen visibles. Las casillas incluyen etiquetas accesibles.
