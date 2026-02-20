// Translations for config window and injected chat bar
const translations = {
  es: {
    title: 'Transparent Chat (Kick & YouTube)',
    kick: 'Kick',
    youtube: 'YouTube Live',
    twitch: 'Twitch',
    labelKick: 'Usuario de Kick',
    placeholderKick: 'ej: xqc',
    hintKick: 'Solo el nombre del canal (ej: xqc)',
    labelYoutube: 'ID del vídeo en directo o URL',
    placeholderYoutube: 'ej: dQw4w9WgXcQ o URL del directo',
    hintYoutube: 'ID del vídeo (ej: dQw4w9WgXcQ) o pega la URL del directo',
    labelTwitch: 'Canal de Twitch',
    placeholderTwitch: 'ej: xqc',
    hintTwitch: 'Nombre del canal (popout de chat)',
    width: 'Ancho',
    height: 'Alto',
    alwaysOnTop: 'Ventana fija (siempre encima) — ideal para stream con un solo monitor',
    hintStream: 'La ventana del chat es transparente: solo se ven los mensajes sobre el escritorio/juego. Arrástrala desde la barrita superior. En OBS añade "Captura de ventana" y elige esta ventana.',
    openBtn: 'Abrir ventana de chat',
    alertEmpty: 'Escribe el canal o ID del vídeo según la plataforma elegida.',
    lang: 'Idioma',
    dragBar: 'Chat overlay — arrastra para mover',
    close: 'Cerrar',
  },
  en: {
    title: 'Transparent Chat (Kick & YouTube)',
    kick: 'Kick',
    youtube: 'YouTube Live',
    twitch: 'Twitch',
    labelKick: 'Kick username',
    placeholderKick: 'e.g. xqc',
    hintKick: 'Channel name only (e.g. xqc)',
    labelYoutube: 'Live video ID or URL',
    placeholderYoutube: 'e.g. dQw4w9WgXcQ or stream URL',
    hintYoutube: 'Video ID (e.g. dQw4w9WgXcQ) or paste the stream URL',
    labelTwitch: 'Twitch channel',
    placeholderTwitch: 'e.g. xqc',
    hintTwitch: 'Channel name (chat popout)',
    width: 'Width',
    height: 'Height',
    alwaysOnTop: 'Keep window on top — ideal for single-monitor streaming',
    hintStream: 'The chat window is transparent: only messages show over your desktop/game. Drag from the top bar to move. In OBS, add "Window Capture" and select this window.',
    openBtn: 'Open chat window',
    alertEmpty: 'Enter the channel or video ID for the selected platform.',
    lang: 'Language',
    dragBar: 'Chat overlay — drag to move',
    close: 'Close',
  },
};

function getLang() {
  try {
    const stored = localStorage.getItem('tco-lang');
    if (stored === 'es' || stored === 'en') return stored;
  } catch (_) {}
  return navigator.language && navigator.language.startsWith('es') ? 'es' : 'en';
}

function t(lang, key) {
  const L = translations[lang] || translations.en;
  return L[key] != null ? L[key] : (translations.en[key] || key);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { translations, getLang, t };
}
