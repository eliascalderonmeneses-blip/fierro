'use strict';
// Solo va en la app instalada por cable: manda el descanso a la tarjeta de la pantalla bloqueada.
(() => {
  const puente = window.webkit?.messageHandlers?.descanso;
  if (!puente) return;
  let enviado = null, ultimo = null;
  function detalle() {
    const p = actual(); if (!p) return {};
    const e = db.activo.ejs[p.i], x = ej(e.ej), s = e.series[p.j], g = sugerido(s, previas(e.ej)[p.j]), q = s.meta || {};
    const v = k => s[k] ?? g[k];
    const que = x.t === 'cardio'
      ? [v('m') != null && `${bonito(v('m') / 1000)} km`, v('s') != null && mmss(v('s'))]
      : [v('kg') ? `${bonito(v('kg'))} kg` : '', q.max > q.min ? `${q.min}-${q.max} reps` : v('reps') != null && `${v('reps')} reps`];
    return { ejercicio: x.n, detalle: [`Serie ${p.j + 1} de ${e.series.length}`, que.filter(Boolean).join(' × ')].filter(Boolean).join(' · ') };
  }
  function revisar() {
    const d = db.activo && db.descanso;
    if (d && d.fin > Date.now()) {
      let t = {}; try { t = detalle(); } catch (e) { console.error(e); }
      const m = { que: 'poner', fin: d.fin, total: Math.max(d.total, 1), ejercicio: t.ejercicio || d.nombre || 'Descanso', detalle: t.detalle || '' }, k = JSON.stringify(m);
      if (k !== enviado) { enviado = k; ultimo = { ...d }; puente.postMessage(m); }
    } else if (!d && enviado !== 'nada') { enviado = 'nada'; puente.postMessage({ que: 'quitar' }); }
  }
  window.descansoNativo = fin => {
    const base = db.descanso || ultimo;
    db.descanso = fin && base && db.activo ? { fin, total: Math.max(base.total, (fin - Date.now()) / 1000), nombre: base.nombre } : null;
    guardar(); pintarDescanso(); return true;
  };
  setInterval(revisar, 250); revisar();
})();
