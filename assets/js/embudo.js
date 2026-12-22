/* Del blog al test y al mes gratuito.
   1) En los artículos: evento GA4 «invitacion_click» (solo si hay consentimiento).
   2) En la página del test: si se llega desde un artículo, el enlace a la app
      lleva src=blog-<artículo>. Se mira la página anterior; no se guarda nada
      en el navegador. */
(function () {
  var TEST = /\/(test-de-ikigai|test-d-ikigai|ikigai-test)\/$/;
  var MES = /\/(programa-ikigai-gratis|programa-ikigai-gratuit|free-ikigai-program|programa\/empezar)\/?$/;
  function articulo(ruta) {
    var m = /^\/(?:es|ca|en)\/blog\/([a-z0-9-]+)\/$/.exec(ruta);
    return m ? m[1] : null;
  }

  var aqui = articulo(location.pathname);
  if (aqui) {
    document.querySelectorAll('main a[href]').forEach(function (a) {
      var ruta = a.pathname;
      var destino = MES.test(ruta) ? 'mes' : TEST.test(ruta) && !articulo(ruta) ? 'test' : null;
      if (!destino) return;
      var posicion = a.closest('.invitacion') ? 'medio' : a.closest('.programa-bloque') ? 'final' : 'texto';
      a.addEventListener('click', function () {
        if (window.gtag) window.gtag('event', 'invitacion_click', { articulo: aqui, destino: destino, posicion: posicion });
      });
    });
    return;
  }

  if (!TEST.test(location.pathname) || !document.referrer) return;
  try {
    var previa = new URL(document.referrer);
    var desde = previa.origin === location.origin ? articulo(previa.pathname) : null;
    if (!desde) return;
    document.querySelectorAll('a[href*="app.ikigaier.com"][href*="/inventario?src=web"]').forEach(function (a) {
      a.href = a.href.replace('src=web', 'src=blog-' + desde);
    });
  } catch (e) { /* se queda src=web */ }
})();
