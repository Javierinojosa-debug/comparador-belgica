/*
 * Banner de cookies compacto en móvil (Consentiam).
 * Consentiam pinta el banner dentro de un shadow DOM y en móvil apila los
 * tres botones, ocupando media pantalla y tapando el botón de llamada.
 * Este script inyecta estilos dentro del shadow root para que en pantallas
 * pequeñas sea una franja baja con los botones en fila. No cambia textos,
 * opciones ni el funcionamiento del consentimiento: "Rechazar" sigue al
 * mismo nivel que "Aceptar".
 */
(function () {
  var CSS = [
    '@media (max-width: 640px) {',
    '  .wrap.bottom{left:0!important;right:0!important;bottom:0!important;padding:0!important;max-width:none!important;width:100%!important;transform:none!important}',
    '  .box{max-width:none!important;width:100%!important;margin:0!important;padding:10px 12px 6px!important;border-radius:14px 14px 0 0!important;box-shadow:0 -4px 18px rgba(0,0,0,.18)!important}',
    '  .txt{margin:0 0 8px!important;padding:0!important}',
    '  .ttl{display:none!important}',
    '  .dsc{font-size:13px!important;line-height:1.35!important;margin:0 0 2px!important}',
    '  .legal{font-size:11px!important;margin:0!important}',
    '  .act{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:6px!important;margin:0!important;padding:0!important}',
    '  .btn{flex:1 1 0!important;width:auto!important;min-width:0!important;padding:10px 4px!important;font-size:13px!important;line-height:1.2!important;margin:0!important;min-height:0!important;white-space:normal!important}',
    '  .ft{margin:6px 0 0!important;padding:0!important}',
    '  .br{font-size:10px!important}',
    '}'
  ].join('\n');

  function inject(root) {
    if (!root || root.getElementById('el-compact')) return;
    var s = document.createElement('style');
    s.id = 'el-compact';
    s.textContent = CSS;
    root.appendChild(s);
  }

  function attach() {
    var host = document.getElementById('consentiam');
    if (!host || !host.shadowRoot) return false;
    var root = host.shadowRoot;
    inject(root);
    // Si Consentiam vuelve a pintar el banner, se reinyecta el estilo.
    new MutationObserver(function () { inject(root); }).observe(root, { childList: true });
    return true;
  }

  if (attach()) return;
  var tries = 0;
  var timer = setInterval(function () {
    if (attach() || ++tries > 100) clearInterval(timer); // hasta ~20 s
  }, 200);
})();
