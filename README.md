# Mesa Viva 1.0.2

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
