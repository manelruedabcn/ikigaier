/* Plantilla ikigai para rellenar online (/es/blog/plantilla-ikigai/).
   Sin servidor: lo escrito se guarda solo en el navegador de quien la rellena. */
(function () {
  'use strict';

  var raiz = document.getElementById('plantilla-online');
  if (!raiz) return;

  var NS = 'http://www.w3.org/2000/svg';
  var CLAVE = 'ikigaier-plantilla-v1';
  var hoja = raiz.querySelector('.plantilla-hoja');
  var aviso = raiz.querySelector('.plantilla-aviso');
  var campos = {
    amas: raiz.querySelector('[name="amas"]'),
    bueno: raiz.querySelector('[name="bueno"]'),
    mundo: raiz.querySelector('[name="mundo"]'),
    pagan: raiz.querySelector('[name="pagan"]'),
    decision: raiz.querySelector('[name="decision"]')
  };
  var zonas = raiz.querySelectorAll('[name="zona"]');

  var COLOR = { linea: '#C2866B', relleno: 'rgba(194,134,107,0.07)', tinta: '#272727', apoyo: '#655F59', acento: '#94583E', fondo: '#FCFAF7', caja: '#F2EDE6' };
  var SERIF = "Georgia, 'Times New Roman', serif";
  var SANS = "'Helvetica Neue', Arial, sans-serif";

  var CIRCULOS = [
    { id: 'amas', cx: 300, cy: 250, nombre: 'Lo que amas', lx: 300, ly: 150, tx: 300, ty: 176, ancho: 18 },
    { id: 'bueno', cx: 195, cy: 365, nombre: ['En lo que', 'eres bueno'], lx: 120, ly: 322, tx: 118, ty: 372, ancho: 14 },
    { id: 'mundo', cx: 405, cy: 365, nombre: ['Lo que el', 'mundo necesita'], lx: 478, ly: 322, tx: 482, ty: 372, ancho: 14 },
    { id: 'pagan', cx: 300, cy: 480, nombre: ['Por lo que', 'te pagan'], lx: 300, ly: 576, tx: 300, ty: 505, ancho: 20 }
  ];
  var R = 135;
  var ZONAS = {
    pasion: { x: 244, y: 307, nombre: 'pasión' },
    mision: { x: 356, y: 307, nombre: 'misión' },
    profesion: { x: 244, y: 424, nombre: 'profesión' },
    vocacion: { x: 356, y: 424, nombre: 'vocación' }
  };

  function el(nombre, attrs, texto) {
    var n = document.createElementNS(NS, nombre);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (texto != null) n.textContent = texto;
    return n;
  }

  function partir(texto, ancho, maxLineas) {
    var palabras = (texto || '').replace(/\s+/g, ' ').trim().split(' ');
    var lineas = [];
    var actual = '';
    palabras.forEach(function (p) {
      if (!p) return;
      if ((actual + ' ' + p).trim().length <= ancho) {
        actual = (actual + ' ' + p).trim();
      } else {
        if (actual) lineas.push(actual);
        actual = p.length > ancho ? p.slice(0, ancho - 1) + '…' : p;
      }
    });
    if (actual) lineas.push(actual);
    if (lineas.length > maxLineas) {
      lineas = lineas.slice(0, maxLineas);
      lineas[maxLineas - 1] = lineas[maxLineas - 1].replace(/.?$/, '…');
    }
    return lineas;
  }

  // Si no cabe a tamaño normal, letra algo menor y una línea más: nadie
  // debería ver cortado lo que ha escrito.
  function encajar(texto, ancho, max, estilo) {
    var normal = partir(texto, ancho, 99);
    if (normal.length <= max) return { textos: normal, estilo: estilo };
    return {
      textos: partir(texto, Math.round(ancho * 1.2), max + 1),
      estilo: Object.assign({}, estilo, { tam: estilo.tam * 0.86, salto: Math.round(estilo.salto * 0.82) })
    };
  }

  function lineas(g, textos, x, y, estilo) {
    textos.forEach(function (t, i) {
      g.appendChild(el('text', Object.assign({ x: x, y: y + i * estilo.salto, 'text-anchor': estilo.ancla || 'middle', 'font-family': estilo.familia, 'font-size': estilo.tam, fill: estilo.color, 'font-style': estilo.cursiva ? 'italic' : 'normal' }), t));
    });
  }

  function valores() {
    var v = {};
    for (var k in campos) v[k] = campos[k] ? campos[k].value : '';
    v.zona = '';
    zonas.forEach(function (z) { if (z.checked) v.zona = z.value; });
    return v;
  }

  function dibujar() {
    var v = valores();
    var svg = el('svg', { xmlns: NS, viewBox: '0 0 600 860', role: 'img', 'aria-labelledby': 'plantilla-svg-titulo' });
    svg.appendChild(el('title', { id: 'plantilla-svg-titulo' }, 'Tu plantilla ikigai con lo que has escrito'));
    svg.appendChild(el('rect', { x: 0, y: 0, width: 600, height: 860, fill: COLOR.fondo }));

    svg.appendChild(el('text', { x: 40, y: 46, 'font-family': SANS, 'font-size': 10, 'letter-spacing': 2, fill: COLOR.acento }, 'MI PLANTILLA IKIGAI · IKIGAIER.COM'));
    svg.appendChild(el('text', { x: 40, y: 82, 'font-family': SERIF, 'font-size': 30, fill: COLOR.tinta }, 'Lo que hago, y desde dónde lo hago'));

    CIRCULOS.forEach(function (c) {
      svg.appendChild(el('circle', { cx: c.cx, cy: c.cy, r: R, fill: COLOR.relleno, stroke: COLOR.linea, 'stroke-width': 1.4 }));
    });
    Object.keys(ZONAS).forEach(function (k) {
      var z = ZONAS[k];
      if (v.zona === k) {
        svg.appendChild(el('ellipse', { cx: z.x, cy: z.y - 4, rx: 40, ry: 24, fill: 'none', stroke: COLOR.acento, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }));
      }
      svg.appendChild(el('text', { x: z.x, y: z.y, 'text-anchor': 'middle', 'font-family': SERIF, 'font-size': 13, 'font-style': 'italic', fill: COLOR.acento }, z.nombre));
    });
    svg.appendChild(el('circle', { cx: 300, cy: 365, r: 14, fill: COLOR.fondo, stroke: COLOR.tinta, 'stroke-width': 0.8 }));
    svg.appendChild(el('text', { x: 300, y: 369, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 10, fill: COLOR.tinta }, '?'));

    CIRCULOS.forEach(function (c) {
      var g = el('g', {});
      var nombre = Array.isArray(c.nombre) ? c.nombre : [c.nombre];
      lineas(g, nombre, c.lx, c.ly, { familia: SERIF, tam: nombre.length > 1 ? 14 : 15, color: COLOR.tinta, salto: 16 });
      var texto = v[c.id];
      if (texto.trim()) {
        var r = encajar(texto, c.ancho, 4, { familia: SANS, tam: 12, color: COLOR.tinta, salto: 15 });
        lineas(g, r.textos, c.tx, c.ty, r.estilo);
      }
      svg.appendChild(g);
    });

    svg.appendChild(el('rect', { x: 40, y: 650, width: 520, height: 160, rx: 10, fill: COLOR.caja }));
    svg.appendChild(el('text', { x: 62, y: 684, 'font-family': SERIF, 'font-size': 18, fill: COLOR.tinta }, 'La mitad que le falta al diagrama'));
    var zonaTxt = v.zona ? 'En piloto automático: ' + ZONAS[v.zona].nombre + '.' : 'En piloto automático: (sin marcar)';
    svg.appendChild(el('text', { x: 62, y: 712, 'font-family': SANS, 'font-size': 12, fill: COLOR.apoyo }, zonaTxt));
    var dec = encajar(v.decision.trim() || 'Una decisión pequeña de esta semana en la que no fui yo:', 70, 4, { familia: SANS, tam: 13, color: v.decision.trim() ? COLOR.tinta : COLOR.apoyo, salto: 18, ancla: 'start' });
    lineas(svg, dec.textos, 62, 738, dec.estilo);

    svg.appendChild(el('text', { x: 40, y: 840, 'font-family': SANS, 'font-size': 9, 'letter-spacing': 1.5, fill: COLOR.apoyo }, 'PLANTILLA IKIGAI · IKIGAIER · WWW.IKIGAIER.COM'));

    hoja.innerHTML = '';
    hoja.appendChild(svg);
    return svg;
  }

  function guardarLocal() {
    try { localStorage.setItem(CLAVE, JSON.stringify(valores())); } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }

  function cargarLocal() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAVE) || 'null');
      if (!v) return;
      for (var k in campos) if (campos[k] && typeof v[k] === 'string') campos[k].value = v[k];
      zonas.forEach(function (z) { z.checked = z.value === v.zona; });
    } catch (e) { /* ignorar */ }
  }

  var avisada = false;
  function evento(nombre, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', nombre, params || {}); } catch (e) { /* ignorar */ }
  }

  function alCambiar() {
    dibujar();
    guardarLocal();
    var v = valores();
    var llenos = ['amas', 'bueno', 'mundo', 'pagan'].filter(function (k) { return v[k].trim(); }).length;
    raiz.classList.toggle('plantilla-completa', llenos === 4);
    if (llenos === 4 && !avisada) { avisada = true; evento('plantilla_rellenada'); }
  }

  function decir(t) {
    if (!aviso) return;
    aviso.textContent = t;
    clearTimeout(decir.t);
    decir.t = setTimeout(function () { aviso.textContent = ''; }, 6000);
  }

  function aPNG(cb) {
    var svg = dibujar();
    var datos = new XMLSerializer().serializeToString(svg);
    var img = new Image();
    img.onload = function () {
      var escala = 2;
      var lienzo = document.createElement('canvas');
      lienzo.width = 600 * escala;
      lienzo.height = 860 * escala;
      var ctx = lienzo.getContext('2d');
      ctx.scale(escala, escala);
      ctx.drawImage(img, 0, 0, 600, 860);
      lienzo.toBlob(cb, 'image/png');
    };
    img.onerror = function () { cb(null); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(datos);
  }

  raiz.addEventListener('input', alCambiar);
  raiz.addEventListener('change', alCambiar);

  var bImagen = raiz.querySelector('[data-accion="imagen"]');
  if (bImagen) bImagen.addEventListener('click', function () {
    aPNG(function (blob) {
      if (!blob) { decir('No se ha podido crear la imagen. Prueba con «Imprimir o guardar en PDF».'); return; }
      var nombre = 'mi-plantilla-ikigai.png';
      var archivo = null;
      try { archivo = new File([blob], nombre, { type: 'image/png' }); } catch (e) { archivo = null; }
      if (archivo && navigator.canShare && navigator.canShare({ files: [archivo] })) {
        navigator.share({ files: [archivo], title: 'Mi plantilla ikigai' }).then(function () {
          evento('plantilla_guardada', { formato: 'imagen' });
        }).catch(function () { /* cancelado */ });
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = nombre;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      evento('plantilla_guardada', { formato: 'imagen' });
      decir('Imagen descargada.');
    });
  });

  var bImprimir = raiz.querySelector('[data-accion="imprimir"]');
  if (bImprimir) bImprimir.addEventListener('click', function () {
    dibujar();
    document.documentElement.classList.add('imprimir-plantilla');
    evento('plantilla_guardada', { formato: 'pdf' });
    window.print();
  });
  window.addEventListener('afterprint', function () {
    document.documentElement.classList.remove('imprimir-plantilla');
  });

  var bBorrar = raiz.querySelector('[data-accion="borrar"]');
  if (bBorrar) bBorrar.addEventListener('click', function () {
    var v = valores();
    var escrito = Object.keys(v).some(function (k) { return v[k].trim(); });
    if (escrito && !window.confirm('Se borrará lo que has escrito. ¿Empezar en blanco?')) return;
    for (var k in campos) if (campos[k]) campos[k].value = '';
    zonas.forEach(function (z) { z.checked = false; });
    try { localStorage.removeItem(CLAVE); } catch (e) { /* ignorar */ }
    alCambiar();
    decir('Plantilla en blanco otra vez.');
  });

  document.querySelectorAll('[data-ubicacion^="plantilla"]').forEach(function (a) {
    a.addEventListener('click', function () { evento('programa_click', { ubicacion: a.getAttribute('data-ubicacion') }); });
  });

  cargarLocal();
  alCambiar();
  raiz.classList.add('plantilla-lista');
})();
