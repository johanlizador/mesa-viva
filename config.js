// Añade aquí un TURN propio con credenciales temporales obtenidas de un backend.
// No publiques contraseñas TURN permanentes en GitHub Pages.
export const peerOptions = { debug: 1, config: {iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]} };
export const maxParticipants = 6;
