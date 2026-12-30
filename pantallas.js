'use strict';
/* Pantallas y gestos de la versión 0.5. Se carga después de app.js. */

/* ---------- Entreno minimizado ---------- */
function pintarMini() {
  const m = $('#mini'), w = db.activo, si = !!w && !$('#tabs').hidden; document.body.classList.toggle('conmini', si);
  if (!si) { m.hidden = true; m.dataset.k = ''; return; }
  const f = actual(), d = db.descanso, q = d ? (d.fin - Date.now()) / 1000 : 0, sig = f ? ej(w.ejs[f.i].ej).n : w.ejs.length ? 'Todo listo para terminar' : 'Sin ejercicios todavía';
  if (m.dataset.k !== w.id) { m.dataset.k = w.id; m.innerHTML = `<button data-a="continuar" aria-label="Volver al entrenamiento">${ico('sube', 26)}</button><button class="mt0" data-a="continuar"><b><i></i><span></span> <time></time></b><em></em></button><button class="peligro" data-a="descartar" aria-label="Descartar entrenamiento">${ico('bote', 24)}</button>`; }
  const pon = (s, t) => { const e = m.querySelector(s); if (e.textContent !== t) e.textContent = t; };
  pon('b span', d ? (q > 0 ? 'Descanso' : '¡Siguiente serie!') : 'Entreno'); pon('time', d ? (q > 0 ? mmss(Math.ceil(q)).padStart(5, '0') : '') : corre(Date.now() - w.ini)); pon('em', sig);
  m.hidden = false;
}

/* ---------- Reloj: temporizador y cronómetro ---------- */
var relojA = null; let segR = 60;
function hojaReloj(tab = relojA || 'T') {
  const c = 2 * Math.PI * 92;
  hoja(`<div class="rj"><u></u><div class="rjt"><h2>Reloj</h2><button class="red" data-a="sonidosR" aria-label="Sonidos">${ico('perillas')}</button></div><div class="seg">${[['T', 'Temporizador'], ['C', 'Cronómetro']].map(([k, t]) => `<button data-a="tabR" data-k="${k}" class="${k === tab ? 'on' : ''}" aria-pressed="${k === tab}">${t}</button>`).join('')}</div>
    <div class="esf">${tab === 'T' ? `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92"/><circle id="aro" cx="100" cy="100" r="92" stroke-dasharray="${c}" transform="rotate(-90 100 100)"/></svg>` : ''}<b id="cifR"></b>${tab === 'T' ? '<button class="liga m1" data-a="masR" data-n="-15">-15s</button><button class="liga m2" data-a="masR" data-n="15">+15s</button>' : ''}</div><div id="botR"></div></div>`);
  $('.hj').classList.add('hm', 'hr0'); relojA = tab; pintarReloj();
}
function pintarReloj() {
  if (!relojA || !$('#cifR')) return;
  const d = db.descanso, c = db.activo?.crono; let t, b;
  if (relojA === 'T') {
    const q = d ? Math.max(0, (d.fin - Date.now()) / 1000) : segR, k = 2 * Math.PI * 92; t = mmss(Math.ceil(q)).padStart(5, '0'); $('#aro').style.strokeDashoffset = d ? k * (1 - Math.min(1, q / d.total)) : 0;
    b = d ? '<button class="w" data-a="paraR">Detener</button>' : '<button class="p w" data-a="iniciaR">Empezar</button>';
  } else {
    const s = Math.floor(((c?.ac || 0) + (c?.ini ? Date.now() - c.ini : 0)) / 1000); t = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, '0')).join(':');
    b = c?.ini ? '<button class="w" data-a="pausaC">Pausar</button>' : `<button class="p w" data-a="iniciaR">${c?.ac ? 'Continuar' : 'Empezar'}</button>${c?.ac ? '<button class="w" data-a="ceroC">Poner en cero</button>' : ''}`;
  }
  const n = $('#cifR'); if (n.textContent !== t) n.textContent = t; const z = $('#botR'); if (z.dataset.b !== b) { z.dataset.b = b; z.innerHTML = b; }
}

/* ---------- Superseries ---------- */
const COLSS = ['#3d8bf8', '#c061f0', '#f0903c', '#3fbf7f', '#f05c7c'];
const gruposSS = l => [...new Set(l.map(e => e.ss).filter(Boolean))];
const etSS = (e, l) => { if (!e.ss) return ''; const i = gruposSS(l).indexOf(e.ss); return `<p class="ssl" style="--k:${COLSS[i % COLSS.length]}">Superserie ${String.fromCharCode(65 + i)}</p>`; };
function limpiaSS(l) { for (const g of gruposSS(l)) if (l.filter(e => e.ss === g).length < 2) for (const e of l) if (e.ss === g) delete e.ss; }
// Después de una serie: ¿sigue otro ejercicio de la misma vuelta?
function sigueSS(i) {
  const l = db.activo.ejs, g = l[i].ss, h = e => e.series.filter(s => s.ok).length, libre = e => e.series.some(s => !s.ok); if (!g) return { i: null, seguido: false };
  for (let k = 1; k < l.length; k++) { const j = (i + k) % l.length; if (l[j].ss === g && libre(l[j]) && h(l[j]) < h(l[i])) return { i: j, seguido: true }; }
  const j = l.findIndex(e => e.ss === g && libre(e)); return { i: j < 0 ? null : j, seguido: false };
}

/* ---------- Rutinas: carpetas y cambios ---------- */
const grupoRut = (id, n, cer, l) => `<div class="mis0"><button class="mis" data-a="plegar" data-id="${esc(id)}" aria-expanded="${!cer}"><i class="${cer ? 'cer' : ''}"></i>${esc(n)} (${l.length})</button>${id ? `<button class="pts" data-a="menuCarp" data-id="${esc(id)}" aria-label="Opciones de la carpeta ${esc(n)}">${ico('puntos')}</button>` : ''}</div>
  <div class="rutis" ${id ? '' : 'id="rutinas"'}>${cer ? '' : l.map(r => `<div class="ruti" data-id="${esc(r.id)}"><button class="ver" data-a="verRutina" data-id="${esc(r.id)}"><h3>${esc(r.nombre)}</h3><p class="dos">${esc(resumenRut(r))}</p></button><button class="pts" data-a="menuRutina" data-id="${esc(r.id)}" aria-label="Opciones de ${esc(r.nombre)}">${ico('puntos')}</button><button class="p w" data-a="empezar" data-id="${esc(r.id)}">Empezar Rutina</button></div>`).join('') || (id ? '<p class="fe" style="margin:0 0 18px">Carpeta vacía. En los tres puntos de una rutina toca «Mover a Carpeta».</p>' : '')}</div>`;
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
// Qué cambió entre lo que entrenaste y la rutina. Devuelve la frase, o vacío si es igual.
function diferencias(w, r) {
  const cta = l => { const m = new Map(); for (const e of l) { const q = m.get(e.ej) || { n: 0, s: 0 }; q.n++; q.s += e.series.length; m.set(e.ej, q); } return m; }, a = cta(r.ejs), b = cta(w.ejs);
  let ma = 0, me = 0, sa = 0, sq = 0, pe = 0;
  for (const id of new Set([...a.keys(), ...b.keys()])) { const x = a.get(id), y = b.get(id), dn = (y?.n || 0) - (x?.n || 0); if (dn > 0) ma += dn; else me -= dn; if (x && y && !dn) { if (y.s > x.s) sa += y.s - x.s; else sq += x.s - y.s; } }
  for (const e of r.ejs) { const h = w.ejs.find(q => q.ej === e.ej); if (h && h.series.some((q, i) => q.ok && q.tipo !== 'C' && q.kg != null && e.series[i] && q.kg !== (e.series[i].kg ?? null))) pe++; }
  const f = []; if (ma) f.push(`agregaste ${plural(ma, 'ejercicio', 'ejercicios')}`); if (me) f.push(`quitaste ${plural(me, 'ejercicio', 'ejercicios')}`); if (sa) f.push(`agregaste ${plural(sa, 'serie', 'series')}`); if (sq) f.push(`quitaste ${plural(sq, 'serie', 'series')}`);
  if (!ma && !me && r.ejs.map(e => e.ej).join() !== w.ejs.map(e => e.ej).join()) f.push('cambiaste el orden'); if (pe) f.push(`cambiaste el peso en ${plural(pe, 'ejercicio', 'ejercicios')}`);
  if (!f.length) return ''; const t = f.length > 1 ? f.slice(0, -1).join(', ') + ' y ' + f.at(-1) : f[0]; return t[0].toUpperCase() + t.slice(1) + '.';
}
// Convierte un entrenamiento en rutina. Con r, conserva sus rangos y su forma de anotar.
function aRutina(w, r) {
  const usados = new Set();
  return w.ejs.map(e => {
    const t = ej(e.ej).t, k = r ? r.ejs.findIndex((q, i) => q.ej === e.ej && !usados.has(i)) : -1, v = k < 0 ? {} : r.ejs[k]; usados.add(k); const { ss, ...resto } = v;
    const series = e.series.map(s => { const m = s.meta || {}, q = { tipo: s.tipo || 'N' }; for (const [c] of campos(t)) if (c !== 'reps') { const n = s.ok ? s[c] ?? m[c] : m[c] ?? s[c]; if (n != null) q[c] = n; }
      if (conReps(t)) { const lo = m.min ?? m.reps ?? s.reps; q.min = lo ?? 10; q.max = m.max ?? lo ?? 12; } return q; });
    return { ...resto, ej: e.ej, descanso: e.descanso ?? descDe(t), nota: db.prefs[e.ej]?.nota ?? v.nota ?? '', ...(e.ss ? { ss: e.ss } : {}), series };
  });
}
function preguntaRutina(r, t) {
  hoja(`<div class="preg">${ico('lista', 56)}<h2>Actualizar «${esc(r.nombre)}»</h2><p>${t}</p></div>`, [{ t: 'Actualizar Rutina', c: 'p', f: () => finalizar(true) }, { t: 'Mantener Rutina Original', f: () => finalizar() }]); $('.hj').classList.add('hm'); $('.hj').insertAdjacentHTML('afterbegin', '<u></u>');
}

/* ---------- Elegir ejercicio ---------- */
let sel = null, selV = null;
const FILAS = 60;
const nuevoSel = o => ({ q: '', eq: '', mu: '', max: FILAS, l: [], ...o });
const buscador = () => `<div class="bus">${ico('lupa')}<input id="busca" type="search" data-c="busca" placeholder="Buscar ejercicio" aria-label="Buscar ejercicio" autocomplete="off" value="${esc(sel.q)}"></div>
    <div class="par fil"><button data-a="filtro" data-k="eq">Todo el Equipamiento</button><button data-a="filtro" data-k="mu">Todos los Músculos</button></div><div class="lis" id="lista"></div>`;
function elegir(cb, o = {}) {
  sel = nuevoSel({ cb, ...o });
  hoja(`<div class="eleg"><header class="top"><button class="cap tx" data-a="cerrarSel">Cancelar</button><h1 class="cen">Agregar Ejercicio</h1><button class="cap tx" data-a="crearEj">Crear</button></header>${buscador()}<button class="p w agn" id="agn" data-a="agregaN" hidden></button></div>`); $('.hj').classList.add('llena'); listar();
}
const plano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Texto de búsqueda ya sin acentos, guardado para que escribir vaya rápido.
const BUSCA = new Map(), textoB = e => { const k = e.id + e.n; if (!BUSCA.has(k)) BUSCA.set(k, plano(`${e.n} ${musculos(e).join(' ')} ${equipo(e)} ${/gemelos/i.test(e.n) ? 'pantorrilla' : ''} ${/lagartija/i.test(e.n) ? 'flexiones' : ''} ${/cable|polea/i.test(e.n) ? 'cable polea' : ''}`)); return BUSCA.get(k); };
const cumple = (e, q = sel) => (!q.eq || equipo(e) === q.eq) && (!q.mu || musculos(e)[0] === q.mu) && plano(q.q).split(/\s+/).filter(Boolean).every(p => textoB(e).includes(p));
let ordenados = null;
const todosEj = () => { if (!ordenados || ordenados.n !== db.ejercicios.length || ordenados.d !== db) { const c = new Intl.Collator('es'); ordenados = { n: db.ejercicios.length, d: db, l: [...CATALOGO, ...db.ejercicios].sort((a, b) => c.compare(a.n, b.n)) }; } return ordenados.l; };
function filaEj(e) { const on = sel.l.includes(e.id); return `<div class="lf ${on ? 'el1' : ''}"><button data-a="elige" data-id="${esc(e.id)}" ${sel.varios ? `aria-pressed="${on}"` : ''}><span class="cir0"><span class="cir c56">${dibujo(e, 56)}</span><i class="pal">${ico('ok', 14)}</i></span><span>${esc(e.n)}<span class="s">${musculos(e)[0]}</span></span></button>${sel.ver ? '' : `<button class="ii" data-a="infoEj" data-id="${esc(e.id)}" aria-label="Información de ${esc(e.n)}"><i>i</i></button>`}</div>`; }
function listar() {
  const l = todosEj().filter(e => cumple(e)), ids = new Set(l.map(e => e.id)), q = sel.q.trim(), rec = sel.ver ? [] : [...new Set(historial().flatMap(w => w.ejs.map(e => e.ej)))].filter(id => ids.has(id)).slice(0, 30).map(ej), sr = new Set(rec.map(e => e.id)); sel.resto = l.filter(e => !sr.has(e.id));
  $('#lista').innerHTML = (rec.length ? `<h2>Ejercicios Recientes</h2>${rec.map(filaEj).join('')}` : '') + (sel.resto.length ? `<h2>Todos los Ejercicios</h2><div id="resto">${sel.resto.slice(0, sel.max).map(filaEj).join('')}</div>` : '') + (l.length ? '' : '<p class="fe" style="padding:24px 16px 8px">No hay ejercicios así.</p>') + (!q ? '' : `<button class="nuevo" data-a="crearEj">Crear «${esc(q)}»</button>`);
  for (const [k, t] of [['eq', 'Todo el Equipamiento'], ['mu', 'Todos los Músculos']]) { const b = $(`.fil [data-k=${k}]`); b.textContent = sel[k] || t; b.classList.toggle('on', !!sel[k]); }
}
// La lista crece al llegar abajo, para que no se trabe con 451 dibujos.
function creceLista() { const r = $('#resto'); if (!sel || !r || sel.max >= sel.resto.length || r.getBoundingClientRect().bottom > innerHeight * 2.5) return; r.insertAdjacentHTML('beforeend', sel.resto.slice(sel.max, sel.max + FILAS).map(filaEj).join('')); sel.max += FILAS; }
document.addEventListener('scroll', creceLista, { passive: true, capture: true });
const alFrente = h => { $('.hf')?.remove(); document.body.insertAdjacentHTML('beforeend', h); };
function hojaFiltro(k) {
  const n = todosEj().filter(e => cumple(e)).length, cas = l => `<div class="par">${l.map(v => `<button class="cas ${sel[k] === v ? 'on' : ''}" data-a="ponFiltro" data-k="${k}" data-v="${v}" aria-pressed="${sel[k] === v}"><span class="cir c48">${k === 'eq' ? dibAparato(v) : dibMusculo(v)}</span><span>${v}</span></button>`).join('')}</div>`;
  const y = $('.hfc')?.scrollTop || 0;
  alFrente(`<div class="hf"><button class="fondo" data-a="cierraFiltro" aria-label="Cerrar filtros"></button><div class="hfh"><u></u><h2>${k === 'eq' ? 'Equipamiento' : 'Grupo Muscular'}</h2><div class="hfc">${k === 'eq' ? cas(EQUIPO) : Object.entries(MUSCULOS).map(([t, l]) => `<h4>${t}</h4>${cas(l)}`).join('')}</div><div class="par hfp"><button data-a="limpiaFiltro" data-k="${k}">Eliminar filtros</button><button class="p" data-a="cierraFiltro">Mostrar ${plural(n, 'resultado', 'resultados')}</button></div></div></div>`);
  $('.hfc').scrollTop = y;
}

/* ---------- Gráficas ---------- */
let metP2 = 'n', tabE = 'r', metE = '', perE = 52, serieAb = true, hechoRec = [], corr = null;
const PERE = { 12: 'Últimos 3 meses', 26: 'Últimos 6 meses', 52: 'Año' };
const COLM = { Abdominales: '#f0c93c', Abductores: '#2fb8a8', Aductores: '#e57fb8', Antebrazos: '#8fb04a', 'Bíceps': '#8b46f0', Cardio: '#f0643c', 'Cuádriceps': '#1f7af0', Cuello: '#9a8f82', 'Cuerpo Entero': '#c7ccd3', Dorsales: '#20c0f0', 'Espalda Baja': '#b5773a', 'Espalda Superior': '#3fbf7f', 'Glúteos': '#f04f9a', Hombros: '#f0903c', Isquiotibiales: '#5cd65c', Otro: '#7d838b', Pantorrillas: '#d65cd6', Pecho: '#f05050', Trapecio: '#a6a0ff', 'Tríceps': '#ffd27a' };
const TODOSM = Object.values(MUSCULOS).flat().sort((a, b) => a.localeCompare(b, 'es'));
const cambioT = (d, f) => `<em class="${d > 0 ? 'sube' : ''}">${d > 0 ? '↑' : d < 0 ? '↓' : '→'} ${f(Math.abs(d))}</em>`;
const kilos = v => (v >= 1e4 ? bonito(Math.round(v / 100) / 10) + 'k' : miles(v)) + ' kg';
const resumen = l => ({ n: l.length, t: l.reduce((q, w) => q + w.fin - w.ini, 0), v: l.reduce((q, w) => q + volumen(w), 0), s: l.reduce((q, w) => q + hechas(w), 0) });
const cuadros = (a, b) => `<div class="par cua">${[['Entrenamientos', 'n', String], ['Duración', 't', dura], ['Volumen', 'v', kilos], ['Series', 's', String]].map(([t, k, f]) => `<div><p>${t}</p><b>${f(a[k])}</b>${cambioT(a[k] - b[k], f)}</div>`).join('')}</div>`;
const entre = (a, b) => db.entrenos.filter(w => w.ini >= a && w.ini < b);
const PERS = { 30: 'Últimos 30 días', 90: 'Últimos 3 meses', 180: 'Últimos 6 meses', 365: 'Último año' };
let perS = 30, agrS = 's', marcados = null, semS = null, semC = 0, mesI = 0;
const btnSel = (a, t) => `<button class="sel0" data-a="${a}">${t}${ico('abajo', 20)}</button>`;
const dibRadar = (a, b) => {
  const E = ['Pecho', 'Core', 'Hombros', 'Brazos', 'Piernas', 'Espalda'], R = 92, C = [195, 118], pt = (i, r) => { const g = (-60 + i * 60) * Math.PI / 180; return [C[0] + r * Math.cos(g), C[1] + r * Math.sin(g)].map(n => n.toFixed(1)).join(','); };
  const suma = m => E.map(g => Object.entries(m).reduce((s, [k, v]) => s + (GRANDE[k] === g ? v : 0), 0)), va = suma(a), vb = suma(b), mx = Math.max(1, ...va, ...vb), pol = (v, c) => v.some(Boolean) ? `<polygon class="${c}" points="${v.map((q, i) => pt(i, 8 + (R - 8) * q / mx)).join(' ')}"/>` : '';
  const tx = [[254, 22, 'start'], [303, 122, 'start'], [246, 224, 'start'], [144, 224, 'end'], [87, 122, 'end'], [144, 22, 'end']];
  return `<svg class="gr radar" viewBox="0 0 390 236" role="img" aria-label="Series por grupo: ${E.map((g, i) => `${g} ${bonito(va[i])}, antes ${bonito(vb[i])}`).join('; ')}">${[1, .83, .67, .5, .33, .17].map(k => `<polygon points="${E.map((_, i) => pt(i, R * k)).join(' ')}"/>`).join('')}${E.map((_, i) => `<path d="M${C.join(' ')}L${pt(i, R).replace(',', ' ')}"/>`).join('')}${pol(vb, 'an0')}${pol(va, 'ac0')}${E.map((g, i) => `<text x="${tx[i][0]}" y="${tx[i][1]}" text-anchor="${tx[i][2]}">${g}</text>`).join('')}</svg><p class="ley"><i></i>Actual<i class="g"></i>Anterior</p>`;
};
// Semanas o meses que caben en el periodo elegido.
function cortes() {
  const r = [], ini = Date.now() - perS * 864e5; if (agrS === 's') for (let k = 0; ; k--) { const a = semIni(Date.now(), k); r.unshift([a, semIni(Date.now(), k + 1)]); if (a <= ini) break; } else { const h = new Date(); for (let k = 0; ; k++) { const a = new Date(h.getFullYear(), h.getMonth() - k, 1), b = new Date(h.getFullYear(), h.getMonth() - k + 1, 1); r.unshift([+a, +b]); if (+a <= ini) break; } }
  return r;
}
const rangoT = (a, b) => `${dm(a)} - ${dm(b - 36e5)}`;
function lineasMus(cs, datos, on, sel0) {
  const mx = Math.max(3, ...on.flatMap(m => datos.map(d => d[m] || 0))), paso = Math.max(1, Math.ceil(mx / 5)), top = Math.ceil(mx / paso) * paso, X = i => cs.length < 2 ? 210 : 34 + i * 340 / (cs.length - 1), Y = v => 190 - v / top * 176, c = Math.max(1, Math.ceil(cs.length / 5)); let g = '';
  for (let v = 0; v <= top; v += paso) g += `<path d="M34 ${Y(v)}H374" stroke-dasharray="4 4"/><text x="26" y="${Y(v) + 3.5}" text-anchor="end">${v}</text>`;
  return `<svg class="gr lm" data-n="${cs.length}" viewBox="0 0 390 214" role="img" aria-label="Series por ${agrS === 's' ? 'semana' : 'mes'}: ${on.map(m => `${m} ${datos.map(d => bonito(d[m] || 0)).join(', ')}`).join('; ')}">${g}<path d="M${X(sel0)} 4V190" class="cur0"/>${on.map(m => `<polyline style="stroke:${COLM[m]}" points="${datos.map((d, i) => X(i) + ',' + Y(d[m] || 0)).join(' ')}"/>${datos.map((d, i) => `<circle style="fill:${COLM[m]}" cx="${X(i)}" cy="${Y(d[m] || 0)}" r="3"/>`).join('')}`).join('')}${cs.map(([a], i) => (cs.length - 1 - i) % c ? '' : `<text x="${X(i)}" y="208" text-anchor="${i === cs.length - 1 && i ? 'end' : i ? 'middle' : 'start'}">${agrS === 's' ? dm(a) : mes(a)}</text>`).join('')}</svg>`;
}

/* ---------- Récords de un ejercicio ---------- */
const suma = (l, f) => l.reduce((a, q) => a + (f(q) || 0), 0), mejor = (l, f) => Math.max(0, ...l.map(q => f(q) || 0));
const volS = q => (q.kg || 0) * (q.reps || 0), rmS = q => q.reps ? (q.kg || 0) * (q.reps > 1 ? 1 + q.reps / 30 : 1) : 0, enKg = v => bonito(v) + ' kg', enReps = v => bonito(v) + ' reps';
const ritmo = l => { const r = l.filter(q => q.m && q.s).map(q => q.s / (q.m / 1000)); return r.length ? Math.min(...r) : 0; };
// clave: [nombre en la gráfica, valor de una sesión, cómo se escribe, nombre en récords, explicación, menos es mejor]
const METE = {
  peso: { kg: ['Mayor Peso', l => mejor(l, q => q.kg), enKg, 'Mayor Peso', 'El peso más alto que has usado.'], rm: ['1RM (peso máximo)', l => mejor(l, rmS), enKg, 'Mejor 1RM', 'Cálculo de lo que podrías levantar una sola vez, a partir del peso y las repeticiones de tu mejor serie.'], vs: ['Mejor Volumen (Serie)', l => mejor(l, volS), enKg, 'Mejor Volumen (Serie)', 'La serie en la que peso por repeticiones dio más.'], vt: ['Volumen por Sesión', l => suma(l, volS), enKg, 'Mejor Volumen (Sesión)', 'El día en que moviste más peso en total con este ejercicio.'], tr: ['Total Repeticiones', l => suma(l, q => q.reps), enReps] },
  corporal: { kg: ['Más Repeticiones', l => mejor(l, q => q.reps), enReps, 'Más Repeticiones', 'La serie con más repeticiones.'], tr: ['Total Repeticiones', l => suma(l, q => q.reps), enReps, 'Repeticiones en un Día', 'El día en que hiciste más repeticiones en total.'], ex: ['Peso Extra', l => mejor(l, q => q.kg), enKg, 'Mayor Peso Extra', 'El peso más alto que te has agregado.'] },
  ayuda: { kg: ['Más Repeticiones', l => mejor(l, q => q.reps), enReps, 'Más Repeticiones', 'La serie con más repeticiones.'], ay: ['Menor Ayuda', l => { const v = l.filter(q => q.reps).map(q => q.kg || 0); return v.length ? Math.min(...v) : 0; }, enKg, 'Menor Ayuda', 'La ayuda más baja que has usado. Entre menos, mejor.', true] },
  tiempo: { kg: ['Mayor Tiempo', l => mejor(l, q => q.s), mmss, 'Mayor Tiempo', 'La serie más larga.'], tr: ['Tiempo Total', l => suma(l, q => q.s), mmss, 'Tiempo en un Día', 'El día en que sumaste más tiempo.'] },
  carga: { kg: ['Mayor Peso', l => mejor(l, q => q.kg), enKg, 'Mayor Peso', 'El peso más alto que has cargado.'], di: ['Distancia Total', l => suma(l, q => q.m), v => bonito(v) + ' m', 'Distancia en un Día', 'El día en que caminaste más con el peso.'] },
  cardio: { ri: ['Mejor Ritmo', ritmo, v => mmss(v) + '/km', 'Mejor Ritmo', 'El menor tiempo por kilómetro. Entre menos, mejor.', true], kg: ['Distancia Más Larga', l => mejor(l, q => q.m) / 1000, v => bonito(v) + ' km', 'Distancia Más Larga', 'La serie en la que recorriste más.'], rm: ['Tiempo Más Largo', l => mejor(l, q => q.s), mmss, 'Tiempo Más Largo', 'La serie que duró más.'] },
  escalon: { kg: ['Más Escalones', l => mejor(l, q => q.p), v => bonito(v), 'Más Escalones', 'La serie con más escalones.'], rm: ['Tiempo Más Largo', l => mejor(l, q => q.s), mmss, 'Tiempo Más Largo', 'La serie que duró más.'] },
  piso: { kg: ['Más Pisos', l => mejor(l, q => q.p), v => bonito(v), 'Más Pisos', 'La serie con más pisos.'], rm: ['Tiempo Más Largo', l => mejor(l, q => q.s), mmss, 'Tiempo Más Largo', 'La serie que duró más.'] },
};
const metsDe = x => METE[x.t] || METE.peso, sinCal = l => l.filter(q => q.ok !== false && q.tipo !== 'C');
const sesionesDe = id => historial().map(w => ({ w, l: w.ejs.filter(e => e.ej === id).flatMap(e => e.series).filter(q => q.ok) })).filter(q => q.l.length);
// Mejor valor de cada récord entre varias sesiones.
function recordsDe(x, ses) {
  return Object.entries(metsDe(x)).filter(([, m]) => m[3]).map(([k, m]) => { const v = ses.map(z => m[1](sinCal(z.l))).filter(n => n > 0 || (k === 'ay' && Number.isFinite(n))); if (!v.length) return null; const b = m[5] ? Math.min(...v) : Math.max(...v);
    if (k === 'vs') { const q = ses.flatMap(z => sinCal(z.l)).reduce((a, s) => !a || volS(s) > volS(a) ? s : a, null); return [m[3], `${bonito(q.kg || 0)}kg x ${q.reps}`]; } return [m[3], m[2](b).replace(' kg', 'kg')]; }).filter(Boolean);
}
// Nivel aproximado: 1RM entre peso corporal. Cinco cortes: inicio, principiante, intermedio, avanzado, élite.
const FUERZA = { '79D0BB3A': [[.5, .75, 1.25, 1.75, 2], [.25, .5, .75, 1, 1.5]], D04AC939: [[.75, 1.25, 1.5, 2.25, 2.75], [.5, .75, 1.25, 1.5, 2]], C6272009: [[1, 1.5, 2, 2.5, 3], [.5, 1, 1.25, 1.75, 2.5]], '073032BB': [[.35, .55, .8, 1.1, 1.4], [.2, .35, .5, .75, 1]], '55E6546F': [[.5, .75, 1, 1.5, 1.75], [.25, .4, .65, .9, 1.2]] };
const NIVF = ['Principiante', 'Intermedio', 'Avanzado', 'Élite'];
function nivelFuerza(x, ses) {
  const f = FUERZA[x.id]; if (!f || !ses.length) return '';
  const cab = `<div class="gc rpt"><h2>Nivel de fuerza</h2><button data-a="info" data-k="fuerza" aria-label="Qué significa">?</button></div>`, m = [...db.medidas].sort((a, b) => b.t - a.t)[0], sx = db.perfil.sexo;
  if (!m || !sx) return `${cab}<p class="fe">Para calcularlo hace falta ${[!m && 'tu peso corporal', !sx && 'elegir hombre o mujer'].filter(Boolean).join(' y ')}.</p><div class="par" style="margin-top:12px">${m ? '' : '<button class="b40" data-a="tab" data-v="medidas">Anotar mi peso</button>'}${sx ? '' : '<button class="b40" data-a="sexo">Elegir</button>'}</div>`;
  const [a, , i, v, e] = f[sx === 'm' ? 1 : 0], c = [a * .4, i, v, e, e * 1.15], rm = Math.max(...ses.map(z => mejor(sinCal(z.l), rmS))), k = rm / m.kg, n = k < i ? 0 : k < v ? 1 : k < e ? 2 : 3;
  return `${cab}<div class="nf"><p><i>Mejor 1RM</i>${bonito(rm)}kg</p><p><i>Nivel</i>${NIVF[n]}</p></div><div class="nb">${NIVF.map((t, q) => `<span><i><u style="width:${Math.max(0, Math.min(1, (k - c[q]) / (c[q + 1] - c[q]))) * 100}%"></u></i>${t}</span>`).join('')}</div><p class="fe">Levantas ${bonito(k)} veces tu peso (${bonito(m.kg)} kg). Es una referencia aproximada.</p>`;
}
Object.assign(INFO, { fuerza: ['Nivel de fuerza', ['Divide tu mejor 1RM entre tu peso corporal y lo compara con cortes de uso común en el gimnasio.', 'Es una referencia aproximada, no una medida exacta ni una comparación con otras personas.']], series: ['Series por músculo', ['El músculo principal de cada ejercicio cuenta una serie. Los que ayudan cuentan media.', 'Las series de calentamiento no cuentan.', 'Toca la gráfica para ver otra semana.']], grafico: ['Distribución de los músculos', ['Reparte tus series entre seis grupos.', 'En azul, el periodo elegido. En gris, el mismo tiempo justo antes.']], cuerpoS: ['Distribución del cuerpo', ['Entre más fuerte el azul, más series hiciste esa semana.', 'Los músculos que ayudan cuentan media serie.']] });

/* ---------- Medidas ---------- */
const medO = () => [...db.medidas].sort((a, b) => a.t - b.t);

/* ---------- Detalle ---------- */
// Cada ejercicio cuenta una vez por grupo: completo si es el principal, la mitad si ayuda. El cardio solo sale si no hubo nada más.
const grupos6 = w => {
  const r = {}; let car = 0;
  for (const e of w.ejs) { const n = e.series.filter(q => q.ok !== false && q.tipo !== 'C').length, v = {}; musculos(ej(e.ej)).forEach((m, k) => { const g = GRANDE[m] || (m === 'Cardio' ? 'Cardio' : 'Otros'); v[g] ??= k ? .5 : 1; }); for (const g in v) if (g === 'Cardio') car += n * v[g]; else if (n) r[g] = (r[g] || 0) + n * v[g]; }
  if (car && !Object.keys(r).length) r.Cardio = car; return Object.entries(r).sort((a, b) => b[1] - a[1]);
};
const fechaL = t => { const q = new Date(t).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); return q[0].toUpperCase() + q.slice(1); };
const horaF = t => new Date(t).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true });
const tablaS = (e, x) => { let n = 0; return `<div class="hr enc"><span>Serie</span><span>${{ cardio: 'Distancia y tiempo', tiempo: 'Tiempo', carga: 'Peso y distancia', escalon: 'Escalones y tiempo', piso: 'Pisos y tiempo', ayuda: 'Ayuda y reps' }[x.t] || 'Peso y reps'}</span></div>${e.map(q => `<div class="hr"><b class="t-${q.tipo}">${(q.tipo || 'N') === 'N' ? ++n : q.tipo}</b><span>${antes(q, x.t).replace('kg x', ' kg x')}</span></div>`).join('')}`; };
function mesCal(t) {
  const h = new Date(t), y = h.getFullYear(), m = h.getMonth(), ds = new Set(entre(+new Date(y, m, 1), +new Date(y, m + 1, 1)).map(w => new Date(w.ini).getDate()));
  return { n: entre(+new Date(y, m, 1), +new Date(y, m + 1, 1)).length, nom: h.toLocaleDateString('es-MX', { month: 'long' }), hueco: diaSem(new Date(y, m, 1)), dias: new Date(y, m + 1, 0).getDate(), ds };
}

Object.assign(VISTAS, {
  ejercicios() { sel = selV ||= nuevoSel({ ver: true }); return `${arribaV('Ejercicios', '<button class="cap tx" data-a="crearEj">Crear</button>')}${buscador()}`; },

  detalle() {
    const w = db.entrenos.find(x => x.id === arg); if (!w) { vista = 'inicio'; return VISTAS.inicio(); }
    const g = grupos6(w), tot = g.reduce((s, q) => s + q[1], 0) || 1, n = records(w), id = `data-id="${esc(w.id)}"`;
    return `${arribaV('Detalle de Entrenamiento', `<button class="red" data-a="menuPost" ${id} aria-label="Opciones">${ico('puntos')}</button>`)}<div class="pcab">${avatar(44)}<div class="x"><p>${esc(db.perfil.usuario)}</p><p class="fe">${fechaL(w.ini)}, ${horaF(w.ini)}</p></div></div>
      <h2 class="nomr">${esc(w.nombre)}</h2><span class="datos"><span><i>Tiempo</i>${dura(w.fin - w.ini)}</span><span><i>Volumen</i>${miles(volumen(w))} kg</span><span><i>Series</i>${hechas(w)}</span>${n ? `<span><i>Récords</i><em>${ico('copa', 17)}</em>${n}</span>` : ''}</span>
      <div class="acc acd"><button data-a="compartir" ${id} aria-label="Compartir">${ico('subir')}</button></div>${w.gym ? `<p class="come">${esc(w.gym)}</p>` : ''}${w.nota ? `<p class="come">${esc(w.nota)}</p>` : ''}${w.foto ? `<img class="foto" data-foto="${esc(w.id)}" alt="Foto del entrenamiento">` : ''}
      <h2>División Muscular</h2>${g.map(([k, v]) => `<div class="dvm"><p>${k}</p><i style="width:${v / g[0][1] * 82}%"></i><span>${Math.round(v / tot * 100)}%</span></div>`).join('')}
      <h2>Entreno</h2>${w.ejs.map(e => { const x = ej(e.ej); return `<section class="hw">${etSS(e, w.ejs)}<button class="rn" data-a="verMarca" data-id="${esc(x.id)}"><span class="cir c40">${dibujo(x, 40)}</span><h3>${esc(x.n)}</h3></button>${e.nota ? `<p class="come">${esc(e.nota)}</p>` : ''}${tablaS(e.series, x)}</section>`; }).join('')}`;
  },

  corregir() {
    const w = corr; if (!w) { vista = 'inicio'; return VISTAS.inicio(); } const f = (i, n, v, a) => `<button data-a="${a}">${ico(i)}<span>${n}</span><em>${v}</em>${ico('der', 20)}</button>`;
    return `<header class="top"><button class="cap tx" data-a="cancelaCorr">Cancelar</button><h1 class="cen">Editar</h1><button class="p pild g82" data-a="guardaCorr">Guardar</button></header>
      <div class="tit"><input id="nomC" data-c="nomC" maxlength="60" value="${esc(w.nombre)}" aria-label="Nombre del entrenamiento" placeholder="Nombre"></div><textarea id="notaC" data-c="notaC" rows="2" maxlength="400" placeholder="¿Cómo te fue el entrenamiento?">${esc(w.nota)}</textarea>
      <div class="fg" style="margin-bottom:24px">${f('cal', 'Fecha', `${dm(w.ini)} ${new Date(w.ini).getFullYear()}, ${horaF(w.ini)}`, 'fechaW')}${f('reloj', 'Duración', dura(w.fin - w.ini), 'duraC')}</div>
      ${w.ejs.map((e, i) => tarjeta(e, i)).join('')}<button class="p w b40 ag" data-a="agregar">${ico('mas', 20)}Agregar Ejercicio</button>`;
  },

  hecho() {
    const w = db.entrenos.find(x => x.id === arg); if (!w) { vista = 'inicio'; return VISTAS.inicio(); }
    const c = mesCal(w.ini);
    return `<div class="bh"><h1>¡Bien hecho!</h1><p>Este es tu entreno número ${db.entrenos.length}</p>
      <div class="tarc"><b>${plural(c.n, 'entrenamiento', 'entrenamientos')}</b><p>en ${c.nom}</p><div class="calc">${['L', 'M', 'Mi', 'J', 'V', 'S', 'D'].map(d => `<i>${d}</i>`).join('')}${'<span></span>'.repeat(c.hueco)}${Array.from({ length: c.dias }, (_, i) => `<span class="${c.ds.has(i + 1) ? 'on' : ''}">${i + 1}</span>`).join('')}</div><p class="pie"><b>Fierro</b><span>${esc(db.perfil.usuario)}</span></p></div>
      <div class="res g"><span><i>Duración</i>${dura(w.fin - w.ini)}</span><span><i>Volumen</i>${miles(volumen(w))} kg</span><span><i>Series</i>${hechas(w)}</span></div>
      ${hechoRec.length ? `<h2>${hechoRec.length === 1 ? 'Nuevo récord' : 'Nuevos récords'}</h2><ul class="lineas">${hechoRec.map(r => `<li><span>${ico('copa', 18)} ${esc(r)}</span></li>`).join('')}</ul>` : ''}
      <button class="w" data-a="compartir" data-id="${esc(w.id)}">Compartir entreno</button><button class="p w" data-a="listoH">Listo</button></div><div class="conf" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#f0c93c', '#3d8bf8', '#3fbf7f', '#f05050'][i % 4]};animation-delay:${(i * 53) % 900}ms;animation-duration:${2200 + (i * 97) % 1400}ms"></i>`).join('')}</div>`;
  },

  medidas() {
    const l = medO(), ini = semIni(Date.now(), 1 - perE), v = l.filter(q => q.t >= ini), u = l.at(-1);
    return `${arribaV('Medidas', `<button class="red" data-a="nuevaMed" aria-label="Agregar peso">${ico('mas')}</button>`)}${u ? `<div class="cabg"><p><b>${bonito(u.kg)}kg</b> <span class="az">${dm(u.t)}</span></p><button class="liga" data-a="periodoE">${PERE[perE]}${ico('abajo', 22)}</button></div>${v.length ? lineaSvg(v.map(q => ({ t: q.t, v: q.kg })), q => (Math.round(q * 10) / 10).toFixed(1) + 'kg', 'Peso corporal', { de: 'registros' }) : '<p class="fe">No hay pesos en este periodo.</p>'}<div class="chips"><button class="on">Peso Corporal</button></div>
      <h2>Historial de Peso Corporal</h2>${l.slice().reverse().map(q => `<button class="rec recb" data-a="menuMed" data-t="${q.t}"><span>${dm(q.t)}${new Date(q.t).getFullYear() === new Date().getFullYear() ? '' : ' ' + new Date(q.t).getFullYear()}</span><b>${bonito(q.kg)}kg</b></button>`).join('')}` : `<div class="vac">${ico('regla', 48)}<p>Anota tu peso con el botón + y aquí verás cómo cambia.</p></div>`}`;
  },

  sonidos() {
    const f = (t, v, a, x = '') => `<button class="cf" data-a="${a}" ${x}><span>${t}</span><b>${v}</b>${ico('der', 20)}</button>`;
    return `${arribaV('Sonidos')}<h2 style="margin-top:8px">Tipo de sonido</h2><div class="cfs">${f('Sonido Temporizador', (TONOS[db.ajustes.tono] || TONOS.clasico)[0], 'tono')}</div><h2>Volumen de sonido</h2><div class="cfs">${f('Volumen del Temporizador', NIVELES[vol('T')], 'volumen', 'data-k="T"')}${f('Completar serie', NIVELES[vol('S')], 'volumen', 'data-k="S"')}${f('Volumen de récord personal en directo', NIVELES[vol('R')], 'volumen', 'data-k="R"')}<button class="cf" role="switch" aria-checked="${db.ajustes.silencio !== false}" data-a="cambiaAj" data-k="silencio"><span>Sonar aunque el iPhone esté en silencio</span><i></i><em>Puede pausar tu música. Si te pasa, apágalo</em></button></div><button class="w" style="margin-top:24px" data-a="probar">Probar sonido</button><p class="fe" style="margin-top:12px">Suena con la app abierta.</p>`;
  },

  est() {
    const ayuda = k => `<div class="cap"><button data-a="info" data-k="${k}" aria-label="Qué significa">${ico('duda')}</button></div>`;
    if (arg === 'series') {
      const cs = cortes(), ds = cs.map(([a, b]) => porMusculo(a, b)), k = semS == null || semS >= cs.length ? cs.length - 1 : semS, tot = {}; for (const d of ds) for (const [m, v] of Object.entries(d)) tot[m] = (tot[m] || 0) + v;
      marcados ??= Object.entries(tot).sort((a, b) => b[1] - a[1]).slice(0, 2).map(q => q[0]); const on = TODOSM.filter(m => marcados.includes(m));
      return `${arribaV('Series por músculo', ayuda('series'))}<div class="par">${btnSel('perS', PERS[perS])}${btnSel('agrS', agrS === 's' ? 'Semana' : 'Mes')}</div>${lineasMus(cs, ds, on, k)}
        <div class="tm cab"><span>Músculo</span><span>Series: ${rangoT(...cs[k])}</span></div>${[...TODOSM].sort((a, b) => on.includes(b) - on.includes(a) || (ds[k][b] || 0) - (ds[k][a] || 0)).map(m => `<button class="tm" role="checkbox" aria-checked="${on.includes(m)}" data-a="marcaM" data-k="${m}" style="--k:${COLM[m]}"><i>${on.includes(m) ? ico('ok', 14) : ''}</i><span>${m}</span><b>${bonito(ds[k][m] || 0)}</b></button>`).join('')}`;
    }
    if (arg === 'grafico') { const h = Date.now(), p = perS * 864e5, a = h - p, b = a - p; return `${arribaV('Distribución', ayuda('grafico'))}${btnSel('perS', PERS[perS])}${dibRadar(porMusculo(a), porMusculo(b, a))}${cuadros(resumen(entre(a, Infinity)), resumen(entre(b, a)))}`; }
    if (arg === 'cuerpo') {
      const a = semIni(Date.now(), semC), b = semIni(Date.now(), semC + 1), r = porMusculo(a, b), n = nivel(r), ds = new Set(entre(a, b).map(w => new Date(w.ini).toDateString())), dias = Array.from({ length: 7 }, (_, i) => { const d = new Date(a); d.setDate(d.getDate() + i); return d; }), f = dias[6];
      return `${arribaV('Distribución del cuerpo', ayuda('cuerpoS'))}<div class="nav0"><button data-a="semC" data-n="-1" aria-label="Semana anterior">${ico('izq0')}</button><p>${dm(a)} - ${dm(+f)} ${f.getFullYear()}</p><button data-a="semC" data-n="1" ${semC >= 0 ? 'disabled' : ''} aria-label="Semana siguiente">${ico('der')}</button></div>
        <div class="sem">${dias.map(d => `<span class="${ds.has(d.toDateString()) ? 'on' : ''}"><i>${['D', 'L', 'M', 'Mi', 'J', 'V', 'S'][d.getDay()]}</i><b>${d.getDate()}</b></span>`).join('')}</div><div class="cues" role="img" aria-label="Músculos trabajados: ${Object.keys(n).join(', ') || 'ninguno'}">${cuerpo('f', n)}${cuerpo('e', n)}</div>
        <div class="tm cab" style="margin-top:28px"><span>Músculo</span><span>Series</span></div>${[['Total', Object.values(r).reduce((s, v) => s + v, 0)], ...TODOSM.map(m => [m, r[m] || 0])].map(([m, v]) => `<div class="tm"><span>${m}</span><b>${bonito(v)}</b></div>`).join('')}`;
    }
    if (arg === 'principales') { const u = new Map(); for (const w of db.entrenos) for (const id of new Set(w.ejs.map(e => e.ej))) u.set(id, (u.get(id) || 0) + 1);
      return `${arribaV('Ejercicios principales')}<div class="lis pl">${[...u].sort((a, b) => b[1] - a[1]).map(([id, n]) => `<button data-a="verMarca" data-id="${esc(id)}"><span class="cir c56">${dibujo(ej(id), 56)}</span><span class="x">${esc(ej(id).n)}<span class="s">${plural(n, 'vez', 'veces')}</span></span>${ico('der', 20)}</button>`).join('') || '<p class="fe">Termina un entrenamiento y aquí aparecerán.</p>'}</div>`; }
    // Informe mensual
    const h = new Date(), M = k => new Date(h.getFullYear(), h.getMonth() + mesI + k, 1), a = +M(0), b = +M(1), l = entre(a, b), act = resumen(l), ant = resumen(entre(+M(-1), a)), t = new Date(a).toLocaleDateString('es-MX', { month: 'long' }), T = t[0].toUpperCase() + t.slice(1);
    const D = { n: ['Entrenamientos', r => r.n, String], t: ['Duración', r => r.t / 36e5, v => bonito(v) + 'h'], v: ['Volumen', r => r.v, kilos], s: ['Series', r => r.s, String] }, [, fv, ft] = D[metP2], v = Array.from({ length: 12 }, (_, i) => fv(resumen(entre(+M(i - 11), +M(i - 10))))), mx = Math.max(...v) || 1, m = Object.entries(porMusculo(a, b)).sort((x, y) => y[1] - x[1])[0];
    return `${arribaV('Informe de ' + T, `<button class="red" data-a="imgInf" aria-label="Compartir">${ico('subir')}</button>`)}<div class="nav0"><button data-a="mesI" data-n="-1" aria-label="Mes anterior">${ico('izq0')}</button><p>${T} de ${new Date(a).getFullYear()}</p><button data-a="mesI" data-n="1" ${mesI >= 0 ? 'disabled' : ''} aria-label="Mes siguiente">${ico('der')}</button></div>
      <div class="cabg inf0"><p><b>${ft(v[11])}</b> ${cambioT(v[11] - v[10], ft)}</p></div><svg class="gr" viewBox="0 0 390 150" role="img" aria-label="${D[metP2][0]} en 12 meses: ${v.map((q, i) => `${mes(+M(i - 11))} ${ft(q)}`).join(', ')}">${[0, .5, 1].map(k => `<path d="M52 ${128 - k * 118}H374"/><text x="46" y="${131.5 - k * 118}" text-anchor="end">${ft(mx * k)}</text>`).join('')}${v.map((q, i) => `${q ? `<rect x="${58 + i * 26.500}" y="${128 - q / mx * 118}" width="15" height="${q / mx * 118}" ${i === 11 ? '' : 'opacity=".45"'}/>` : ''}<text x="${65.500 + i * 26.500}" y="145" text-anchor="middle">${mes(+M(i - 11))[0].toUpperCase()}</text>`).join('')}</svg>
      <div class="chips">${Object.entries(D).map(([k, q]) => `<button data-a="metI" data-k="${k}" class="${k === metP2 ? 'on' : ''}" aria-pressed="${k === metP2}">${q[0]}</button>`).join('')}</div><h2>Resumen</h2>${cuadros(act, ant)}
      <div class="rec" style="margin-top:16px"><span>Récords</span><b>${l.reduce((q, w) => q + records(w), 0)}</b></div><div class="rec"><span>Músculo más trabajado</span><b>${m ? m[0] : '-'}</b></div>`;
  },

  marca() {
    const x = ej(arg), id = `data-id="${esc(x.id)}"`, m = musculos(x), ses = sesionesDe(x.id), nota = db.prefs[x.id]?.nota || '';
    const cab = `<header class="top pes"><button class="red" data-a="atras" aria-label="Regresar">${ico('izq')}</button><h1 class="cen"><span>${esc(x.n)}</span></h1>${capsula([['subir', 'compEj', 'Compartir', id], ['puntos', 'menuMarca', 'Opciones', id]])}
      <div class="tabe">${[['r', 'Resumen'], ['h', 'Historial'], ['i', 'Indicaciones']].map(([k, t]) => `<button data-a="tabE" data-k="${k}" class="${tabE === k ? 'on' : ''}" aria-pressed="${tabE === k}">${t}</button>`).join('')}</div></header>`;
    if (tabE === 'h') return cab + (ses.map(({ w, l }) => `<section class="hw"><button class="hwt" data-a="verEntreno" data-id="${esc(w.id)}"><span><b>${esc(w.nombre)}</b><em>${dm(w.ini)} ${new Date(w.ini).getFullYear()}, ${horaF(w.ini)}</em></span>${ico('der', 20)}</button>
      <div class="ec"><span class="cir c40">${dibujo(x, 40)}</span><h3 class="x">${esc(x.n)}</h3></div>${tablaS(l, x)}</section>`).join('') || '<p class="fe" style="padding-top:24px">Todavía no has hecho este ejercicio.</p>');
    const dos = CUADROS[(ANIMA[x.id] || '').replace('~', '')]?.[0] > 1 || DOS[x.id], dib = `${mueve(x, juntasE)}<h2 class="nomr">${esc(x.n)}</h2>`;
    if (tabE === 'i') { const p = guia(x), v = VIDEO[x.id], g = ANIMA[x.id], ol = (t, l, c = '') => l.length ? `<h3 class="gut">${t}</h3><ol class="pas ${c}">${l.map(q => `<li>${esc(q)}</li>`).join('')}</ol>` : '';
      return `${cab}${dib}${g?.[0] === '~' ? '<p class="fe par0">La animación es de un movimiento parecido. Puede cambiar el agarre o el equipo.</p>' : ''}
      <div class="ani">${dos ? `<button data-a="juntas" aria-pressed="${juntasE}">${juntasE ? 'Ver en movimiento' : 'Ver las posiciones'}</button>` : ''}<a class="bot p" href="${v ? `https://www.youtube.com/watch?v=${v}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(`cómo hacer ${x.n} técnica correcta`)}`}" target="_blank" rel="noopener">${v ? 'Ver video' : 'Buscar video'}</a></div>
      ${p ? `<div class="gui">${ol('Cómo acomodarte', p[0])}${ol('Cómo hacerlo', p[1])}${ol('Cuida esto', p[2], 'pun')}${g ? '<p class="fe">Las imágenes se hicieron con inteligencia artificial. Si algo no coincide con el video, sigue el video. Si te duele, para.</p>' : ''}</div>` : `<p class="fe" style="margin:12px 0 32px">${x.id.startsWith('x-') ? 'Este ejercicio lo creaste tú.' : 'Este ejercicio todavía no tiene indicaciones.'} Puedes anotar abajo cómo lo haces.</p>`}
      <div class="franja"></div><div class="sec"><h2>Notas fijadas del ejercicio</h2><button class="liga" data-a="notaFija" ${id}>${nota ? 'Editar' : 'Añadir nota'}</button></div>${nota ? `<p>${esc(nota)}</p>` : `<div class="vac">${ico('nota', 48)}<p>Añade una nota aquí para verla cada vez que registres este ejercicio.</p></div>`}`; }
    const M = metsDe(x), k = M[metE] ? metE : Object.keys(M)[0], lim = semIni(Date.now(), 1 - perE), pts = ses.filter(q => q.w.ini >= lim && sinCal(q.l).length).reverse().map(q => ({ t: q.w.ini, v: M[k][1](sinCal(q.l)) })).filter(q => q.v || !M[k][5] || k === 'ay');
    const hoy = db.activo ? sinCal(db.activo.ejs.filter(e => e.ej === x.id).flatMap(e => e.series).filter(q => q.ok)) : []; if (hoy.length) pts.push({ t: Date.now(), v: M[k][1](hoy), c: 1 });
    const u = pts.at(-1), anios = [...new Set(ses.map(q => new Date(q.w.ini).getFullYear()))], tarj = (i, t, s) => `<div class="rpc"><p>${ico(i, 24)}${t}</p>${recordsDe(x, s).map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
    const porR = new Map(); if (x.t === 'peso') for (const q of ses.flatMap(z => sinCal(z.l))) if (q.reps && q.kg) porR.set(q.reps, Math.max(porR.get(q.reps) || 0, q.kg));
    return `${cab}${dib}<p class="fe mus">Primario: ${m[0]}</p>${m[1] ? `<p class="fe mus">Secundario: ${m.slice(1).join(', ')}</p>` : ''}
      <div class="cabg"><p>${u ? `<b>${M[k][2](u.v)}</b> ${u.c ? '(En curso)' : `<span class="az">${dm(u.t)}</span>`}` : 'Sin registros'}</p><button class="liga" data-a="periodoE">${PERE[perE]}${ico('abajo', 22)}</button></div>${u ? lineaSvg(pts, M[k][2], M[k][0], { menos: M[k][5] }) : ''}<div class="chips">${Object.entries(M).map(([q, v]) => `<button data-a="metE" data-k="${q}" class="${q === k ? 'on' : ''}" aria-pressed="${q === k}">${v[0]}</button>`).join('')}</div>
      ${ses.length ? `<div class="gc rpt"><h2>Récords Personales</h2><button data-a="ayudaRec" ${id} aria-label="Qué significa cada récord">?</button></div><div class="carr">${tarj('copa', 'Histórico', ses)}${anios.map(a => tarj('medalla', a, ses.filter(q => new Date(q.w.ini).getFullYear() === a))).join('')}</div>` : ''}${nivelFuerza(x, ses)}
      ${porR.size ? `<button class="rsb" data-a="serieAb" aria-expanded="${serieAb}"><h2>Récords de Serie</h2>${ico(serieAb ? 'sube' : 'abajo')}</button>${serieAb ? `<div class="rst"><p><b>Reps</b><b>Mejor Marca Personal</b></p>${[...porR].sort((a, b) => a[0] - b[0]).map(([r, v]) => `<p><span>${r}</span><span>${bonito(v)}kg</span></p>`).join('')}</div>` : ''}` : ''}`;
  },

  explorar() {
    const l = PROGRAMAS.filter(p => (!filP.niv || p.niv === filP.niv) && (!filP.obj || p.obj === filP.obj) && (!filP.lug || p.lug === filP.lug)), b = (k, t) => `<button data-a="filP" data-k="${k}" class="${filP[k] ? 'on' : ''}">${filP[k] || t}${ico('abajo', 18)}</button>`;
    return `${arribaV('Explorar')}<h2 style="margin-top:8px">Programas</h2><div class="chips cp">${b('niv', 'Nivel')}${b('obj', 'Objetivo')}${b('lug', 'Lugar')}</div>${l.map(p => `<button class="prog" data-a="verProg" data-id="${p.id}"><span class="por0" style="--k:${p.c}">${portada(p)}</span><span><b>${p.n}</b><em>${p.niv} · ${plural(p.r.length, 'rutina', 'rutinas')}</em></span></button>`).join('') || '<p class="fe" style="margin:16px 0">No hay programas con esos filtros.</p>'}
      <h2>Rutinas</h2><div class="par cats">${LISTAS.map(c => `<button data-a="verLista" data-id="${c.id}"><span>${c.n}</span>${ico(c.i, 34)}</button>`).join('')}</div>`;
  },

  programa() {
    const p = PROGRAMAS.find(q => q.id === arg) || PROGRAMAS[0], d = (i, t) => `<span>${ico(i, 22)}${t}</span>`;
    return `${arribaV('Programa')}<span class="por0 gp" style="--k:${p.c}">${portada(p)}</span><h2 class="nomr">${p.n}</h2><p class="por">Escrito para Fierro</p><button class="p w" data-a="guardaProg" data-id="${p.id}">Guardar programa</button><p style="margin:16px 0">${p.d}</p><div class="par dp">${d('nivel', p.niv)}${d('lugar', p.lug)}${d('fuego', p.obj)}${d('lista', plural(p.r.length, 'rutina', 'rutinas'))}</div>
      <div class="franja"></div><h2>Rutinas</h2>${p.r.map((r, i) => previaR(r, `P:${p.id}:${i}`)).join('')}<p class="fe">Son guías generales. Empieza con poco peso, y si algo te duele, para. Si tienes una lesión, pregunta antes a un profesional.</p>`;
  },
  lista() { const c = LISTAS.find(q => q.id === arg) || LISTAS[0]; return `${arribaV(c.n)}${c.r.map((r, i) => previaR(r, `L:${c.id}:${i}`)).join('')}<p class="fe">Son guías generales. Empieza con poco peso, y si algo te duele, para.</p>`; },
});
IC.izq0 = '<path d="M15 5l-7 7 7 7"/>';

/* ---------- Explorar ---------- */
let juntasE = false;
A.juntas = () => { juntasE = !juntasE; pintar(); };
let filP = { niv: '', obj: '', lug: '' };
const portada = p => dibujo(ej(p.img || p.r[0][1].split(':')[0]), 96);
const objS = s => s.s ? (s.s >= 60 && !(s.s % 60) ? `${s.s / 60} min` : `${s.s} s`) : `${s.min}-${s.max} reps`;
const previaR = ([n, l], k) => `<div class="ruti pv"><h3>${n}</h3>${ejsDe(l).map(e => `<button class="el" data-a="verMarca" data-id="${e.ej}"><span class="cir c40">${dibujo(ej(e.ej), 40)}</span><span>${esc(ej(e.ej).n)}<i>${plural(e.series.length, 'serie', 'series')} · ${objS(e.series[0])}</i></span></button>`).join('')}<button class="w b40" data-a="guardaRut" data-k="${k}">Guardar rutina</button></div>`;
const nuevaDe = ([n, l], carp) => ({ id: nid(), nombre: n, ...(carp ? { carp } : {}), ejs: ejsDe(l) });

/* ---------- Compartir como imagen ---------- */
let imgAct = null;
const letra = (c, p, t = 400) => { c.font = `${t} ${p}px Figtree, sans-serif`; };
function recorta(c, t, w) { if (c.measureText(t).width <= w) return t; while (t && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; }
function lienzo(alto = 1080) {
  const e = document.createElement('canvas'); e.width = 1080; e.height = alto; const c = e.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, 1080, alto); c.fillStyle = '#071326'; c.beginPath(); c.roundRect(24, 24, 1032, alto - 48, 56); c.fill(); c.strokeStyle = '#1c3357'; c.lineWidth = 2; c.stroke();
  letra(c, 44, 700); c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText('Fierro', 88, alto - 84); letra(c, 38); c.textAlign = 'right'; c.fillText(recorta(c, db.perfil.usuario, 560), 992, alto - 84); c.textAlign = 'left'; return [e, c];
}
function filasImg(c, l, y, paso = 92) { for (const [a, b] of l) { letra(c, 38); c.textAlign = 'right'; c.fillStyle = '#fff'; c.fillText(b, 992, y); const w = c.measureText(b).width; c.textAlign = 'left'; c.fillText(recorta(c, a, 880 - w), 88, y); c.fillStyle = '#1c3357'; c.fillRect(88, y + 32, 904, 2); y += paso; } }
function imgEntreno(w) {
  const l = w.ejs.slice(0, 8), [e, c] = lienzo(620 + l.length * 84); letra(c, 60, 600); c.fillStyle = '#fff'; c.fillText(recorta(c, w.nombre, 904), 88, 140); letra(c, 36); c.fillStyle = '#8f98a5'; c.fillText(`${dm(w.ini)} ${new Date(w.ini).getFullYear()}`, 88, 196);
  [['Tiempo', dura(w.fin - w.ini)], ['Volumen', miles(volumen(w)) + ' kg'], ['Series', String(hechas(w))]].forEach(([a, b], i) => { letra(c, 32); c.fillStyle = '#8f98a5'; c.fillText(a, 88 + i * 310, 280); letra(c, 46, 600); c.fillStyle = '#fff'; c.fillText(b, 88 + i * 310, 336); });
  filasImg(c, l.map(q => { const x = ej(q.ej), s = sinCal(q.series), m = s.reduce((a, z) => !a || volS(z) > volS(a) ? z : a, null); return [`${q.series.length} × ${x.n}`, m ? antes(m, x.t) : '']; }), 430, 84);
  if (w.ejs.length > 8) { letra(c, 32); c.fillStyle = '#8f98a5'; c.fillText(`y ${plural(w.ejs.length - 8, 'ejercicio más', 'ejercicios más')}`, 88, 430 + 8 * 84); } return e;
}
function imgEj(x) { const r = recordsDe(x, sesionesDe(x.id)), [e, c] = lienzo(Math.max(520, 440 + r.length * 92)); letra(c, 54, 600); c.fillStyle = '#fff'; c.fillText(recorta(c, x.n, 904), 88, 140); letra(c, 38); c.fillStyle = '#f1d146'; c.fillText('Récords Personales', 88, 212); filasImg(c, r.length ? r : [['Todavía sin registros', '']], 310); return e; }
function imgMes(t = Date.now()) {
  const m = mesCal(t), [e, c] = lienzo(1180); c.textAlign = 'center'; letra(c, 72, 700); c.fillStyle = '#fff'; c.fillText(plural(m.n, 'entrenamiento', 'entrenamientos'), 540, 160); letra(c, 44); c.fillText('en ' + m.nom, 540, 228); const X = i => 180 + (i % 7) * 120;
  letra(c, 36); ['L', 'M', 'Mi', 'J', 'V', 'S', 'D'].forEach((d, i) => c.fillText(d, X(i), 340)); for (let d = 1; d <= m.dias; d++) { const k = d - 1 + m.hueco, y = 430 + Math.floor(k / 7) * 104, on = m.ds.has(d); c.fillStyle = on ? '#3d8bf8' : '#0f2242'; c.beginPath(); c.arc(X(k), y - 13, 44, 0, 7); c.fill(); c.fillStyle = on ? '#fff' : '#8f98a5'; c.fillText(d, X(k), y); } return e;
}
function imgInforme() { const h = new Date(), a = +new Date(h.getFullYear(), h.getMonth() + mesI, 1), b = +new Date(h.getFullYear(), h.getMonth() + mesI + 1, 1), r = resumen(entre(a, b)), [e, c] = lienzo(940); letra(c, 60, 600); c.fillStyle = '#fff'; c.fillText(new Date(a).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }), 88, 150); filasImg(c, [['Entrenamientos', String(r.n)], ['Duración', dura(r.t)], ['Volumen', miles(r.v) + ' kg'], ['Series', String(r.s)]], 290, 110); return e; }
async function hojaImg(e, txt, nom) {
  await document.fonts?.ready; const url = e.toDataURL('image/png'), bin = atob(url.split(',')[1]), u = Uint8Array.from(bin, q => q.charCodeAt(0)); imgAct = new File([u], nom + '.png', { type: 'image/png' });
  hoja(`<h2>Compartir</h2><img class="prev" src="${url}" alt="Imagen para compartir">`, [{ t: 'Compartir imagen', c: 'p', f: mandaImg }, { t: 'Compartir como texto', f: () => compartir(txt) }, { t: 'Cerrar' }]);
}
async function mandaImg() {
  const f = imgAct; if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

/* ---------- Acciones ---------- */
const boton = (t, a, x = '') => $('.hj .bot').insertAdjacentHTML('afterbegin', `<button class="p" data-a="${a}" ${x}>${t}</button>`);
const local = t => new Date(t - new Date(t).getTimezoneOffset() * 6e4).toISOString();
const elige1 = (t, o, act, f) => hoja(`<h2>${t}</h2>`, Object.entries(o).map(([k, n]) => ({ t: n, c: String(act) === k ? 'p' : '', f: () => { f(k); pintar(); } })));
Object.assign(A, {
  continuar() { ir(db.activo.finP ? 'guardar' : 'activo'); },
  quitaSerie(d) { const e = lista()[d.e]; if (vista === 'editor' && e.series.length < 2) return avisar('Deja al menos una serie, o elimina el ejercicio'); e.series.splice(d.s, 1); cambio(); },
  crono() { hojaReloj(); }, tabR(d) { hojaReloj(d.k); }, sonidosR() { cerrarHoja(); abrir('sonidos'); },
  masR(d) { if (db.descanso) A.mas(d); else segR = Math.max(15, segR + +d.n); pintarReloj(); },
  iniciaR() { if (relojA === 'T') descansar(segR, ''); else { const c = db.activo.crono ||= { ac: 0 }; c.ini = Date.now(); guardar(); } pintarReloj(); },
  paraR() { A.saltar(); pintarReloj(); }, pausaC() { const c = db.activo.crono; c.ac += Date.now() - c.ini; c.ini = null; guardar(); pintarReloj(); }, ceroC() { delete db.activo.crono; guardar(); pintarReloj(); },
  tipoNota(d) { const e = lista()[d.e], p = f => () => { const antesF = esFija(e); e.fija = f; if (f) pref(e.ej).nota = e.nota; else if (antesF && db.prefs[e.ej]) db.prefs[e.ej].nota = ''; cambio(); A.nota(d); }; menu('Tipo de nota', [{ i: 'hojita', t: 'Nota de la sesión', f: p(false) }, { i: 'chinche', t: 'Nota fija', f: p(true) }]); },
  superserie(i) { const l = lista(), g = l[i].ss || nid(); menu('Hacer superserie con', l.map((e, k) => k === i ? null : { i: 'enlace', t: esc(ej(e.ej).n), f: () => { const v = e.ss; if (v) l[i].ss = v; else { l[i].ss = g; e.ss = g; } cambio(); } }).filter(Boolean)); },
  // carpetas
  plegar(d) { const c = db.carpetas.find(q => q.id === d.id); if (c) c.cer = !c.cer; else db.ajustes.cerradas = !db.ajustes.cerradas; guardar(); pintar(); },
  carpeta(d) { const c = db.carpetas.find(q => q.id === d?.id); hoja(`<h2>${c ? 'Cambiar nombre' : 'Nueva carpeta'}</h2><input id="nomK" class="camp" maxlength="40" placeholder="Nombre de la carpeta" value="${esc(c?.n)}">`, [{ t: 'Cancelar' }]); boton('Guardar', 'ponCarp', `data-id="${esc(c?.id)}"`); $('#nomK').focus(); },
  ponCarp(d) { const n = $('#nomK').value.trim(); if (!n) return avisar('Escribe el nombre'); const c = db.carpetas.find(q => q.id === d.id); if (c) c.n = n; else db.carpetas.push({ id: nid(), n }); cerrarHoja(); guardar(); pintar(); },
  menuCarp(d) { const c = db.carpetas.find(q => q.id === d.id); menu(esc(c.n), [{ i: 'lapiz', t: 'Cambiar nombre', f: () => A.carpeta(d) }, { i: 'equis', t: 'Borrar Carpeta', c: 'peligro', f: () => cuadro('Las rutinas no se borran: pasan a «Mis rutinas».', 'Borrar Carpeta', () => { db.carpetas = db.carpetas.filter(q => q !== c); for (const r of db.rutinas) if (r.carp === c.id) delete r.carp; guardar(); pintar(); }, '¿Borrar esta carpeta?') }]); },
  mueveCarp(d) { const r = db.rutinas.find(q => q.id === d.id); menu('Mover a', [...db.carpetas.map(c => ({ i: r.carp === c.id ? 'ok' : 'carpeta', t: esc(c.n), f: () => { r.carp = c.id; guardar(); pintar(); } })), { i: r.carp ? 'lista' : 'ok', t: 'Mis rutinas', f: () => { delete r.carp; guardar(); pintar(); } }]); },
  // elegir ejercicios
  cerrarSel() { cerrarHoja(); }, filtro(d) { document.activeElement?.blur(); hojaFiltro(d.k); }, ponFiltro(d) { sel[d.k] = sel[d.k] === d.v ? '' : d.v; sel.max = FILAS; hojaFiltro(d.k); listar(); }, limpiaFiltro(d) { sel[d.k] = ''; sel.max = FILAS; hojaFiltro(d.k); listar(); }, cierraFiltro() { $('.hf')?.remove(); },
  infoEj(d) { const x = ej(d.id), m = musculos(x), n = Object.fromEntries(m.map((k, i) => [k, i ? .45 : 1])), u = previas(x.id).filter(q => q.ok !== false);
    alFrente(`<div class="hf"><button class="fondo" data-a="cierraFiltro" aria-label="Cerrar"></button><div class="hfh baja"><u></u><h2>${esc(x.n)}</h2><div class="hfc"><div class="cues c2">${cuerpo('f', n, 170)}${cuerpo('e', n, 170)}</div><p style="text-align:center">${m.join(', ')}</p><p class="fe" style="text-align:center;margin-top:6px">${u.length ? 'La vez pasada: ' + u.map(q => antes(q, x.t)).join(', ') : 'Todavía no lo has hecho.'}</p></div></div></div>`); },
  elige(d) {
    if (sel.ver) return A.verMarca(d); if (!sel.varios) { const f = sel.cb; cerrarHoja(); return f(d.id); }
    sel.l = sel.l.includes(d.id) ? sel.l.filter(q => q !== d.id) : [...sel.l, d.id]; for (const b of document.querySelectorAll('#lista [data-a=elige]')) if (b.dataset.id === d.id) { const on = sel.l.includes(d.id); b.setAttribute('aria-pressed', on); b.parentElement.classList.toggle('el1', on); }
    const b = $('#agn'); b.hidden = !sel.l.length; b.textContent = `Agrega ${plural(sel.l.length, 'ejercicio', 'ejercicios')}`;
  },
  agregaN() { const { cb, l } = sel; cerrarHoja(); cb(l); },
  crearEj() { const s = sel, g = s.mu || 'Pecho';
    hoja(`<h2>Nuevo ejercicio</h2><input id="nomE" class="camp" maxlength="60" placeholder="Nombre" value="${esc(s.q.trim())}"><p class="s" style="margin:14px 0 6px">Músculo principal</p><select id="grE" class="camp">${Object.values(MUSCULOS).flat().map(x => `<option ${x === g ? 'selected' : ''}>${x}</option>`).join('')}</select><p class="s" style="margin:14px 0 6px">Equipamiento</p><select id="eqE" class="camp">${EQUIPO.map(x => `<option ${x === s.eq ? 'selected' : ''}>${x}</option>`).join('')}</select><p class="s" style="margin:14px 0 6px">Qué se anota</p><select id="tiE" class="camp">${[['peso', 'Kilos y repeticiones'], ['corporal', 'Solo repeticiones'], ['ayuda', 'Repeticiones y kilos de ayuda'], ['tiempo', 'Solo tiempo'], ['carga', 'Kilos y metros'], ['cardio', 'Kilómetros y tiempo'], ['escalon', 'Escalones y tiempo'], ['piso', 'Pisos y tiempo']].map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select><div class="bot"><button class="p" data-a="creaYa">${s.ver ? 'Crear' : 'Crear y agregar'}</button></div>`, [{ t: 'Cancelar' }]); sel = s; },
  creaYa() { const n = $('#nomE').value.trim(); if (!n) return avisar('Escribe el nombre'); const s = sel, e = { id: 'x-' + nid(), n, g: GRUPO_DE[$('#grE').value] || 'Pecho', m: $('#grE').value, eq: $('#eqE').value, t: $('#tiE').value }; db.ejercicios.push(e); guardar(); cerrarHoja(); if (s.ver) { pintar(); avisar('Ejercicio creado'); } else s.cb(s.varios ? [...s.l, e.id] : e.id); },
  // entrenamientos
  verEntreno(d) { abrir('detalle', d.id); }, listoH() { hechoRec = []; ir('inicio'); },
  menuPost(d) {
    const w = db.entrenos.find(x => x.id === d.id), en = vista === 'detalle', libre = f => () => db.activo ? A.empezar({}) : f();
    menu(esc(w.nombre), [...(en ? [] : [{ i: 'info', t: 'Ver Entrenamiento', f: () => A.verEntreno(d) }]), { i: 'baja', t: 'Guardar como Rutina', f: () => { editar(null); borrador.nombre = w.nombre; borrador.ejs = aRutina(w); pintar(); } }, { i: 'copia', t: 'Copiar Entrenamiento', f: libre(() => arranca(w.nombre, w.ejs)) },
      { i: 'lapiz', t: 'Editar Entrenamiento', f: () => { corr = JSON.parse(JSON.stringify(w)); corr.antes = JSON.stringify(w); abrir('corregir'); } }, { i: 'nota', t: w.nota ? 'Editar Nota' : 'Agregar Nota', f: () => A.comentar(d) }, ...(en ? [] : [{ i: 'subir', t: 'Compartir', f: () => A.compartir(d) }]), { i: 'equis', t: 'Borrar Entrenamiento', c: 'peligro', f: () => borrarEntreno(d.id) }]);
  },
  cancelaCorr() { const { antes: a, ...w } = corr, sale = () => { corr = null; A.atras(); }; if (JSON.stringify(w) === a) return sale(); cuadro('¿Estás seguro de que quieres salir sin guardar los cambios?', 'Salir sin guardar', sale); },
  guardaCorr() {
    const { antes: a, ...w } = corr, i = db.entrenos.findIndex(x => x.id === w.id), v = db.entrenos[i]; w.nombre = w.nombre.trim() || 'Entrenamiento'; if (w.nota != null) w.nota = w.nota.trim();
    w.ejs = w.ejs.map(({ fija, ...e }) => ({ ...e, ...(conPeso(ej(e.ej).t) && !e.conteo ? { conteo: conteo(e.ej) } : {}), series: e.series.filter(s => vale(s, ej(e.ej).t)).map(({ meta, ...s }) => ({ ...s, ok: true })) })).filter(e => e.series.length); limpiaSS(w.ejs);
    if (!w.ejs.length) return avisar('Deja al menos una serie con datos'); db.entrenos[i] = w; if (!guardar()) { db.entrenos[i] = v; return; } corr = null; A.atras(); avisar('Entrenamiento actualizado');
  },
  duraC() { const m = Math.round((corr.fin - corr.ini) / 6e4); hoja(`<h2>Duración</h2><p class="s">Minutos</p><input id="durC" class="camp" inputmode="numeric" value="${m}">`, [{ t: 'Cancelar' }]); boton('Guardar', 'ponDura'); },
  ponDura() { const n = num($('#durC').value); if (!n || n > 1440) return avisar('Escribe los minutos'); corr.fin = corr.ini + Math.round(n) * 6e4; cerrarHoja(); pintar(); },
  fechaW() { const w = corr && vista === 'corregir' ? corr : db.activo; hoja(`<h2>Fecha</h2><input id="fec" class="camp" type="datetime-local" value="${local(w.ini).slice(0, 16)}">`, [{ t: 'Cancelar' }]); boton('Guardar', 'ponFecha'); },
  ponFecha() { const t = new Date($('#fec').value).getTime(), c = vista === 'corregir', w = c ? corr : db.activo; if (!t || t > Date.now()) return avisar('Elige una fecha que ya pasó'); w[c ? 'fin' : 'finP'] += t - w.ini; w.ini = t; cerrarHoja(); if (!c) guardar(); pintar(); },
  // medidas
  nuevaMed(d) { const q = db.medidas.find(m => m.t === +d?.t); hoja(`<h2>Peso corporal</h2><input id="pesoC" class="camp" inputmode="decimal" placeholder="Kilos" aria-label="Peso corporal en kilos" value="${q ? bonito(q.kg) : ''}"><p class="s" style="margin:14px 0 6px">Fecha</p><input id="fecM" class="camp" type="date" max="${local(Date.now()).slice(0, 10)}" value="${local(q ? q.t : Date.now()).slice(0, 10)}">`, [{ t: 'Cancelar' }]); boton('Guardar', 'guardarMed', `data-t="${q ? q.t : ''}"`); $('#pesoC').focus(); },
  guardarMed(d) { const n = num($('#pesoC').value), h = local(Date.now()).slice(0, 10), f = $('#fecM').value || h; if (!n || n > 500) return avisar('Escribe tu peso en kilos'); if (f > h) return avisar('Elige una fecha que ya pasó'); let t = f === h ? Date.now() : new Date(f + 'T12:00').getTime(); const v = db.medidas.find(m => m.t === +d.t); if (v && local(v.t).slice(0, 10) === f) t = v.t; else while (db.medidas.some(m => m.t === t)) t++; if (v) Object.assign(v, { t, kg: n }); else db.medidas.push({ t, kg: n }); cerrarHoja(); guardar(); pintar(); },
  menuMed(d) { const q = db.medidas.find(m => m.t === +d.t); menu(`${bonito(q.kg)} kg, ${dm(q.t)}`, [{ i: 'lapiz', t: 'Editar', f: () => A.nuevaMed(d) }, { i: 'equis', t: 'Borrar', c: 'peligro', f: () => { db.medidas = db.medidas.filter(m => m !== q); guardar(); pintar(); } }]); },
  // estadísticas
  est(d) { semC = 0; mesI = 0; semS = null; abrir('est', d.k); }, perS() { elige1('Periodo', PERS, perS, k => { perS = +k; semS = null; }); }, agrS() { elige1('Agrupar por', { s: 'Semana', m: 'Mes' }, agrS, k => { agrS = k; semS = null; }); },
  marcaM(d) { marcados = marcados.includes(d.k) ? marcados.filter(m => m !== d.k) : [...marcados, d.k]; pintar(); }, semC(d) { semC = Math.min(0, semC + +d.n); pintar(); }, mesI(d) { mesI = Math.min(0, mesI + +d.n); pintar(); }, metI(d) { metP2 = d.k; pintar(); },
  serieAb() { serieAb = !serieAb; pintar(); }, ayudaRec(d) { hoja(''); $('#hoja').innerHTML = `<div class="cd ayr" role="dialog" aria-modal="true">${Object.values(metsDe(ej(d.id))).filter(m => m[3]).map(m => `<b>${m[3]}</b><p>${m[4]}</p>`).join('')}<button class="p" data-a="cerrarSel">Ok</button></div>`; },
  metE(d) { const x = $('.chips').scrollLeft; metE = d.k; pintar(); $('.chips').scrollLeft = x; },
  sexo() { elige1('Para calcular el nivel', { h: 'Hombre', m: 'Mujer' }, db.perfil.sexo, k => { db.perfil.sexo = k; guardar(); }); },
  // sonidos
  tono() { elige1('Sonido Temporizador', Object.fromEntries(Object.entries(TONOS).map(([k, t]) => [k, t[0]])), db.ajustes.tono || 'clasico', k => { db.ajustes.tono = k; guardar(); if (vol('T')) A.probar(); }); },
  volumen(d) { elige1('Volumen', NIVELES, vol(d.k), k => { db.ajustes['vol' + d.k] = +k; guardar(); despertarAudio(); if (+k) setTimeout(() => suena([[880, 0, .25]], 'sine', +k), 120); }); },
  // explorar
  explorar() { abrir('explorar'); }, verProg(d) { abrir('programa', d.id); }, verLista(d) { abrir('lista', d.id); },
  filP(d) { const k = { niv: 'niv', obj: 'obj', lug: 'lug' }[d.k]; elige1({ niv: 'Nivel', obj: 'Objetivo', lug: 'Lugar' }[k], { '': 'Todos', ...Object.fromEntries([...new Set(PROGRAMAS.map(p => p[k]))].map(v => [v, v])) }, filP[k], v => { filP[k] = v; }); },
  guardaProg(d) { const p = PROGRAMAS.find(q => q.id === d.id), pon = () => { const c = { id: nid(), n: p.n.slice(0, 40), prog: p.id }; db.carpetas.push(c); db.rutinas.push(...p.r.map(r => nuevaDe(r, c.id))); guardar(); ir('entreno'); avisar(`Guardado: ${plural(p.r.length, 'rutina', 'rutinas')} en una carpeta`); }; if (db.carpetas.some(c => c.prog === p.id)) cuadro('Ya guardaste este programa. ¿Quieres otra copia?', 'Guardar otra copia', pon); else pon(); },
  guardaRut(d) { const [q, id, i] = d.k.split(':'); db.rutinas.push(nuevaDe((q === 'P' ? PROGRAMAS : LISTAS).find(x => x.id === id).r[+i])); if (guardar()) avisar('Rutina guardada en «Mis rutinas»'); },
  // compartir
  compartir(d) { const w = db.entrenos.find(x => x.id === d.id); hojaImg(imgEntreno(w), `${w.nombre}\n${larga(w.ini)}\n${dura(w.fin - w.ini)} · ${miles(volumen(w))} kg\n\n${w.ejs.map(e => `${ej(e.ej).n}: ${e.series.map(q => txtSerie(q, ej(e.ej).t)).join(', ')}`).join('\n')}`, 'entrenamiento'); },
  compEj(d) { const x = ej(d.id); hojaImg(imgEj(x), `${x.n}\n${sesionesDe(x.id).slice(0, 5).map(({ w, l }) => `${dm(w.ini)}: ${l.map(q => antes(q, x.t)).join(', ')}`).join('\n')}`, 'ejercicio'); },
  imgMes() { const m = mesCal(Date.now()); hojaImg(imgMes(), `${plural(m.n, 'entrenamiento', 'entrenamientos')} en ${m.nom}`, 'mes'); },
  imgInf() { hojaImg(imgInforme(), 'Mi informe del mes', 'informe'); },
});
document.addEventListener('click', ev => { const s = ev.target.closest?.('.lm'); if (!s) return; const r = s.getBoundingClientRect(), n = +s.dataset.n, x = (ev.clientX - r.left) / r.width * 390; semS = n < 2 ? 0 : Math.max(0, Math.min(n - 1, Math.round((x - 34) / 340 * (n - 1)))); pintar(); });

/* ---------- Transiciones ---------- */
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.visibilityState !== 'visible';
// Copia lo que se ve antes de cambiar, para que salga deslizándose.
function copiaVista() {
  if (quieto()) return null; $('.copia')?.remove();
  const c = document.createElement('main'), y = scrollY; c.className = 'copia ' + document.body.className; c.innerHTML = $('#vista').innerHTML; c.setAttribute('aria-hidden', 'true'); c.inert = true; for (const e of c.querySelectorAll('[id]')) e.removeAttribute('id');
  const p = getComputedStyle($('#vista')).paddingTop; c.style.paddingTop = p; c.style.top = -y + 'px'; const t = c.querySelector('.top'); if (t) { t.style.position = 'absolute'; t.style.top = y + 'px'; } return c;
}
const visibles = () => [...$('#vista').children].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50; });
function desliza(c, dir) {
  document.body.append(c); const o = { duration: 260, easing: 'cubic-bezier(.2,.8,.3,1)' }, X = dir === 2 ? 'translateY(100%)' : 'translateX(100%)';
  if (dir < 0) { c.style.zIndex = 8; c.animate([{ transform: 'none' }, { transform: 'translateX(100%)' }], o); for (const e of visibles()) e.animate([{ transform: 'translateX(-25%)' }, { transform: 'none' }], o); }
  else { c.animate([{ transform: 'none', opacity: 1 }, { transform: dir === 2 ? 'none' : 'translateX(-25%)', opacity: .3 }], o); for (const e of visibles()) e.animate([{ transform: X.replace('100%', dir === 2 ? innerHeight + 'px' : innerWidth + 'px') }, { transform: 'none' }], o); }
  setTimeout(() => c.remove(), 250);
}

/* ---------- Deslizar: borrar una serie y regresar ---------- */
let des = null, reg = null;
const cierraFila = f => { if (!f) return; f.style.transform = ''; f.classList.remove('abre'); setTimeout(() => { if (!f.classList.contains('abre')) f.querySelector('.elim')?.remove(); }, 200); };
document.addEventListener('pointerdown', ev => {
  const f = ev.target.closest('.se[data-e],.sr[data-e]'), ya = $('.abre'); if (ya && ya !== f) cierraFila(ya);
  if (ev.clientX < 24 && $('.top [data-a=atras]') && $('#hoja').hidden && !$('.hf')) { reg = { x: ev.clientX, y: ev.clientY, va: false, l: null }; return; }
  if (f && !ev.target.closest('.elim')) des = { f, x: ev.clientX, y: ev.clientY, va: false, b: f.classList.contains('abre') ? -96 : 0 };
});
document.addEventListener('pointermove', ev => {
  if (reg) { const dx = ev.clientX - reg.x, dy = ev.clientY - reg.y; if (!reg.va) { if (Math.abs(dy) > 12 && Math.abs(dy) > dx) { reg = null; return; } if (dx < 10) return; reg.va = true; reg.l = visibles(); } reg.dx = Math.max(0, dx); for (const e of reg.l) e.style.transform = `translateX(${reg.dx}px)`; return; }
  if (!des) return; const dx = ev.clientX - des.x, dy = ev.clientY - des.y;
  if (!des.va) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { des = null; return; } if (Math.abs(dx) < 10 || (dx > 0 && !des.b)) return; des.va = true; document.activeElement?.blur?.(); if (!des.f.querySelector('.elim')) des.f.insertAdjacentHTML('beforeend', `<button class="elim" data-a="quitaSerie" data-e="${des.f.dataset.e}" data-s="${des.f.dataset.s}">Eliminar</button>`); des.f.classList.add('abre', 'jala'); }
  des.d = Math.min(0, des.b + dx); des.f.style.transform = `translateX(${des.d}px)`;
});
const sueltaD = ev => {
  if (reg) { const r = reg; reg = null; if (!r.va) return; finArr = Date.now(); if (ev.type === 'pointerup' && r.dx > innerWidth * .28) { for (const e of r.l) e.style.transform = ''; A.atras(); } else for (const e of r.l) { e.style.transform = ''; e.animate([{ transform: `translateX(${r.dx}px)` }, { transform: 'none' }], 160); } return; }
  const g = des; des = null; if (!g?.va) return; finArr = Date.now(); g.f.classList.remove('jala'); if (ev.type === 'pointerup' && g.d < -g.f.offsetWidth * .55) return A.quitaSerie(g.f.dataset); if (g.d < -48) g.f.style.transform = 'translateX(-96px)'; else cierraFila(g.f);
};
document.addEventListener('pointerup', sueltaD); document.addEventListener('pointercancel', sueltaD);

/* ---------- Arranque ---------- */
navigator.storage?.persist?.().catch(() => {});
pintar(); abrirFotos().catch(() => {});
