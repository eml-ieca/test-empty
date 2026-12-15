// ==========================================
// CAPA 5: INSTALABLE (PWA)
// ==========================================

// Registra el archivo sw.js, que guarda una copia de Tonal para abrir sin internet
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js');
  });
}
