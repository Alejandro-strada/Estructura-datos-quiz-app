const installButton = document.getElementById('instalar');
const publishedUrl = location.protocol === 'https:' ? new URL('./', location.href).href : '';
function message(text) {
  const box = document.getElementById('mensaje');
  box.hidden = false;
  box.textContent = text;
}
let installPrompt;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});
installButton.hidden = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('appinstalled', () => { installButton.hidden = true; });
installButton.onclick = async () => {
  if (!publishedUrl) {
    message('Abre la versión publicada mediante HTTPS para instalar Nodo en tu teléfono.');
  } else if (installPrompt) {
    await installPrompt.prompt();
    installPrompt = null;
  } else {
    message('En iPhone, abre esta página en Safari, toca Compartir y luego Agregar a Inicio. En Android, abre el menú de Chrome y elige Agregar a la pantalla principal o Instalar aplicación.');
  }
};
document.getElementById('compartir').onclick = async () => {
  if (!publishedUrl) {
    message('El enlace para compartir estará disponible cuando se publique la app.');
    return;
  }
  try {
    if (navigator.share) {
      await navigator.share({title:'Nodo · Estructuras de datos',url:publishedUrl});
      return;
    }
    await navigator.clipboard.writeText(publishedUrl);
    message('Enlace copiado. Ya puedes enviarlo a tus amigos.');
  } catch (error) {
    if (error.name !== 'AbortError') message('Comparte este enlace: ' + publishedUrl);
  }
};
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => message('Para guardar la app sin conexión, vuelve a abrirla con internet.'));
}
