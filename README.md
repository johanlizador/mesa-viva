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
- MP3, WAV, M4A y otros formatos dependen del soporte del navegador. El audio se prepara al entrar a la sala; si se pierde la conexión de música, pulsa Reconectar audio. Los invitados que llegan durante una pista escuchan desde el punto actual, con el pequeño retraso de red. La reproducción no tiene sincronización musical de precisión.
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

## 1.1 — Club de juegos

- Dominó de doble seis, 2–4 jugadores, 7 fichas por jugador, robo/pase, extremos legales, cierre y puntuación. Con 4 jugadores se puede elegir parejas (asientos 1+3 y 2+4). Meta 100/200; siguiente ronda acumula puntos. El anfitrión administra la partida y puede ver el estado completo; cada invitado recibe únicamente su mano y el tamaño de las otras durante la ronda. Las fichas no son secretas frente al anfitrión que inspecciona el código. Juego local con turnos compartidos no brinda privacidad entre jugadores del mismo dispositivo.
- Bots locales, o en salas bajo autoridad del anfitrión; ocupa un asiento libre con Agregar IA. No se conectan a audio/vídeo. Heurísticas y movimientos legales, sin servicio externo ni Stockfish. Fácil juega al azar, Normal usa una evaluación básica; Difícil añade evaluación de amenazas en ajedrez (en otros juegos comparte la evaluación normal). Para quitar un bot antes de comenzar, usa Quitar IA. Cambiar juego redistribuye asientos según el número disponible.
- Ajedrez: reloj sin límite o 1/3/5/10/15/30 minutos con incremento 0/2/5/10, botón de inicio del reloj, animación, jaque rojo, captura, rotación, arrastre con ratón, toque para mover, solicitudes de tablas/deshacer/revancha y rendición, historial y PGN, temas y flechas locales. El anfitrión decide la expiración; las vistas de invitados aproximan el reloj a partir del último estado. Si no se inicia explícitamente, comienza tras el primer movimiento. Deshacer pausa el reloj.
- Llamada: panel flotante móvil/redimensionable, elección de cámara y micrófono, orientación frontal/trasera, salida de audio si admite setSinkId, medidor, RTT cuando WebRTC lo informa, fijar, ocultar vista propia, pantalla compartida si getDisplayMedia está disponible, mano levantada, reacciones y volumen individual, reducción de ruido. Reintentos de conexión multimedia y hasta tres reingresos de invitado cuando se pierde el canal de datos; se conserva la partida si el anfitrión sigue conectado, pero el asiento puede cambiar. Cámara y micrófono se apagan durante el reingreso. La salida de audio y el volumen individual dependen de las capacidades del navegador, especialmente en iOS.
- El anfitrión sigue siendo dueño de la sala PeerJS. Transferencia real del anfitrión y recuperación después de que cierre su página NO están implementadas. Stockfish, análisis avanzado y arrastre táctil nativo tampoco; toque de origen y destino funciona.
- Validación: sintaxis JS; 60 rondas de dominó simuladas, conservación de 28 fichas, extremos y puntuación; motores de los seis juegos y capturas de ajedrez; interfaz local en Chromium con módulos incrustados para pruebas (no conexión PeerJS real), cinco resoluciones, jugada contra bot, historial y reloj. Pendiente probar llamadas, reconexión, pantalla compartida y permisos en dispositivos reales.

## 1.2 — Billar
Pool de ocho bolas, dos jugadores o IA. Vista cenital y perspectiva 3D simulada en Canvas, misma física para las dos vistas. Toca o arrastra para apuntar, regula potencia y dispara. La autoridad calcula el tiro y distribuye posiciones y fotogramas a la sala. Las faltas permiten recolocar la blanca; reglas simplificadas (sin reglamento especial de apertura). No hay efectos de giro de la bola ni cámara 3D libre. El audio utiliza los efectos existentes. Pruebas: sintaxis y simulación de tiros con IA; pendiente comprobar interfaz y conexión real.

## 1.3 — Cañones del cielo
Juego original inspirado en la artillería por turnos clásica: equipos 1v1, 2v2 y 3v3, cuatro vehículos, S1/S2/SS, viento, gravedad, terreno de altura deformable, delay, objetos limitados, IA y repetición animada. El anfitrión resuelve cada disparo. Los gráficos y valores son propios; no reproduce mapas, sprites ni todos los sistemas del juego original. La selección de vehículo se realiza en el primer turno de cada jugador. No incluye tienda ni cuentas. 

## Actualización 1.3 — Zumbido
Botón Zumbido junto a cámara y micrófono. Envía aviso a los demás participantes humanos, con audio original y vibración si el navegador la admite. El anfitrión limita envíos por jugador a 6 segundos y globalmente a 2,5 segundos. En Dispositivos y sonido se puede desactivar sonido y vibración por separado. Safari iOS no admite normalmente navigator.vibrate; puede requerirse un toque previo para permitir audio. No incluye todavía el servidor híbrido.

## 1.3.2
Zumbido: solo una exclamación temporal en el vídeo del remitente, sonido y vibración conservados. Selector de inicio para los ocho juegos: cambia los asientos, conserva la regla de blancas primero y el turno de salida del dominó. Si hay progreso, solicita reiniciar.

## 1.3.3 — Música sincronizada por archivos

- Conserva el audio en directo WebRTC y añade un reproductor independiente. Al empezar música sincronizada se detiene el audio en directo y viceversa. En la sala, abrir «Música sincronizada (MP3)», añadir uno o varios archivos. Desde 1.3.4, el sonido se prepara al entrar a la sala, sin activación individual. El primer archivo se prepara y reproduce automáticamente cuando todos lo hayan recibido (si se mantiene activada la espera).
- Transferencia P2P de fragmentos de 32 KiB, confirmaciones de recepción, límite de velocidad global configurable y comprobación SHA-256. No se suben archivos a GitHub ni se necesita un servidor adicional. Los invitados reciben una copia temporal completa de cada archivo: compartir solo audio que se tenga derecho a compartir.
- Lista de reproducción, siguiente/anterior, selección manual, pausa, avance, volumen general y personal. Se mantiene la canción anterior hasta el cambio programado si todavía está reproduciéndose. Se precargan por defecto hasta dos siguientes archivos comprimidos, según el espacio disponible. Si se incorpora un invitado tarde, recibe el archivo activo y se incorpora en la posición correspondiente.
- Medición de RTT (ping), estimación del desfase de reloj mediante cuatro marcas de tiempo, repetición de muestras y reloj monotónico. Reproducción programada con margen de seguridad. Desde 1.3.5, sin corrección continua de velocidad ni posición; el ping se usa para programar las órdenes, no para alterar el audio en curso.
- Caché LRU de hasta 100 MiB de archivos comprimidos por invitado, con límite de 40 MiB por archivo. IndexedDB cuando está disponible, memoria como respaldo; el tamaño de archivos en tránsito, las copias temporales de verificación y los búferes multimedia son adicionales. No se decodifica por adelantado el MP3 entero en PCM; el navegador gestiona el búfer de reproducción. Revoca URL de la canción anterior y libera archivos al vaciar la lista o salir por el botón de la sala. Los restos de cierres inesperados de más de 24 horas se limpian al volver a abrir la aplicación.
- La reproducción utiliza HTMLMediaElement y Web Audio para volumen; no garantiza sincronía de muestras ni mide el retardo de altavoces/Bluetooth. Los navegadores móviles pueden suspender la reproducción o temporizadores en segundo plano; si bloquean la reproducción, el siguiente toque en un control normal vuelve a intentar activarla. La preparación indica archivo recibido y verificado, no una prueba de salida acústica. No se implementó crossfade, ni almacenamiento sin límite, ni servidor Mac/TURN automático en esta versión.
- Validación: sintaxis JS de todos los módulos y simulación del protocolo con dos instancias, transferencias en fragmentos, reloj, hash, cambio de pista, pausa y limpieza (DOM/audio simulados, caché en memoria). La prueba de navegador real quedó bloqueada por las restricciones del entorno; falta comprobar WebRTC, IndexedDB real y dispositivos móviles entre países.

## 1.3.4 — Inicio automático de música sincronizada

- Al pulsar Crear sala o Entrar a jugar, se desbloquea Web Audio y se prepara el mismo reproductor con un WAV silencioso breve. Se conserva el contexto y el elemento de audio en reconexiones.
- Los invitados reproducen automáticamente las órdenes del anfitrión al recibir y verificar el archivo y sincronizar el reloj. No existe botón individual de activación para música sincronizada.
- Si el navegador bloquea el audio, el siguiente clic o pulsación normal intenta recuperarlo y retoma la posición del anfitrión; Reintentar / sincronizar sigue disponible. No se puede garantizar autoplay después de una recarga, suspensión del sistema o restricciones específicas del navegador.

## 1.3.5 — Reproducción libre entre órdenes

- Cada orden del anfitrión se programa con el reloj compartido y la posición de inicio en segundos. Entre órdenes, el reproductor local sigue a velocidad normal (1×), sin saltos ni correcciones de velocidad.
- El ping se sigue midiendo, sin modificar la reproducción activa. Se elimina el ajuste personal de posición. La pausa y el avance toman como referencia la posición del anfitrión. Un invitado que llega tarde, termina de descargar o recupera un bloqueo puede incorporarse una sola vez en la posición correspondiente. La sincronía puede desviarse por diferencias de reloj, búfer y hardware; no se corrige automáticamente.

## 1.3.6 — Rastro de damas chinas

- Conserva el último movimiento aceptado en el estado de la partida, compartido con todos los jugadores. El origen lleva un anillo discontinuo, el destino uno continuo, unidos por una línea del color de la ficha. En saltos múltiples muestra una ruta legal mínima calculada por el motor, ya que la interfaz elige solamente origen y destino. El rastro dura hasta la siguiente jugada o reinicio.
- Compatible con el registro de jugadas de anfitriones anteriores. No cambia las reglas ni el sistema de audio 1.3.5.


## 1.3.7 — Salida de música nativa y autorización al entrar

- El enlace de invitación presenta Entrar a jugar, en lugar de entrar automáticamente sin interacción. El mismo toque autoriza el reproductor nativo, sin botón adicional de música. Las reconexiones siguen siendo automáticas.
- La música MP3 usa la salida nativa de HTMLAudioElement y no el AudioContext de la videollamada; se conserva el mismo elemento al cambiar de canción.
- El estado local solo confirma reproducción cuando play() se resuelve; un bloqueo se puede recuperar con una interacción normal del juego.
- En iPad/iPhone el volumen audible lo controla el dispositivo; el control web puede silenciar, pero los niveles intermedios pueden no aplicarse. En otros navegadores se usa el volumen local multiplicado por el volumen maestro.
- No se añaden correcciones de posición/velocidad en tiempo real: solo órdenes del anfitrión o incorporación/recuperación de una reproducción no iniciada o interrumpida.
- Pruebas de sintaxis y simulación de reproductor, no prueba física en iPad.


## 1.3.8 — Diagnóstico y salida de audio iPad
- Usa `navigator.audioSession.type` en iPad/iPhone cuando está disponible: `playback` sin captura de micrófono, `play-and-record` durante la captura. No fuerza la salida física ni puede detectar silencio del altavoz.
- El zumbido usa un elemento HTMLAudio persistente y autorizado al entrar; Web Audio es alternativa si la reproducción nativa falla.
- Recuperación automática en interacciones normales, sin botón obligatorio. Pruebas opcionales de MP3 y tono al pie de página, disponibles antes de entrar a una sala.
- Se conserva la sincronización por órdenes de Play/Pause/posición; no se ajusta el audio durante la reproducción.
- La versión aparece al pie de página para comprobar que GitHub Pages ya publicó la actualización.


## 1.3.9 — Zumbido para toda la sala
- El anfitrión distribuye cada zumbido autorizado a todos los participantes, incluido quien lo envía. El invitado remitente lo recibe por el mismo canal que los demás, sin reproducción duplicada.
- Cada participante oye el MP3 y ve una sacudida breve de la página; se conserva la exclamación en el vídeo del remitente durante 4,5 segundos. Se respeta la preferencia de movimiento reducido del sistema y las opciones locales de sonido/vibración física.
- Se conservan los límites de 6 segundos por remitente y 2,5 segundos para toda la sala. No cambia el audio musical, la salida del iPad ni la sincronización por órdenes.


## 1.4.0 — Salida inteligente y volumen de música
- Apagar el micrófono libera la captura física, manteniendo una pista silenciosa negociada para poder reactivar el micrófono sin salir de la sala. Mientras se solicita o usa el micrófono se pide `play-and-record`; al liberarlo se vuelve a `playback` si Audio Session API está disponible.
- Se sigue la salida predeterminada del sistema (altavoz, audífonos, Bluetooth). Se revisa la ruta al detectar cambios de dispositivos, volver a la pestaña o terminar una interrupción de audio. Se puede elegir una salida específica cuando `setSinkId` está disponible; se vuelve a la automática si se detecta que desaparece. iPadOS no siempre informa cambios de ruta o permite elegir una salida desde la web.
- Música sincronizada: volumen maestro y personal predeterminado al 100% (ganancia original, no amplificación); se evita atenuar al 56% de forma predeterminada. En iPad/iPhone manda el volumen del sistema.
- Se conserva la reproducción nativa del MP3 completo, sin filtros de voz, ecualización ni cambios continuos de posición o velocidad. Solo se intenta recuperar si la reproducción se interrumpe. Con micrófono activo el sistema puede usar un perfil de llamada de menor calidad, especialmente con auriculares Bluetooth; no puede garantizarse estéreo y alta fidelidad simultáneos en todos los dispositivos.


## 1.4.1 — Zumbido con sacudida intensa
- La sacudida visual dura 1,25 segundos, con desplazamientos irregulares de hasta 24 px en horizontal y 12 px en vertical, y desacelera en el tramo final.
- Se mantiene el retorno a la posición original y la preferencia de movimiento reducido. No se modifica el sonido, la vibración física, la distribución del zumbido ni la sincronización de música.

## 1.4.2 — Voz privada en directo
Pulsa 🔒 en los recuadros de vídeo de uno o varios participantes para dirigir tu micrófono solo a ellos. Pulsa nuevamente para retirar un destinatario. Si no queda ninguno, nadie escucha tu voz; usa «Volver a todos» para recuperar el canal general explícitamente. El modo persiste al apagar/encender el micrófono, pero se restablece al salir de la sala. Si un destinatario se desconecta, no se vuelve al canal público automáticamente. Cada conexión WebRTC recibe una pista de micrófono clonada y controlada localmente; las conexiones no seleccionadas reciben silencio. La música, el vídeo y los zumbidos siguen siendo compartidos. Todos deben actualizar a esta versión para ver los indicadores correctos. Los audios no se graban. La privacidad no impide que un destinatario autorizado pueda grabar o repetir lo que escucha.


## 1.4.3 — Vibración física y diagnóstico
- Cada zumbido aceptado solicita una secuencia de vibración de 1,23 s (300, 90 de pausa, 300, 90 de pausa, 450 ms), sin alterar la sacudida visual, el audio ni la voz privada.
- Se comprueba la compatibilidad, visibilidad de la pestaña y activación previa. Si falta activación, se reintenta una sola vez con la siguiente interacción dentro de tres segundos. Se respeta el ajuste local de vibración y se cancela al salir.
- Diagnóstico al pie de página: Probar vibración verifica localmente la solicitud, sin enviar un zumbido a la sala. Una solicitud aceptada no confirma que el motor haya vibrado. Android depende del navegador, hardware y ajustes; WebKit de iOS no admite esta API.
