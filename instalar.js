'use strict';
// Registra el modo sin internet y, si se abre en Safari del iPhone, explica cómo instalarla.
(() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
    navigator.serviceWorker.ready.then(r => r.active?.postMessage('animaciones'));
  }
  const puesta = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  if (puesta || !/iPhone|iPad|iPod/.test(navigator.userAgent)) return;
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;z-index:999;background:#000;color:#fff;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:32px 24px;text-align:center;font:17px/1.45 Figtree,-apple-system,sans-serif';
  d.innerHTML = `<img src="icono-180.png" width="96" height="96" alt="" style="border-radius:22px">
    <b style="font-size:24px">Instala Fierro</b>
    <ol style="text-align:left;margin:0;padding-left:22px;display:grid;gap:10px;max-width:320px">
      <li>Toca <b>Compartir</b> (cuadro con flecha hacia arriba). Si no lo ves, toca primero <b>···</b></li>
      <li>Elige <b>Agregar a inicio</b></li>
      <li>Toca <b>Agregar</b> y abre Fierro desde su ícono</li>
    </ol>
    <span style="color:#84888e;font-size:14px;max-width:320px">Úsala siempre desde el ícono: lo que anotes aquí en Safari no pasa a la app instalada.</span>`;
  document.body.append(d);
})();
