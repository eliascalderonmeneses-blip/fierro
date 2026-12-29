'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const CLAVE = 'fierro';

/* ---------- Guardado ---------- */
const vacio = () => ({ v: 1, rutinas: [], entrenos: [], ejercicios: [], prefs: {}, activo: null, descanso: null, ajustes: { sonido: true }, perfil: { usuario: 'miperfil', nombre: '', bio: '' }, medidas: [] });
function valida(o) {
  if (!o || typeof o !== 'object' || !Array.isArray(o.rutinas) || !Array.isArray(o.entrenos)) return null;
  const conEjs = x => x && Array.isArray(x.ejs) && x.ejs.every(e => e && Array.isArray(e.series));
  if (![...o.rutinas, ...o.entrenos].every(conEjs) || (o.activo && !conEjs(o.activo))) return null;
  const b = vacio();
  return { ...b, ...o, ejercicios: Array.isArray(o.ejercicios) ? o.ejercicios : [], prefs: o.prefs && typeof o.prefs === 'object' && !Array.isArray(o.prefs) ? o.prefs : {}, ajustes: { ...b.ajustes, ...o.ajustes }, perfil: { ...b.perfil, ...o.perfil }, medidas: Array.isArray(o.medidas) ? o.medidas : [] };
}
let db = vacio();
try {
  const crudo = localStorage.getItem(CLAVE);
  if (crudo) {
    let o = null; try { o = valida(JSON.parse(crudo)); } catch {}
    if (o) db = o; else localStorage.setItem(CLAVE + '-dañado', crudo);
  }
} catch {}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(db)); return true; }
  catch { avisar('No se pudo guardar. Saca una copia en Ajustes.'); return false; }
}

/* ---------- Ayudas ---------- */
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : null; };
const bonito = n => n == null ? '' : String(Math.round(n * 100) / 100);
const ej = id => CATALOGO.find(e => e.id === id) || db.ejercicios.find(e => e.id === id) || { id, n: 'Ejercicio', g: 'Pecho', t: 'peso' };
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const fecha = t => new Date(t).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
const corta = t => new Date(t).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
const diaSem = t => (new Date(t).getDay() + 6) % 7;
function lunes(t = Date.now()) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - diaSem(t)); return d.getTime(); }
const historial = () => [...db.entrenos].sort((a, b) => b.ini - a.ini);
const volumen = w => w.ejs.reduce((s, e) => s + (ej(e.ej).t === 'cardio' ? 0 : e.series.reduce((q, x) => q + (x.ok && x.tipo !== 'C' ? (x.kg || 0) * (x.reps || 0) : 0), 0)), 0);
const hechas = w => w.ejs.reduce((s, e) => s + e.series.filter(x => x.ok).length, 0);
function txtSerie(x, t) {
  if (!x) return '–';
  if (t === 'cardio') return [x.m != null && bonito(x.m / 1000) + ' km', x.s != null && mmss(x.s)].filter(Boolean).join(' · ') || '–';
  if (x.reps == null) return x.kg != null ? bonito(x.kg) + ' kg' : '–';
  return x.kg ? `${bonito(x.kg)} kg × ${x.reps}` : `${x.reps} reps`;
}
function previas(id) {
  for (const w of historial()) { const e = w.ejs.find(e => e.ej === id && e.series.some(s => s.ok)); if (e) return e.series.filter(s => s.ok); }
  return [];
}
// Mejor marca: kilos; sin kilos, repeticiones; cardio, distancia.
function marca(series, t) {
  const b = series.filter(s => s.ok && s.tipo !== 'C');
  const max = k => b.reduce((m, s) => Math.max(m, s[k] || 0), 0);
  return t === 'cardio' ? max('m') / 1000 : t === 'corporal' ? max('reps') : max('kg');
}
const unidad = t => t === 'cardio' ? 'km' : t === 'corporal' ? 'reps' : 'kg';

const miles = n => Math.round(n).toLocaleString('es-MX');
const dura = ms => { const m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60); return h ? `${h}h ${m % 60}min` : `${m}min`; };
const mes = t => new Date(t).toLocaleDateString('es-MX', { month: 'short' }).replace('.', '');
const dm = t => new Date(t).getDate() + ' ' + mes(t);
const corre = ms => { const g = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(g / 3600), m = Math.floor(g / 60) % 60; return h ? `${h}h ${m}min` : m ? `${m}min ${g % 60}s` : `${g}s`; };
const larga = t => new Date(t).toDateString() === new Date().toDateString() ? 'Hoy' : `${DIAS[diaSem(t)]}, ${new Date(t).getDate()} de ${mes(t)} de ${new Date(t).getFullYear()}`;
const hace = t => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)), a = new Date(), b = new Date(t); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); const d = Math.round((a - b) / 864e5); return !d ? (m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} ${m < 120 ? 'hora' : 'horas'}`) : d === 1 ? 'Ayer' : d < 7 ? `hace ${d} días` : larga(t); };
const domingo = (t = Date.now(), k = 0) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - d.getDay() + k * 7); return d.getTime(); };
const repes = w => w.ejs.reduce((s, e) => s + e.series.reduce((q, x) => q + (x.ok && x.tipo !== 'C' ? x.reps || 0 : 0), 0), 0);
// Marcas por ejercicio: peso más alto, mejor 1RM estimado y mejor volumen de una serie.
const marcas = (w, id) => { const l = w.ejs.filter(e => e.ej === id).flatMap(e => e.series).filter(x => x.ok && x.tipo !== 'C' && x.reps), f = g => Math.max(0, ...l.map(g)); return ej(id).t === 'peso' ? [f(x => x.kg || 0), f(x => (x.kg || 0) * (1 + x.reps / 30)), f(x => (x.kg || 0) * x.reps)] : ej(id).t === 'corporal' ? [f(x => x.reps)] : []; };
function records(w) {
  const antes = db.entrenos.filter(a => a.ini < w.ini); let n = 0;
  for (const id of new Set(w.ejs.map(e => e.ej))) { const v = antes.filter(a => a.ejs.some(e => e.ej === id)).map(a => marcas(a, id)); if (v.length) marcas(w, id).forEach((m, i) => { if (m > Math.max(...v.map(q => q[i])) + 1e-6) n++; }); }
  return n;
}

/* ---------- Preferencias por ejercicio y consejo de peso ---------- */
const CONTEO = { total: 'total', lado: 'por lado', mancuerna: 'por mancuerna' };
const conteoBase = x => /mancuerna/i.test(x.n) ? 'mancuerna' : 'total';
const conteo = id => db.prefs[id]?.conteo || conteoBase(ej(id));
const incBase = x => /mancuerna/i.test(x.n) ? 2 : /máquina|polea|cable|cuerda|tirón a la cara|extensión de pierna|curl de pierna|prensa|hack/i.test(x.n) ? 5 : 2.5;
const inc = id => db.prefs[id]?.inc || incBase(ej(id));
const pref = id => db.prefs[id] ||= {};
const conDolor = id => !!db.prefs[id]?.dolor || /(^|[^a-záéíóú])(?<!sin )(?<!no me )(dolor|duele|dolió|molesta|molestia|lastim)/i.test(db.prefs[id]?.nota || '');
// Solo series de trabajo: sin calentamiento ni descendentes.
const trabajo = e => e.series.filter(s => s.ok && s.reps && s.tipo !== 'C' && s.tipo !== 'D');
// Entrenamientos pasados que se pueden comparar: misma forma de contar el peso.
function sesiones(id) {
  const c = conteo(id);
  return historial().flatMap(w => w.ejs.filter(e => e.ej === id && (!e.conteo || e.conteo === c)).slice(0, 1).map(trabajo)).filter(t => t.length);
}
function rango(e) {
  let m = e.series.map(s => s.meta || s).find(q => q.min);
  if (!m) for (const r of db.rutinas) { m = r.ejs.find(q => q.ej === e.ej)?.series.find(q => q.min); if (m) break; }
  const min = m?.min || 10; return { min, max: Math.max(min, m?.max || (m ? min : 12)) };
}
// Devuelve { txt, kg, reps: [por serie] }. Sin kg/reps no hay nada que aceptar.
function consejo(e) {
  const x = ej(e.ej); if (x.t === 'cardio') return null;
  const { min, max } = rango(e), ses = sesiones(e.ej), u = ses[0], dolor = conDolor(e.ej);
  if (dolor) return { dolor: true, txt: 'Anotaste dolor. Hoy no subas. Si te molesta, cámbialo por otro.' };
  if (!u) return { txt: x.t === 'corporal' ? `Primera vez aquí. Busca entre ${min} y ${max} repeticiones.` : `Primera vez aquí. Elige un peso que puedas hacer de ${min} a ${max} veces.` };
  const kg = Math.max(...u.map(s => s.kg || 0)), i = inc(e.ej), reps = u.map(s => s.reps), rs = [...new Set(reps)];
  const plan = e.series.filter(s => s.tipo !== 'C' && s.tipo !== 'D' && s.meta?.min).length;
  const antes = `La vez pasada hiciste ${kg ? bonito(kg) + ' kg × ' : ''}${rs.length === 1 ? rs[0] : reps.join(', ')}${kg ? '' : ' repeticiones'}.`;
  if (ses[1] && [u, ses[1]].every(t => t.some(s => s.reps < min))) {
    if (kg > i) return { txt: `Dos veces seguidas quedaste abajo de ${min}. Hoy baja a ${bonito(kg - i)} kg.`, kg: kg - i, reps: [min] };
    return { txt: `Dos veces seguidas quedaste abajo de ${min}. Haz las que puedas con buena forma.` };
  }
  if (u.length >= plan && u.every(s => s.reps >= max && (s.kg || 0) === kg)) {
    if (kg) return { txt: `${antes} Llegaste al máximo. Hoy sube a ${bonito(kg + i)} kg × ${min}.`, kg: kg + i, reps: [min] };
    return { txt: `${antes} Llegaste al máximo. Hoy intenta ${Math.min(...reps) + 1}.`, kg: null, reps: reps.map(q => q + 1) };
  }
  if (u.length < plan && u.every(s => s.reps >= max)) return { txt: `${antes} Hoy completa las ${plan} series.`, kg: kg || null, reps: [max] };
  const sig = reps.map(q => Math.max(q, Math.min(max, q + 1)));
  return { txt: `${antes} Hoy intenta ${rs.length === 1 ? sig[0] : 'una más en cada serie'}.`, kg: kg || null, kgs: u.map(s => s.kg ?? null), reps: sig };
}
const paraSerie = (c, n) => ({ kg: c.kgs ? c.kgs[Math.min(n, c.kgs.length - 1)] : c.kg, reps: c.reps[Math.min(n, c.reps.length - 1)] });
const porHacer = e => { let n = -1; return e.series.map(s => { if (s.tipo !== 'C' && s.tipo !== 'D') n++; return [s, n]; }).filter(([s]) => !s.ok && s.tipo !== 'C' && s.tipo !== 'D'); };
const yaPuesto = (e, c) => porHacer(e).every(([s, n]) => { const p = paraSerie(c, n); return (s.kg ?? null) === (p.kg ?? null) && s.reps === p.reps; });
function chipConsejo(e, i) {
  const c = consejo(e); if (!c || !porHacer(e).length) return `<span id="c${i}"></span>`;
  const ya = c.reps && yaPuesto(e, c), t = c.dolor ? 'Cuídate' : ya ? 'Puesto' : !c.reps ? 'Consejo' : c.kg ? `${bonito(c.kg)} kg` : `${c.reps[0]} reps`;
  return `<button class="mini con ${c.dolor ? 'do' : ''}" id="c${i}" data-a="consejo" data-e="${i}" aria-label="Consejo: ${esc(c.txt)}">${ico(ya ? 'ok' : c.dolor ? 'info' : 'graf', 20)}${t}</button>`;
}
// Peso de referencia para detectar errores de dedo.
function pesoRaro(e, s) {
  if (!s.kg || s.tipo === 'C' || s.tipo === 'D' || e.visto === s.kg) return null;
  const u = sesiones(e.ej)[0], ref = u ? Math.max(...u.map(q => q.kg || 0)) : null;
  if (!ref || Math.abs(s.kg - ref) < 3) return null;
  return s.kg >= ref * 1.8 || s.kg <= ref * .55 ? ref : null;
}

/* ---------- Avisos y hojas ---------- */
let tAviso;
function avisar(t) { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 3200); }
let botones = [];
function hoja(html, bs = []) {
  botones = bs;
  $('#hoja').innerHTML = `<div class="hj" role="dialog" aria-modal="true">${html}<div class="bot">${bs.map((b, i) => `<button class="${b.c || ''}" data-a="hojaBtn" data-i="${i}">${b.t}</button>`).join('')}</div></div>`;
  $('#hoja').hidden = false;
}
// Menú: filas con ícono. Cuadro: confirmación al centro.
function menu(tit, bs) {
  botones = bs;
  $('#hoja').innerHTML = `<div class="hj hm" role="dialog" aria-modal="true"><u></u>${tit ? `<h2>${tit}</h2>` : ''}<div class="mb">${bs.map((b, i) => `<button class="${b.c || ''}" data-a="hojaBtn" data-i="${i}">${IC[b.i] ? ico(b.i) : `<b class="t-${b.i}">${b.i}</b>`}<span>${b.t}</span></button>`).join('')}</div></div>`;
  $('#hoja').hidden = false;
}
function cuadro(txt, si, f) {
  botones = [{ f }, {}];
  $('#hoja').innerHTML = `<div class="cd" role="alertdialog" aria-modal="true"><p>${txt}</p><button class="peligro" data-a="hojaBtn" data-i="0">${si}</button><button data-a="hojaBtn" data-i="1">Cancelar</button></div>`;
  $('#hoja').hidden = false;
}
function cerrarHoja() { $('#hoja').hidden = true; $('#hoja').innerHTML = ''; }

/* ---------- Sonido, pantalla encendida, descanso ---------- */
let ctx;
function despertarAudio() {
  if (!db.ajustes.sonido) return;
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'transient'; // no corta la música
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch {}
}
function pitar() {
  if (!db.ajustes.sonido || !ctx) return;
  try {
    [0, .22, .44].forEach((d, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + d;
      o.frequency.value = i === 2 ? 1175 : 880; o.connect(g).connect(ctx.destination);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + (i === 2 ? .5 : .16));
      o.start(t); o.stop(t + .55);
    });
  } catch {}
}
let candado = null;
async function pantalla() {
  try {
    if (db.activo && db.ajustes.despierta !== false && document.visibilityState === 'visible') { if (!candado || candado.released) candado = await navigator.wakeLock.request('screen'); }
    else if (candado) { await candado.release(); candado = null; }
  } catch {}
}
function descansar(seg, nombre) {
  if (!seg) return;
  db.descanso = { fin: Date.now() + seg * 1000, total: seg, nombre }; guardar(); pintarDescanso();
}
function pintarDescanso() {
  const c = $('#descanso'), d = db.descanso;
  if (!d || !db.activo) { c.hidden = true; c.dataset.m = ''; return; }
  const q = (d.fin - Date.now()) / 1000;
  if (q <= 0) {
    if (!d.aviso) { d.aviso = Date.now(); guardar(); if (q > -60) pitar(); }
    if (Date.now() - d.aviso > 6000) { db.descanso = null; guardar(); c.hidden = true; c.dataset.m = ''; return; }
    if (c.dataset.m !== 'fin') { c.dataset.m = 'fin'; c.className = 'fin'; c.innerHTML = '<div class="crono" role="alert">¡Listo, siguiente serie!</div>'; }
  } else {
    if (c.dataset.m !== 'va') {
      c.dataset.m = 'va'; c.className = '';
      c.innerHTML = '<div class="pro"><i></i></div><div class="df"><button data-a="mas" data-n="-15" aria-label="Quitar 15 segundos">-15</button><div class="crono"></div><button data-a="mas" data-n="15" aria-label="Sumar 15 segundos">+15</button><button class="p" data-a="saltar">Omitir</button></div>';
    }
    c.querySelector('.crono').textContent = mmss(Math.ceil(q)).padStart(5, '0');
    c.querySelector('i').style.width = Math.min(100, q / d.total * 100) + '%';
  }
  c.hidden = false;
}
setInterval(() => {
  pintarDescanso();
  if (vista === 'activo' && db.activo) for (const t of document.querySelectorAll('.reloj')) t.textContent = corre(Date.now() - db.activo.ini);
}, 250);

/* ---------- Serie actual y panel de abajo ---------- */
function actual() {
  const w = db.activo; if (!w) return null;
  const libre = i => w.ejs[i]?.series.findIndex(s => !s.ok) ?? -1, n = w.ejs.length, a = w.foco || 0;
  for (let k = 0; k < n; k++) { const i = (a + k) % n, j = libre(i); if (j >= 0) return { i, j }; }
  return null;
}
const campos = t => t === 'cardio' ? [['m', 'km', 1000, .1], ['s', 'min', 60, 1]] : [['kg', 'kg', 1, null], ['reps', 'reps', 1, 1]];
const valor = (e, j, k) => e.series[j][k] ?? sugerido(e.series[j], previas(e.ej)[j])[k];
function panel() {
  const p = $('#panel'), w = db.activo; if (vista !== 'activo' || !w || !db.ajustes.panel) { p.hidden = true; return; }
  const f = actual(); p.hidden = !w.ejs.length;
  if (!f) { p.innerHTML = '<button class="p w grande" data-a="terminar">Terminar entrenamiento</button>'; return; }
  const e = w.ejs[f.i], x = ej(e.ej);
  p.innerHTML = `<p class="quien"><b>Serie ${f.j + 1} de ${e.series.length}</b> · ${esc(x.n)}</p><div class="pasos">${campos(x.t).map(([k, u, d]) => { const v = valor(e, f.j, k), n = v == null ? '–' : bonito(v / d), et = k === 'kg' ? 'kg ' + CONTEO[conteo(e.ej)] : u;
    return `<div class="paso"><button data-a="paso" data-k="${k}" data-n="-1" aria-label="Menos ${u}">−</button><button class="val" data-a="teclear" data-k="${k}" aria-label="Escribir ${u}"><b>${n}</b><span>${et}</span></button><button data-a="paso" data-k="${k}" data-n="1" aria-label="Más ${u}">+</button></div>`; }).join('')}</div>
    <button class="p w grande" data-a="check" data-e="${f.i}" data-s="${f.j}">✓ Serie hecha</button>`;
}
function medir() { const a = ['#panel', '#tabs'].map($).find(x => !x.hidden); document.documentElement.style.setProperty('--dock', (a ? innerHeight - a.getBoundingClientRect().top + (a.id === 'tabs' ? 8 : 0) : 0) + 'px'); $('#descanso').classList.toggle('solo', !a); }
function enfocar() {
  const f = actual(), el = f && $(`#s${f.i}-${f.j}reps, #s${f.i}-${f.j}m`); if (!el) return;
  const q = el.getBoundingClientRect(), top = $('.top').offsetHeight, bajo = innerHeight - $('#panel').offsetHeight - ($('#descanso').hidden ? 0 : $('#descanso').offsetHeight);
  if (q.top < top + 8 || q.bottom > bajo - 8) { const t = el.closest('.ej').getBoundingClientRect(); const y = t.height < bajo - top - 20 ? t.top - top - 10 : q.top - top - 90; scrollTo({ top: scrollY + y, behavior: 'instant' }); }
}

/* ---------- Vistas ---------- */
let vista = db.activo ? (db.activo.finP ? 'guardar' : 'activo') : 'inicio', arg = null, borrador = null, verFin = null;
function ir(v, a = null) { vista = v; arg = a; pintar(); scrollTo(0, v === 'calendario' ? document.body.scrollHeight : 0); }
const ICONOS = { inicio: ['Inicio', 'casa'], entreno: ['Entrenamiento', 'fierro'], perfil: ['Perfil', 'persona'] };
const PADRE = { rutina: 'entreno', ajustes: 'perfil', progreso: 'perfil', calendario: 'perfil', medidas: 'perfil', est: 'progreso' };
function pintar() {
  const y = scrollY, fijo = ['activo', 'editor', 'guardar', 'config'].includes(vista), t = PADRE[PADRE[vista]] || PADRE[vista] || vista;
  document.body.dataset.v = vista; document.body.classList.toggle('entrenando', fijo); document.body.classList.toggle('activo', vista === 'activo'); document.body.classList.toggle('bajo', vista === 'activo' && y > 79);
  $('#vista').innerHTML = VISTAS[vista]();
  $('#tabs').hidden = fijo;
  $('#tabs').innerHTML = Object.entries(ICONOS).map(([k, [n, p]]) => `<button data-a="tab" data-v="${k}" class="${t === k ? 'on' : ''}" ${t === k ? 'aria-current="page"' : ''}>${ico(p, 27)}${n}</button>`).join('');
  panel(); medir(); scrollTo(0, y); pintarDescanso(); pantalla(); ponFotos();
}
/* Piezas comunes */
const arriba = (izq, der = '') => `<header class="top"><h1>${izq}</h1>${der}</header>`;
const arribaV = (tit, der = '', v = PADRE[vista]) => `<header class="top"><button class="red" data-a="tab" data-v="${v}" aria-label="Regresar">${ico('izq')}</button><h1 class="cen">${tit}</h1>${der}</header>`;
const capsula = bs => `<div class="cap">${bs.map(([i, a, n, x]) => `<button data-a="${a}" ${x || ''} aria-label="${n}">${ico(i)}</button>`).join('')}</div>`;
const gris = (i, t, a, x = '') => `<button class="gris" data-a="${a}" ${x}>${ico(i)}<span>${t}</span></button>`;
const avatar = t => `<span class="ava" style="--d:${t}px" aria-hidden="true">${esc((db.perfil.nombre || db.perfil.usuario || 'F')[0].toUpperCase())}</span>`;
const PERIODOS = { 12: 'Últimos 3 meses', 26: 'Últimos 6 meses', 52: 'Último año' };
let periodo = 12, metP = 'd', metR = 'v';
const METRICAS = { d: ['Duración', w => (w.fin - w.ini) / 36e5], v: ['Volumen', volumen], r: ['Repeticiones', repes] };
const chips = (l, on, a) => `<div class="chips">${l.map(k => `<button data-a="${a}" data-k="${k}" class="${k === on ? 'on' : ''}" aria-pressed="${k === on}">${METRICAS[k][0]}</button>`).join('')}</div>`;
const selPeriodo = () => `<button class="liga" data-a="periodo">${PERIODOS[periodo]}${ico('abajo', 22)}</button>`;
function posts(l, f = larga) {
  return l.map(w => { const n = records(w), r = w.ejs.length - 3;
    return `<article class="post"><div class="pcab">${avatar(44)}<div class="x"><p>${esc(db.perfil.usuario)}</p><p class="fe">${f(w.ini)}</p></div><button class="pts" data-a="menuPost" data-id="${esc(w.id)}" aria-label="Opciones de ${esc(w.nombre)}">${ico('puntos')}</button></div>
      <button class="cuerpo" data-a="verEntreno" data-id="${esc(w.id)}"><h3>${esc(w.nombre)}</h3><span class="datos"><span><i>Tiempo</i>${dura(w.fin - w.ini)}</span><span><i>Volumen</i>${miles(volumen(w))} kg</span>${n ? `<span><i>Récords</i><em>${ico('copa', 17)}</em>${n}</span>` : ''}</span>
      <span class="ejs">${w.ejs.slice(0, 3).map(e => `<span class="el"><span class="cir">${dibujo(ej(e.ej))}</span><span>${e.series.length} ${e.series.length === 1 ? 'serie' : 'series'} ${esc(ej(e.ej).n)}</span></span>`).join('')}</span>${r > 0 ? `<span class="vermas">Ver ${r} ${r === 1 ? 'ejercicio' : 'ejercicios'} más</span>` : '<span class="sinmas"></span>'}</button>
      ${w.foto ? `<img class="foto" data-foto="${esc(w.id)}" alt="Foto del entrenamiento">` : ''}${w.nota ? `<p class="come">${esc(w.nota)}</p>` : ''}<div class="acc"><button data-a="compartir" data-id="${esc(w.id)}" aria-label="Compartir">${ico('subir')}</button></div></article>`; }).join('');
}
// Barras por semana (la semana empieza en domingo).
function barras() {
  const f = METRICAS[metP][1], n = periodo, v = Array(n).fill(0), ini = domingo(Date.now(), 1 - n);
  for (const w of db.entrenos) if (w.ini >= ini) { const i = Math.round((domingo(w.ini) - ini) / 6048e5); if (i >= 0 && i < n) v[i] += f(w); }
  const max = Math.max(...v, metP === 'd' ? 1 : 10), b = 10 ** Math.floor(Math.log10(max)), paso = metP === 'd' ? Math.ceil(max / 5) : [.2, .5, 1, 2].map(k => k * b).find(k => max / k <= 5);
  const T = 0, B = 123.6, X0 = 42, an = 331 / n, Y = q => B - q / max * (B - T), ley = q => metP === 'd' ? q + ' hrs' : q >= 1000 ? bonito(q / 1000) + 'k' : bonito(q), c = Math.ceil(n / 6);
  let g = ''; for (let q = 0; q <= max + 1e-6; q += paso) g += `<path d="M${X0} ${Y(q)}H374"/><text x="37" y="${Y(q) + 3.5}" text-anchor="end">${ley(q)}</text>`;
  const sem = v[n - 1], txt = metP === 'd' ? (sem >= 1 || !sem ? `${Math.round(sem)} ${Math.round(sem) === 1 ? 'hora' : 'horas'}` : `${Math.round(sem * 60)} min`) : metP === 'v' ? miles(sem) + ' kg' : miles(sem) + ' reps';
  return `<div class="cabg"><p><b>${txt}</b> esta semana</p>${selPeriodo()}</div><svg class="gr" viewBox="0 0 390 142" role="img" aria-label="${METRICAS[metP][0]} por semana. Esta semana: ${txt}"><path d="M${X0} 0V${B}"/>${g}${v.map((q, i) => `${q ? `<rect x="${X0 + i * an + an * .21}" y="${Y(q)}" width="${an * .58}" height="${B - Y(q)}"/>` : ''}${i % c === 0 ? `<text x="${X0 + i * an + (n > 12 ? 0 : an / 2)}" y="138" text-anchor="middle">${dm(domingo(ini, i))}</text>` : ''}`).join('')}</svg>${chips(['d', 'v', 'r'], metP, 'metP')}`;
}
function lineaSvg(l, uni, nom) {
  let a = Math.min(...l.map(q => q.v)), b = Math.max(...l.map(q => q.v)); if (a === b) { a--; b++; }
  const X = i => l.length === 1 ? 214.5 : 63.5 + (l[i].t - l[0].t) / (l.at(-1).t - l[0].t) * 302, Y = v => 124 - (v - a) / (b - a) * 124, u = l.at(-1);
  return `<svg class="gr" viewBox="0 0 390 142.500" role="img" aria-label="${nom}: ${l.map(q => dm(q.t) + ', ' + uni(q.v)).join('; ')}"><path d="M63.500 0V124"/>${[b, (a + b) / 2, a].map((v, i) => `${i === 1 ? '' : `<path d="M63.500 ${Y(v)}H366"/>`}<text x="53" y="${Y(v) + 3.5}" text-anchor="end">${uni(v)}</text>`).join('')}<polyline points="${l.map((q, i) => X(i) + ',' + Y(q.v)).join(' ')}"/>${l.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q.v)}" r="3"/>`).join('')}<text x="${X(0)}" y="138" text-anchor="middle">${dm(l[0].t)}</text>${l.length > 1 ? `<text x="366" y="138" text-anchor="middle">${dm(u.t)}</text>` : ''}</svg>`;
}
// Línea por sesión de una rutina.
function linea(r) {
  const f = METRICAS[metR][1], l = historial().filter(w => w.rutinaId === r.id && w.ini >= domingo(Date.now(), 1 - periodo)).reverse().map(w => ({ t: w.ini, v: metR === 'd' ? Math.round((w.fin - w.ini) / 6e4) : f(w) }));
  const uni = v => metR === 'd' ? dura(v * 6e4) : Math.round(v) + (metR === 'v' ? ' kg' : ' reps');
  if (!l.length) return `<div class="cabg"><p>Aún no haces esta rutina</p>${selPeriodo()}</div>${chips(['v', 'r', 'd'], metR, 'metR')}`;
  const u = l.at(-1);
  return `<div class="cabg"><p><b>${uni(u.v)}</b> <span class="az">${dm(u.t)}</span></p>${selPeriodo()}</div>${lineaSvg(l, uni, METRICAS[metR][0])}${chips(['v', 'r', 'd'], metR, 'metR')}`;
}
const enCurso = () => db.activo ? `<div class="ruti"><p class="fe">Entrenamiento en curso</p><h3>${esc(db.activo.nombre)}</h3><button class="p w" data-a="continuar">Continuar</button></div>` : '';
const resumenRut = r => r.ejs.map(e => ej(e.ej).n).join(', ');
const inm = m => db.ajustes.teclado === false ? m : 'none';
const minseg = s => `${Math.floor(s / 60)}min ${s % 60}s`;
let tabE = 'r', metE = 'kg', perE = 52, origen = null;
const PERE = { 12: '3 meses', 26: '6 meses', 52: 'Año' };
// Abre una pantalla recordando de dónde vienes.
function abrir(v, a = null) { const t = PADRE[PADRE[vista]] || PADRE[vista] || vista; if (vista !== v) origen = { v: vista, a: arg, y: scrollY }; PADRE[v] = ['inicio', 'entreno', 'perfil'].includes(t) ? t : 'entreno'; ir(v, a); }

// Series por músculo entre dos fechas; los músculos que ayudan cuentan media serie.
function porMusculo(a, b = Infinity) { const r = {}; for (const w of db.entrenos) if (w.ini >= a && w.ini < b) for (const e of w.ejs) { const n = e.series.filter(q => q.ok && q.tipo !== 'C').length; if (n) musculos(ej(e.ej)).forEach((m, k) => { if (m !== 'Cardio') r[m] = (r[m] || 0) + n * (k ? .5 : 1); }); } return r; }
const nivel = r => { const m = Math.max(1, ...Object.values(r)); return Object.fromEntries(Object.entries(r).map(([k, v]) => [k, +(.4 + .6 * v / m).toFixed(2)])); };

const VISTAS = {
  inicio() {
    if (!db.rutinas.length && !db.entrenos.length && !db.activo) return `${arriba('Fierro')}
      <p style="margin:8px 0 24px">Tu registro de entrenamiento. Todo se guarda solo en este teléfono.</p>
      <button class="p w" data-a="importar">Cargar mi copia</button>
      <p class="s" style="margin:8px 0 24px">Elige el archivo <b>copia-hevy.json</b> para traer tus rutinas y tu historial.</p>
      <button class="w" data-a="nuevaRutina">Empezar de cero</button>`;
    const hoy = diaSem(Date.now()), toca = db.rutinas.find(r => r.nombre.toLowerCase().startsWith(DIAS[hoy]));
    const ya = toca && db.entrenos.some(w => w.rutinaId === toca.id && new Date(w.ini).toDateString() === new Date().toDateString()), h = historial();
    const c = enCurso() || (toca && !ya ? `<div class="ruti"><p class="fe">Hoy toca</p><h3>${esc(toca.nombre)}</h3><p class="dos">${esc(resumenRut(toca))}</p><button class="p w" data-a="empezar" data-id="${esc(toca.id)}">Empezar Rutina</button></div>`
      : `<div class="ruti"><h3>${ya ? 'Ya entrenaste hoy' : 'Hoy no hay rutina'}</h3><p class="fe">${ya ? 'Buen trabajo. Descansa.' : 'Descansa o elige una de tus rutinas.'}</p></div>`);
    return `${arriba('Inicio')}${c}${h.length ? `<h2>Entrenamientos</h2>${posts(h.slice(0, 20), hace)}` : ''}`;
  },

  entreno() {
    const n = db.rutinas.length, ab = !db.ajustes.cerradas;
    return `${arriba(`Entrenamiento <button class="flecha" data-a="atajos" aria-label="Más opciones">${ico('abajo', 18)}</button>`)}
      ${enCurso()}${gris('mas', 'Empezar Entrenamiento Vacío', 'empezar')}
      <div class="sec"><h2>Rutinas</h2><button class="carp" data-a="carpeta" aria-label="Nueva carpeta">${ico('carpeta', 26)}</button></div>
      <div class="par">${gris('lista', 'Nueva Rutina', 'nuevaRutina')}${gris('lupa', 'Explorar', 'explorar')}</div>
      ${n > 1 && !db.ajustes.sinAviso ? `<div class="avi">${ico('mover')}<span>Mantén presionada una rutina para reordenar</span><button data-a="cerrarAviso" aria-label="Quitar aviso">${ico('equis', 18)}</button></div>` : ''}
      <button class="mis" data-a="plegar" aria-expanded="${ab}"><i class="${ab ? '' : 'cer'}"></i>Mis rutinas (${n})</button>
      <div id="rutinas">${ab ? db.rutinas.map(r => `<div class="ruti" data-id="${esc(r.id)}"><button class="ver" data-a="verRutina" data-id="${esc(r.id)}"><h3>${esc(r.nombre)}</h3><p class="dos">${esc(resumenRut(r))}</p></button><button class="pts" data-a="menuRutina" data-id="${esc(r.id)}" aria-label="Opciones de ${esc(r.nombre)}">${ico('puntos')}</button><button class="p w" data-a="empezar" data-id="${esc(r.id)}">Empezar Rutina</button></div>`).join('') : ''}</div>`;
  },

  rutina() {
    const r = db.rutinas.find(x => x.id === arg); if (!r) { vista = 'entreno'; return VISTAS.entreno(); }
    const id = `data-id="${esc(r.id)}"`;
    return `${arribaV('Rutina', capsula([['subir', 'compRutina', 'Compartir', id], ['puntos', 'menuRutina', 'Opciones', id]]))}
      <h2 class="nomr">${esc(r.nombre)}</h2><p class="por">Creada por ${esc(db.perfil.usuario)}</p><button class="p w" data-a="empezar" ${id}>Comenzar Rutina</button>${linea(r)}
      <div class="sec ej0"><h2>Ejercicios</h2><button class="liga" data-a="editarR" ${id}>Editar Rutina</button></div>
      ${r.ejs.map(e => { const x = ej(e.ej), c = x.t === 'cardio'; let n = 0; return `<section class="rej"><button class="rn" data-a="verMarca" data-id="${esc(x.id)}"><span class="cir c40">${dibujo(x, 40)}</span><h3>${esc(x.n)}</h3></button>${e.descanso ? `<p class="tem">${ico('reloj', 22)}Temporizador de Descanso: ${minseg(e.descanso)}</p>` : ''}${e.nota ? `<p class="tem">${esc(e.nota)}</p>` : ''}
        <div class="tab"><div class="enc"><span>Serie</span><span>${c ? 'Km' : 'Kg'}</span><span>${c ? 'Tiempo' : e.series.some(s => s.max > s.min) ? 'Rango de reps' : 'Reps'}</span></div>${e.series.map(s => `<div><b>${s.tipo && s.tipo !== 'N' ? s.tipo : ++n}</b><span>${c ? (s.m ? bonito(s.m / 1000) : '-') : s.kg ?? '-'}</span><span>${c ? (s.s ? minseg(s.s) : '-') : s.min ? s.min + (s.max > s.min ? '-' + s.max : '') : s.reps ?? '-'}</span></div>`).join('')}</div></section>`; }).join('')}`;
  },

  perfil() {
    const u = db.perfil, h = historial();
    return `${arriba(esc(u.usuario), capsula([['lapiz', 'edPerfil', 'Editar perfil'], ['subir', 'compPerfil', 'Compartir'], ['engrane', 'tab', 'Ajustes', 'data-v="ajustes"']]))}
      <div class="yo">${avatar(86)}<div><h2>${esc(u.nombre || u.usuario)}</h2><div class="tri"><span><i>Entrenos</i>${h.length}</span></div></div></div>${u.bio ? `<p class="bio">${esc(u.bio)}</p>` : ''}
      ${barras()}<h2 class="inf">Información</h2><div class="par">${gris('graf', 'Estadísticas', 'tab', 'data-v="progreso"')}${gris('pesa', 'Ejercicios', 'explorar')}${gris('cuerpo', 'Medidas', 'tab', 'data-v="medidas"')}${gris('cal', 'Calendario', 'tab', 'data-v="calendario"')}</div>
      <h2 class="ent">Entrenamientos</h2>${h.length ? posts(h) : '<p class="fe">Aquí aparecerán cuando termines el primero.</p>'}`;
  },

  ajustes() {
    const sec = (t, l) => `<h2 class="as">${t}</h2><div class="filas">${l.map(([i, n, a, x]) => `<button data-a="${a}" ${x || ''}>${ico(i)}<span>${n}</span>${ico('der', 20)}</button>`).join('')}</div>`;
    const info = k => `data-k="${k}"`;
    return `${arribaV('Ajustes')}${sec('Cuenta', [['persona', 'Perfil', 'edPerfil'], ['candado', 'Cuenta', 'info', info('cuenta')], ['campana', 'Notificaciones', 'notif']])}
      ${sec('Preferencias', [['pesa', 'Entrenamientos', 'config'], ['escudo', 'Privacidad', 'info', info('privacidad')], ['regla', 'Unidades', 'info', info('unidades')], ['bandera', 'Idioma', 'info', info('idioma')], ['luna', 'Modo', 'info', info('modo')], ['sale', 'Exportar e importar datos', 'datos']])}
      ${sec('Guías', [['info', 'Guía de inicio', 'info', info('guia')], ['lista', 'Ayuda de Rutina', 'info', info('rutina')]])}
      ${sec('Ayuda', [['duda', 'Preguntas frecuentes', 'info', info('dudas')], ['fierro', 'Acerca de Fierro', 'info', info('acerca')]])}`;
  },

  calendario() {
    const por = new Map(), c = t => new Date(t).toDateString(), hoy = new Date(), h = historial(); for (const w of h) por.set(c(w.ini), w);
    const pri = h.length ? new Date(h.at(-1).ini) : new Date(), ini = new Date(Math.min(new Date(pri.getFullYear(), pri.getMonth(), 1), new Date(hoy.getFullYear(), hoy.getMonth() - 2, 1)));
    const sems = new Set(h.map(w => domingo(w.ini))); let ra = 0, k = sems.has(domingo()) ? 0 : -1; while (sems.has(domingo(Date.now(), k))) { ra++; k--; }
    const des = h.length ? Math.round((new Date(c(hoy)) - new Date(c(h[0].ini))) / 864e5) : 0, meses = [];
    for (const b = new Date(ini); b <= hoy; b.setMonth(b.getMonth() + 1)) meses.push(new Date(b));
    return `<header class="top pes ca"><button class="red" data-a="tab" data-v="perfil" aria-label="Regresar">${ico('izq')}</button><h1 class="cen">Calendario</h1><button class="red" data-a="compPerfil" aria-label="Compartir">${ico('subir')}</button>
      <div class="rac"><p>${ico('fuego', 18)}Racha de ${ra} ${ra === 1 ? 'semana' : 'semanas'}</p><p>${ico('lunaz', 18)}${des} ${des === 1 ? 'día' : 'días'} de descanso</p></div><div class="dds">${['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(d => `<span>${d}</span>`).join('')}</div></header>
      ${meses.map(b => { const t = b.toLocaleDateString('es-MX', { month: 'long' }); return `<h2 class="mt">${t[0].toUpperCase() + t.slice(1)} de ${b.getFullYear()}</h2><div class="cale">${'<span class="no"></span>'.repeat(b.getDay())}${Array.from({ length: new Date(b.getFullYear(), b.getMonth() + 1, 0).getDate() }, (_, i) => { const d = new Date(b.getFullYear(), b.getMonth(), i + 1), w = por.get(c(d)); return w ? `<button data-a="verDia" data-t="${d.getTime()}" aria-label="Entrenamiento del ${i + 1}: ${esc(w.nombre)}"><b>${i + 1}</b><i>${esc(w.nombre)}</i></button>` : `<span><b>${i + 1}</b></span>`; }).join('')}</div>`; }).join('')}`;
  },

  medidas() {
    const l = [...db.medidas].sort((a, b) => a.t - b.t);
    return `${arribaV('Medidas')}<h2>Peso corporal</h2><div class="fila" style="margin:12px 0 20px"><input id="pesoC" class="camp x" inputmode="decimal" placeholder="Kilos" aria-label="Peso corporal en kilos"><button class="p" data-a="guardarMed">Guardar</button></div>
      ${l.length ? grafica(l.map(q => ({ t: q.t, v: q.kg })), 'kg') + l.slice().reverse().map(q => `<div class="rec"><span>${larga(q.t)}</span><span class="fila"><b>${bonito(q.kg)} kg</b><button class="plano" data-a="borrarMed" data-t="${q.t}" aria-label="Borrar">${ico('equis', 18)}</button></span></div>`).join('') : '<p class="fe">Anota tu peso y aquí verás cómo cambia.</p>'}`;
  },

  activo() {
    const w = db.activo; if (!w) { vista = 'entreno'; return VISTAS.entreno(); }
    const niv = {}; for (const e of w.ejs) if (e.series.some(q => q.ok)) musculos(ej(e.ej)).forEach((m, k) => niv[m] = Math.max(niv[m] || 0, k ? .45 : 1));
    return `<header class="top"><button class="red" data-a="tab" data-v="entreno" aria-label="Minimizar">${ico('abajo', 28)}</button><p class="x ent0"><span>Entreno</span><span class="reloj az">${corre(Date.now() - w.ini)}</span></p><button class="red r40" data-a="crono" aria-label="Temporizador">${ico('despierta')}</button><button class="p pild" data-a="terminar">Terminar</button><i class="ava0" style="width:${hechas(w) / Math.max(1, w.ejs.reduce((q, e) => q + e.series.length, 0)) * 100}%"></i></header>
      <div class="res"><span><i>Duración</i><b class="reloj az">${corre(Date.now() - w.ini)}</b></span><span><i>Volumen</i>${miles(volumen(w))} kg</span><span><i>Series</i>${hechas(w)}</span><span class="cu">${cuerpo('f', niv, 40)}${cuerpo('e', niv, 40)}</span></div>
      ${w.ejs.map((e, i) => tarjeta(e, i)).join('')}
      <button class="p w b40 ag" data-a="agregar">${ico('mas', 20)}Agregar Ejercicio</button><div class="fin2"><button class="b40" data-a="config">Configuración</button><button class="b40 peligro" data-a="descartar">Descartar Entreno</button></div>`;
  },

  guardar() {
    const w = db.activo; if (!w?.finP) { vista = w ? 'activo' : 'entreno'; return VISTAS[vista](); }
    const f = (i, n, v, a) => `<button data-a="${a}">${ico(i)}<span>${n}</span><em>${v}</em>${ico('der', 20)}</button>`, d = new Date(w.ini);
    return `<header class="top"><button class="red" data-a="volver" aria-label="Regresar al entrenamiento">${ico('izq')}</button><h1 class="cen">Guardar Entreno</h1><button class="p pild g82" data-a="guardarEntreno">Guardar</button></header>
      <div class="tit"><input id="nomW" data-c="nomW" maxlength="60" value="${esc(w.nombre)}" aria-label="Nombre del entrenamiento" placeholder="Nombre"><button data-a="borraNom" aria-label="Borrar nombre">${ico('equis', 14)}</button></div>
      <textarea id="notaW" data-c="notaW" rows="2" maxlength="400" placeholder="¿Cómo te fue el entrenamiento?">${esc(w.nota)}</textarea>
      <div class="res g"><span><i>Duración</i><b class="az">${dura(w.finP - w.ini)}</b></span><span><i>Volumen</i>${miles(volumen(w))} kg</span><span><i>Series</i>${hechas(w)}</span></div>
      <button class="mas0 ${w.foto ? 'con0' : ''}" data-a="ponFoto">${w.foto ? `<img data-foto="${esc(w.id)}" alt="Foto del entrenamiento">` : ico('foto', 24) + 'Agregar una foto'}</button>
      <div class="fg">${f('cal', 'Fecha', `${dm(w.ini)} ${d.getFullYear()}, ${d.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true })}`, 'fechaW')}${f('lugar', 'Gimnasio', esc(w.gym || 'Seleccionar'), 'gymW')}${w.rutinaId ? f('lista', 'Ajustes de Rutina', w.act ? 'Actualizar pesos' : 'Sin cambios', 'actW') : ''}</div>
      <button class="w peligro nada" data-a="descartar">Descartar Entreno</button>`;
  },

  editor() {
    const r = borrador, nueva = !db.rutinas.some(x => x.id === r.id), tec = inm('decimal');
    const cam = (i, j, k, v, n) => `<input id="e${i}-${j}${k}" aria-label="${n}, serie ${j + 1}" inputmode="${tec}" autocomplete="off" data-c="ed" data-e="${i}" data-s="${j}" data-k="${k}" value="${esc(v ?? '')}" placeholder="-">`;
    return `<header class="top"><button class="cap tx" data-a="cancelarEd">Cancelar</button><h1 class="cen">${nueva ? 'Crear Rutina' : 'Editar rutina'}</h1><button class="p pild ${nueva ? 'g82' : ''} ${r.nombre.trim() && r.ejs.length ? '' : 'no'}" data-a="guardarEd">${nueva ? 'Guardar' : 'Actualizar'}</button></header>
      <div class="tit tr"><input id="nomR" class="titr" data-c="nombre" maxlength="60" value="${esc(r.nombre)}" placeholder="Título de la Rutina" aria-label="Título de la rutina">${r.nombre ? `<button data-a="borraNomR" aria-label="Borrar nombre">${ico('equis', 14)}</button>` : ''}</div>
      ${r.ejs.length ? r.ejs.map((e, i) => { const x = ej(e.ej), c = x.t === 'cardio', ran = modo(e) === 'rango'; let n = 0;
        return `<section class="ej"><div class="ec"><span class="cir c40">${dibujo(x, 40)}</span><h3 class="x">${esc(x.n)}</h3><button class="pts" data-a="menuEj" data-e="${i}" aria-label="Opciones de ${esc(x.n)}">${ico('tres')}</button></div>
        <div class="minis"><button class="mini" data-a="tiempo" data-e="${i}">${ico('reloj', 22)}Descanso: ${e.descanso ? minseg(e.descanso) : '--'}</button><button class="mini" data-a="nota" data-e="${i}">${ico('nota', 22)}Nota</button></div>
        <input class="nota" id="n${i}" data-c="nota" data-e="${i}" maxlength="200" placeholder="Escribe tu nota" aria-label="Nota de ${esc(x.n)}" value="${esc(e.nota)}" ${e.nota ? '' : 'hidden'}>
        <div class="sr enc"><span>Serie</span><span>${c ? 'Km' : 'Kg'}</span>${c ? '<span>Tiempo</span>' : `<button data-a="modoReps" data-e="${i}">${ran ? 'Rango de reps' : 'Reps'}<i></i></button>`}</div>
        ${e.series.map((q, j) => `<div class="sr ${ran && !c ? 'ran' : ''}"><button class="num t-${q.tipo}" data-a="tipo" data-e="${i}" data-s="${j}" aria-label="Opciones de la serie ${j + 1}">${(q.tipo || 'N') === 'N' ? ++n : q.tipo}</button>${c ? cam(i, j, 'm', q.m != null ? bonito(q.m / 1000) : '', 'Kilómetros') + cam(i, j, 's', q.s != null ? mmss(q.s) : '', 'Tiempo') : cam(i, j, 'kg', bonito(q.kg), 'Kilos') + (ran ? `${cam(i, j, 'min', q.min, 'Repeticiones mínimas')}<span>a</span>${cam(i, j, 'max', q.max ?? q.min, 'Repeticiones máximas')}` : cam(i, j, 'reps', q.min ?? q.reps, 'Repeticiones'))}</div>`).join('')}
        <button class="w b40 mase" data-a="masSerie" data-e="${i}">${ico('mas', 20)}Agregar Serie</button></section>`; }).join('') : `<div class="vac">${ico('pesa', 48)}<p>Empieza agregando un ejercicio a tu rutina.</p></div>`}
      <button class="p w b40 ${r.ejs.length ? 'ag2' : 'fuerte'}" data-a="agregar">${ico('mas', 20)}Agregar ejercicio</button>`;
  },

  config() {
    const a = db.ajustes, sw = (k, t, x, on) => `<button class="cf" role="switch" aria-checked="${on}" data-a="cambiaAj" data-k="${k}"><span>${t}</span><i></i>${x ? `<em>${x}</em>` : ''}</button>`;
    return `<header class="top"><p class="tcf">Ajustes de Entrenamientos</p><button class="cap tx" data-a="atras">Listo</button></header><div class="cfs">
      ${sw('sonido', 'Sonidos', 'Suena cuando termina el descanso, con la app abierta.', a.sonido)}<button class="cf" data-a="probar"><span>Probar sonido</span>${ico('der', 20)}</button>
      <button class="cf" data-a="descPre"><span>Temporizador de Descanso Predeterminado</span><b>${descPred() ? minseg(descPred()) : 'Off'}</b>${ico('der', 20)}</button>
      ${sw('despierta', 'Mantener el Dispositivo Activo', 'Habilítalo si no quieres que tu teléfono se suspenda durante un entreno', a.despierta !== false)}
      ${sw('teclado', 'Teclado de números', 'Usa el teclado de Fierro para el peso y las repeticiones. Si lo apagas, sale el del iPhone.', a.teclado !== false)}
      ${sw('panel', 'Panel grande para anotar', 'Muestra abajo la serie que sigue, con botones grandes.', !!a.panel)}
      ${sw('vivo', 'Notificación de récord personal en vivo', 'Te avisa cuando registras un nuevo récord personal.', a.vivo !== false)}</div>`;
  },

  progreso() {
    const D = ['D', 'L', 'M', 'Mi', 'J', 'V', 'S'], h0 = new Date(); h0.setHours(0, 0, 0, 0);
    const dias = Array.from({ length: 7 }, (_, i) => { const d = new Date(h0); d.setDate(d.getDate() - 6 + i); return d; }), ds = new Set(db.entrenos.map(w => new Date(w.ini).toDateString())), n = nivel(porMusculo(dias[0].getTime()));
    const f = (i, t, x, k) => `<button data-a="est" data-k="${k}">${ico(i)}<span>${t}<em>${x}</em></span>${ico('der', 20)}</button>`;
    return `${arribaV('Estadísticas')}<div class="gc"><h2>Gráfico corporal de los últimos siete días</h2><button data-a="info" data-k="cuerpo" aria-label="Qué significa">?</button></div>
      <div class="sem">${dias.map(d => `<span class="${ds.has(d.toDateString()) ? 'on' : ''}"><i>${D[d.getDay()]}</i><b>${d.getDate()}</b></span>`).join('')}</div><div class="cues" role="img" aria-label="Músculos trabajados: ${Object.keys(n).join(', ') || 'ninguno'}">${cuerpo('f', n)}${cuerpo('e', n)}</div>
      <h2 class="av">Estadísticas avanzadas</h2><div class="ea">${f('serie', 'Recuento de series por grupo de músculos', 'Número de series registradas para cada grupo de músculos.', 'series')}${f('penta', 'Distribución de los músculos (gráfico)', 'Compara tus distribuciones de músculos actual y anterior.', 'grafico')}${f('cuerpo', 'Distribución de los músculos (cuerpo)', 'Mapa semanal de músculos trabajados.', 'cuerpo')}${f('pesa', 'Ejercicios principales', 'Lista de ejercicios que realizas con más frecuencia.', 'principales')}${f('informe', 'Informe mensual', 'Resumen de tus entrenamientos y estadísticas mensuales.', 'mes')}</div>`;
  },

  est() {
    const sem = domingo(), S7 = 6048e5, act = porMusculo(domingo(Date.now(), -3)), ant = porMusculo(domingo(Date.now(), -7), domingo(Date.now(), -3));
    const fil = (l, m) => l.map(([k, v, b]) => `<div class="bar"><p>${k}<b>${bonito(v)}</b></p><i style="width:${v / m * 100}%"></i>${b == null ? '' : `<i class="a" style="width:${b / m * 100}%"></i>`}</div>`).join('') || '<p class="fe">Todavía no hay series en estas semanas.</p>';
    if (arg === 'series' || arg === 'grafico') { const g = arg === 'grafico', l = [...new Set([...Object.keys(act), ...(g ? Object.keys(ant) : [])])].map(k => [k, act[k] || 0, g ? ant[k] || 0 : null]).sort((a, b) => b[1] - a[1]);
      return `${arribaV(g ? 'Distribución' : 'Series por músculo')}<p class="fe" style="margin-bottom:16px">${g ? 'Azul: últimas 4 semanas. Gris: las 4 anteriores.' : 'Últimas 4 semanas. Los músculos que ayudan cuentan media serie.'}</p>${fil(l, Math.max(1, ...l.flatMap(q => [q[1], q[2] || 0])))}`; }
    if (arg === 'cuerpo') return `${arribaV('Mapa semanal')}${[0, 1, 2, 3].map(k => { const a = domingo(Date.now(), -k), n = nivel(porMusculo(a, domingo(Date.now(), 1 - k))); return `<h2 style="margin-top:${k ? 24 : 8}px">${k ? 'Semana del ' + dm(a) : 'Esta semana'}</h2><div class="cues c2">${cuerpo('f', n, 150)}${cuerpo('e', n, 150)}</div>`; }).join('')}`;
    if (arg === 'principales') { const u = new Map(); for (const w of db.entrenos) for (const id of new Set(w.ejs.map(e => e.ej))) u.set(id, (u.get(id) || 0) + 1);
      return `${arribaV('Ejercicios principales')}<div class="lis pl">${[...u].sort((a, b) => b[1] - a[1]).map(([id, n]) => `<button data-a="verMarca" data-id="${esc(id)}"><span class="cir c56">${dibujo(ej(id), 56)}</span><span class="x">${esc(ej(id).n)}<span class="s">${n === 1 ? '1 vez' : n + ' veces'}</span></span>${ico('der', 20)}</button>`).join('') || '<p class="fe">Termina un entrenamiento y aquí aparecerán.</p>'}</div>`; }
    const b = new Date(); b.setHours(0, 0, 0, 0); b.setDate(1); const l = db.entrenos.filter(w => w.ini >= b.getTime()), m = porMusculo(b.getTime()), t = Object.entries(m).sort((a, b) => b[1] - a[1])[0];
    return `${arribaV('Informe mensual')}<h2 style="margin-top:8px">${b.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}</h2>${[['Entrenamientos', l.length], ['Tiempo', dura(l.reduce((q, w) => q + w.fin - w.ini, 0))], ['Volumen', miles(l.reduce((q, w) => q + volumen(w), 0)) + ' kg'], ['Series', l.reduce((q, w) => q + hechas(w), 0)], ['Récords', l.reduce((q, w) => q + records(w), 0)], ['Músculo más trabajado', t ? t[0] : '-']].map(([k, v]) => `<div class="rec"><span>${k}</span><b>${v}</b></div>`).join('')}`;
  },

  marca() {
    const x = ej(arg), id = `data-id="${esc(x.id)}"`, m = musculos(x), ses = historial().map(w => ({ w, l: w.ejs.filter(e => e.ej === x.id).flatMap(e => e.series).filter(q => q.ok) })).filter(q => q.l.length), nota = db.prefs[x.id]?.nota || '';
    const cab = `<header class="top pes"><button class="red" data-a="atras" aria-label="Regresar">${ico('izq')}</button><h1 class="cen"><span>${esc(x.n)}</span></h1>${capsula([['subir', 'compEj', 'Compartir', id], ...(x.t === 'cardio' ? [] : [['puntos', 'menuMarca', 'Opciones', id]])])}
      <div class="tabe">${[['r', 'Resumen'], ['h', 'Historial'], ['i', 'Indicaciones']].map(([k, t]) => `<button data-a="tabE" data-k="${k}" class="${tabE === k ? 'on' : ''}" aria-pressed="${tabE === k}">${t}</button>`).join('')}</div></header>`;
    if (tabE === 'h') return cab + (ses.map(({ w, l }) => { let n = 0; return `<section class="hw"><button class="hwt" data-a="verEntreno" data-id="${esc(w.id)}"><span><b>${esc(w.nombre)}</b><em>${dm(w.ini)} ${new Date(w.ini).getFullYear()}, ${new Date(w.ini).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true })}</em></span>${ico('der', 20)}</button>
      <div class="ec"><span class="cir c40">${dibujo(x, 40)}</span><h3 class="x">${esc(x.n)}</h3></div><div class="hr enc"><span>Serie</span><span>${x.t === 'cardio' ? 'Distancia y tiempo' : 'Peso y reps'}</span></div>${l.map(q => `<div class="hr"><b>${(q.tipo || 'N') === 'N' ? ++n : q.tipo}</b><span>${antes(q, x.t).replace('kg x', ' kg x')}</span></div>`).join('')}</section>`; }).join('') || '<p class="fe" style="padding-top:24px">Todavía no has hecho este ejercicio.</p>');
    const dib = `<div class="gde">${dibujo(x, 219)}</div><h2 class="nomr">${esc(x.n)}</h2>`;
    if (tabE === 'i') { const p = pasos(x); return `${cab}${dib}${p ? `<ol class="pas">${p.map(q => `<li>${q}</li>`).join('')}</ol>` : '<p class="fe" style="margin-top:12px">Este ejercicio lo creaste tú. Anota abajo cómo lo haces.</p>'}
      <div class="franja"></div><div class="sec"><h2>Notas fijadas del ejercicio</h2><button class="liga" data-a="notaFija" ${id}>${nota ? 'Editar' : 'Añadir nota'}</button></div>${nota ? `<p>${esc(nota)}</p>` : `<div class="vac">${ico('nota', 48)}<p>Añade una nota aquí para verla cada vez que registres este ejercicio.</p></div>`}`; }
    const vol = q => (q.kg || 0) * q.reps, rm = q => (q.kg || 0) * (q.reps > 1 ? 1 + q.reps / 30 : 1), mx = (l, f) => Math.max(0, ...l.map(f)), kg = v => bonito(v) + ' kg';
    const M = x.t === 'peso' ? { kg: ['Mayor Peso', l => mx(l, q => q.kg || 0), kg], rm: ['1RM (peso máximo)', l => mx(l, rm), kg], vs: ['Mejor Volumen (Serie)', l => mx(l, vol), kg], vt: ['Mejor Volumen (Sesión)', l => l.reduce((a, q) => a + vol(q), 0), kg] }
      : x.t === 'corporal' ? { kg: ['Más Repeticiones', l => mx(l, q => q.reps), v => v + ' reps'], rm: ['Repeticiones Totales', l => l.reduce((a, q) => a + q.reps, 0), v => v + ' reps'] } : { kg: ['Mayor Distancia', l => mx(l, q => q.m || 0) / 1000, v => bonito(v) + ' km'], rm: ['Mayor Tiempo', l => mx(l, q => q.s || 0), mmss] };
    const k = M[metE] ? metE : 'kg', lim = domingo(Date.now(), 1 - perE), sin = l => l.filter(q => q.tipo !== 'C'), pts = ses.filter(q => q.w.ini >= lim && sin(q.l).length).reverse().map(q => ({ t: q.w.ini, v: M[k][1](sin(q.l)) })), tod = sin(ses.flatMap(q => q.l)), mej = tod.reduce((a, q) => !a || vol(q) > vol(a) ? q : a, null), u = pts.at(-1);
    return `${cab}${dib}<p class="fe mus">Primario: ${m[0]}</p>${m[1] ? `<p class="fe mus">Secundario: ${m.slice(1).join(', ')}</p>` : ''}
      <div class="cabg"><p>${u ? `<b>${M[k][2](u.v)}</b> <span class="az">${dm(u.t)}</span>` : 'Sin registros'}</p><button class="liga" data-a="periodoE">${PERE[perE]}${ico('abajo', 22)}</button></div>${u ? lineaSvg(pts, M[k][2], M[k][0]) : ''}<div class="chips">${Object.entries(M).map(([q, v]) => `<button data-a="metE" data-k="${q}" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}">${v[0]}</button>`).join('')}</div>
      ${tod.length ? `<h2 class="rpt">Récords Personales</h2><div class="rpc"><p>${ico('copa', 24)}Histórico</p>${Object.entries(M).map(([q, v]) => { const val = q === 'vt' || (q === 'rm' && x.t === 'corporal') ? Math.max(...ses.map(z => v[1](sin(z.l)))) : v[1](tod); return `<div><span>${q === 'rm' && x.t === 'peso' ? 'Mejor 1RM' : v[0]}</span><b>${q === 'vs' && mej ? `${bonito(mej.kg || 0)}kg x ${mej.reps}` : v[2](val).replace(' kg', 'kg')}</b></div>`; }).join('')}</div>` : ''}`;
  },
};

const antes = (p, t) => !p ? '-' : t === 'cardio' ? `${p.m ? bonito(p.m / 1000) + ' km' : ''}${p.m && p.s ? ' en ' : ''}${p.s ? mmss(p.s) : ''}` : p.kg ? `${bonito(p.kg)}kg x ${p.reps ?? '-'}` : `${p.reps ?? '-'} reps`;
function tarjeta(e, i) {
  const x = ej(e.ej), c = x.t === 'cardio', pr = previas(e.ej), f = db.ajustes.panel && actual(); let n = 0;
  return `<section class="ej"><div class="ec"><span class="cir c40">${dibujo(x, 40)}</span><button class="x irm" data-a="verMarca" data-id="${esc(x.id)}"><h3>${esc(x.n)}</h3></button><button class="pts" data-a="menuEj" data-e="${i}" aria-label="Opciones de ${esc(x.n)}">${ico('tres')}</button></div>
    <div class="minis"><button class="mini" data-a="tiempo" data-e="${i}">${ico('reloj', 22)}Descanso: ${e.descanso ? minseg(e.descanso) : '--'}</button><button class="mini" data-a="nota" data-e="${i}">${ico('nota', 22)}Nota</button>${chipConsejo(e, i)}</div>
    <input class="nota" id="n${i}" data-c="nota" data-e="${i}" maxlength="200" placeholder="Escribe tu nota" aria-label="Nota de ${esc(x.n)}" value="${esc(e.nota)}" ${e.nota ? '' : 'hidden'}>
    <div class="se enc"><span>Serie</span><span>Anterior</span><span>${c ? 'Km' : (x.t === 'corporal' ? '+' : ico('pesita', 15)) + 'Kg'}</span><span>${c ? 'Tiempo' : 'Reps'}</span><span>${ico('ok', 20)}</span></div>
    ${e.series.map((s, j) => { const p = pr[j], g = sugerido(s, p), q = s.meta || {}, et = s.tipo === 'N' ? ++n : s.tipo;
      const [k1, k2] = c ? ['m', 's'] : ['kg', 'reps'], ver = (k, v) => v == null ? '' : k === 's' ? mmss(v) : bonito(k === 'm' ? v / 1000 : v), ran = q.max > q.min ? `${q.min}-${q.max}` : '';
      const inp = (k, nom) => `<input id="s${i}-${j}${k}" aria-label="${nom}, serie ${j + 1}" inputmode="${inm(k === 'reps' ? 'numeric' : 'decimal')}" autocomplete="off" data-c="serie" data-e="${i}" data-s="${j}" data-k="${k}" value="${ver(k, s[k])}" placeholder="${(k === 'reps' && ran) || ver(k, g[k]) || (k === 'kg' && x.t === 'corporal' ? '0' : '-')}">`;
      return `<div class="se ${s.ok ? 'ok' : f && f.i === i && f.j === j ? 'cur' : ''}"><button class="num t-${s.tipo}" data-a="tipo" data-e="${i}" data-s="${j}" aria-label="Opciones de la serie ${j + 1}">${et}</button><button class="ant" data-a="copiar" data-e="${i}" data-s="${j}">${antes(p, x.t)}</button>${inp(k1, c ? 'Kilómetros' : 'Kilos')}${inp(k2, c ? 'Minutos' : 'Repeticiones')}<button class="chk" data-a="check" data-e="${i}" data-s="${j}" aria-label="Serie ${j + 1} hecha" aria-pressed="${!!s.ok}">${ico('ok')}</button></div>`; }).join('')}
    <button class="w b40 mase" data-a="masSerie" data-e="${i}">${ico('mas', 20)}Agregar Serie</button></section>`;
}
// Lo que se registra si solo tocas ✓: lo de la vez pasada o, si no hay, lo de la rutina.
function sugerido(s, p) { const q = s.meta || {}, g = {}; for (const k of ['kg', 'reps', 'm', 's']) g[k] = p?.[k] ?? q[k] ?? (k === 'reps' ? q.min ?? null : null); return g; }

function grafica(p, u) {
  p = p.slice(-12); const W = 340, H = 190, vs = p.map(q => q.v), a = Math.min(...vs), b = Math.max(...vs), r = b - a || 1;
  const X = i => p.length === 1 ? W / 2 : 26 + i * (W - 52) / (p.length - 1), Y = v => b === a ? 90 : 140 - (v - a) / r * 95;
  const et = new Set([0, p.length - 1, vs.lastIndexOf(b)]);
  return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${p.map(q => corta(q.t) + ': ' + bonito(q.v) + ' ' + u).join(', ')}"><path d="M10 156H330" stroke="#2a2a2c"/><polyline points="${p.map((q, i) => X(i) + ',' + Y(q.v)).join(' ')}" fill="none" stroke="#3d8bf8" stroke-width="3" stroke-linejoin="round"/>${p.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q.v)}" r="5" fill="#3d8bf8"/>${et.has(i) ? `<text class="v" x="${X(i)}" y="${Y(q.v) - 13}" text-anchor="middle">${bonito(q.v)}</text>` : ''}${i === 0 || i === p.length - 1 ? `<text x="${X(i)}" y="177" text-anchor="middle">${corta(q.t)}</text>` : ''}`).join('')}</svg>`;
}

/* ---------- Elegir ejercicio ---------- */
let sel = null;
function elegir(cb, soloIds, tit = 'Agregar Ejercicio') { sel = { cb, q: '', eq: '', mu: '', soloIds, tit };
  hoja(`<div class="eleg"><header class="top"><button class="cap tx" data-a="cerrarSel">Cancelar</button><h1 class="cen">${tit}</h1>${soloIds ? '' : '<button class="cap tx" data-a="crearEj">Crear</button>'}</header><div class="bus">${ico('lupa')}<input id="busca" type="search" data-c="busca" placeholder="Buscar ejercicio" aria-label="Buscar ejercicio" autocomplete="off"></div>
    <div class="par fil"><button data-a="filtro" data-k="eq">Todo el Equipamiento</button><button data-a="filtro" data-k="mu">Todos los Músculos</button></div><div class="lis" id="lista"></div></div>`); $('.hj').classList.add('llena'); listar(); }
const plano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const cumple = (e, q = sel) => (!q.soloIds || q.soloIds.has(e.id)) && (!q.eq || equipo(e) === q.eq) && (!q.mu || musculos(e)[0] === q.mu) && plano(q.q).split(/\s+/).filter(Boolean).every(p => plano(`${e.n} ${e.g} ${musculos(e)[0]}`).includes(p));
function listar() {
  const l = [...CATALOGO, ...db.ejercicios].filter(e => cumple(e)).sort((a, b) => a.n.localeCompare(b.n, 'es')), rec = [...new Set(historial().flatMap(w => w.ejs.map(e => e.ej)))].map(id => l.find(e => e.id === id)).filter(Boolean), q = sel.q.trim();
  const f = e => `<div class="lf"><button data-a="elige" data-id="${esc(e.id)}"><span class="cir c56">${dibujo(e, 56)}</span><span>${esc(e.n)}<span class="s">${musculos(e)[0]}</span></span></button><button class="ii" data-a="infoEj" data-id="${esc(e.id)}" aria-label="Información de ${esc(e.n)}"><i>i</i></button></div>`;
  $('#lista').innerHTML = (rec.length ? `<h2>Ejercicios Recientes</h2>${rec.map(f).join('')}` : '') + (l.length > rec.length ? `<h2>Todos los Ejercicios</h2>${l.filter(e => !rec.includes(e)).map(f).join('')}` : '') + (l.length ? '' : '<p class="fe" style="padding:24px 16px 8px">No hay ejercicios así.</p>') + (sel.soloIds || !q ? '' : `<button class="nuevo" data-a="crearEj">Crear «${esc(q)}»</button>`);
  for (const [k, t] of [['eq', 'Todo el Equipamiento'], ['mu', 'Todos los Músculos']]) { const b = $(`.fil [data-k=${k}]`); b.textContent = sel[k] || t; b.classList.toggle('on', !!sel[k]); }
}
function hojaFiltro(k) {
  const n = [...CATALOGO, ...db.ejercicios].filter(e => cumple(e)).length, cas = l => `<div class="par">${l.map(v => `<button class="cas ${sel[k] === v ? 'on' : ''}" data-a="ponFiltro" data-k="${k}" data-v="${v}" aria-pressed="${sel[k] === v}"><span class="cir c48">${k === 'eq' ? dibAparato(v) : dibMusculo(v)}</span><span>${v}</span></button>`).join('')}</div>`;
  const y = $('.hfc')?.scrollTop || 0; $('.hf')?.remove();
  $('.hj').insertAdjacentHTML('beforeend', `<div class="hf"><button class="fondo" data-a="cierraFiltro" aria-label="Cerrar filtros"></button><div class="hfh"><u></u><h2>${k === 'eq' ? 'Equipamiento' : 'Grupo Muscular'}</h2><div class="hfc">${k === 'eq' ? cas(EQUIPO) : Object.entries(MUSCULOS).map(([t, l]) => `<h4>${t}</h4>${cas(l)}`).join('')}</div><div class="par hfp"><button data-a="limpiaFiltro" data-k="${k}">Eliminar filtros</button><button class="p" data-a="cierraFiltro">Mostrar ${n} ${n === 1 ? 'resultado' : 'resultados'}</button></div></div></div>`);
  $('.hfc').scrollTop = y;
}
const lista = () => vista === 'editor' ? borrador.ejs : db.activo.ejs;
const serieNueva = () => ({ tipo: 'N', kg: null, reps: null, m: null, s: null, ok: false });
function meter(id) {
  const c = ej(id).t === 'cardio', n = c ? 1 : 3;
  const base = vista === 'editor' ? (c ? { tipo: 'N' } : { tipo: 'N', min: 10, max: 12 }) : serieNueva();
  lista().push({ ej: id, descanso: c ? 0 : descPred(), nota: db.prefs[id]?.nota || '', series: Array.from({ length: n }, () => ({ ...base })) });
}
function cambio() { if (vista === 'activo') guardar(); pintar(); }

/* ---------- Acciones ---------- */
function empezar(id) {
  const r = db.rutinas.find(x => x.id === id);
  db.activo = { id: nid(), rutinaId: r ? r.id : null, nombre: r ? r.nombre : 'Entrenamiento Vacío', ini: Date.now(), fin: null,
    ejs: r ? r.ejs.map(e => ({ ej: e.ej, descanso: e.descanso, nota: db.prefs[e.ej]?.nota ?? e.nota ?? '', series: e.series.map(s => ({ ...serieNueva(), tipo: s.tipo || 'N', meta: { kg: s.kg, reps: s.reps, min: s.min, max: s.max, m: s.m, s: s.s } })) })) : [] };
  db.descanso = null; guardar(); ir('activo');
}
const aGuardar = () => { db.activo.finP = Date.now(); db.descanso = null; guardar(); ir('guardar'); };
function finalizar() {
  const w = db.activo, antes = db.entrenos.slice(), rec = [];
  const crudo = JSON.stringify(w), rs = JSON.stringify(db.rutinas); w.fin = w.finP || Date.now(); delete w.foco; delete w.finP;
  if (w.act) { const r = db.rutinas.find(x => x.id === w.rutinaId); for (const e of r?.ejs || []) { const h = w.ejs.find(q => q.ej === e.ej)?.series.filter(q => q.ok && q.kg) || []; e.series.forEach((q, i) => { const k = (h[i] || h.at(-1))?.kg; if (k) q.kg = k; }); } } delete w.act;
  w.ejs = w.ejs.map(({ visto, ...e }) => ({ ...e, ...(ej(e.ej).t === 'cardio' ? {} : { conteo: conteo(e.ej) }), series: e.series.filter(s => s.ok).map(({ meta, ...s }) => s) })).filter(e => e.series.length);
  for (const e of w.ejs) { const x = ej(e.ej), v = marca(e.series, x.t), m = antes.flatMap(a => a.ejs.filter(q => q.ej === e.ej && (!q.conteo || q.conteo === e.conteo))).map(q => marca(q.series, x.t)); if (m.length && v > Math.max(...m)) rec.push(`${x.n}: ${bonito(v)} ${unidad(x.t)}`); }
  db.entrenos.push(w); db.activo = null; db.descanso = null;
  if (!guardar()) { db.entrenos.pop(); db.activo = JSON.parse(crudo); db.rutinas = JSON.parse(rs); pintar(); return; }
  ir('inicio');
  hoja(`<h2>Entrenamiento guardado</h2><div class="cifras"><div><b>${Math.round((w.fin - w.ini) / 60000)} min</b><span>Duración</span></div><div><b>${Math.round(volumen(w)).toLocaleString('es-MX')} kg</b><span>Volumen</span></div><div><b>${hechas(w)}</b><span>Series</span></div></div>${rec.length ? `<h3 style="margin-top:18px;color:var(--a)">${rec.length === 1 ? 'Nuevo récord' : 'Nuevos récords'}</h3><ul class="lineas">${rec.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}`, [{ t: 'Listo', c: 'p' }]);
}
// Repeticiones de una rutina: un número fijo o un rango.
const modo = e => e.modo || (e.series.some(q => q.max > q.min) || !e.series.some(q => q.min || q.reps) ? 'rango' : 'reps');
let orig = '';
function editar(r) { borrador = r ? JSON.parse(JSON.stringify(r)) : { id: nid(), nombre: '', ejs: [] }; for (const e of borrador.ejs) e.nota = db.prefs[e.ej]?.nota ?? e.nota ?? ''; orig = JSON.stringify(borrador); ir('editor'); }
const detalle = w => `<ul class="lineas">${w.ejs.map(e => `<li><span>${esc(ej(e.ej).n)}</span><span>${e.series.map(s => txtSerie(s, ej(e.ej).t)).filter((v, i, a) => a.indexOf(v) === i).map(v => { const c = e.series.filter(s => txtSerie(s, ej(e.ej).t) === v).length; return c > 1 ? `${c} de ${v}` : v; }).join('<br>')}</span></li>`).join('')}</ul>`;

function teclear(i, j, k) { const el = $(`#s${i}-${j}${k}`); if (el) { el.scrollIntoView({ block: 'center' }); el.focus(); } }
function hojaPeso(id) {
  const x = ej(id), c = conteo(id);
  hoja(`<h2>${esc(x.n)}</h2><p class="s">Cómo anotas el peso</p><div class="tres">${Object.entries(CONTEO).map(([k, n]) => `<button data-a="conteo" data-id="${esc(id)}" data-k="${k}" class="${k === c ? 'p' : ''}" aria-pressed="${k === c}">${k === c ? '✓ ' : ''}${n[0].toUpperCase() + n.slice(1)}</button>`).join('')}</div>
    <label class="s" for="incE" style="display:block;margin:18px 0 6px">Cuántos kilos sube cada vez</label><input id="incE" class="camp" inputmode="decimal" data-c="inc" data-id="${esc(id)}" value="${bonito(inc(id))}">`, [{ t: 'Listo', c: 'p', f: pintar }]);
}
const borrarEntreno = id => cuadro('¿Estás seguro de que quieres borrar este entrenamiento? No se puede deshacer.', 'Borrar Entrenamiento', () => { db.entrenos = db.entrenos.filter(x => x.id !== id); fotos('delete', id); guardar(); pintar(); });
// Las fotos van en su propio almacén para no quitar espacio a los entrenamientos.
let almacen = null;
const abrirFotos = () => almacen ||= new Promise((si, no) => { const r = indexedDB.open('fierro-fotos', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => { r.result.onclose = () => { almacen = null; }; si(r.result); }; r.onerror = () => no(r.error); }).catch(e => { almacen = null; throw e; });
async function fotos(op, id, v) {
  try { const b = await abrirFotos(); return await new Promise((si, no) => { const t = b.transaction('f', op === 'get' ? 'readonly' : 'readwrite'), f = t.objectStore('f'), q = op === 'put' ? f.put(v, id) : f[op](id); t.oncomplete = () => si(op === 'get' ? q.result : true); t.onerror = t.onabort = () => no(t.error); }); }
  catch { almacen = null; return null; }
}
const ponFotos = () => document.querySelectorAll('img[data-foto]').forEach(async m => { const f = await fotos('get', m.dataset.foto); if (f) m.src = f; else m.remove(); });
const opcEj = id => [{ i: 'pesa', t: 'Cómo se cuenta el peso', f: () => hojaPeso(id) }, { i: 'info', t: db.prefs[id]?.dolor ? 'Ya no me duele' : 'Me duele al hacerlo', f: () => { pref(id).dolor = !db.prefs[id]?.dolor; guardar(); pintar(); } }];
function reemplazar(i) {
  const l = lista();
  elegir(id => { const c = ej(id).t === 'cardio', mismo = ej(id).t === ej(l[i].ej).t && !c, n = l[i].series.length;
    l[i].ej = id; l[i].nota = db.prefs[id]?.nota || ''; delete l[i].visto; delete l[i].modo; l[i].series = Array.from({ length: mismo ? n : c ? 1 : 3 }, () => vista === 'editor' ? { tipo: 'N', ...(c ? {} : { min: 10, max: 12 }) } : serieNueva()); if (c) l[i].descanso = 0; else l[i].descanso ||= descPred(); cambio(); });
}
const descPred = () => db.ajustes.desc ?? 120;
async function compartir(text) {
  try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); avisar('Copiado'); } }
  catch (e) { if (e.name !== 'AbortError') avisar('No se pudo compartir'); }
}
const INFO = {
  cuenta: ['Cuenta', ['Fierro no usa cuenta ni contraseña. La app funciona sin internet.']],
  privacidad: ['Privacidad', ['Tus entrenamientos se guardan solo en este teléfono. Nadie más los ve, a menos que toques Compartir.']],
  unidades: ['Unidades', ['Peso en kilos y distancia en kilómetros.']], idioma: ['Idioma', ['Español.']], modo: ['Modo', ['Oscuro.']],
  guia: ['Guía de inicio', ['1. En Entrenamiento, toca Empezar Rutina.', '2. Ajusta el peso y las repeticiones con − y +.', '3. Toca ✓ Serie hecha. El descanso empieza solo.', '4. Al final toca Terminar.']],
  rutina: ['Ayuda de Rutina', ['Si el nombre empieza con el día, como «Lunes: Pecho», la app te la propone ese día.', 'Mantén presionada una rutina para cambiarla de lugar.']],
  dudas: ['Preguntas frecuentes', ['¿Necesito internet? No.', '¿Qué pasa si borro la app? Se borran tus datos. Guarda una copia en Exportar e importar datos.']],
  cuerpo: ['Gráfico corporal', ['En azul, los músculos que trabajaste en los últimos siete días. Entre más fuerte el azul, más series.']],
  acerca: ['Acerca de Fierro', ['Fierro 0.4, hecha para uso personal.', 'Letra Figtree, con licencia SIL Open Font.']],
};
const A = {
  pesoEj(d) { hojaPeso(d.id); },
  conteo(d) { pref(d.id).conteo = d.k; guardar(); pintar(); hojaPeso(d.id); },
  aceptar(d) { const e = db.activo.ejs[d.e], c = consejo(e); if (!c?.reps) return; for (const [s, n] of porHacer(e)) Object.assign(s, paraSerie(c, n)); db.activo.foco = +d.e; cambio(); },
  cambiarEj(d) { reemplazar(+d.e); },
  teclear(d) { const f = actual(); if (f) teclear(f.i, f.j, d.k); },
  paso(d) { const f = actual(); if (!f) return; const e = db.activo.ejs[f.i], [, , u, p] = campos(ej(e.ej).t).find(q => q[0] === d.k), v = valor(e, f.j, d.k);
    const n = Math.round(((v ?? 0) / u + d.n * (p ?? inc(e.ej))) * 100) / 100; e.series[f.j][d.k] = Math.max(d.k === 'reps' ? 1 : 0, n) * u; guardar(); pintar(); },
  hojaBtn(d) { const b = botones[d.i]; cerrarHoja(); b.f?.(); },
  tab(d) { ir(d.v); }, continuar() { ir(db.activo.finP ? 'guardar' : 'activo'); },
  empezar(d) { if (db.activo) hoja('<h2>Ya tienes un entrenamiento en curso</h2>', [{ t: 'Continuar ese', c: 'p', f: () => ir('activo') }, { t: 'Cancelar' }]); else empezar(d.id); },
  verRutina(d) { ir('rutina', d.id); }, editarR(d) { editar(db.rutinas.find(x => x.id === d.id)); },
  atajos() { menu('Entrenamiento', [{ i: 'cal', t: 'Calendario', f: () => ir('calendario') }, { i: 'graf', t: 'Estadísticas', f: () => ir('progreso') }]); },
  plegar() { db.ajustes.cerradas = !db.ajustes.cerradas; guardar(); pintar(); }, cerrarAviso() { db.ajustes.sinAviso = true; guardar(); pintar(); },
  carpeta() { avisar('Las carpetas todavía no están en Fierro'); },
  explorar() { elegir(id => A.verMarca({ id }), null, 'Ejercicios'); },
  est(d) { ir('est', d.k); }, verMarca(d) { tabE = 'r'; abrir('marca', d.id); }, tabE(d) { tabE = d.k; pintar(); scrollTo(0, 0); }, metE(d) { const x = $('.chips').scrollLeft; metE = d.k; pintar(); $('.chips').scrollLeft = x; },
  periodoE() { hoja('<h2>Periodo</h2>', Object.entries(PERE).map(([k, t]) => ({ t, c: +k === perE ? 'p' : '', f: () => { perE = +k; pintar(); } }))); },
  menuMarca(d) { menu('', opcEj(d.id)); },
  compEj(d) { const x = ej(d.id); compartir(`${x.n}\n${historial().filter(w => w.ejs.some(e => e.ej === x.id)).slice(0, 5).map(w => `${dm(w.ini)}: ${w.ejs.filter(e => e.ej === x.id).flatMap(e => e.series).map(q => antes(q, x.t)).join(', ')}`).join('\n')}`); },
  notaFija(d) { hoja(`<h2>Nota del ejercicio</h2><input id="nfij" class="camp" maxlength="200" placeholder="Por ejemplo: asiento en 4" value="${esc(db.prefs[d.id]?.nota)}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', `<button class="p" data-a="ponNota" data-id="${esc(d.id)}">Guardar</button>`); $('#nfij').focus(); },
  ponNota(d) { const v = $('#nfij').value.trim(); pref(d.id).nota = v; for (const e of db.activo?.ejs || []) if (e.ej === d.id) e.nota = v; cerrarHoja(); guardar(); pintar(); },
  verDia(d) { const l = historial().filter(w => new Date(w.ini).toDateString() === new Date(+d.t).toDateString()); if (l.length === 1) A.verEntreno(l[0]); else menu(larga(+d.t), l.map(w => ({ i: 'pesa', t: esc(w.nombre), f: () => A.verEntreno(w) }))); },
  cerrarSel() { cerrarHoja(); }, filtro(d) { document.activeElement?.blur(); hojaFiltro(d.k); }, ponFiltro(d) { sel[d.k] = sel[d.k] === d.v ? '' : d.v; hojaFiltro(d.k); listar(); }, limpiaFiltro(d) { sel[d.k] = ''; hojaFiltro(d.k); listar(); }, cierraFiltro() { $('.hf')?.remove(); },
  infoEj(d) { const x = ej(d.id), m = musculos(x), n = Object.fromEntries(m.map((k, i) => [k, i ? .45 : 1])), u = previas(x.id).filter(q => q.ok !== false); $('.hf')?.remove();
    $('.hj').insertAdjacentHTML('beforeend', `<div class="hf"><button class="fondo" data-a="cierraFiltro" aria-label="Cerrar"></button><div class="hfh baja"><u></u><h2>${esc(x.n)}</h2><div class="hfc"><div class="cues c2">${cuerpo('f', n, 170)}${cuerpo('e', n, 170)}</div><p style="text-align:center">${m.join(', ')}</p><p class="fe" style="text-align:center;margin-top:6px">${u.length ? 'La vez pasada: ' + u.map(q => antes(q, x.t)).join(', ') : 'Todavía no lo has hecho.'}</p></div></div></div>`); },
  consejo(d) { const e = db.activo.ejs[d.e], c = consejo(e); if (!c) return; const ya = c.reps && yaPuesto(e, c);
    hoja(`<h2>Consejo</h2><p>${esc(c.txt)}</p>`, [...(c.dolor ? [{ t: 'Cambiar ejercicio', c: 'p', f: () => A.cambiarEj(d) }] : c.reps && !ya ? [{ t: 'Usar', c: 'p', f: () => A.aceptar(d) }] : []), { t: 'Cerrar' }]); },
  nota(d) { const n = $('#n' + d.e); n.hidden = false; n.focus(); },
  crono() { hoja('<h2>Temporizador</h2>', [60, 90, 120, 180].map(q => ({ t: minseg(q), f: () => descansar(q, '') })).concat({ t: 'Cerrar' })); },
  config() { abrir('config'); }, atras() { const o = origen; origen = null; if (o) { ir(o.v, o.a); scrollTo(0, o.y); } else ir('entreno'); },
  cambiaAj(d) { const a = db.ajustes, on = { sonido: a.sonido, despierta: a.despierta !== false, teclado: a.teclado !== false, panel: !!a.panel, vivo: a.vivo !== false }[d.k]; a[d.k] = !on; guardar(); pintar(); },
  descPre() { hoja('<h2>Descanso predeterminado</h2><p>Se usa en los ejercicios que agregues.</p>', [0, 60, 90, 120, 180].map(q => ({ t: q ? minseg(q) : 'Off', c: q === descPred() ? 'p' : '', f: () => { db.ajustes.desc = q; guardar(); pintar(); } }))); },
  volver() { delete db.activo.finP; guardar(); ir('activo'); }, guardarEntreno() { if (!db.activo.nombre.trim()) db.activo.nombre = 'Entrenamiento'; finalizar(); },
  borraNom() { db.activo.nombre = ''; guardar(); pintar(); $('#nomW').focus(); },
  actW() { db.activo.act = !db.activo.act; guardar(); pintar(); },
  fechaW() { const d = new Date(db.activo.ini), v = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); hoja(`<h2>Fecha</h2><input id="fec" class="camp" type="datetime-local" value="${v}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', '<button class="p" data-a="ponFecha">Guardar</button>'); },
  ponFecha() { const t = new Date($('#fec').value).getTime(), w = db.activo; if (!t || t > Date.now()) return avisar('Elige una fecha que ya pasó'); w.finP += t - w.ini; w.ini = t; cerrarHoja(); guardar(); pintar(); },
  gymW() { hoja(`<h2>Gimnasio</h2><input id="gym" class="camp" maxlength="40" placeholder="Nombre de tu gimnasio" value="${esc(db.activo.gym || db.ajustes.gym)}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', '<button class="p" data-a="ponGym">Guardar</button>'); },
  ponGym() { db.activo.gym = db.ajustes.gym = $('#gym').value.trim(); cerrarHoja(); guardar(); pintar(); },
  ponFoto() { if (!db.activo.foto) return $('#imagen').click(); hoja('<h2>Foto</h2>', [{ t: 'Cambiar foto', f: () => $('#imagen').click() }, { t: 'Quitar foto', c: 'peligro', f: () => { fotos('delete', db.activo.id); db.activo.foto = false; guardar(); pintar(); } }, { t: 'Cerrar' }]); },
  metP(d) { metP = d.k; pintar(); }, metR(d) { metR = d.k; pintar(); },
  periodo() { hoja('<h2>Periodo</h2>', Object.entries(PERIODOS).map(([k, t]) => ({ t, c: +k === periodo ? 'p' : '', f: () => { periodo = +k; pintar(); } }))); },
  guardarMed() { const n = num($('#pesoC').value); if (!n) return avisar('Escribe tu peso en kilos'); db.medidas.push({ t: Date.now(), kg: n }); guardar(); pintar(); },
  borrarMed(d) { db.medidas = db.medidas.filter(q => q.t !== +d.t); guardar(); pintar(); },
  comentar(d) { const w = db.entrenos.find(x => x.id === d.id); hoja(`<h2>Nota</h2><input id="come" class="camp" maxlength="200" placeholder="Cómo te fue" value="${esc(w.nota)}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', `<button class="p" data-a="guardaCome" data-id="${esc(w.id)}">Guardar</button>`); },
  guardaCome(d) { db.entrenos.find(x => x.id === d.id).nota = $('#come').value.trim(); cerrarHoja(); guardar(); pintar(); },
  compartir(d) { const w = db.entrenos.find(x => x.id === d.id); compartir(`${w.nombre}\n${larga(w.ini)}\n${dura(w.fin - w.ini)} · ${miles(volumen(w))} kg\n\n${w.ejs.map(e => `${ej(e.ej).n}: ${e.series.map(q => txtSerie(q, ej(e.ej).t)).join(', ')}`).join('\n')}`); },
  compRutina(d) { const r = db.rutinas.find(x => x.id === d.id); compartir(`${r.nombre}\n\n${r.ejs.map(e => `${e.series.length} series ${ej(e.ej).n}`).join('\n')}`); },
  compPerfil() { const h = historial(); compartir(`${db.perfil.usuario}: ${h.length} entrenamientos, ${miles(h.reduce((s, w) => s + volumen(w), 0))} kg en total`); },
  menuPost(d) { const w = db.entrenos.find(x => x.id === d.id); menu(esc(w.nombre), [{ i: 'info', t: 'Ver Entrenamiento', f: () => A.verEntreno(d) }, { i: 'nota', t: w.nota ? 'Editar Nota' : 'Agregar Nota', f: () => A.comentar(d) }, { i: 'subir', t: 'Compartir', f: () => A.compartir(d) }, { i: 'equis', t: 'Borrar Entrenamiento', c: 'peligro', f: () => borrarEntreno(d.id) }]); },
  edPerfil() { const u = db.perfil, c = (k, n, m) => `<label class="s" for="p-${k}" style="display:block;margin:14px 0 6px">${n}</label><input id="p-${k}" class="camp" maxlength="${m}" value="${esc(u[k])}">`;
    hoja(`<h2>Editar perfil</h2>${c('usuario', 'Usuario', 24)}${c('nombre', 'Nombre', 40)}${c('bio', 'Biografía', 120)}`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', '<button class="p" data-a="guardaPerfil">Guardar</button>'); },
  guardaPerfil() { for (const k of ['usuario', 'nombre', 'bio']) db.perfil[k] = $('#p-' + k).value.trim(); db.perfil.usuario ||= 'miperfil'; cerrarHoja(); guardar(); pintar(); },
  notif() { hoja(`<h2>Notificaciones</h2><p>El descanso suena mientras la app está abierta.</p>`, [{ t: `Sonido del descanso: ${db.ajustes.sonido ? 'encendido' : 'apagado'}`, c: 'p', f: () => { A.sonido(); A.notif(); } }, { t: 'Probar sonido', f: () => { A.probar(); A.notif(); } }, { t: 'Cerrar' }]); },
  datos() { hoja(`<h2>Exportar e importar datos</h2><p>Tus datos viven solo en este teléfono. Si borras la app, se borran. Guarda una copia cada semana. Las fotos no van en la copia.</p><p class="s" style="margin-top:8px">${db.rutinas.length} rutinas · ${db.entrenos.length} entrenamientos guardados</p>`, [{ t: 'Guardar una copia', c: 'p', f: A.exportar }, { t: 'Cargar una copia', f: A.importar }, { t: 'Cerrar' }]); },
  info(d) { const [t, x] = INFO[d.k]; hoja(`<h2>${t}</h2>${x.map(q => `<p style="margin-top:8px">${q}</p>`).join('')}`, [{ t: 'Cerrar', c: 'p' }]); },
  menuRutina(d) { const i = db.rutinas.findIndex(x => x.id === d.id), r = db.rutinas[i];
    menu(esc(r.nombre), [{ i: 'subir', t: 'Compartir rutina', f: () => A.compRutina(d) }, { i: 'copia', t: 'Duplicar Rutina', f: () => { db.rutinas.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(r)), id: nid(), nombre: r.nombre + ' (copia)' }); guardar(); pintar(); } }, { i: 'lapiz', t: 'Editar Rutina', f: () => editar(r) },
      { i: 'equis', t: 'Borrar Rutina', c: 'peligro', f: () => cuadro('¿Estás seguro de que quieres borrar esta rutina? Tu historial no se borra.', 'Borrar Rutina', () => { db.rutinas = db.rutinas.filter(x => x !== r); guardar(); if (vista === 'rutina') ir('entreno'); else pintar(); }) }]); },
  nuevaRutina() { editar(null); },
  cancelarEd() { if (JSON.stringify(borrador) === orig) return ir('entreno'); cuadro('¿Estás seguro de que quieres salir sin guardar los cambios?', 'Salir sin guardar', () => ir('entreno')); },
  guardarEd() { const r = borrador; r.nombre = r.nombre.trim(); if (!r.nombre) return avisar('Ponle un nombre a la rutina'); if (!r.ejs.length) return avisar('Agrega al menos un ejercicio');
    for (const e of r.ejs) { if (e.nota || db.prefs[e.ej]?.nota) pref(e.ej).nota = e.nota || ''; for (const q of e.series) if (q.min && q.max && q.min > q.max) [q.min, q.max] = [q.max, q.min]; }
    const i = db.rutinas.findIndex(x => x.id === r.id); if (i < 0) db.rutinas.push(r); else db.rutinas[i] = r; if (guardar()) { ir('entreno'); avisar('Rutina guardada'); } },
  agregar() { elegir(id => { meter(id); cambio(); scrollTo(0, document.body.scrollHeight); }); },
  menuEj(d) { const i = +d.e, l = lista(), id = l[i].ej;
    menu('', [...(l.length > 1 ? [{ i: 'orden', t: 'Reordenar Ejercicios', f: () => A.ordenar() }] : []), { i: 'cambia', t: 'Reemplazar Ejercicio', f: () => reemplazar(i) },
      ...(ej(id).t === 'cardio' ? [] : opcEj(id)), { i: 'equis', t: 'Eliminar Ejercicio', c: 'peligro', f: () => { l.splice(i, 1); if (db.activo) db.activo.foco = 0; cambio(); } }]); },
  ordenar() { const l = lista(); hoja(`<h2>Reordenar Ejercicios</h2><div class="ord">${l.map((e, i) => `<div><span class="cir c40">${dibujo(ej(e.ej), 40)}</span><span>${esc(ej(e.ej).n)}</span><button data-a="mueveEj" data-e="${i}" data-n="-1" ${i ? '' : 'disabled'} aria-label="Subir ${esc(ej(e.ej).n)}">${ico('arr')}</button><button data-a="mueveEj" data-e="${i}" data-n="1" ${i < l.length - 1 ? '' : 'disabled'} aria-label="Bajar ${esc(ej(e.ej).n)}">${ico('aba')}</button></div>`).join('')}</div>`, [{ t: 'Listo', c: 'p' }]); },
  mueveEj(d) { const l = lista(), y = $('.hj').scrollTop; l.splice(+d.e + +d.n, 0, l.splice(+d.e, 1)[0]); if (db.activo) db.activo.foco = 0; cambio(); A.ordenar(); $('.hj').scrollTop = y; },
  tipo(d) { const e = lista()[d.e], q = e.series[d.s], p = t => () => { q.tipo = t; cambio(); };
    menu(`Serie ${+d.s + 1}`, [{ i: 'N', t: 'Normal', f: p('N') }, { i: 'C', t: 'Calentamiento', f: p('C') }, { i: 'F', t: 'Al fallo', f: p('F') }, { i: 'D', t: 'Serie descendente', f: p('D') }, ...(vista === 'editor' && e.series.length < 2 ? [] : [{ i: 'equis', t: 'Quitar serie', c: 'peligro', f: () => { e.series.splice(d.s, 1); cambio(); } }])]); },
  copiar(d) { const e = db.activo.ejs[d.e], s = e.series[d.s], p = previas(e.ej)[d.s]; if (!p) return; for (const k of ['kg', 'reps', 'm', 's']) s[k] = p[k] ?? null; cambio(); },
  check(d) { const e = db.activo.ejs[d.e], s = e.series[d.s], t = ej(e.ej).t;
    db.activo.foco = +d.e; if (s.ok) { s.ok = false; return cambio(); }
    const g = sugerido(s, previas(e.ej)[d.s]); for (const k of t === 'cardio' ? ['m', 's'] : ['kg', 'reps']) s[k] = s[k] ?? g[k] ?? null;
    if (t === 'cardio' ? !s.m && !s.s : !s.reps) return avisar(t === 'cardio' ? 'Escribe los kilómetros o los minutos' : 'Escribe las repeticiones');
    const ref = pesoRaro(e, s);
    if (ref) { guardar(); return hoja(`<h2>¿Es correcto?</h2><p>Anotaste <b>${bonito(s.kg)} kg</b> ${CONTEO[conteo(e.ej)]}. La vez pasada fueron <b>${bonito(ref)} kg</b>.</p>`, [{ t: `Sí, son ${bonito(s.kg)} kg`, c: 'p', f: () => { e.visto = s.kg; A.check(d); } }, { t: 'Corregir', f: () => { pintar(); teclear(+d.e, +d.s, 'kg'); } }]); }
    s.ok = true; if (db.ajustes.vivo !== false && s.tipo !== 'C' && t !== 'cardio') { const v = q => t === 'peso' ? q.kg || 0 : q.reps || 0, h = db.entrenos.flatMap(w => w.ejs.filter(q => q.ej === e.ej && (!q.conteo || q.conteo === conteo(e.ej)))).flatMap(q => q.series).filter(q => q.ok && q.tipo !== 'C'), m = Math.max(0, ...h.map(v), ...db.activo.ejs.filter(q => q.ej === e.ej).flatMap(q => q.series).filter(q => q.ok && q !== s && q.tipo !== 'C').map(v)); if (h.length && v(s) > m) avisar(`¡Nuevo récord! ${bonito(v(s))} ${unidad(t)}`); }
    const falta = db.activo.ejs.some(x => x.series.some(y => !y.ok));
    if (falta) descansar(e.descanso, ej(e.ej).n); else db.descanso = null; cambio(); enfocar(); },
  borraNomR() { borrador.nombre = ''; pintar(); $('#nomR').focus(); },
  modoReps(d) { const e = borrador.ejs[d.e], p = m => () => { e.modo = m; if (m === 'reps') for (const q of e.series) q.max = q.min; pintar(); }; menu('Repeticiones', [{ i: 'lista', t: 'Reps', f: p('reps') }, { i: 'orden', t: 'Rango de reps', f: p('rango') }]); },
  masSerie(d) { const e = lista()[d.e], u = e.series.at(-1); if (vista === 'editor') { e.series.push(u ? { ...u } : { tipo: 'N' }); return cambio(); } e.series.push({ ...serieNueva(), meta: u ? { ...u.meta, kg: u.kg ?? u.meta?.kg, reps: u.reps ?? u.meta?.reps, m: u.m ?? u.meta?.m, s: u.s ?? u.meta?.s } : {} }); cambio(); },
  tiempo(d) { const e = lista()[d.e]; hoja('<h2>Descanso entre series</h2>', [0, 45, 60, 90, 120, 180].map(s => ({ t: s ? mmss(s) : 'Sin descanso', c: s === e.descanso ? 'p' : '', f: () => { e.descanso = s; cambio(); } }))); },
  mas(d) { if (!db.descanso) return; db.descanso.fin += d.n * 1000; db.descanso.total = Math.max(db.descanso.total, (db.descanso.fin - Date.now()) / 1000); guardar(); pintarDescanso(); },
  saltar() { db.descanso = null; guardar(); pintarDescanso(); },
  terminar() { const w = db.activo, h = hechas(w), f = w.ejs.reduce((s, e) => s + e.series.length, 0) - h; if (!h) return avisar('Marca al menos una serie con ✓');
    if (f) hoja(`<h2>¿Terminar el entrenamiento?</h2><p>Quedan ${f} series sin marcar. No se guardarán.</p>`, [{ t: 'Terminar', c: 'p', f: aGuardar }, { t: 'Seguir entrenando' }]); else aGuardar(); },
  descartar() { cuadro('¿Estás seguro de que quieres descartar este entrenamiento?', 'Descartar Entreno', () => { if (db.activo.foto) fotos('delete', db.activo.id); db.activo = null; db.descanso = null; guardar(); ir('entreno'); }); },
  verEntreno(d) { const w = db.entrenos.find(x => x.id === d.id);
    hoja(`<h2>${esc(w.nombre)}</h2><p class="s">${fecha(w.ini)}</p>${detalle(w)}`, [{ t: 'Cerrar', c: 'p' }, { t: 'Borrar entrenamiento', c: 'peligro', f: () => borrarEntreno(w.id) }]); },
  elige(d) { const f = sel.cb; cerrarHoja(); f(d.id); },
  crearEj() { const f = sel.cb, n = sel.q.trim(), g = sel.mu || 'Pecho';
    hoja(`<h2>Nuevo ejercicio</h2><input id="nomE" class="camp" maxlength="60" placeholder="Nombre" value="${esc(n)}"><p class="s" style="margin:14px 0 6px">Músculo principal</p><select id="grE" class="camp">${Object.values(MUSCULOS).flat().map(x => `<option ${x === g ? 'selected' : ''}>${x}</option>`).join('')}</select><p class="s" style="margin:14px 0 6px">Qué se anota</p><select id="tiE" class="camp"><option value="peso">Kilos y repeticiones</option><option value="corporal">Solo repeticiones</option><option value="cardio">Kilómetros y minutos</option></select><div class="bot"><button class="p" data-a="creaYa">Crear y agregar</button></div>`, [{ t: 'Cancelar' }]); sel = { cb: f }; },
  creaYa() { const n = $('#nomE').value.trim(); if (!n) return avisar('Escribe el nombre'); const e = { id: 'x-' + nid(), n, g: GRUPO_DE[$('#grE').value] || 'Pecho', m: $('#grE').value, t: $('#tiE').value }; db.ejercicios.push(e); guardar(); const f = sel.cb; cerrarHoja(); f(e.id); },
  sonido() { db.ajustes.sonido = !db.ajustes.sonido; guardar(); pintar(); }, probar() { if (!db.ajustes.sonido) return avisar('El sonido está apagado'); despertarAudio(); setTimeout(pitar, 150); },
  importar() { $('#archivo').click(); },
  async exportar() {
    const n = new Date(), nom = `fierro-copia-${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}.json`;
    const f = new File([JSON.stringify(db)], nom, { type: 'application/json' });
    if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  },
};
document.addEventListener('click', ev => {
  if (Date.now() - finArr < 350) return; // acaba de mover una rutina
  if (ev.target.id === 'hoja') return cerrarHoja();
  const b = ev.target.closest('[data-a]'); if (!b) return;
  despertarAudio(); A[b.dataset.a]?.(b.dataset, b);
});
const aSeg = v => { const [a, b] = String(v).split(':'); return Math.round((num(a) || 0) * 60 + (b ? num(b) || 0 : 0)); };
document.addEventListener('input', ev => {
  const t = ev.target, d = t.dataset;
  if (d.c === 'busca') { sel.q = t.value; listar(); }
  else if (d.c === 'nota') { const e = lista()[d.e]; e.nota = t.value; if (vista === 'activo') { pref(e.ej).nota = t.value; guardar(); } }
  else if (d.c === 'serie') { const n = num(t.value); db.activo.ejs[d.e].series[d.s][d.k] = n == null ? null : d.k === 'm' ? n * 1000 : d.k === 's' ? aSeg(t.value) : d.k === 'reps' ? Math.round(n) : n; db.activo.foco = +d.e; guardar(); panel(); }
  else if (d.c === 'inc') { const n = num(t.value); if (n) { pref(d.id).inc = n; guardar(); } }
  else if (d.c === 'nombre') { borrador.nombre = t.value; $('.top .pild').classList.toggle('no', !t.value.trim() || !borrador.ejs.length); }
  else if (d.c === 'nomW') { db.activo.nombre = t.value; guardar(); } else if (d.c === 'notaW') { db.activo.nota = t.value; guardar(); }
  else if (d.c === 'ed') { const q = borrador.ejs[d.e].series[d.s], n = num(t.value); if (d.k === 'm') q.m = n == null ? null : n * 1000; else if (d.k === 's') q.s = n == null ? null : aSeg(t.value); else if (d.k === 'kg') q.kg = n; else if (d.k === 'reps') { q.min = q.max = n && Math.round(n); q.reps = null; } else { q[d.k] = n && Math.round(n); q.reps = null; } }
});
document.addEventListener('focusout', e => { const d = e.target.dataset; if (d?.c === 'nota') setTimeout(() => { const c = $('#c' + d.e), x = db.activo?.ejs[d.e]; if (c && x) c.outerHTML = chipConsejo(x, +d.e); }, 350); });
addEventListener('scroll', () => { if (vista === 'activo') document.body.classList.toggle('bajo', scrollY > 79); }, { passive: true });
$('#imagen').addEventListener('change', async ev => { const f = ev.target.files[0]; ev.target.value = ''; const w = db.activo; if (!f || !w) return;
  const q = $('.mas0'); if (q) q.textContent = 'Guardando foto…';
  try { const b = await createImageBitmap(f), k = Math.min(1, 1080 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); if (!await fotos('put', w.id, c.toDataURL('image/jpeg', .8))) throw 0;
    // Mientras se guardaba, el entrenamiento pudo terminarse o descartarse.
    if (db.activo !== w && !db.entrenos.includes(w)) return fotos('delete', w.id);
    w.foto = true; guardar(); } catch { avisar('No se pudo agregar la foto'); }
  if (['guardar', 'inicio', 'perfil'].includes(vista)) pintar(); });
document.addEventListener('focusin', e => { if (e.target.dataset?.c === 'serie' || e.target.dataset?.c === 'ed' || e.target.dataset?.c === 'inc') setTimeout(() => { if (document.activeElement === e.target) e.target.select(); }); });
/* ---------- Teclado de números ---------- */
const TEC = '[data-c=serie],[data-c=ed]';
function teclado(el) {
  const t = $('#tec'), si = !!el && db.ajustes.teclado !== false; document.body.classList.toggle('tecla', si); t.hidden = !si; if (!si) return;
  const k = el.dataset.k, p = k === 's' ? ':' : k === 'kg' || k === 'm' ? '.' : '';
  t.innerHTML = ['1', '2', '3', 'cierra', '4', '5', '6', '+', '7', '8', '9', '-', p, '0', 'borra', 'sigue'].map(c => c ? `<button tabindex="-1" data-t="${c}" class="${{ cierra: 'g', '+': 'g', '-': 'g', sigue: 'p', borra: 'n', '.': 'n', ':': 'n' }[c] || ''}" aria-label="${{ cierra: 'Esconder teclado', '+': 'Más', '-': 'Menos', sigue: 'Siguiente', borra: 'Borrar' }[c] || c}">${{ cierra: ico('teclado', 26), '+': ico('mas', 26), '-': ico('menos', 26), sigue: ico('sigue', 26), borra: ico('borra', 26) }[c] || c}</button>` : '<span></span>').join('');
  const r = el.getBoundingClientRect(), a = t.getBoundingClientRect().top, b = $('.top').getBoundingClientRect().bottom; if (r.bottom > a - 60 || r.top < b + 8) scrollBy({ top: r.top - (a + b) / 2, behavior: 'instant' });
}
$('#tec').addEventListener('pointerdown', ev => { ev.preventDefault(); const b = ev.target.closest('[data-t]'), el = document.activeElement; if (!b || !el.matches?.(TEC)) return;
  const c = b.dataset.t, k = el.dataset.k; if (c === 'cierra') return el.blur();
  if (c === 'sigue') { const l = [...document.querySelectorAll(TEC)], n = l[l.indexOf(el) + 1]; return n ? n.focus({ preventScroll: true }) : el.blur(); }
  let a = el.selectionStart, z = el.selectionEnd, v = el.value;
  if (c === '+' || c === '-') { const paso = k === 'kg' ? inc(lista()[el.dataset.e].ej) : k === 'm' ? .1 : 1, act = k === 's' ? aSeg(v || el.placeholder) / 60 : num(v || el.placeholder.split('-')[0]) ?? 0, n = Math.max(0, Math.round((act + (c === '+' ? paso : -paso)) * 100) / 100); v = k === 's' ? mmss(n * 60) : bonito(n); a = v.length; }
  else if (c === 'borra') { if (a === z) a = Math.max(0, a - 1); v = v.slice(0, a) + v.slice(z); }
  else { if ((c === '.' || c === ':') && (v.slice(0, a) + v.slice(z)).includes(c)) return; v = v.slice(0, a) + c + v.slice(z); a++; if (v.length > 6) return; }
  el.value = v; el.setSelectionRange(a, a); el.dispatchEvent(new Event('input', { bubbles: true })); });
document.addEventListener('focusin', ev => { if (ev.target.matches?.(TEC)) teclado(ev.target); });
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement?.matches?.(TEC)) teclado(null); }, 60));
/* ---------- Mantener presionada una rutina para moverla ---------- */
let arr = null, finArr = 0;
const soltar = () => { if (!arr) return; clearTimeout(arr.t); const { el, va } = arr; arr = null; if (!va) return; el.classList.remove('mueve'); el.style.transform = '';
  const ids = [...document.querySelectorAll('#rutinas .ruti')].map(x => x.dataset.id); db.rutinas.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); guardar(); finArr = Date.now(); };
document.addEventListener('pointerdown', ev => { const el = ev.target.closest('#rutinas .ruti'); if (!el || db.rutinas.length < 2) return;
  arr = { el, x: ev.clientX, y: ev.clientY, va: false }; arr.t = setTimeout(() => { if (arr) { arr.va = true; el.classList.add('mueve'); } }, 450); });
document.addEventListener('pointermove', ev => { if (!arr) return; let d = ev.clientY - arr.y; if (!arr.va) { if (Math.hypot(ev.clientX - arr.x, d) > 10) { clearTimeout(arr.t); arr = null; } return; }
  const { el } = arr, h = el.offsetHeight + 16, a = el.previousElementSibling, b = el.nextElementSibling;
  if (d < -h / 2 && a) { a.before(el); arr.y -= h; d += h; } else if (d > h / 2 && b) { b.after(el); arr.y += h; d -= h; } el.style.transform = `translateY(${d}px)`; });
document.addEventListener('pointerup', soltar); document.addEventListener('pointercancel', soltar);
document.addEventListener('touchmove', ev => { if (arr?.va) ev.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', ev => { if (ev.target.closest('#rutinas')) ev.preventDefault(); });
$('#archivo').addEventListener('change', async ev => {
  const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
  let o = null; try { o = valida(JSON.parse(await f.text())); } catch {}
  if (!o) return avisar('Ese archivo no es una copia de Fierro');
  const pon = () => { const v = db; db = o; if (guardar()) { ir(db.activo ? 'activo' : 'inicio'); avisar(`Listo: ${o.rutinas.length} rutinas y ${o.entrenos.length} entrenamientos`); } else db = v; };
  if (db.rutinas.length || db.entrenos.length || db.activo) hoja(`<h2>¿Reemplazar lo que hay en la app?</h2><p>La copia trae ${o.rutinas.length} rutinas y ${o.entrenos.length} entrenamientos. Lo que tienes ahora se borra.</p>`, [{ t: 'Reemplazar', c: 'peligro', f: pon }, { t: 'Cancelar', c: 'p' }]); else pon();
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { pantalla(); pintarDescanso(); } });
navigator.storage?.persist?.().catch(() => {});
pintar(); abrirFotos().catch(() => {});
