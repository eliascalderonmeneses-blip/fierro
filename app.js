'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const CLAVE = 'fierro';

/* ---------- Guardado ---------- */
const vacio = () => ({ v: 1, rutinas: [], entrenos: [], ejercicios: [], prefs: {}, activo: null, descanso: null, ajustes: { sonido: true }, perfil: { usuario: 'miperfil', nombre: '', bio: '' }, medidas: [], carpetas: [] });
// Pasa los identificadores de versiones anteriores a los de ahora, sin tocar nada más.
function convierte(o) {
  let n = 0;
  for (const w of [...o.rutinas, ...o.entrenos, ...(o.activo ? [o.activo] : [])]) for (const e of w.ejs) if (IDS_VIEJOS[e.ej]) { e.ej = IDS_VIEJOS[e.ej]; n++; }
  for (const [v, id] of Object.entries(IDS_VIEJOS)) if (o.prefs[v]) { o.prefs[id] = { ...o.prefs[v], ...o.prefs[id] }; delete o.prefs[v]; n++; }
  return n;
}
let convertidos = 0;
function valida(o) {
  if (!o || typeof o !== 'object' || !Array.isArray(o.rutinas) || !Array.isArray(o.entrenos)) return null;
  const conEjs = x => x && Array.isArray(x.ejs) && x.ejs.every(e => e && Array.isArray(e.series));
  if (![...o.rutinas, ...o.entrenos].every(conEjs) || (o.activo && !conEjs(o.activo))) return null;
  const b = vacio(), l = { ...b, ...o, ejercicios: Array.isArray(o.ejercicios) ? o.ejercicios : [], prefs: o.prefs && typeof o.prefs === 'object' && !Array.isArray(o.prefs) ? o.prefs : {}, ajustes: { ...b.ajustes, ...o.ajustes }, perfil: { ...b.perfil, ...o.perfil }, medidas: Array.isArray(o.medidas) ? o.medidas : [], carpetas: Array.isArray(o.carpetas) ? o.carpetas.filter(c => c?.id) : [] };
  convertidos = convierte(l); return l;
}
let db = vacio();
try {
  const crudo = localStorage.getItem(CLAVE);
  if (crudo) {
    let o = null; try { o = valida(JSON.parse(crudo)); } catch {}
    if (o) { db = o; if (convertidos) { localStorage.setItem(CLAVE + '-antes', crudo); localStorage.setItem(CLAVE, JSON.stringify(db)); } } else localStorage.setItem(CLAVE + '-dañado', crudo);
  }
} catch {}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(db)); return true; }
  catch { avisar('No se pudo guardar. Saca una copia en Ajustes.'); return false; }
}

/* ---------- Ayudas ---------- */
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) && n >= 0 ? n : null; };
const bonito = n => n == null ? '' : String(Math.round(n * 100) / 100);
const ej = id => POR_ID.get(id) || db.ejercicios.find(e => e.id === id) || { id, n: 'Ejercicio', g: 'Pecho', t: 'peso' };
// Formas de anotar. Cada campo: [clave, unidad, divisor, paso]. En la serie se guarda siempre kg, reps, m (metros), s (segundos) o p (escalones o pisos).
const KS = ['kg', 'reps', 'm', 's', 'p'];
const CAMPOS = { peso: [['kg', 'kg', 1, null], ['reps', 'reps', 1, 1]], cardio: [['m', 'km', 1000, .1], ['s', 'min', 60, 1]], tiempo: [['s', 'min', 60, 5 / 60]], carga: [['kg', 'kg', 1, null], ['m', 'metros', 1, 5]], escalon: [['p', 'escalones', 1, 10], ['s', 'min', 60, 1]], piso: [['p', 'pisos', 1, 1], ['s', 'min', 60, 1]] };
const campos = t => CAMPOS[t] || CAMPOS.peso;
const conPeso = t => t === 'peso' || t === 'corporal', conReps = t => conPeso(t) || t === 'ayuda', deCardio = t => ['cardio', 'escalon', 'piso'].includes(t);
const titC = (k, t) => ({ kg: t === 'ayuda' ? 'Ayuda' : 'Kg', reps: 'Reps', s: 'Tiempo', m: t === 'cardio' ? 'Km' : 'Metros', p: t === 'piso' ? 'Pisos' : 'Escal.' })[k];
const nomC = (k, t) => ({ kg: t === 'ayuda' ? 'Kilos de ayuda' : 'Kilos', reps: 'Repeticiones', s: 'Tiempo', m: t === 'cardio' ? 'Kilómetros' : 'Metros', p: t === 'piso' ? 'Pisos' : 'Escalones' })[k];
const verC = (k, v, t) => v == null ? '' : k === 's' ? mmss(v) : bonito(k === 'm' && t === 'cardio' ? v / 1000 : v);
const leeC = (k, v, t) => { const n = num(v); return n == null ? null : k === 's' ? aSeg(v, t === 'tiempo') : k === 'm' && t === 'cardio' ? n * 1000 : k === 'reps' || k === 'p' ? Math.round(n) : n; };
const vale = (s, t) => t === 'tiempo' ? !!s.s : t === 'carga' ? !!s.m : deCardio(t) ? !!(s.m || s.p || s.s) : !!s.reps;
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const fecha = t => new Date(t).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
const corta = t => new Date(t).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
const diaSem = t => (new Date(t).getDay() + 6) % 7;
// Semana de Inicio, de lunes a domingo. Cada entreno marca un solo día: el de su rutina o, si no tiene o ya está marcado, el día en que se hizo.
const rutDia = i => db.rutinas.find(r => r.nombre.toLowerCase().startsWith(DIAS[i]));
function semanaIni() {
  const a = semIni(), f = new Date(a), rut = DIAS.map((_, i) => rutDia(i)), hizo = Array(7).fill(null); f.setDate(f.getDate() + 7);
  const l = db.entrenos.filter(w => w.ini >= a && w.ini < +f).sort((x, y) => x.ini - y.ini), resto = [];
  for (const w of l) { const i = w.rutinaId ? rut.findIndex(r => r?.id === w.rutinaId) : -1; if (i >= 0 && !hizo[i]) hizo[i] = w; else resto.push(w); }
  for (const w of resto) hizo[diaSem(w.ini)] ||= w;
  return { rut, hizo };
}
function tiraSem({ rut, hizo }) {
  const hoy = diaSem(Date.now()), n = rut.filter(Boolean).length, k = rut.filter((r, i) => r && hizo[i]).length;
  const num = i => { const d = new Date(semIni()); d.setDate(d.getDate() + i); return d.getDate(); };
  const dias = DIAS.map((d, i) => { const w = hizo[i], r = rut[i], q = w ? 'completado' : r ? 'pendiente' : 'descanso', tx = `${d[0].toUpperCase() + d.slice(1)}${i === hoy ? ', hoy' : ''}: ${q}`, den = `<i>${d[0].toUpperCase() + d.slice(1, 3)}</i><b>${w ? ico('ok', 18) : num(i)}</b>`, c = `${w ? 'si' : r ? 'va' : 'no'}${i === hoy ? ' hoy' : ''}`;
    return w ? `<button class="${c}" data-a="verEntreno" data-id="${esc(w.id)}" aria-label="${tx}">${den}</button>` : r ? `<button class="${c}" data-a="verRutina" data-id="${esc(r.id)}" aria-label="${tx}">${den}</button>` : `<span class="${c}" role="img" aria-label="${tx}">${den}</span>`; }).join('');
  return `<div class="tira"><p><b>Tu semana</b>${n ? `<em>${k === n ? '¡Semana completa!' : `${k} de ${n} rutinas`}</em>` : ''}</p><div>${dias}</div></div>`;
}
// Lunes de esa semana a las 0:00. Con k se mueve k semanas.
function semIni(t = Date.now(), k = 0) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - diaSem(t) + k * 7); return d.getTime(); }
const historial = () => [...db.entrenos].sort((a, b) => b.ini - a.ini);
const volumen = w => w.ejs.reduce((s, e) => s + (!conPeso(ej(e.ej).t) ? 0 : e.series.reduce((q, x) => q + (x.ok && x.tipo !== 'C' ? (x.kg || 0) * (x.reps || 0) : 0), 0)), 0);
const hechas = w => w.ejs.reduce((s, e) => s + e.series.filter(x => x.ok).length, 0);
function txtSerie(x, t) {
  if (!x) return '–';
  if (t === 'cardio') return [x.m != null && bonito(x.m / 1000) + ' km', x.s != null && mmss(x.s)].filter(Boolean).join(' · ') || '–';
  if (!conPeso(t)) return antes(x, t);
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
  return max(t === 'cardio' ? 'm' : t === 'tiempo' ? 's' : t === 'corporal' ? 'reps' : deCardio(t) ? 'p' : t === 'ayuda' ? '-' : 'kg');
}
const txtMarca = (v, t) => t === 'tiempo' ? mmss(v) : t === 'cardio' ? bonito(v / 1000) + ' km' : bonito(v) + (t === 'corporal' ? ' reps' : t === 'piso' ? ' pisos' : t === 'escalon' ? ' escalones' : ' kg');

const miles = n => Math.round(n).toLocaleString('es-MX');
const dura = ms => { const m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60); return h ? `${h}h ${m % 60}min` : `${m}min`; };
const mes = t => new Date(t).toLocaleDateString('es-MX', { month: 'short' }).replace('.', '');
const dm = t => new Date(t).getDate() + ' ' + mes(t);
const corre = ms => { const g = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(g / 3600), m = Math.floor(g / 60) % 60; return h ? `${h}h ${m}min` : m ? `${m}min ${g % 60}s` : `${g}s`; };
const larga = t => new Date(t).toDateString() === new Date().toDateString() ? 'Hoy' : `${DIAS[diaSem(t)]}, ${new Date(t).getDate()} de ${mes(t)} de ${new Date(t).getFullYear()}`;
const hace = t => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)), a = new Date(), b = new Date(t); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); const d = Math.round((a - b) / 864e5); return !d ? (m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} ${m < 120 ? 'hora' : 'horas'}`) : d === 1 ? 'Ayer' : d < 7 ? `hace ${d} días` : larga(t); };
const repes = w => w.ejs.reduce((s, e) => s + e.series.reduce((q, x) => q + (x.ok && x.tipo !== 'C' ? x.reps || 0 : 0), 0), 0);
// Marcas por ejercicio: peso más alto, mejor 1RM estimado y mejor volumen de una serie.
const marcas = (w, id) => { const l = w.ejs.filter(e => e.ej === id).flatMap(e => e.series).filter(x => x.ok && x.tipo !== 'C' && (x.reps || x.s || x.m)), f = g => Math.max(0, ...l.map(g)); return ej(id).t === 'peso' ? [f(x => x.kg || 0), f(x => (x.kg || 0) * (1 + x.reps / 30)), f(x => (x.kg || 0) * x.reps)] : ej(id).t === 'corporal' ? [f(x => x.reps || 0)] : ej(id).t === 'tiempo' ? [f(x => x.s || 0)] : ej(id).t === 'carga' ? [f(x => x.kg || 0)] : []; };
function records(w) {
  const antes = db.entrenos.filter(a => a.ini < w.ini); let n = 0;
  for (const id of new Set(w.ejs.map(e => e.ej))) { const v = antes.filter(a => a.ejs.some(e => e.ej === id)).map(a => marcas(a, id)); if (v.length) marcas(w, id).forEach((m, i) => { if (m > Math.max(...v.map(q => q[i])) + 1e-6) n++; }); }
  return n;
}

/* ---------- Preferencias por ejercicio y consejo de peso ---------- */
const CONTEO = { total: 'total', lado: 'por lado', mancuerna: 'por mancuerna' };
const conteoBase = x => equipo(x) === 'Mancuerna' ? 'mancuerna' : 'total';
const conteo = id => db.prefs[id]?.conteo || conteoBase(ej(id));
// Remo en T y gemelos sentado se cargan con discos: suben de 2.5 en 2.5, como las barras.
const incBase = x => equipo(x) === 'Mancuerna' ? 2 : equipo(x) === 'Máquina' && x.t === 'peso' && !/smith/i.test(x.n) && !['08A2974E', '062AB91A'].includes(x.id) ? 5 : 2.5;
const inc = id => db.prefs[id]?.inc || incBase(ej(id));
const pref = id => db.prefs[id] ||= {};
const DUELE = /(^|[^a-záéíóú])(?<!sin )(?<!no me )(dolor|duele|dolió|molesta|molestia|lastim)/i;
const conDolor = (id, nota) => !!db.prefs[id]?.dolor || DUELE.test(db.prefs[id]?.nota || '') || DUELE.test(nota || '');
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
  const x = ej(e.ej); if (!conPeso(x.t)) return null;
  const { min, max } = rango(e), ses = sesiones(e.ej), u = ses[0], dolor = conDolor(e.ej, e.nota);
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
  if (!s.kg || !conPeso(ej(e.ej).t) || s.tipo === 'C' || s.tipo === 'D' || e.visto === s.kg) return null;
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
function cuadro(txt, si, f, tit = '') {
  botones = [{ f }, {}];
  $('#hoja').innerHTML = `<div class="cd" role="alertdialog" aria-modal="true">${tit ? `<h2>${tit}</h2>` : ''}<p>${txt}</p><button class="peligro" data-a="hojaBtn" data-i="0">${si}</button><button data-a="hojaBtn" data-i="1">Cancelar</button></div>`;
  $('#hoja').hidden = false;
}
function cerrarHoja() { $('#hoja').hidden = true; $('#hoja').innerHTML = ''; $('.hf')?.remove(); relojA = null; }

/* ---------- Sonido, pantalla encendida, descanso ---------- */
let ctx, sonando = 0;
// En el iPhone, «transient» respeta la música pero se calla en modo silencio; «playback» suena siempre.
const sesion = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} };
function despertarAudio() {
  if (!['T', 'S', 'R'].some(vol)) return;
  try {
    if (!sonando) sesion('transient');
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  } catch {}
}
// Cada tono: [frecuencia, inicio, duración]. Tres volúmenes: T temporizador, S serie hecha, R récord.
const TONOS = { clasico: ['Clásico', 'sine', [[880, 0, .16], [880, .22, .16], [1175, .44, .5]]], campana: ['Campana', 'sine', [[1318, 0, 1.2], [1976, .02, .8]]], suave: ['Suave', 'triangle', [[523, 0, .3], [659, .28, .3], [784, .56, .6]]], alarma: ['Alarma', 'square', [[988, 0, .12], [988, .18, .12], [988, .36, .12], [988, .54, .12]]] };
const NIVELES = ['Apagado', 'Bajo', 'Medio', 'Alto'];
const vol = k => db.ajustes['vol' + k] ?? (k === 'S' ? 0 : db.ajustes.sonido === false ? 0 : 3);
function suena(notas, tipo, nivel) {
  if (!nivel || !ctx) return;
  try {
    const siempre = db.ajustes.silencio !== false, antes = siempre ? .15 : 0;
    if (siempre) { sesion('playback'); clearTimeout(sonando); sonando = setTimeout(() => { sonando = 0; sesion('transient'); }, (Math.max(...notas.map(n => n[1] + n[2])) + .6) * 1000); }
    if (ctx.state !== 'running') ctx.resume().catch(() => {}); // el iPhone lo pausa al salir de la app
    for (const [f, d, l] of notas) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + d + antes;
      o.type = tipo; o.frequency.value = f; o.connect(g).connect(ctx.destination);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime([0, .15, .4, .8][nivel] * (notas[1]?.[1] < .1 ? .6 : 1) * (tipo === 'square' ? .5 : 1), t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + l);
      o.start(t); o.stop(t + l + .05);
    }
  } catch {}
}
function pitar() { const [, tipo, notas] = TONOS[db.ajustes.tono] || TONOS.clasico; suena(notas, tipo, vol('T')); }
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
  const fuera = vista !== 'activo';
  const q = (d.fin - Date.now()) / 1000;
  if (q <= 0) {
    if (!d.aviso) { d.aviso = Date.now(); guardar(); if (q > -60) pitar(); }
    if (Date.now() - d.aviso > 6000) { db.descanso = null; guardar(); c.hidden = true; c.dataset.m = ''; return; }
    if (fuera) { c.hidden = true; c.dataset.m = ''; return; }
    if (c.dataset.m !== 'fin') { c.dataset.m = 'fin'; c.className = 'fin'; c.innerHTML = '<div class="crono" role="alert">¡Listo, siguiente serie!</div>'; }
  } else {
    if (fuera) { c.hidden = true; c.dataset.m = ''; return; }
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
  pintarDescanso(); pintarMini(); pintarReloj();
  if (vista === 'activo' && db.activo) for (const t of document.querySelectorAll('.reloj')) t.textContent = corre(Date.now() - db.activo.ini);
}, 250);

/* ---------- Serie actual y panel de abajo ---------- */
function actual() {
  const w = db.activo; if (!w) return null;
  const libre = i => w.ejs[i]?.series.findIndex(s => !s.ok) ?? -1, n = w.ejs.length, a = w.foco || 0;
  for (let k = 0; k < n; k++) { const i = (a + k) % n, j = libre(i); if (j >= 0) return { i, j }; }
  return null;
}
const valor = (e, j, k) => e.series[j][k] ?? sugerido(e.series[j], previas(e.ej)[j])[k];
function panel() {
  const p = $('#panel'), w = db.activo; if (vista !== 'activo' || !w || !db.ajustes.panel) { p.hidden = true; return; }
  const f = actual(); p.hidden = !w.ejs.length;
  if (!f) { p.innerHTML = '<button class="p w grande" data-a="terminar">Terminar entrenamiento</button>'; return; }
  const e = w.ejs[f.i], x = ej(e.ej);
  p.innerHTML = `<p class="quien"><b>Serie ${f.j + 1} de ${e.series.length}</b> · ${esc(x.n)}</p><div class="pasos">${campos(x.t).map(([k, u, d]) => { const v = valor(e, f.j, k), n = v == null ? '–' : k === 's' && x.t === 'tiempo' ? mmss(v) : bonito(v / d), et = k !== 'kg' ? u : x.t === 'ayuda' ? 'kg de ayuda' : x.t === 'carga' ? 'kg' : 'kg ' + CONTEO[conteo(e.ej)];
    return `<div class="paso"><button data-a="paso" data-k="${k}" data-n="-1" aria-label="Menos ${u}">−</button><button class="val" data-a="teclear" data-k="${k}" aria-label="Escribir ${u}"><b>${n}</b><span>${et}</span></button><button data-a="paso" data-k="${k}" data-n="1" aria-label="Más ${u}">+</button></div>`; }).join('')}</div>
    <button class="p w grande" data-a="check" data-e="${f.i}" data-s="${f.j}">✓ Serie hecha</button>`;
}
function medir() { const a = ['#panel', '#tabs'].map($).find(x => !x.hidden); document.documentElement.style.setProperty('--dock', (a ? innerHeight - a.getBoundingClientRect().top + (a.id === 'tabs' ? 8 : 0) : 0) + 'px'); $('#descanso').classList.toggle('solo', !a); }
function enfocar() {
  const f = actual(), el = f && $(`#s${f.i}-${f.j}${campos(ej(db.activo.ejs[f.i].ej).t).at(-1)[0]}`); if (!el) return;
  const q = el.getBoundingClientRect(), top = $('.top').offsetHeight, bajo = innerHeight - $('#panel').offsetHeight - ($('#descanso').hidden ? 0 : $('#descanso').offsetHeight);
  if (q.top < top + 8 || q.bottom > bajo - 8) { const t = el.closest('.ej').getBoundingClientRect(); const y = t.height < bajo - top - 20 ? t.top - top - 10 : q.top - top - 90; scrollTo({ top: scrollY + y, behavior: 'instant' }); }
}

/* ---------- Vistas ---------- */
let vista = db.activo ? (db.activo.finP ? 'guardar' : 'activo') : 'inicio', arg = null, borrador = null, verFin = null;
// Pantallas abiertas unas sobre otras, para regresar de una en una.
let pila = [], tabAct = 'inicio';
function muestra(v, a, y = 0, dir = 0) {
  const viejo = dir && copiaVista(); vista = v; arg = a; pintar(); scrollTo(0, v === 'calendario' && dir >= 0 ? document.body.scrollHeight : y); if (viejo) desliza(viejo, dir);
}
function ir(v, a = null) { if (ICONOS[v]) tabAct = v; const sube = ['activo', 'editor', 'corregir'].includes(v) && vista !== v; pila = []; muestra(v, a, 0, sube ? 2 : 0); }
function abrir(v, a = null) { pila.push({ v: vista, a: arg, y: scrollY }); muestra(v, a, 0, 1); }
const ICONOS = { inicio: ['Inicio', 'casa'], entreno: ['Entrenamiento', 'fierro'], perfil: ['Perfil', 'persona'] };
function pintar() {
  const y = scrollY, fijo = ['activo', 'editor', 'guardar', 'config', 'sonidos', 'corregir', 'hecho'].includes(vista), t = tabAct;
  document.body.dataset.v = vista; document.body.classList.toggle('entrenando', fijo); document.body.classList.toggle('activo', vista === 'activo'); document.body.classList.toggle('bajo', vista === 'activo' && y > 79);
  $('#vista').innerHTML = VISTAS[vista]();
  $('#tabs').hidden = fijo;
  $('#tabs').innerHTML = Object.entries(ICONOS).map(([k, [n, p]]) => `<button data-a="tab" data-v="${k}" class="${t === k ? 'on' : ''}" ${t === k ? 'aria-current="page"' : ''}>${ico(p, 27)}${n}</button>`).join('');
  if (vista === 'ejercicios') listar(); panel(); medir(); scrollTo(0, y); pintarDescanso(); pintarMini(); pantalla(); ponFotos();
}
/* Piezas comunes */
const arriba = (izq, der = '') => `<header class="top"><h1>${izq}</h1>${der}</header>`;
const arribaV = (tit, der = '') => `<header class="top"><button class="red" data-a="atras" aria-label="Regresar">${ico('izq')}</button><h1 class="cen">${tit}</h1>${der}</header>`;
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
// Barras por semana (la semana empieza en lunes).
function barras() {
  const f = METRICAS[metP][1], n = periodo, v = Array(n).fill(0), ini = semIni(Date.now(), 1 - n);
  for (const w of db.entrenos) if (w.ini >= ini) { const i = Math.round((semIni(w.ini) - ini) / 6048e5); if (i >= 0 && i < n) v[i] += f(w); }
  const max = Math.max(...v, metP === 'd' ? 1 : 10), b = 10 ** Math.floor(Math.log10(max)), paso = metP === 'd' ? Math.ceil(max / 5) : [.2, .5, 1, 2].map(k => k * b).find(k => max / k <= 5);
  const T = 0, B = 123.6, X0 = 42, an = 331 / n, Y = q => B - q / max * (B - T), ley = q => metP === 'd' ? q + ' hrs' : q >= 1000 ? bonito(q / 1000) + 'k' : bonito(q), c = Math.ceil(n / 6);
  let g = ''; for (let q = 0; q <= max + 1e-6; q += paso) g += `<path d="M${X0} ${Y(q)}H374"/><text x="37" y="${Y(q) + 3.5}" text-anchor="end">${ley(q)}</text>`;
  const sem = v[n - 1], txt = metP === 'd' ? (sem >= 1 || !sem ? `${Math.round(sem)} ${Math.round(sem) === 1 ? 'hora' : 'horas'}` : `${Math.round(sem * 60)} min`) : metP === 'v' ? miles(sem) + ' kg' : miles(sem) + ' reps';
  return `<div class="cabg"><p><b>${txt}</b> esta semana</p>${selPeriodo()}</div><svg class="gr" viewBox="0 0 390 142" role="img" aria-label="${METRICAS[metP][0]} por semana. Esta semana: ${txt}"><path d="M${X0} 0V${B}"/>${g}${v.map((q, i) => `${q ? `<rect x="${X0 + i * an + an * .21}" y="${Y(q)}" width="${an * .58}" height="${B - Y(q)}"/>` : ''}${i % c === 0 ? `<text x="${X0 + i * an + (n > 12 ? 0 : an / 2)}" y="138" text-anchor="middle">${dm(semIni(ini, i))}</text>` : ''}`).join('')}</svg>${chips(['d', 'v', 'r'], metP, 'metP')}`;
}
// Qué dicen los datos, en una frase. menos: bajar es mejorar (ritmo). de: qué se cuenta; el peso corporal no lleva color.
function fraseG(l, uni, { menos, de = 'entrenamientos' }) {
  if (l.length < 2) return de === 'registros' ? 'Con otro registro verás aquí cómo cambia.' : 'Con otro entrenamiento verás aquí si vas subiendo.';
  const u = l.at(-1), ig = l.slice().reverse().findIndex(q => uni(q.v) !== uni(u.v)), n = ig < 0 ? l.length : ig, d = u.v - l[0].v;
  if (n >= (ig < 0 ? 2 : 3)) return `Llevas <b>${n} ${de} iguales</b>, desde el ${dm(l.at(-n).t)}: ${uni(u.v)}.`;
  if (uni(u.v) === uni(l[0].v)) return `Estás igual que el ${dm(l[0].t)}: ${uni(u.v)}.`;
  return `<b class="${de !== 'registros' && (d > 0) === !menos ? 'sube' : ''}">${d > 0 ? '↑' : '↓'} ${uni(Math.abs(d))} ${d > 0 ? 'más' : 'menos'}</b> que el ${dm(l[0].t)}.`;
}
// Un punto con c es del entrenamiento en curso: va con línea punteada.
function lineaSvg(l, uni, nom, op = {}) {
  const h = l.filter(q => !q.c), fr = fraseG(h, uni, op);
  if (l.every(q => uni(q.v) === uni(l[0].v))) return `<div class="frase sola">${ico('graf', 28)}<p>${fr}</p></div>`; // sin cambios no hay nada que dibujar
  let a = Math.min(...l.map(q => q.v)), b = Math.max(...l.map(q => q.v)); if (a === b) { a = Math.max(0, a - 1); b++; }
  const X = i => l.length === 1 || l.at(-1).t === l[0].t ? 214.5 : 63.5 + (l[i].t - l[0].t) / (l.at(-1).t - l[0].t) * 302, Y = v => 124 - (v - a) / (b - a) * 124, u = l.at(-1), pts = l.map((q, i) => X(i) + ',' + Y(q.v)), n = l.length;
  return `<p class="frase">${fr}</p><svg class="gr" viewBox="0 0 390 146" role="img" aria-label="${nom}: ${l.map(q => (q.c ? 'en curso' : dm(q.t)) + ', ' + uni(q.v)).join('; ')}"><path d="M63.500 0V124"/>${[b, (a + b) / 2, a].map((v, i) => `${i === 1 ? '' : `<path d="M63.500 ${Y(v)}H366"/>`}<text x="57" y="${Y(v) + 3.5}" text-anchor="end">${uni(v)}</text>`).join('')}<polyline points="${(u.c ? pts.slice(0, -1) : pts).join(' ')}"/>${u.c && n > 1 ? `<polyline stroke-dasharray="1 5" stroke-linecap="round" points="${pts.slice(-2).join(' ')}"/>` : ''}${l.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q.v)}" r="3"/>`).join('')}<text x="${n > 1 ? 63.5 : X(0)}" y="142" ${n > 1 ? '' : 'text-anchor="middle"'}>${l[0].c ? 'Hoy' : dm(l[0].t)}</text>${n > 1 ? `<text x="366" y="142" text-anchor="end">${u.c ? 'Hoy' : dm(u.t)}</text>` : ''}</svg>`;
}
// Línea por sesión de una rutina.
function linea(r) {
  const f = METRICAS[metR][1], l = historial().filter(w => w.rutinaId === r.id && w.ini >= semIni(Date.now(), 1 - periodo)).reverse().map(w => ({ t: w.ini, v: metR === 'd' ? Math.round((w.fin - w.ini) / 6e4) : f(w) }));
  const uni = v => metR === 'd' ? dura(v * 6e4) : Math.round(v) + (metR === 'v' ? ' kg' : ' reps');
  if (!l.length) return `<div class="cabg"><p>Aún no haces esta rutina</p>${selPeriodo()}</div>${chips(['v', 'r', 'd'], metR, 'metR')}`;
  const u = l.at(-1);
  return `<div class="cabg"><p><b>${uni(u.v)}</b> <span class="az">${dm(u.t)}</span></p>${selPeriodo()}</div>${lineaSvg(l, uni, METRICAS[metR][0])}${chips(['v', 'r', 'd'], metR, 'metR')}`;
}
const resumenRut = r => r.ejs.map(e => ej(e.ej).n).join(', ');
const inm = m => db.ajustes.teclado === false ? m : 'none';
const minseg = s => `${Math.floor(s / 60)}min ${s % 60}s`;
// Series por músculo entre dos fechas; los músculos que ayudan cuentan media serie.
function porMusculo(a, b = Infinity) { const r = {}; for (const w of db.entrenos) if (w.ini >= a && w.ini < b) for (const e of w.ejs) { const n = e.series.filter(q => q.ok && q.tipo !== 'C').length; if (n) musculos(ej(e.ej)).forEach((m, k) => { r[m] = (r[m] || 0) + n * (k ? .5 : 1); }); } return r; }
const nivel = r0 => { const { Cardio, Otro, 'Cuerpo Entero': c, ...r } = r0, m = Math.max(1, ...Object.values(r)); return Object.fromEntries(Object.entries(r).map(([k, v]) => [k, +(.4 + .6 * v / m).toFixed(2)])); };

/* ---------- Datos útiles de Inicio ---------- */
let masMetas = false;
// La rutina que sigue: la de hoy si falta; si no, la del próximo día que toque.
function sigueRut({ rut, hizo }) {
  const hoy = diaSem(Date.now());
  for (let k = 0; k < 8; k++) { const i = (hoy + k) % 7; if (rut[i] && !(hoy + k < 7 && hizo[i]?.rutinaId === rut[i].id)) return { r: rut[i], k, i }; }
  return null;
}
// Qué intentar en cada ejercicio, con el mismo consejo que sale al entrenar.
function metasIni(sem) {
  const q = sigueRut(sem); if (!q) return '';
  const l = q.r.ejs.filter(e => conPeso(ej(e.ej).t)).map(e => { const x = ej(e.ej), c = consejo({ ...e, nota: db.prefs[e.ej]?.nota ?? e.nota ?? '', series: e.series.map(s => ({ ...s, ok: false, meta: s })) }), u = sesiones(e.ej)[0], b = u && u.reduce((a, s) => (s.kg || 0) > (a.kg || 0) ? s : a), kg = b?.kg || 0;
    const m = c.reps && paraSerie(c, b ? u.indexOf(b) : 0), t = c.dolor ? 'Cuídate' : !m ? (u ? 'Mantén' : 'Primera vez') : `${m.kg ? bonito(m.kg) + ' kg × ' : ''}${m.reps}${m.kg ? '' : ' reps'}`;
    return `<button class="meta" data-a="verMarca" data-id="${esc(e.ej)}"><span class="cir c40">${dibujo(x, 40)}</span><span class="x"><b>${esc(x.n)}</b><em>${b ? `Antes: ${kg ? bonito(kg) + ' kg × ' : ''}${b.reps}${kg ? '' : ' reps'}` : 'Aún sin registro'}</em></span><strong class="${c.dolor ? 'do' : m?.kg > kg && kg ? 'sube' : ''}">${m?.kg > kg && kg ? '↑ ' : ''}${t}</strong></button>`; });
  if (!l.length) return '';
  const n = l.length - 4;
  return `<h2>${q.k ? 'Tu próximo entreno' : 'Tus metas de hoy'}</h2>${q.k ? `<p class="fe subt">${q.k === 1 ? 'Mañana' : `El ${DIAS[q.i]}`} · ${esc(q.r.nombre.replace(/^[^:]*:\s*/, ''))}. Intenta esto:</p>` : ''}<div class="caja">${(masMetas ? l : l.slice(0, 4)).join('')}${n > 0 ? `<button class="masm" data-a="masMetas" aria-expanded="${masMetas}">${masMetas ? 'Ver menos' : `Ver ${n} más`}</button>` : ''}</div>`;
}
// Esta semana contra la pasada, contando solo hasta el mismo día y hora. El lunes, sin entrenos aún, muestra la semana pasada.
function compIni() {
  const h = Date.now(), a = semIni(), b = semIni(h, -1), l = entre(a, h + 1);
  if (l.length) return `<h2>Esta semana</h2><p class="fe subt">Comparada con la semana pasada a este mismo día</p>${cuadros(resumen(l), resumen(entre(b, b + h - a)))}`;
  const p = entre(b, a); return p.length ? `<h2>Tu semana pasada</h2><p class="fe subt">Comparada con la anterior</p>${cuadros(resumen(p), resumen(entre(semIni(h, -2), b)))}` : '';
}
// Series hechas en la semana contra las que suman tus rutinas con día.
function muscIni() {
  const G = ['Pecho', 'Espalda', 'Hombros', 'Brazos', 'Piernas', 'Core'], junta = r => { const o = {}; for (const [m, v] of Object.entries(r)) if (GRANDE[m]) o[GRANDE[m]] = (o[GRANDE[m]] || 0) + v; return o; };
  const plan = {}; DIAS.forEach((_, i) => rutDia(i)?.ejs.forEach(e => { const n = e.series.filter(s => s.tipo !== 'C').length; musculos(ej(e.ej)).forEach((m, k) => plan[m] = (plan[m] || 0) + n * (k ? .5 : 1)); }));
  const p = junta(plan), d = junta(porMusculo(semIni())), mx = Math.max(1, ...Object.values(d)), l = G.filter(g => p[g] || d[g]); if (!l.length) return '';
  return `<div class="sec secm"><h2>Series por músculo</h2><button class="liga" data-a="est" data-k="cuerpo">Ver cuerpo</button></div><div class="caja barm">${l.map(g => { const v = d[g] || 0, t = p[g] || 0, ya = t && v >= t; return `<div role="img" aria-label="${g}: ${bonito(v)}${t ? ` de ${bonito(t)}` : ''} series"><span>${g}</span><i><u style="width:${Math.min(100, v / (t || mx) * 100)}%"></u></i><b>${ya ? ico('ok', 16) : ''}${bonito(v)}${t ? `<em> de ${bonito(t)}</em>` : ''}</b></div>`; }).join('')}</div>`;
}
// En qué subiste la última vez y en qué llevas tres veces igual.
function avanceIni() {
  const sube = [], igual = [], lim = Date.now() - 21 * 864e5;
  for (const id of new Set(historial().filter(w => w.ini >= lim).flatMap(w => w.ejs.map(e => e.ej)))) {
    if (!conPeso(ej(id).t)) continue; const s = sesiones(id).map(l => ({ kg: Math.max(...l.map(q => q.kg || 0)), r: l.reduce((a, q) => a + q.reps, 0), n: l.length })); if (s.length < 2) continue;
    const [a, b, c] = s, dk = a.kg - b.kg, dr = a.r - b.r;
    if (dk > 0) sube.push([id, `+${bonito(dk)} kg`]); else if (!dk && dr > 0 && a.n <= b.n) sube.push([id, `+${dr} ${dr === 1 ? 'rep' : 'reps'}`]); else if (c && !dk && a.kg === c.kg && a.r <= b.r && b.r <= c.r) igual.push([id, '3 veces igual']);
  }
  if (!sube.length && !igual.length) return '';
  const f = (l, c) => l.slice(0, 4).map(([id, t]) => `<button class="meta" data-a="verMarca" data-id="${esc(id)}"><span class="cir c40">${dibujo(ej(id), 40)}</span><span class="x"><b>${esc(ej(id).n)}</b></span><strong class="${c}">${t}</strong></button>`).join('');
  return `${sube.length ? `<h2>En lo que subiste</h2><div class="caja">${f(sube, 'sube')}</div>` : ''}${igual.length ? `<h2>Toca empujar aquí</h2><div class="caja">${f(igual, 'gr0')}</div>` : ''}`;
}

const VISTAS = {
  inicio() {
    if (!db.rutinas.length && !db.entrenos.length && !db.activo) return `${arriba('Fierro')}
      <p style="margin:8px 0 24px">Tu registro de entrenamiento. Todo se guarda solo en este teléfono.</p>
      <button class="p w" data-a="importar">Cargar mi copia</button>
      <p class="s" style="margin:8px 0 24px">Elige el archivo <b>copia-hevy.json</b> para traer tus rutinas y tu historial.</p>
      <button class="w" data-a="nuevaRutina">Empezar de cero</button>`;
    const hoy = diaSem(Date.now()), toca = rutDia(hoy), sem = semanaIni(), tira = tiraSem(sem);
    const ya = toca && sem.hizo[hoy]?.rutinaId === toca.id, antes = ya && diaSem(sem.hizo[hoy].ini) !== hoy, h = historial();
    const c = db.activo ? `<div class="ruti">${tira}</div>` : (toca && !ya ? `<div class="ruti">${tira}<p class="fe">Hoy toca</p><h3>${esc(toca.nombre)}</h3><p class="dos">${esc(resumenRut(toca))}</p><button class="p w" data-a="empezar" data-id="${esc(toca.id)}">Empezar Rutina</button></div>`
      : `<div class="ruti">${tira}<h3>${antes ? 'Ya hiciste la rutina de hoy' : ya ? 'Ya entrenaste hoy' : 'Hoy no hay rutina'}</h3><p class="fe">${antes ? `La completaste el ${DIAS[diaSem(sem.hizo[hoy].ini)]}.` : ya ? 'Buen trabajo. Descansa.' : 'Descansa o elige una de tus rutinas.'}</p></div>`);
    return `${arriba('Inicio')}${c}${db.activo ? '' : metasIni(sem)}${h.length ? `${compIni()}${muscIni()}${avanceIni()}<button class="w" style="margin-top:24px" data-a="tab" data-v="perfil">Ver mis entrenamientos</button>` : ''}`;
  },

  entreno() {
    const n = db.rutinas.length, ab = !db.ajustes.cerradas;
    return `${arriba(`Entrenamiento <button class="flecha" data-a="atajos" aria-label="Más opciones">${ico('abajo', 18)}</button>`)}
      ${gris('mas', 'Empezar Entrenamiento Vacío', 'empezar')}
      <div class="sec"><h2>Rutinas</h2><button class="carp" data-a="carpeta" aria-label="Nueva carpeta">${ico('carpeta', 26)}</button></div>
      <div class="par">${gris('lista', 'Nueva Rutina', 'nuevaRutina')}${gris('lupa', 'Explorar', 'explorar')}</div>
      ${n > 1 && !db.ajustes.sinAviso ? `<div class="avi">${ico('mover')}<span>Mantén presionada una rutina para reordenar</span><button data-a="cerrarAviso" aria-label="Quitar aviso">${ico('equis', 18)}</button></div>` : ''}
      ${db.carpetas.map(c => grupoRut(c.id, c.n, c.cer, db.rutinas.filter(r => r.carp === c.id))).join('')}${grupoRut('', 'Mis rutinas', !ab, db.rutinas.filter(r => !db.carpetas.some(c => c.id === r.carp)))}`;
  },

  rutina() {
    const r = db.rutinas.find(x => x.id === arg); if (!r) { vista = 'entreno'; return VISTAS.entreno(); }
    const id = `data-id="${esc(r.id)}"`;
    return `${arribaV('Rutina', capsula([['subir', 'compRutina', 'Compartir', id], ['puntos', 'menuRutina', 'Opciones', id]]))}
      <h2 class="nomr">${esc(r.nombre)}</h2><p class="por">Creada por ${esc(db.perfil.usuario)}</p><button class="p w" data-a="empezar" ${id}>Comenzar Rutina</button>${linea(r)}
      <div class="sec ej0"><h2>Ejercicios</h2><button class="liga" data-a="editarR" ${id}>Editar Rutina</button></div>
      ${r.ejs.map(e => { const x = ej(e.ej), cs = campos(x.t).map(q => q[0]); let n = 0; return `<section class="rej">${etSS(e, r.ejs)}<button class="rn" data-a="verMarca" data-id="${esc(x.id)}"><span class="cir c40">${dibujo(x, 40)}</span><h3>${esc(x.n)}</h3></button>${e.descanso ? `<p class="tem">${ico('reloj', 22)}Temporizador de Descanso: ${minseg(e.descanso)}</p>` : ''}${e.nota ? `<p class="tem">${esc(e.nota)}</p>` : ''}
        <div class="tab"><div class="enc"><span>Serie</span>${cs.map(k => `<span>${k === 'reps' && e.series.some(s => s.max > s.min) ? 'Rango de reps' : titC(k, x.t)}</span>`).join('')}</div>${e.series.map(s => `<div><b>${s.tipo && s.tipo !== 'N' ? s.tipo : ++n}</b>${cs.map(k => `<span>${k === 'reps' && s.min ? s.min + (s.max > s.min ? '-' + s.max : '') : (k === 's' && s.s ? minseg(s.s) : verC(k, s[k], x.t)) || '-'}</span>`).join('')}</div>`).join('')}</div></section>`; }).join('')}`;
  },

  perfil() {
    const u = db.perfil, h = historial();
    return `${arriba(esc(u.usuario), capsula([['lapiz', 'edPerfil', 'Editar perfil'], ['subir', 'compPerfil', 'Compartir'], ['engrane', 'tab', 'Ajustes', 'data-v="ajustes"']]))}
      <div class="yo">${avatar(86)}<div><h2>${esc(u.nombre || u.usuario)}</h2><div class="tri"><span><i>Entrenos</i>${h.length}</span></div></div></div>${u.bio ? `<p class="bio">${esc(u.bio)}</p>` : ''}
      ${barras()}<h2 class="inf">Información</h2><div class="par">${gris('graf', 'Estadísticas', 'tab', 'data-v="progreso"')}${gris('pesa', 'Ejercicios', 'tab', 'data-v="ejercicios"')}${gris('cuerpo', 'Medidas', 'tab', 'data-v="medidas"')}${gris('cal', 'Calendario', 'tab', 'data-v="calendario"')}</div>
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
    const sems = new Set(h.map(w => semIni(w.ini))); let ra = 0, k = sems.has(semIni()) ? 0 : -1; while (sems.has(semIni(Date.now(), k))) { ra++; k--; }
    const des = h.length ? Math.round((new Date(c(hoy)) - new Date(c(h[0].ini))) / 864e5) : 0, meses = [];
    for (const b = new Date(ini); b <= hoy; b.setMonth(b.getMonth() + 1)) meses.push(new Date(b));
    return `<header class="top pes ca"><button class="red" data-a="atras" aria-label="Regresar">${ico('izq')}</button><h1 class="cen">Calendario</h1><button class="red" data-a="imgMes" aria-label="Compartir">${ico('subir')}</button>
      <div class="rac"><p>${ico('fuego', 18)}Racha de ${ra} ${ra === 1 ? 'semana' : 'semanas'}</p><p>${ico('lunaz', 18)}${des} ${des === 1 ? 'día' : 'días'} de descanso</p></div><div class="dds">${['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => `<span>${d}</span>`).join('')}</div></header>
      ${meses.map(b => { const t = b.toLocaleDateString('es-MX', { month: 'long' }); return `<h2 class="mt">${t[0].toUpperCase() + t.slice(1)} de ${b.getFullYear()}</h2><div class="cale">${'<span class="no"></span>'.repeat(diaSem(b))}${Array.from({ length: new Date(b.getFullYear(), b.getMonth() + 1, 0).getDate() }, (_, i) => { const d = new Date(b.getFullYear(), b.getMonth(), i + 1), w = por.get(c(d)); return w ? `<button data-a="verDia" data-t="${d.getTime()}" aria-label="Entrenamiento del ${i + 1}: ${esc(w.nombre)}"><b>${i + 1}</b><i>${esc(w.nombre)}</i></button>` : `<span><b>${i + 1}</b></span>`; }).join('')}</div>`; }).join('')}`;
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
      <div class="fg">${f('cal', 'Fecha', `${dm(w.ini)} ${d.getFullYear()}, ${d.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true })}`, 'fechaW')}${f('lugar', 'Gimnasio', esc(w.gym || 'Seleccionar'), 'gymW')}</div>
      <button class="w peligro nada" data-a="descartar">Descartar Entreno</button>`;
  },

  editor() {
    const r = borrador, nueva = !db.rutinas.some(x => x.id === r.id), tec = inm('decimal');
    const cam = (i, j, k, v, n) => `<input id="e${i}-${j}${k}" aria-label="${n}, serie ${j + 1}" inputmode="${tec}" autocomplete="off" data-c="ed" data-e="${i}" data-s="${j}" data-k="${k}" value="${esc(v ?? '')}" placeholder="-">`;
    return `<header class="top"><button class="cap tx" data-a="cancelarEd">Cancelar</button><h1 class="cen">${nueva ? 'Crear Rutina' : 'Editar rutina'}</h1><button class="p pild ${nueva ? 'g82' : ''} ${r.nombre.trim() && r.ejs.length ? '' : 'no'}" data-a="guardarEd">${nueva ? 'Guardar' : 'Actualizar'}</button></header>
      <div class="tit tr"><input id="nomR" class="titr" data-c="nombre" maxlength="60" value="${esc(r.nombre)}" placeholder="Título de la Rutina" aria-label="Título de la rutina">${r.nombre ? `<button data-a="borraNomR" aria-label="Borrar nombre">${ico('equis', 14)}</button>` : ''}</div>
      ${r.ejs.length ? r.ejs.map((e, i) => { const x = ej(e.ej), cs = campos(x.t).map(q => q[0]), ran = cs.includes('reps') && modo(e) === 'rango'; let n = 0;
        return `<section class="ej">${etSS(e, r.ejs)}<div class="ec"><span class="cir c40">${dibujo(x, 40)}</span><h3 class="x">${esc(x.n)}</h3><button class="pts" data-a="menuEj" data-e="${i}" aria-label="Opciones de ${esc(x.n)}">${ico('tres')}</button></div>
        <div class="minis"><button class="mini" data-a="tiempo" data-e="${i}">${ico('reloj', 22)}Descanso: ${e.descanso ? minseg(e.descanso) : '--'}</button><button class="mini" data-a="nota" data-e="${i}">${ico('nota', 22)}Nota</button></div>
        <input class="nota" id="n${i}" data-c="nota" data-e="${i}" maxlength="200" placeholder="Escribe tu nota" aria-label="Nota de ${esc(x.n)}" value="${esc(e.nota)}" ${e.nota ? '' : 'hidden'}>
        <div class="sr enc c${cs.length}"><span>Serie</span>${cs.map(k => k === 'reps' ? `<button data-a="modoReps" data-e="${i}">${ran ? 'Rango de reps' : 'Reps'}<i></i></button>` : `<span>${titC(k, x.t)}</span>`).join('')}</div>
        ${e.series.map((q, j) => `<div class="sr c${cs.length} ${ran ? 'ran' : ''}" data-e="${i}" data-s="${j}"><button class="num t-${q.tipo}" data-a="tipo" data-e="${i}" data-s="${j}" aria-label="Opciones de la serie ${j + 1}">${(q.tipo || 'N') === 'N' ? ++n : q.tipo}</button>${cs.map(k => k !== 'reps' ? cam(i, j, k, verC(k, q[k], x.t), nomC(k, x.t)) : ran ? `${cam(i, j, 'min', q.min, 'Repeticiones mínimas')}<span>a</span>${cam(i, j, 'max', q.max ?? q.min, 'Repeticiones máximas')}` : cam(i, j, 'reps', q.min ?? q.reps, 'Repeticiones')).join('')}</div>`).join('')}
        <button class="w b40 mase" data-a="masSerie" data-e="${i}">${ico('mas', 20)}Agregar Serie</button></section>`; }).join('') : `<div class="vac">${ico('pesa', 48)}<p>Empieza agregando un ejercicio a tu rutina.</p></div>`}
      <button class="p w b40 ${r.ejs.length ? 'ag2' : 'fuerte'}" data-a="agregar">${ico('mas', 20)}Agregar ejercicio</button>`;
  },

  config() {
    const a = db.ajustes, sw = (k, t, x, on) => `<button class="cf" role="switch" aria-checked="${on}" data-a="cambiaAj" data-k="${k}"><span>${t}</span><i></i>${x ? `<em>${x}</em>` : ''}</button>`;
    return `<header class="top"><p class="tcf">Ajustes de Entrenamientos</p><button class="cap tx" data-a="atras">Listo</button></header><div class="cfs">
      <button class="cf" data-a="tab" data-v="sonidos"><span>Sonidos</span><b>${vol('T') ? (TONOS[a.tono] || TONOS.clasico)[0] : 'Apagado'}</b>${ico('der', 20)}</button>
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

};

const antes = (p, t) => !p ? '-' : t === 'tiempo' ? (p.s ? mmss(p.s) : '-') : t === 'carga' ? [p.kg ? bonito(p.kg) + 'kg' : '', p.m ? bonito(p.m) + ' m' : ''].filter(Boolean).join(' x ') || '-' : t === 'escalon' || t === 'piso' ? [p.p ? `${p.p} ${t === 'piso' ? 'pisos' : 'esc.'}` : '', p.s ? mmss(p.s) : ''].filter(Boolean).join(' en ') || '-' : t === 'ayuda' ? `${p.kg ? '-' + bonito(p.kg) + 'kg x ' : ''}${p.reps ?? '-'}${p.kg ? '' : ' reps'}` : t === 'cardio' ? `${p.m ? bonito(p.m / 1000) + ' km' : ''}${p.m && p.s ? ' en ' : ''}${p.s ? mmss(p.s) : ''}` : p.kg ? `${bonito(p.kg)}kg x ${p.reps ?? '-'}` : `${p.reps ?? '-'} reps`;
function tarjeta(e, i) {
  const x = ej(e.ej), t = x.t, corr = vista === 'corregir', cs = campos(t).map(q => q[0]), pr = corr ? [] : previas(e.ej), f = !corr && db.ajustes.panel && actual(), fij = esFija(e), cl = 'c' + cs.length + (corr ? ' co' : ''); let n = 0;
  return `<section class="ej">${etSS(e, lista())}<div class="ec"><span class="cir c40">${dibujo(x, 40)}</span><button class="x irm" data-a="verMarca" data-id="${esc(x.id)}" ${corr ? 'disabled' : ''}><h3>${esc(x.n)}</h3></button><button class="pts" data-a="menuEj" data-e="${i}" aria-label="Opciones de ${esc(x.n)}">${ico('tres')}</button></div>
    <div class="minis">${corr ? '' : `<button class="mini" data-a="tiempo" data-e="${i}">${ico('reloj', 22)}Descanso: ${e.descanso ? minseg(e.descanso) : '--'}</button>`}<button class="mini" data-a="nota" data-e="${i}">${ico('nota', 22)}Nota</button>${corr ? '' : chipConsejo(e, i)}</div>
    <div class="notal" id="nl${i}" ${e.nota ? '' : 'hidden'}>${corr ? '' : `<button data-a="tipoNota" data-e="${i}" aria-label="Tipo de nota: ${fij ? 'fija' : 'de la sesión'}">${ico(fij ? 'chinche' : 'hojita', 22)}</button>`}<input class="nota" id="n${i}" data-c="nota" data-e="${i}" maxlength="200" placeholder="${fij && !corr ? 'Escribe una nota fija' : 'Escribe una nota de la sesión'}" aria-label="Nota de ${esc(x.n)}" value="${esc(e.nota)}"></div>
    <div class="se enc ${cl}"><span>Serie</span>${corr ? '' : '<span>Anterior</span>'}${cs.map(k => `<span>${k === 'kg' && t !== 'ayuda' ? (t === 'corporal' ? '+' : ico('pesita', 15)) : ''}${titC(k, t)}</span>`).join('')}${corr ? '' : `<span>${ico('ok', 20)}</span>`}</div>
    ${e.series.map((s, j) => { const p = pr[j], g = sugerido(s, p), q = s.meta || {}, et = (s.tipo || 'N') === 'N' ? ++n : s.tipo, ran = q.max > q.min ? `${q.min}-${q.max}` : '';
      const inp = k => `<input id="s${i}-${j}${k}" aria-label="${nomC(k, t)}, serie ${j + 1}" inputmode="${inm(k === 'reps' || k === 'p' ? 'numeric' : 'decimal')}" autocomplete="off" data-c="serie" data-e="${i}" data-s="${j}" data-k="${k}" value="${verC(k, s[k], t)}" placeholder="${(k === 'reps' && ran) || verC(k, g[k], t) || (k === 'kg' && t !== 'peso' ? '0' : '-')}">`;
      return `<div class="se ${cl} ${s.ok && !corr ? 'ok' : f && f.i === i && f.j === j ? 'cur' : ''}" data-e="${i}" data-s="${j}"><button class="num t-${s.tipo}" data-a="tipo" data-e="${i}" data-s="${j}" aria-label="Opciones de la serie ${j + 1}">${et}</button>${corr ? '' : `<button class="ant" data-a="copiar" data-e="${i}" data-s="${j}">${antes(p, t).replace(/^([\d.,]+)kg x /, '$1 × ').replace(/ (en|x) /, '<br>')}</button>`}${cs.map(inp).join('')}${corr ? '' : `<button class="chk" data-a="check" data-e="${i}" data-s="${j}" aria-label="Serie ${j + 1} hecha" aria-pressed="${!!s.ok}">${ico('ok')}</button>`}</div>`; }).join('')}
    <button class="w b40 mase" data-a="masSerie" data-e="${i}">${ico('mas', 20)}Agregar Serie</button></section>`;
}
// Una nota puede ser solo de hoy o fija (sale cada vez que haces el ejercicio).
const esFija = e => e.fija ?? !!e.nota;
// Lo que se registra si solo tocas ✓: lo de la vez pasada o, si no hay, lo de la rutina.
function sugerido(s, p) { const q = s.meta || {}, g = {}; for (const k of KS) g[k] = p?.[k] ?? q[k] ?? (k === 'reps' ? q.min ?? null : null); return g; }

const lista = () => vista === 'editor' ? borrador.ejs : vista === 'corregir' ? corr.ejs : db.activo.ejs;
const serieNueva = () => ({ tipo: 'N', kg: null, reps: null, m: null, s: null, p: null, ok: vista === 'corregir' });
const serieDe = t => vista === 'editor' ? { tipo: 'N', ...(conReps(t) ? { min: 10, max: 12 } : {}) } : serieNueva();
const descDe = t => deCardio(t) ? 0 : descPred();
function meter(id) {
  const t = ej(id).t, nota = vista === 'corregir' ? '' : db.prefs[id]?.nota || '';
  lista().push({ ej: id, descanso: descDe(t), nota, fija: !!nota, series: Array.from({ length: deCardio(t) ? 1 : 3 }, () => serieDe(t)) });
}
function cambio() { if (vista === 'activo') guardar(); pintar(); }

/* ---------- Acciones ---------- */
function arranca(nombre, ejs, rutinaId = null) {
  db.activo = { id: nid(), rutinaId, nombre, ini: Date.now(), fin: null, ejs: ejs.map(e => { const nota = db.prefs[e.ej]?.nota ?? (rutinaId ? e.nota : '') ?? '';
    return { ej: e.ej, descanso: e.descanso ?? descDe(ej(e.ej).t), nota, fija: !!nota, ...(e.ss ? { ss: e.ss } : {}), series: e.series.map(s => ({ ...serieNueva(), ok: false, tipo: s.tipo || 'N', meta: { kg: s.kg, reps: s.reps, min: s.min, max: s.max, m: s.m, s: s.s, p: s.p } })) }; }) };
  db.descanso = null; guardar(); ir('activo');
}
function empezar(id) { const r = db.rutinas.find(x => x.id === id); arranca(r ? r.nombre : 'Entrenamiento Vacío', r ? r.ejs : [], r ? r.id : null); }
const aGuardar = () => { db.activo.finP = Date.now(); db.descanso = null; guardar(); ir('guardar'); };
function finalizar(actualiza) {
  const w = db.activo, antes = db.entrenos.slice(), rec = [];
  const crudo = JSON.stringify(w), rs = JSON.stringify(db.rutinas); w.fin = w.finP || Date.now(); delete w.foco; delete w.finP;
  delete w.act; delete w.crono; if (actualiza) { const r = db.rutinas.find(x => x.id === w.rutinaId); if (r) r.ejs = aRutina(w, r); }
  w.ejs = w.ejs.map(({ visto, fija, ...e }) => ({ ...e, ...(!conPeso(ej(e.ej).t) ? {} : { conteo: conteo(e.ej) }), series: e.series.filter(s => s.ok).map(({ meta, ...s }) => s) })).filter(e => e.series.length);
  for (const e of w.ejs) { const x = ej(e.ej), v = marca(e.series, x.t), m = antes.flatMap(a => a.ejs.filter(q => q.ej === e.ej && (!q.conteo || q.conteo === e.conteo))).map(q => marca(q.series, x.t)); if (m.length && v > Math.max(...m)) rec.push(`${x.n}: ${txtMarca(v, x.t)}`); }
  db.entrenos.push(w); db.activo = null; db.descanso = null;
  if (!guardar()) { db.entrenos.pop(); db.activo = JSON.parse(crudo); db.rutinas = JSON.parse(rs); pintar(); return; }
  hechoRec = rec; ir('hecho', w.id);
}
// Repeticiones de una rutina: un número fijo o un rango.
const modo = e => e.modo || (e.series.some(q => q.max > q.min) || !e.series.some(q => q.min || q.reps) ? 'rango' : 'reps');
let orig = '';
function editar(r) { borrador = r ? JSON.parse(JSON.stringify(r)) : { id: nid(), nombre: '', ejs: [] }; for (const e of borrador.ejs) e.nota = db.prefs[e.ej]?.nota ?? e.nota ?? ''; orig = JSON.stringify(borrador); ir('editor'); }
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
const opcEj = id => [...(conPeso(ej(id).t) ? [{ i: 'pesa', t: 'Cómo se cuenta el peso', f: () => hojaPeso(id) }] : []), { i: 'info', t: db.prefs[id]?.dolor ? 'Ya no me duele' : 'Me duele al hacerlo', f: () => { pref(id).dolor = !db.prefs[id]?.dolor; guardar(); pintar(); } }];
function reemplazar(i) {
  const l = lista();
  elegir(id => { const t = ej(id).t, mismo = t === ej(l[i].ej).t && !deCardio(t), n = l[i].series.length;
    const nota = vista === 'corregir' ? '' : db.prefs[id]?.nota || ''; l[i].ej = id; l[i].nota = nota; l[i].fija = !!nota; delete l[i].visto; delete l[i].modo; delete l[i].conteo; l[i].series = Array.from({ length: mismo ? n : deCardio(t) ? 1 : 3 }, () => serieDe(t)); if (deCardio(t)) l[i].descanso = 0; else l[i].descanso ||= descPred(); cambio(); });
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
  guia: ['Guía de inicio', ['1. En Entrenamiento, toca Empezar Rutina.', '2. Ajusta el peso y las repeticiones con − y +.', '3. Toca ✓ Serie hecha. El descanso empieza solo.', '4. Desliza una serie a la izquierda para borrarla.', '5. Al final toca Terminar.']],
  rutina: ['Ayuda de Rutina', ['Si el nombre empieza con el día, como «Lunes: Pecho», la app te la propone ese día.', 'Mantén presionada una rutina para cambiarla de lugar.', 'Con el botón de carpeta puedes agruparlas.']],
  dudas: ['Preguntas frecuentes', ['¿Necesito internet? Solo para ver los videos.', '¿Qué pasa si borro la app? Se borran tus datos. Guarda una copia en Exportar e importar datos.']],
  cuerpo: ['Gráfico corporal', ['En azul, los músculos que trabajaste en los últimos siete días. Entre más fuerte el azul, más series.']],
  acerca: ['Acerca de Fierro', ['Fierro 0.7, hecha para uso personal.', 'Letra Figtree, con licencia SIL Open Font.', 'Cuerpo muscular: react-native-body-highlighter, con licencia MIT.', 'Maniquí: Open Exercise Illustrations, de dominio público.', '<a class="az" href="https://repdb.co" target="_blank" rel="noopener">Exercise data by RepDB (repdb.co)</a>']],
};
const A = {
  pesoEj(d) { hojaPeso(d.id); },
  conteo(d) { pref(d.id).conteo = d.k; guardar(); pintar(); hojaPeso(d.id); },
  aceptar(d) { const e = db.activo.ejs[d.e], c = consejo(e); if (!c?.reps) return; for (const [s, n] of porHacer(e)) Object.assign(s, paraSerie(c, n)); db.activo.foco = +d.e; cambio(); },
  cambiarEj(d) { reemplazar(+d.e); },
  teclear(d) { const f = actual(); if (f) teclear(f.i, f.j, d.k); },
  paso(d) { const f = actual(); if (!f) return; const e = db.activo.ejs[f.i], [, , u, p] = campos(ej(e.ej).t).find(q => q[0] === d.k), v = valor(e, f.j, d.k);
    const n = Math.round(((v ?? 0) + d.n * (p ?? inc(e.ej)) * u) * 100) / 100; e.series[f.j][d.k] = Math.max(d.k === 'reps' ? 1 : 0, n); guardar(); pintar(); },
  hojaBtn(d) { const b = botones[d.i]; cerrarHoja(); b.f?.(); },
  tab(d) { ICONOS[d.v] ? ir(d.v) : abrir(d.v); }, continuar() { ir(db.activo.finP ? 'guardar' : 'activo'); },
  empezar(d) { if (db.activo) hoja('<h2>Ya tienes un entrenamiento en curso</h2>', [{ t: 'Continuar ese', c: 'p', f: () => ir('activo') }, { t: 'Cancelar' }]); else empezar(d.id); },
  verRutina(d) { abrir('rutina', d.id); }, editarR(d) { editar(db.rutinas.find(x => x.id === d.id)); },
  atajos() { menu('Entrenamiento', [{ i: 'cal', t: 'Calendario', f: () => abrir('calendario') }, { i: 'graf', t: 'Estadísticas', f: () => abrir('progreso') }]); },
  plegar() { db.ajustes.cerradas = !db.ajustes.cerradas; guardar(); pintar(); }, cerrarAviso() { db.ajustes.sinAviso = true; guardar(); pintar(); },
  verMarca(d) { tabE = 'r'; abrir('marca', d.id); }, tabE(d) { tabE = d.k; pintar(); scrollTo(0, 0); }, metE(d) { const x = $('.chips').scrollLeft; metE = d.k; pintar(); $('.chips').scrollLeft = x; },
  periodoE() { hoja('<h2>Periodo</h2>', Object.entries(PERE).map(([k, t]) => ({ t, c: +k === perE ? 'p' : '', f: () => { perE = +k; pintar(); } }))); },
  menuMarca(d) { menu('', opcEj(d.id)); },
  notaFija(d) { hoja(`<h2>Nota del ejercicio</h2><input id="nfij" class="camp" maxlength="200" placeholder="Por ejemplo: asiento en 4" value="${esc(db.prefs[d.id]?.nota)}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', `<button class="p" data-a="ponNota" data-id="${esc(d.id)}">Guardar</button>`); $('#nfij').focus(); },
  ponNota(d) { const v = $('#nfij').value.trim(); pref(d.id).nota = v; for (const e of db.activo?.ejs || []) if (e.ej === d.id) { e.nota = v; e.fija = true; } cerrarHoja(); guardar(); pintar(); },
  verDia(d) { const l = historial().filter(w => new Date(w.ini).toDateString() === new Date(+d.t).toDateString()); if (l.length === 1) A.verEntreno(l[0]); else menu(larga(+d.t), l.map(w => ({ i: 'pesa', t: esc(w.nombre), f: () => A.verEntreno(w) }))); },
  consejo(d) { const e = db.activo.ejs[d.e], c = consejo(e); if (!c) return; const ya = c.reps && yaPuesto(e, c);
    hoja(`<h2>Consejo</h2><p>${esc(c.txt)}</p>`, [...(c.dolor ? [{ t: 'Cambiar ejercicio', c: 'p', f: () => A.cambiarEj(d) }] : c.reps && !ya ? [{ t: 'Usar', c: 'p', f: () => A.aceptar(d) }] : []), { t: 'Cerrar' }]); },
  nota(d) { ($('#nl' + d.e) || $('#n' + d.e)).hidden = false; $('#n' + d.e).focus(); },
  config() { abrir('config'); }, atras() { const o = pila.pop(); if (!o || (o.v === 'activo' && !db.activo)) return ir(tabAct); muestra(o.v, o.a, o.y, -1); },
  masMetas() { masMetas = !masMetas; pintar(); },
  cambiaAj(d) { const a = db.ajustes, on = { silencio: a.silencio !== false, despierta: a.despierta !== false, teclado: a.teclado !== false, panel: !!a.panel, vivo: a.vivo !== false }[d.k]; a[d.k] = !on; guardar(); pintar(); },
  descPre() { hoja('<h2>Descanso predeterminado</h2><p>Se usa en los ejercicios que agregues.</p>', [0, 60, 90, 120, 180].map(q => ({ t: q ? minseg(q) : 'Off', c: q === descPred() ? 'p' : '', f: () => { db.ajustes.desc = q; guardar(); pintar(); } }))); },
  volver() { delete db.activo.finP; guardar(); ir('activo'); }, guardarEntreno() { const w = db.activo; if (!w.nombre.trim()) w.nombre = 'Entrenamiento'; const r = db.rutinas.find(x => x.id === w.rutinaId), t = r && diferencias(w, r); if (t) preguntaRutina(r, t); else finalizar(); },
  borraNom() { db.activo.nombre = ''; guardar(); pintar(); $('#nomW').focus(); },
  fechaW() { const d = new Date(db.activo.ini), v = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); hoja(`<h2>Fecha</h2><input id="fec" class="camp" type="datetime-local" value="${v}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', '<button class="p" data-a="ponFecha">Guardar</button>'); },
  ponFecha() { const t = new Date($('#fec').value).getTime(), w = db.activo; if (!t || t > Date.now()) return avisar('Elige una fecha que ya pasó'); w.finP += t - w.ini; w.ini = t; cerrarHoja(); guardar(); pintar(); },
  gymW() { hoja(`<h2>Gimnasio</h2><input id="gym" class="camp" maxlength="40" placeholder="Nombre de tu gimnasio" value="${esc(db.activo.gym || db.ajustes.gym)}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', '<button class="p" data-a="ponGym">Guardar</button>'); },
  ponGym() { db.activo.gym = db.ajustes.gym = $('#gym').value.trim(); cerrarHoja(); guardar(); pintar(); },
  ponFoto() { if (!db.activo.foto) return $('#imagen').click(); hoja('<h2>Foto</h2>', [{ t: 'Cambiar foto', f: () => $('#imagen').click() }, { t: 'Quitar foto', c: 'peligro', f: () => { fotos('delete', db.activo.id); db.activo.foto = false; guardar(); pintar(); } }, { t: 'Cerrar' }]); },
  metP(d) { metP = d.k; pintar(); }, metR(d) { metR = d.k; pintar(); },
  periodo() { hoja('<h2>Periodo</h2>', Object.entries(PERIODOS).map(([k, t]) => ({ t, c: +k === periodo ? 'p' : '', f: () => { periodo = +k; pintar(); } }))); },
  comentar(d) { const w = db.entrenos.find(x => x.id === d.id); hoja(`<h2>Nota</h2><input id="come" class="camp" maxlength="200" placeholder="Cómo te fue" value="${esc(w.nota)}">`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', `<button class="p" data-a="guardaCome" data-id="${esc(w.id)}">Guardar</button>`); },
  guardaCome(d) { db.entrenos.find(x => x.id === d.id).nota = $('#come').value.trim(); cerrarHoja(); guardar(); pintar(); },
  compRutina(d) { const r = db.rutinas.find(x => x.id === d.id); compartir(`${r.nombre}\n\n${r.ejs.map(e => `${e.series.length} series ${ej(e.ej).n}`).join('\n')}`); },
  compPerfil() { const h = historial(); compartir(`${db.perfil.usuario}: ${h.length} entrenamientos, ${miles(h.reduce((s, w) => s + volumen(w), 0))} kg en total`); },
  edPerfil() { const u = db.perfil, c = (k, n, m) => `<label class="s" for="p-${k}" style="display:block;margin:14px 0 6px">${n}</label><input id="p-${k}" class="camp" maxlength="${m}" value="${esc(u[k])}">`;
    hoja(`<h2>Editar perfil</h2>${c('usuario', 'Usuario', 24)}${c('nombre', 'Nombre', 40)}${c('bio', 'Biografía', 120)}`, [{ t: 'Cancelar' }]); $('.hj .bot').insertAdjacentHTML('afterbegin', '<button class="p" data-a="guardaPerfil">Guardar</button>'); },
  guardaPerfil() { for (const k of ['usuario', 'nombre', 'bio']) db.perfil[k] = $('#p-' + k).value.trim(); db.perfil.usuario ||= 'miperfil'; cerrarHoja(); guardar(); pintar(); },
  notif() { hoja(`<h2>Notificaciones</h2><p>El descanso suena mientras la app está abierta.</p>`, [{ t: 'Elegir sonidos', c: 'p', f: () => abrir('sonidos') }, { t: 'Cerrar' }]); },
  datos() { hoja(`<h2>Exportar e importar datos</h2><p>Tus datos viven solo en este teléfono. Si borras la app, se borran. Guarda una copia cada semana. Las fotos no van en la copia.</p><p class="s" style="margin-top:8px">${db.rutinas.length} rutinas · ${db.entrenos.length} entrenamientos guardados</p>`, [{ t: 'Guardar una copia', c: 'p', f: A.exportar }, { t: 'Cargar una copia', f: A.importar }, { t: 'Cerrar' }]); },
  info(d) { const [t, x] = INFO[d.k]; hoja(`<h2>${t}</h2>${x.map(q => `<p style="margin-top:8px">${q}</p>`).join('')}`, [{ t: 'Cerrar', c: 'p' }]); },
  menuRutina(d) { const i = db.rutinas.findIndex(x => x.id === d.id), r = db.rutinas[i];
    menu(esc(r.nombre), [{ i: 'subir', t: 'Compartir rutina', f: () => A.compRutina(d) }, ...(db.carpetas.length ? [{ i: 'carpeta', t: 'Mover a Carpeta', f: () => A.mueveCarp(d) }] : []), { i: 'copia', t: 'Duplicar Rutina', f: () => { db.rutinas.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(r)), id: nid(), nombre: r.nombre + ' (copia)' }); guardar(); pintar(); } }, { i: 'lapiz', t: 'Editar Rutina', f: () => editar(r) },
      { i: 'equis', t: 'Borrar Rutina', c: 'peligro', f: () => cuadro('¿Estás seguro de que quieres borrar esta rutina? Tu historial no se borra.', 'Borrar Rutina', () => { db.rutinas = db.rutinas.filter(x => x !== r); guardar(); if (vista === 'rutina') ir('entreno'); else pintar(); }) }]); },
  nuevaRutina() { editar(null); },
  cancelarEd() { if (JSON.stringify(borrador) === orig) return ir('entreno'); cuadro('¿Estás seguro de que quieres salir sin guardar los cambios?', 'Salir sin guardar', () => ir('entreno')); },
  guardarEd() { const r = borrador; r.nombre = r.nombre.trim(); if (!r.nombre) return avisar('Ponle un nombre a la rutina'); if (!r.ejs.length) return avisar('Agrega al menos un ejercicio');
    for (const e of r.ejs) { if (e.nota || db.prefs[e.ej]?.nota) pref(e.ej).nota = e.nota || ''; for (const q of e.series) if (q.min && q.max && q.min > q.max) [q.min, q.max] = [q.max, q.min]; }
    const i = db.rutinas.findIndex(x => x.id === r.id); if (i < 0) db.rutinas.push(r); else db.rutinas[i] = r; if (guardar()) { ir('entreno'); avisar('Rutina guardada'); } },
  agregar() { elegir(ids => { ids.forEach(meter); cambio(); scrollTo(0, document.body.scrollHeight); }, { varios: true }); },
  menuEj(d) { const i = +d.e, l = lista(), id = l[i].ej;
    menu('', [...(l.length > 1 ? [{ i: 'orden', t: 'Reordenar Ejercicios', f: () => A.ordenar() }] : []), { i: 'cambia', t: 'Reemplazar Ejercicio', f: () => reemplazar(i) },
      ...(l.length > 1 && vista !== 'corregir' ? [l[i].ss ? { i: 'enlace', t: 'Quitar de la Superserie', f: () => { delete l[i].ss; limpiaSS(l); cambio(); } } : { i: 'enlace', t: 'Agregar a Superserie', f: () => A.superserie(i) }] : []),
      ...(ej(id).t === 'cardio' || vista === 'corregir' ? [] : opcEj(id)), { i: 'equis', t: 'Eliminar Ejercicio', c: 'peligro', f: () => { l.splice(i, 1); limpiaSS(l); if (db.activo) db.activo.foco = 0; cambio(); } }]); },
  ordenar() { const l = lista(); hoja(`<h2>Reordenar Ejercicios</h2><div class="ord">${l.map((e, i) => `<div><span class="cir c40">${dibujo(ej(e.ej), 40)}</span><span>${esc(ej(e.ej).n)}</span><button data-a="mueveEj" data-e="${i}" data-n="-1" ${i ? '' : 'disabled'} aria-label="Subir ${esc(ej(e.ej).n)}">${ico('arr')}</button><button data-a="mueveEj" data-e="${i}" data-n="1" ${i < l.length - 1 ? '' : 'disabled'} aria-label="Bajar ${esc(ej(e.ej).n)}">${ico('aba')}</button></div>`).join('')}</div>`, [{ t: 'Listo', c: 'p' }]); },
  mueveEj(d) { const l = lista(), y = $('.hj').scrollTop; l.splice(+d.e + +d.n, 0, l.splice(+d.e, 1)[0]); if (db.activo) db.activo.foco = 0; cambio(); A.ordenar(); $('.hj').scrollTop = y; },
  tipo(d) { const e = lista()[d.e], q = e.series[d.s], p = t => () => { q.tipo = t; cambio(); };
    menu(`Serie ${+d.s + 1}`, [{ i: 'N', t: 'Normal', f: p('N') }, { i: 'C', t: 'Calentamiento', f: p('C') }, { i: 'F', t: 'Al fallo', f: p('F') }, { i: 'D', t: 'Serie descendente', f: p('D') }, ...(vista === 'editor' && e.series.length < 2 ? [] : [{ i: 'equis', t: 'Quitar serie', c: 'peligro', f: () => A.quitaSerie(d) }])]); },
  copiar(d) { const e = db.activo.ejs[d.e], s = e.series[d.s], p = previas(e.ej)[d.s]; if (!p) return; for (const k of KS) s[k] = p[k] ?? null; cambio(); },
  check(d) { const e = db.activo.ejs[d.e], s = e.series[d.s], t = ej(e.ej).t;
    db.activo.foco = +d.e; if (s.ok) { s.ok = false; return cambio(); }
    const g = sugerido(s, previas(e.ej)[d.s]); for (const [k] of campos(t)) s[k] = s[k] ?? g[k] ?? null;
    if (!vale(s, t)) return avisar({ cardio: 'Escribe los kilómetros o los minutos', tiempo: 'Escribe el tiempo', carga: 'Escribe los metros', escalon: 'Escribe los escalones o el tiempo', piso: 'Escribe los pisos o el tiempo' }[t] || 'Escribe las repeticiones');
    const ref = pesoRaro(e, s);
    if (ref) { guardar(); return hoja(`<h2>¿Es correcto?</h2><p>Anotaste <b>${bonito(s.kg)} kg</b> ${CONTEO[conteo(e.ej)]}. La vez pasada fueron <b>${bonito(ref)} kg</b>.</p>`, [{ t: `Sí, son ${bonito(s.kg)} kg`, c: 'p', f: () => { e.visto = s.kg; A.check(d); } }, { t: 'Corregir', f: () => { pintar(); teclear(+d.e, +d.s, 'kg'); } }]); }
    s.ok = true; let nuevoRec = false; if (db.ajustes.vivo !== false && s.tipo !== 'C' && !deCardio(t) && t !== 'ayuda') { const v = q => q[t === 'tiempo' ? 's' : t === 'corporal' ? 'reps' : 'kg'] || 0, h = db.entrenos.flatMap(w => w.ejs.filter(q => q.ej === e.ej && (!q.conteo || q.conteo === conteo(e.ej)))).flatMap(q => q.series).filter(q => q.ok && q.tipo !== 'C'), m = Math.max(0, ...h.map(v), ...db.activo.ejs.filter(q => q.ej === e.ej).flatMap(q => q.series).filter(q => q.ok && q !== s && q.tipo !== 'C').map(v)); if (h.length && v(s) > m) { nuevoRec = true; avisar(`¡Nuevo récord! ${txtMarca(v(s), t)}`); } }
    if (nuevoRec) suena([[784, 0, .15], [988, .14, .15], [1175, .28, .5]], 'sine', vol('R')); else suena([[1046, 0, .12]], 'sine', vol('S'));
    const falta = db.activo.ejs.some(x => x.series.some(y => !y.ok));
    const sig = sigueSS(+d.e); // en una superserie se pasa al otro ejercicio y se descansa al cerrar la vuelta
    if (sig.i != null) db.activo.foco = sig.i;
    if (!falta) db.descanso = null; else if (!sig.seguido) descansar(e.descanso, ej(e.ej).n); cambio(); enfocar(); },
  borraNomR() { borrador.nombre = ''; pintar(); $('#nomR').focus(); },
  modoReps(d) { const e = borrador.ejs[d.e], p = m => () => { e.modo = m; if (m === 'reps') for (const q of e.series) q.max = q.min; pintar(); }; menu('Repeticiones', [{ i: 'lista', t: 'Reps', f: p('reps') }, { i: 'orden', t: 'Rango de reps', f: p('rango') }]); },
  masSerie(d) { const e = lista()[d.e], u = e.series.at(-1); if (vista === 'editor') { e.series.push(u ? { ...u } : serieDe(ej(e.ej).t)); return cambio(); } if (vista === 'corregir') { e.series.push(u ? { ...u, tipo: 'N' } : serieNueva()); return cambio(); } e.series.push({ ...serieNueva(), meta: u ? { ...u.meta, kg: u.kg ?? u.meta?.kg, reps: u.reps ?? u.meta?.reps, m: u.m ?? u.meta?.m, s: u.s ?? u.meta?.s, p: u.p ?? u.meta?.p } : {} }); cambio(); },
  tiempo(d) { const e = lista()[d.e]; hoja('<h2>Descanso entre series</h2>', [0, 45, 60, 90, 120, 180].map(s => ({ t: s ? mmss(s) : 'Sin descanso', c: s === e.descanso ? 'p' : '', f: () => { e.descanso = s; cambio(); } }))); },
  mas(d) { if (!db.descanso) return; db.descanso.fin += d.n * 1000; db.descanso.total = Math.max(db.descanso.total, (db.descanso.fin - Date.now()) / 1000); guardar(); pintarDescanso(); },
  saltar() { db.descanso = null; guardar(); pintarDescanso(); },
  terminar() { const w = db.activo, h = hechas(w), f = w.ejs.reduce((s, e) => s + e.series.length, 0) - h; if (!h) return avisar('Marca al menos una serie con ✓');
    if (f) hoja(`<h2>¿Terminar el entrenamiento?</h2><p>Quedan ${f} series sin marcar. No se guardarán.</p>`, [{ t: 'Terminar', c: 'p', f: aGuardar }, { t: 'Seguir entrenando' }]); else aGuardar(); },
  descartar() { cuadro('¿Estás seguro de que quieres descartar este entrenamiento?', 'Descartar Entreno', () => { if (db.activo.foto) fotos('delete', db.activo.id); db.activo = null; db.descanso = null; guardar(); ir('entreno'); }); },
  probar() { if (!vol('T')) return avisar('El sonido está apagado'); despertarAudio(); setTimeout(pitar, 150); },
  importar() { $('#archivo').click(); },
  async exportar() {
    const n = new Date(), nom = `fierro-copia-${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}.json`;
    const f = new File([JSON.stringify(db)], nom, { type: 'application/json' });
    if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  },
};
document.addEventListener('click', ev => {
  if (Date.now() - finArr < 350) return; // acaba de mover una rutina o de deslizar
  if (ev.target.id === 'hoja') return cerrarHoja();
  const b = ev.target.closest('[data-a]'); if (!b) return;
  despertarAudio(); A[b.dataset.a]?.(b.dataset, b);
});
// «1:30» o minutos; en ejercicios de solo tiempo, 45 son segundos y 130 es 1:30.
const aSeg = (v, corto) => { if (corto && !String(v).includes(':')) { const n = Math.round(num(v) || 0); return Math.floor(n / 100) * 60 + n % 100; }  const [a, b] = String(v).split(':'); return Math.round((num(a) || 0) * 60 + (b ? num(b) || 0 : 0)); };
document.addEventListener('input', ev => {
  const t = ev.target, d = t.dataset;
  if (d.c === 'busca') { sel.q = t.value; listar(); }
  else if (d.c === 'nota') { const e = lista()[d.e]; if (vista !== 'editor') e.fija = esFija(e); e.nota = t.value; if (vista === 'activo') { if (e.fija) pref(e.ej).nota = t.value; guardar(); } }
  else if (d.c === 'serie') { const e = lista()[d.e]; e.series[d.s][d.k] = leeC(d.k, t.value, ej(e.ej).t); if (vista === 'activo') { db.activo.foco = +d.e; guardar(); panel(); } }
  else if (d.c === 'inc') { const n = num(t.value); if (n) { pref(d.id).inc = n; guardar(); } }
  else if (d.c === 'nombre') { borrador.nombre = t.value; $('.top .pild').classList.toggle('no', !t.value.trim() || !borrador.ejs.length); }
  else if (d.c === 'nomC') corr.nombre = t.value; else if (d.c === 'notaC') corr.nota = t.value;
  else if (d.c === 'nomW') { db.activo.nombre = t.value; guardar(); } else if (d.c === 'notaW') { db.activo.nota = t.value; guardar(); }
  else if (d.c === 'ed') { const q = borrador.ejs[d.e].series[d.s], n = num(t.value); if (['kg', 'm', 's', 'p'].includes(d.k)) q[d.k] = leeC(d.k, t.value, ej(borrador.ejs[d.e].ej).t); else if (d.k === 'reps') { q.min = q.max = n && Math.round(n); q.reps = null; } else { q[d.k] = n && Math.round(n); q.reps = null; } }
});
document.addEventListener('focusout', e => { const d = e.target.dataset; if (d?.k === 's' && (d.c === 'serie' || d.c === 'ed') && e.target.value) { const l = vista === 'editor' ? borrador?.ejs : vista === 'corregir' ? corr?.ejs : db.activo?.ejs, q = l?.[d.e]?.series[d.s]; if (q?.s != null) e.target.value = mmss(q.s); } if (d?.c === 'nota') setTimeout(() => { const c = $('#c' + d.e), x = db.activo?.ejs[d.e]; if (c && x) c.outerHTML = chipConsejo(x, +d.e); }, 350); });
addEventListener('scroll', () => { if (vista === 'activo') document.body.classList.toggle('bajo', scrollY > 79); }, { passive: true });
$('#imagen').addEventListener('change', async ev => { const f = ev.target.files[0]; ev.target.value = ''; const w = db.activo; if (!f || !w) return;
  const q = $('.mas0'); if (q) q.textContent = 'Guardando foto…';
  try { const b = await createImageBitmap(f), k = Math.min(1, 1080 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); if (!await fotos('put', w.id, c.toDataURL('image/jpeg', .8))) throw 0;
    // Mientras se guardaba, el entrenamiento pudo terminarse o descartarse.
    if (db.activo !== w && !db.entrenos.includes(w)) return fotos('delete', w.id);
    w.foto = true; guardar(); } catch { avisar('No se pudo agregar la foto'); }
  if (['guardar', 'inicio', 'perfil', 'hecho', 'detalle'].includes(vista)) pintar(); });
document.addEventListener('focusin', e => { if (e.target.dataset?.c === 'serie' || e.target.dataset?.c === 'ed' || e.target.dataset?.c === 'inc') setTimeout(() => { if (document.activeElement === e.target) e.target.select(); }); });
/* ---------- Teclado de números ---------- */
const TEC = '[data-c=serie],[data-c=ed]';
function teclado(el) {
  const t = $('#tec'), si = !!el && db.ajustes.teclado !== false; document.body.classList.toggle('tecla', si); t.hidden = !si; if (!si) return;
  const k = el.dataset.k, p = k === 's' ? ':' : k === 'kg' || (k === 'm' && ej(lista()[el.dataset.e].ej).t === 'cardio') ? '.' : '';
  t.innerHTML = ['1', '2', '3', 'cierra', '4', '5', '6', '+', '7', '8', '9', '-', p, '0', 'borra', 'sigue'].map(c => c ? `<button tabindex="-1" data-t="${c}" class="${{ cierra: 'g', '+': 'g', '-': 'g', sigue: 'p', borra: 'n', '.': 'n', ':': 'n' }[c] || ''}" aria-label="${{ cierra: 'Esconder teclado', '+': 'Más', '-': 'Menos', sigue: 'Siguiente', borra: 'Borrar' }[c] || c}">${{ cierra: ico('teclado', 26), '+': ico('mas', 26), '-': ico('menos', 26), sigue: ico('sigue', 26), borra: ico('borra', 26) }[c] || c}</button>` : '<span></span>').join('');
  const r = el.getBoundingClientRect(), a = t.getBoundingClientRect().top, b = $('.top').getBoundingClientRect().bottom; if (r.bottom > a - 60 || r.top < b + 8) scrollBy({ top: r.top - (a + b) / 2, behavior: 'instant' });
}
$('#tec').addEventListener('pointerdown', ev => { ev.preventDefault(); const b = ev.target.closest('[data-t]'), el = document.activeElement; if (!b || !el.matches?.(TEC)) return;
  const c = b.dataset.t, k = el.dataset.k; if (c === 'cierra') return el.blur();
  if (c === 'sigue') { const l = [...document.querySelectorAll(TEC)], n = l[l.indexOf(el) + 1]; return n ? n.focus({ preventScroll: true }) : el.blur(); }
  let a = el.selectionStart, z = el.selectionEnd, v = el.value;
  if (c === '+' || c === '-') { const id = lista()[el.dataset.e].ej, t = ej(id).t, paso = k === 'kg' ? inc(id) : campos(t).find(q => q[0] === k)?.[3] ?? 1, act = k === 's' ? aSeg(v || el.placeholder, t === 'tiempo') / 60 : num(v || el.placeholder.split('-')[0]) ?? 0, n = Math.max(0, act + (c === '+' ? paso : -paso)); v = k === 's' ? mmss(n * 60) : bonito(n); a = v.length; }
  else if (c === 'borra') { if (a === z) a = Math.max(0, a - 1); v = v.slice(0, a) + v.slice(z); }
  else { if ((c === '.' || c === ':') && (v.slice(0, a) + v.slice(z)).includes(c)) return; v = v.slice(0, a) + c + v.slice(z); a++; if (v.length > 6) return; }
  el.value = v; el.setSelectionRange(a, a); el.dispatchEvent(new Event('input', { bubbles: true })); });
document.addEventListener('focusin', ev => { if (ev.target.matches?.(TEC)) teclado(ev.target); });
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement?.matches?.(TEC)) teclado(null); }, 60));
/* ---------- Mantener presionada una rutina para moverla ---------- */
let arr = null, finArr = 0;
const soltar = () => { if (!arr) return; clearTimeout(arr.t); const { el, va } = arr; arr = null; if (!va) return; el.classList.remove('mueve'); el.style.transform = '';
  const ids = [...el.parentElement.querySelectorAll('.ruti')].map(x => x.dataset.id), cola = ids.map(id => db.rutinas.find(r => r.id === id)); db.rutinas = db.rutinas.map(r => ids.includes(r.id) ? cola.shift() : r); guardar(); finArr = Date.now(); };
document.addEventListener('pointerdown', ev => { const el = ev.target.closest('.rutis .ruti'); if (!el || db.rutinas.length < 2) return;
  arr = { el, x: ev.clientX, y: ev.clientY, va: false }; arr.t = setTimeout(() => { if (arr) { arr.va = true; el.classList.add('mueve'); } }, 450); });
document.addEventListener('pointermove', ev => { if (!arr) return; let d = ev.clientY - arr.y; if (!arr.va) { if (Math.hypot(ev.clientX - arr.x, d) > 10) { clearTimeout(arr.t); arr = null; } return; }
  const { el } = arr, h = el.offsetHeight + 16, a = el.previousElementSibling, b = el.nextElementSibling;
  if (d < -h / 2 && a) { a.before(el); arr.y -= h; d += h; } else if (d > h / 2 && b) { b.after(el); arr.y += h; d -= h; } el.style.transform = `translateY(${d}px)`; });
document.addEventListener('pointerup', soltar); document.addEventListener('pointercancel', soltar);
document.addEventListener('touchmove', ev => { if (arr?.va) ev.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', ev => { if (ev.target.closest('.rutis')) ev.preventDefault(); });
$('#archivo').addEventListener('change', async ev => {
  const f = ev.target.files[0]; ev.target.value = ''; if (!f) return;
  let o = null; try { o = valida(JSON.parse(await f.text())); } catch {}
  if (!o) return avisar('Ese archivo no es una copia de Fierro');
  const pon = () => { const v = db; db = o; if (guardar()) { ir(db.activo ? 'activo' : 'inicio'); avisar(`Listo: ${o.rutinas.length} rutinas y ${o.entrenos.length} entrenamientos`); } else db = v; };
  if (db.rutinas.length || db.entrenos.length || db.activo) hoja(`<h2>¿Reemplazar lo que hay en la app?</h2><p>La copia trae ${o.rutinas.length} rutinas y ${o.entrenos.length} entrenamientos. Lo que tienes ahora se borra.</p>`, [{ t: 'Reemplazar', c: 'peligro', f: pon }, { t: 'Cancelar', c: 'p' }]); else pon();
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { pantalla(); pintarDescanso(); } });
