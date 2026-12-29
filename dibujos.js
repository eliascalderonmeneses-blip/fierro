// Dibujos propios de Fierro: íconos de línea y figuras de ejercicio (lienzo de 50 x 50).
const IC = {
  mas: '<path d="M12 4v16M4 12h16"/>',
  abajo: '<path d="M7 10l5 5 5-5"/>',
  der: '<path d="M9 5l7 7-7 7"/>',
  izq: '<path d="M20 12H4M11 5l-7 7 7 7"/>',
  equis: '<path d="M6 6l12 12M18 6L6 18"/>',
  puntos: '<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></g>',
  carpeta: '<path d="M3 18V6a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10.500v6M9 13.500h6"/>',
  lista: '<rect x="4.500" y="4" width="15" height="17" rx="2"/><path d="M9 2.500h6v3H9zM8.500 10h7M8.500 13.500h7M8.500 17h4"/>',
  lupa: '<circle cx="11" cy="11" r="8"/><path d="M17 17l4.500 4.500"/>',
  mover: '<rect x="3" y="3" width="18" height="7" rx="1.500"/><path d="M12 21v-8M8.500 17.500L12 21l3.500-3.500"/>',
  lapiz: '<path d="M4 20l1-5L16.500 3.500a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L9 19z"/>',
  subir: '<path d="M12 15.500V3M7.500 7L12 2.500 16.500 7M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/>',
  engrane: '<circle cx="12" cy="12" r="3.200"/><path d="M10.200 2.500h3.600l.6 2.700 1.900 1.100 2.600-.8 1.800 3.100-2 1.900v2.200l2 1.900-1.800 3.100-2.600-.8-1.900 1.100-.6 2.700h-3.600l-.6-2.700-1.900-1.100-2.600.8-1.800-3.100 2-1.900v-2.200l-2-1.900 1.800-3.100 2.600.8 1.900-1.100z"/>',
  graf: '<path d="M3 3v18h18M7 15l4-5 3.500 3L20 7M15.500 6.500H20V11"/>',
  pesa: '<path d="M8.500 12h7M1.500 10.500v3M22.500 10.500v3"/><rect x="5.500" y="6" width="3" height="12" rx="1.200"/><rect x="15.500" y="6" width="3" height="12" rx="1.200"/><path d="M5.500 8.500h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2M18.500 8.500h2a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2"/>',
  cuerpo: '<circle cx="12" cy="4.200" r="2.200"/><path d="M3.500 9.500l5-.7h7l5 .7M9 9v6l-1 6.500M15 9v6l1 6.500M9.500 15h5"/>',
  cal: '<rect x="3" y="4.500" width="18" height="16.500" rx="2.500"/><path d="M3 9.500h18M8 2.500v4M16 2.500v4M7.500 13h.01M12 13h.01M16.500 13h.01M7.500 17h.01M12 17h.01M16.500 17h.01"/>',
  gusta: '<path d="M3 11h4v10H3zM7 11l4.500-8a2.300 2.300 0 0 1 2.700 2.500L13.500 9.500h5.200a2.200 2.200 0 0 1 2.100 2.700l-1.600 7a2.200 2.200 0 0 1-2.100 1.800H7"/>',
  globo: '<path d="M12 3a9 9 0 1 1-4.500 16.800L3 21l1.200-4.500A9 9 0 0 1 12 3z"/>',
  reloj: '<circle cx="12" cy="13.500" r="8"/><path d="M12 13.500l3-3.500M9.500 2.500h5M12 2.500v3M18.500 6l1.500 1.500"/>',
  copa: '<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3.500c0 3.500 1.200 5.500 4 5.500M17 5h3.500c0 3.500-1.200 5.500-4 5.500M12 14v4M8 21h8l-1.500-3h-5z" fill="currentColor"/>',
  casa: '<path d="M2.500 11.500L12 3l9.500 8.500M5 9.500V21h14V9.500M9.500 21v-6h5v6"/>',
  fierro: '<path d="M1.500 12h21"/><rect x="4" y="7" width="3.200" height="10" rx="1.500"/><rect x="16.800" y="7" width="3.200" height="10" rx="1.500"/><rect x="7.200" y="4" width="3" height="16" rx="1.500"/><rect x="13.800" y="4" width="3" height="16" rx="1.500"/>',
  persona: '<circle cx="12" cy="7" r="4.500"/><path d="M3.500 21.500c0-5 3.500-7.500 8.500-7.500s8.500 2.500 8.500 7.500z"/>',
  candado: '<rect x="4.500" y="10" width="15" height="11.500" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  campana: '<path d="M4 18c2-2 2-4 2-8a6 6 0 0 1 12 0c0 4 0 6 2 8zM10 21h4"/>',
  escudo: '<path d="M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z"/><circle cx="12" cy="10.500" r="1.800"/><path d="M12 12.500v3"/>',
  regla: '<path d="M2.500 16L16 2.500 21.500 8 8 21.500zM6 12.500l2 2M9 9.500l3 3M12.500 6l2 2"/>',
  bandera: '<path d="M4 22V3.500c5-2.500 10 2.500 16.500 0L18 9.500l2.500 6c-6.500 2.500-11.500-2.500-16.500 0"/>',
  luna: '<path d="M21 14.500A9.500 9.500 0 1 1 10 3a7.500 7.500 0 0 0 11 11.500z"/>',
  sale: '<path d="M10 5H3.500v16h16v-6.500M14 3h7.500v7.500M21 3.500l-11 11"/>',
  info: '<circle cx="12" cy="12" r="9.500"/><path d="M12 11v6M12 7.300h.01"/>',
  duda: '<circle cx="12" cy="12" r="9.500"/><path d="M9.300 9.500a2.700 2.700 0 1 1 4 2.400c-1 .6-1.300 1-1.300 2.100M12 17h.01"/>',
};
const ico = (n, t = 24) => `<svg class="i" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

// Cada figura: [cabeza, cuerpo, músculo que trabaja, aparato]
const P = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#26282c"/><circle cx="${x}" cy="${y}" r="1.300" fill="#fff" stroke="none"/>`;
const M = (x, y) => `<path d="M${x - 3.5} ${y}h7" stroke-width="2"/><path d="M${x - 3.5} ${y - 2}v4M${x + 3.5} ${y - 2}v4" stroke-width="3"/>`;
const L = d => `<path d="${d}"/>`;
const FIG = {
  banca: u => [[11, 28], 'M16 29.500H29L36 31.500 37.500 41', 'M19 28.500L20.500 17', L('M9 34H33M13 34V42M29 34V42') + (u === 'm' ? M(21, 15) : P(21, 14.5, 6))],
  inclinado: u => [[14, 17], 'M17 22L25 33 34 33 36.500 42', 'M19 24.500L28 16', L('M12 23.500L22 37H31M23 37V43') + (u === 'm' ? M(29, 14) : P(29.5, 14.5, 6))],
  aperturas: () => [[25, 13], 'M25 19V30M25 30L18.500 33 18 42M25 30L31.500 33 32 42', 'M25 21L14.500 22 12.500 14M25 21L35.500 22 37.500 14', L('M8 8H42M8 8V43M42 8V43M12.500 9V17M37.500 9V17')],
  remo: u => [[11, 18], 'M15 21L29 25 26 34 30 42', 'M18.500 22.500L24 28 20.500 33', (u === 'm' ? M(20, 35) : P(20, 35) + L('M20 35L42 43'))],
  remosent: () => [[17, 13], 'M17 19V32L28 31 34 38', 'M17 21L23 27 30 24', L('M10 36H28M14 36V43M31 24H42M42 12V43')],
  jalon: () => [[25, 19], 'M25 25V34M25 34L18.500 36 18 43M25 34L31.500 36 32 43', 'M25 26L15.500 21 13.500 11M25 26L34.500 21 36.500 11', L('M8 12L13 10H37L42 12M25 10V3')],
  dominada: () => [[25, 14], 'M25 20V31M25 31L21 37 24 43M25 31L29 37 27 43', 'M25 21L15.500 17 14 8M25 21L34.500 17 36 8', L('M7 7H43')],
  espalda: () => [[10, 21], 'M28 28L40 38', 'M14 23L28 28', L('M24 32L32 34M28 33V44M20 44H43M38 43L42 38')],
  curl: u => [[23, 10], 'M23 16V29M23 29L21 36V44M23 29L26 36V44', 'M23 18L22.500 26 31 21', u === 'm' ? M(33, 20) : u === 'c' ? L('M31 21L42 41M42 8V44') : P(33.5, 20, 6)],
  triceps: () => [[21, 10], 'M21 16V29M21 29L19 36V44M21 29L24 36V44', 'M21 18L22.500 26 31 29', L('M31 30L41 8M42 6V44M36 6H42')],
  cabeza: u => [[21, 14], 'M21 20V31M21 31L19 37V44M21 31L24 37V44', 'M21 21L26 11 18 6', u === 'c' ? L('M18 6L41 20M42 6V44') : P(17, 6, 4.5)],
  fondos: () => [[23, 10], 'M23 16V29L30 34 27 42', 'M23 18L17 23 20 30', L('M12 31H26M14 31V44')],
  hombro: u => [[25, 14], 'M25 20V31M25 31L18.500 33 18 42M25 31L31.500 33 32 42', 'M25 21L14.500 20 15 9M25 21L35.500 20 35 9', u === 'm' ? M(15, 7.5) + M(35, 7.5) : L('M6 8H44M8 4V12M42 4V12')],
  lateral: () => [[25, 11], 'M25 17V30M25 30L21 37V44M25 30L29 37V44', 'M25 19L9.500 20M25 19L40.500 20', M(9, 22) + M(41, 22)],
  cara: () => [[17, 11], 'M17 17V30M17 30L14 37V44M17 30L21 37V44', 'M17 19L22 22 26 14', L('M26 14H42M42 6V44')],
  sentadilla: u => [[23, 11], 'M22 17L17 29', 'M17 29L29 31 25 43', u === 'q' ? L('M12 14L24 36M30 45H18M9 8V45') + P(12, 14, 4) : P(20, 17, 6)],
  muerto: () => [[12, 18], 'M16 21L29 24M18.500 22L20 34', 'M29 24L30 33 27 43', P(20, 37, 6)],
  cadera: () => [[10, 22], 'M29 27L36 27 37 42', 'M14 25L29 27', L('M7 31H17V43') + P(28, 20.5, 6)],
  bulgara: () => [[23, 9], 'M23 15V27L30 37 39 34M23 17L22 29', 'M23 27L14 31 15 43', L('M34 37H45M43 37V44') + M(22, 31)],
  extension: () => [[16, 11], 'M16 17V30', 'M16 30H28L38 26', L('M10 13V35H27M17 35V44M12 44H24') + P(38, 25, 3)],
  sentado: () => [[16, 11], 'M16 17V30', 'M16 30H29L30 41', L('M10 13V35H25M17 35V44M12 44H22') + P(33, 41, 3)],
  acostado: () => [[8, 27], 'M13 29H26', 'M26 29H35L36 18', L('M9 34H34M13 34V43M30 34V43') + P(38.5, 18, 3)],
  aduccion: () => [[25, 10], 'M25 16V28', 'M25 28L14.500 32 14 42M25 28L35.500 32 36 42', L('M18 34H32M25 34V44M10 29V37M40 29V37')],
  talon: () => [[24, 9], 'M24 15V28M24 18L31 22', 'M24 28L24 38 21 42', L('M22 44H34V41H22M33 14V41M18 13H30')],
  talonsent: () => [[16, 11], 'M16 17V30H29', 'M29 30L29 38 26 42', L('M10 13V35H24M17 35V44M26 44H36') + P(28, 25, 4)],
  prensa: () => [[9, 28], 'M13 31L22 37', 'M22 37L27 26 36 23', L('M8 35L20 43H30M31 13L42 31') + P(41, 18, 4)],
  lagartija: () => [[9, 22], 'M13 25L42 38', 'M16 26L17 38', L('M8 41H44')],
  abdomen: () => [[13, 23], 'M26 38L33 28 38 39', 'M16 28L26 38', L('M7 42H43')],
  piernas: () => [[9, 35], 'M27 37L36 17', 'M13 37H27', L('M6 41H44')],
  patada: () => [[14, 14], 'M16 20L22 30 21 43M18 22L9 27', 'M22 30L31 32 39 27', L('M8 14V44M39 28L43 44')],
  cinta: () => [[25, 9], 'M24 15L22 27M22 27L15 34 8 32M24 17L31 22 35 18M24 17L17 22', 'M22 27L30 32 27 41', L('M6 44H38L43 18H37')],
  bici: () => [[24, 9], 'M23 15L18 26M23 16L33 21', 'M18 26L28 29 25 37', L('M18 27V37M33 20V37H15M36 20H31') + P(15, 38, 5) + P(35, 38, 5)],
  remomaq: () => [[15, 17], 'M16 23L18 34 27 28 34 36M17 25L28 25', 'M16 23L18 34', L('M8 38H43M28 25H40M40 18V38') + P(40, 25, 4)],
};
const REGLAS = [[/remo \(máq/, 'remomaq'], [/inclinad.*curl|curl.*inclinad/, 'curl'], [/inclinado/, 'inclinado'], [/press de hombro|press militar/, 'hombro'], [/franc[eé]s|encima|sobre la cabeza/, 'cabeza'], [/apertura|cruce/, 'aperturas'], [/press de (banca|pecho)/, 'banca'], [/lagartija/, 'lagartija'],
  [/remo sentado/, 'remosent'], [/remo/, 'remo'], [/dominada/, 'dominada'], [/jal[oó]n de tr/, 'triceps'], [/jal[oó]n|pullover/, 'jalon'], [/extensi[oó]n de espalda/, 'espalda'], [/peso muerto/, 'muerto'], [/lateral|p[aá]jaro/, 'lateral'], [/cara/, 'cara'], [/fondos/, 'fondos'],
  [/pierna acostado/, 'acostado'], [/curl de pierna/, 'sentado'], [/extensi[oó]n de pierna/, 'extension'], [/curl/, 'curl'], [/aducci|abducci/, 'aduccion'], [/b[uú]lgara|desplante/, 'bulgara'], [/sentadilla/, 'sentadilla'], [/pantorrilla.*sentado/, 'talonsent'], [/pantorrilla/, 'talon'], [/prensa/, 'prensa'],
  [/empuje de cadera/, 'cadera'], [/patada/, 'patada'], [/elevaci[oó]n de pierna/, 'piernas'], [/abdom|crunch/, 'abdomen'], [/bici|el[ií]ptica/, 'bici'], [/cinta/, 'cinta']];
const PORGRUPO = { Pecho: 'banca', Espalda: 'remo', Hombro: 'hombro', Brazo: 'curl', Pierna: 'sentadilla', 'Glúteo': 'cadera', Abdomen: 'abdomen', Cardio: 'cinta' };
const clave = x => REGLAS.find(([r]) => r.test(x.n.toLowerCase()))?.[1];
function dibujo(x, t = 50) {
  const n = x.n.toLowerCase(), k = clave(x) || PORGRUPO[x.g] || 'curl';
  const u = /mancuerna/.test(n) ? 'm' : /cable|cuerda/.test(n) ? 'c' : /máquina|hack/.test(n) ? 'q' : 'b', [[cx, cy], c, m, a] = FIG[k](u);
  return `<svg class="dib" width="${t}" height="${t}" viewBox="-4 -2 58 54" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#26282c" stroke-width="1.600">${a}</g><path d="${c}" stroke="#8b9098" stroke-width="4.600"/><path d="${m}" stroke="#3d8bf8" stroke-width="4.600"/></g><circle cx="${cx}" cy="${cy}" r="4.200" fill="#8b9098"/></svg>`;
}

Object.assign(IC, {
  nota: '<path d="M11 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v4M13 3v5h5M17.500 15v6M14.500 18h6"/>',
  despierta: '<circle cx="12" cy="13" r="8"/><path d="M12 8.500V13l3 2M2.500 6.500l4-3.500M21.500 6.500l-4-3.500"/>',
  tres: '<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="12" cy="19" r="1.900"/></g>',
  ok: '<path d="M4.500 13l5 5L19.500 6.500"/>',
  foto: '<path d="M14 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-9M3.500 18l5-5.500 4 4 2.500-2.500 4.500 4.500M19 1.500v6M16 4.500h6"/><circle cx="9" cy="8.500" r="1.300"/>',
  lugar: '<path d="M12 22c-4-5-7-8.500-7-12.500a7 7 0 0 1 14 0C19 13.500 16 17 12 22z"/><circle cx="12" cy="9.500" r="2.500"/>',
  ojo: '<path d="M1.500 12S5.500 5 12 5s10.500 7 10.500 7-4 7-10.500 7S1.500 12 1.500 12z"/><circle cx="12" cy="12" r="3.200"/>',
  serie: '<path d="M3 3v18h8M6.500 13l4-4 3 2.500L20 5M14 18a3.500 3.500 0 0 1 6-2.500M21 18a3.500 3.500 0 0 1-6 2.500M20.500 13v2.500H18M14.500 23v-2.500H17"/>',
  penta: '<path d="M12 2.500l9.500 7-3.700 11.500H6.200L2.500 9.500zM12 7.500l5 3.700-2 6H9l-2-6zM12 2.500v10M21.500 9.500L12 12.500 2.500 9.500M17.800 21L12 12.500 6.200 21"/>',
  informe: '<path d="M5 2.500h9l5 5v14H5zM14 2.500v5h5M9 18v-4M12 18v-7M15 18v-2.500"/>',
});
// Cuerpo propio, de frente y de espalda. Se dibuja media figura y se refleja.
const MEDIO = {
  f: [['', 'M56 28.500V36L50 38V28zM82 113L88 112 90 122 85 127 82 121zM59 161L69 162.500 68 171 60 171zM60 217L67 217 72.500 227 60 228z'], ['Cuello', 'M50 28H55.500V35L50 38z'], ['Trapecio', 'M56.500 32.500L70 39 58 40.500 51 38.500z'], ['Hombros', 'M71 40C80 39.500 84.500 47 83 57.500 77.500 56 73 51 69.500 42.500z'], ['Pecho', 'M51 41L68.500 42C72 49 72 56 67 60 60 63 53 62 51 58z'], ['Bíceps', 'M74 54.500L82.500 59C84.500 67 83 75 80 80.500L74.500 76C72 68 72 60 74 54.500z'], ['Antebrazos', 'M75 78.500L83.500 81.500C87.500 92 88.500 102 87 110.500L82 111.500C78 101 74 90 75 78.500z'],
    ['Abdominales', 'M51 62.500L57.500 64.500V71.500H51zM51 73H57.500V80H51zM51 81.500H57.500V89L51 90zM51 91.500L57.500 90.500 57 101 51 106zM59 64.500L71 58 69.500 78 71 95 59 102z'], ['Abductores', 'M70 98L74 108 74 124 66.500 106z'], ['Cuádriceps', 'M62 104L69 112C75 128 73 146 69 160L59 158.500C55 142 55 124 58 108z'], ['Aductores', 'M51 109L56.500 107C54 120 54 132 55 142L51 124z'], ['Pantorrillas', 'M59 174L69 174C73.500 186 70 202 66 215L61 215C58 202 57 186 59 174z']],
  e: [['', 'M82 113L88 112 90 122 85 127 82 121zM59 165.500L68.500 165.500 68 173 60 173zM60 217L67 217 71 227 60 228z'], ['Trapecio', 'M50 28H55.500V34L68.500 40.500 58 54 50 77z'], ['Hombros', 'M71 40C80 39.500 84.500 47 83 57.500 77.500 56 73 51 69.500 42.500z'], ['Espalda Superior', 'M59.500 54.500L70 45 73 56 66 66.500 54 71z'], ['Dorsales', 'M53.500 73L67 68.500 73 60C74 72 71 84 66 93L57 91z'], ['Espalda Baja', 'M50.500 80L55.500 92.500 65 95 62 102.500 50.500 103z'], ['Tríceps', 'M74 54.500L82.500 59C84.500 67 83 75 80 80.500L74.500 76C72 68 72 60 74 54.500z'], ['Antebrazos', 'M75 78.500L83.500 81.500C87.500 92 88.500 102 87 110.500L82 111.500C78 101 74 90 75 78.500z'],
    ['Glúteos', 'M51 105L63.500 104C72 108 74 120 70.500 128L51 131z'], ['Abductores', 'M68.500 98L74.500 109 76 124 73 122 71.500 111z'], ['Isquiotibiales', 'M55.500 133L72 130.500C74.500 144 72 156 69 164.500L59 164.500C56 154 54.500 144 55.500 133z'], ['Aductores', 'M51 133L54 133 56 152 51 141z'], ['Pantorrillas', 'M59 175L69 175C73.500 186 70 202 66 215L61 215C58 202 57 186 59 175z']],
};
// nivel: { músculo: 0 a 1 }
function cuerpo(lado, nivel = {}, alto = 190, vb = '8 0 84 232') {
  const [, , w, h] = vb.split(' '), m = MEDIO[lado].map(([n, d]) => `<path d="${d}" fill="#c4c8ce" stroke="#8d929a" stroke-width="1.200" stroke-linejoin="round"/>${nivel[n] ? `<path d="${d}" fill="#3d8bf8" opacity="${nivel[n]}"/>` : ''}`).join('');
  const base = MEDIO[lado].map(([, d]) => d).join(''), k = alto > 48 || vb[0] === '8' ? 1.18 : 1;
  return `<svg height="${alto}" width="${(alto * w / h * k).toFixed(1)}" viewBox="${vb}" preserveAspectRatio="none" aria-hidden="true"><g fill="#8d929a" stroke="#8d929a" stroke-width="4" stroke-linejoin="round"><path d="${base}"/><path d="${base}" transform="matrix(-1 0 0 1 100 0)"/></g><ellipse cx="50" cy="15.500" rx="8.500" ry="12" fill="#c4c8ce"/><g>${m}</g><g transform="matrix(-1 0 0 1 100 0)">${m}</g></svg>`;
}
const ATRAS = ['Dorsales', 'Espalda Baja', 'Espalda Superior', 'Trapecio', 'Tríceps', 'Glúteos', 'Isquiotibiales', 'Pantorrillas', 'Abductores'];
const dibMusculo = n => n === 'Cardio' ? dibujo({ n: 'cinta', g: 'Cardio' }, 48) : n === 'Otro' ? otroDib : cuerpo(ATRAS.includes(n) ? 'e' : 'f', n === 'Cuerpo Entero' ? Object.fromEntries(MEDIO.f.map(([k]) => [k, 1])) : { [n]: 1 }, 48, n === 'Cuerpo Entero' ? '-66 0 232 232' : /Cuád|Glút|Isqui|Aduc|Abduc/.test(n) ? '-5 80 110 110' : n === 'Pantorrillas' ? '-5 125 110 110' : '-5 20 110 110');
const otroDib = '<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g fill="#8b9098"><circle cx="15" cy="24" r="2.500"/><circle cx="24" cy="24" r="2.500"/><circle cx="33" cy="24" r="2.500"/></g></svg>';
const APARATO = { Ninguno: () => cuerpo('f', {}, 44), Barra: '<path d="M4 24H44" stroke-width="2"/><path d="M11 15V33M37 15V33" stroke-width="5"/><path d="M6.500 19V29M41.500 19V29" stroke-width="3"/>', Disco: '<circle cx="24" cy="24" r="16" fill="#26282c"/><circle cx="24" cy="24" r="11" stroke="#6b6f76"/><circle cx="24" cy="24" r="3" fill="#fff" stroke="none"/>', Mancuerna: '<path d="M15 24H33" stroke-width="4"/><path d="M13 16V32M35 16V32" stroke-width="7"/>',
  'Máquina': '<path d="M12 42V7H36V42M8 42H40M24 7V16M16 16H32" stroke-width="2"/><path d="M18 26H30V38H18zM18 30H30M18 34H30" stroke-width="1.800"/>', 'Pesa Rusa': '<path d="M17 20C13 8 35 8 31 20" stroke-width="4"/><circle cx="24" cy="29" r="11" fill="#26282c"/>', 'Banda de Resistencia': '<path d="M10 14L30 10 38 34 18 38z" fill="#3d8bf8" stroke="#3d8bf8"/><path d="M16 13L24 37" stroke="#fff"/>', 'Banda de Suspensión': '<path d="M24 5L15 30M24 5L33 30M11 30H19M29 30H37M11 30Q15 42 19 30M29 30Q33 42 37 30" stroke-width="2.200"/>' };
const dibAparato = n => { const a = APARATO[n]; return !a ? otroDib : typeof a === 'function' ? a() : `<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#26282c" stroke-linecap="round" stroke-linejoin="round">${a}</g></svg>`; };

Object.assign(IC, {
  copia: '<path d="M8 6.500V4a1.500 1.500 0 0 1 1.500-1.500h5L20 8v7.500a1.500 1.500 0 0 1-1.500 1.500H16M14.500 2.500V8H20"/><rect x="4" y="7" width="11.500" height="14.500" rx="1.500"/>',
  orden: '<path d="M7.500 3v17.500M4 17l3.500 3.500L11 17M16.500 21V3.500M13 7l3.500-3.500L20 7"/>',
  cambia: '<path d="M3 11a9 9 0 0 1 16-4.500M21 13a9 9 0 0 1-16 4.500M19.500 2v5h-5M4.500 22v-5h5"/>',
  arr: '<path d="M12 20V4M5.500 10.500L12 4l6.500 6.500"/>', aba: '<path d="M12 4v16M5.500 13.500L12 20l6.500-6.500"/>',
  pesita: '<path d="M8 12h8M1.500 12h2M20.500 12h2" stroke-width="3"/><g fill="currentColor" stroke="none"><rect x="6" y="5.500" width="3.500" height="13" rx="1"/><rect x="14.500" y="5.500" width="3.500" height="13" rx="1"/><rect x="2.500" y="8" width="3" height="8" rx="1"/><rect x="18.500" y="8" width="3" height="8" rx="1"/></g>',
  fuego: '<path d="M12.500 2c.5 4-4.500 6-6 10.500C5 17.500 8 22 12 22s7.500-3.500 6.500-8.500c-.4-2-1.500-3.500-2.500-4.500 0 1.500-.5 2.500-1.500 3C15 8 14.500 4.500 12.500 2z" fill="#f0643c" stroke="none"/><path d="M12 21c-2 0-3.500-1.500-3.200-3.500.3-1.700 1.900-2.300 2.400-4 1.800 1 3.800 2.700 3.800 4.700 0 1.600-1.300 2.800-3 2.800z" fill="#fbd05a" stroke="none"/>',
  lunaz: '<path d="M21 14.500A9.500 9.500 0 1 1 10 3a7.500 7.500 0 0 0 11 11.500z" fill="#3d8bf8" stroke="none"/>',
  teclado: '<rect x="2.500" y="3.500" width="19" height="13" rx="2"/><path d="M6.500 7.500h.01M10 7.500h.01M14 7.500h.01M17.500 7.500h.01M6.500 10.300h.01M10 10.300h.01M14 10.300h.01M17.500 10.300h.01M8.500 13.200h7M9.500 19.500l2.500 2.500 2.500-2.500"/>',
  menos: '<path d="M4 12h16"/>', sigue: '<path d="M4 12h16M13 5l7 7-7 7"/>', borra: '<path d="M8.500 5H20a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 20 19H8.500L2.500 12zM11.500 9.500l5 5M16.500 9.500l-5 5"/>',
});

// Indicaciones propias, por tipo de movimiento.
const PASOS = {
  banca: ['Recuéstate con los ojos debajo de la barra y los dos pies firmes en el piso.', 'Junta los omóplatos y agarra un poco más abierto que tus hombros.', 'Baja despacio hasta la mitad del pecho, con los codos algo cerrados.', 'Empuja hacia arriba hasta estirar los brazos, sin despegar la cadera.'],
  inclinado: ['Pon el respaldo entre 30 y 45 grados y apoya bien la espalda.', 'Junta los omóplatos y agarra un poco más abierto que tus hombros.', 'Baja despacio hacia la parte alta del pecho.', 'Empuja hacia arriba sin encoger los hombros.'],
  aperturas: ['Ajusta el asiento para que las manos queden a la altura del pecho.', 'Deja los codos un poco doblados y no cambies ese ángulo.', 'Junta las manos al frente apretando el pecho.', 'Regresa despacio hasta sentir que el pecho se estira, sin dolor.'],
  cruce: ['Pon las poleas arriba, toma una en cada mano y da un paso al frente.', 'Inclínate un poco y deja los codos algo doblados.', 'Junta las manos frente a la cadera apretando el pecho.', 'Regresa despacio sin que los brazos pasen muy atrás de los hombros.'],
  remo: ['Dobla un poco las rodillas e inclina el torso con la espalda recta.', 'Aprieta el abdomen y deja colgar los brazos.', 'Jala hacia el abdomen llevando los codos hacia atrás.', 'Baja despacio sin redondear la espalda.'],
  remosent: ['Siéntate con el pecho alto y las rodillas un poco dobladas.', 'Empieza el jalón juntando los omóplatos.', 'Lleva el agarre al abdomen sin echarte hacia atrás.', 'Regresa despacio hasta estirar los brazos.'],
  jalon: ['Ajusta el rodillo para que los muslos queden firmes.', 'Agarra la barra más abierto que tus hombros y saca el pecho.', 'Baja la barra hacia la parte alta del pecho llevando los codos abajo.', 'Sube despacio hasta estirar los brazos.'],
  pullover: ['Párate frente a la polea alta y da un paso hacia atrás.', 'Inclínate un poco, con los brazos casi rectos.', 'Baja el agarre hasta los muslos usando la espalda.', 'Regresa despacio hasta que las manos queden a la altura de la cabeza.'],
  dominada: ['Cuélgate con las manos más abiertas que tus hombros.', 'Aprieta el abdomen para no balancearte.', 'Sube llevando los codos hacia las costillas.', 'Baja despacio hasta estirar los brazos.'],
  espalda: ['Ajusta el banco para que el borde quede debajo de la cadera.', 'Cruza los brazos sobre el pecho y deja la espalda recta.', 'Baja despacio doblándote desde la cadera.', 'Sube hasta quedar en línea recta, sin arquearte de más.'],
  curl: ['Pon los codos a los lados del cuerpo.', 'Sube el peso doblando solo los codos.', 'Aprieta el bíceps un segundo arriba.', 'Baja despacio hasta casi estirar los brazos, sin balancearte.'],
  triceps: ['Párate frente a la polea con los codos pegados al cuerpo.', 'Empuja hacia abajo hasta estirar los brazos.', 'Aprieta el tríceps un segundo.', 'Sube despacio sin mover los codos.'],
  cabeza: ['Lleva el peso por encima de la cabeza, con los codos apuntando al frente.', 'Aprieta el abdomen para no arquear la espalda.', 'Dobla los codos y baja el peso detrás de la cabeza.', 'Estira los brazos sin abrir los codos.'],
  frances: ['Recuéstate y sostén el peso arriba, con los brazos rectos.', 'Deja los codos quietos, apuntando al techo.', 'Dobla los codos y baja el peso hacia la frente, despacio.', 'Estira los brazos para volver arriba.'],
  fondos: ['Apoya las manos y estira los brazos, con los hombros abajo.', 'Baja despacio doblando los codos hacia atrás.', 'Detente cuando los codos queden cerca de 90 grados.', 'Empuja hasta estirar los brazos.'],
  hombro: ['Apoya la espalda y pon el peso a la altura de los hombros.', 'Aprieta el abdomen.', 'Empuja hacia arriba hasta casi estirar los brazos.', 'Baja despacio hasta la altura de las orejas.'],
  lateral: ['Párate derecho con una mancuerna en cada mano.', 'Dobla un poco los codos.', 'Sube los brazos hacia los lados hasta la altura de los hombros.', 'Baja despacio sin balancearte.'],
  pajaro: ['Inclina el torso hacia adelante con la espalda recta.', 'Deja colgar las mancuernas, con los codos un poco doblados.', 'Abre los brazos hacia los lados juntando los omóplatos.', 'Baja despacio.'],
  cara: ['Pon la polea a la altura de la cara y toma la cuerda.', 'Da un paso atrás hasta sentir tensión.', 'Jala hacia la cara abriendo los codos hacia los lados.', 'Regresa despacio sin adelantar los hombros.'],
  sentadilla: ['Pon los pies al ancho de los hombros, con las puntas un poco hacia afuera.', 'Aprieta el abdomen y deja la espalda recta.', 'Baja doblando rodillas y cadera, con las rodillas hacia las puntas de los pies.', 'Sube empujando con todo el pie.'],
  muerto: ['Párate con los pies al ancho de la cadera y la barra pegada al cuerpo.', 'Dobla un poco las rodillas y lleva la cadera hacia atrás.', 'Baja la barra rozando las piernas, con la espalda recta.', 'Sube llevando la cadera al frente y aprieta los glúteos.'],
  pisomuerto: ['Pon la barra sobre la mitad de tus pies.', 'Baja la cadera, agarra la barra y deja la espalda recta.', 'Aprieta el abdomen y empuja el piso con los pies.', 'Termina de pie, sin echarte hacia atrás, y baja con control.'],
  cadera: ['Apoya la parte alta de la espalda en el banco y pon la barra sobre la cadera, con una almohadilla.', 'Pon los pies al ancho de la cadera.', 'Sube la cadera hasta que el torso quede paralelo al piso.', 'Aprieta los glúteos un segundo y baja despacio.'],
  bulgara: ['Párate delante de un banco y apoya atrás el empeine de un pie.', 'Pon casi todo el peso en la pierna de adelante.', 'Baja despacio hasta que el muslo quede casi paralelo al piso.', 'Sube empujando con el pie de adelante. Haz las mismas con cada pierna.'],
  desplante: ['Párate derecho con una mancuerna en cada mano.', 'Da un paso largo al frente.', 'Baja hasta que la rodilla de atrás casi toque el piso.', 'Empuja con el pie de adelante para volver y cambia de pierna.'],
  extension: ['Ajusta el respaldo para que la rodilla quede en línea con el eje de la máquina.', 'Pon el rodillo sobre los tobillos.', 'Estira las piernas y aprieta un segundo arriba.', 'Baja despacio.'],
  sentado: ['Ajusta el asiento para que la rodilla quede en línea con el eje de la máquina.', 'Pon el rodillo detrás de los tobillos.', 'Dobla las rodillas llevando los talones hacia abajo.', 'Regresa despacio hasta casi estirar las piernas.'],
  acostado: ['Recuéstate boca abajo con las rodillas justo fuera del banco.', 'Pon el rodillo detrás de los tobillos.', 'Lleva los talones hacia los glúteos sin despegar la cadera.', 'Baja despacio.'],
  aduccion: ['Siéntate con las piernas abiertas y las almohadillas por dentro de las rodillas.', 'Apoya bien la espalda.', 'Junta las piernas despacio y aprieta un segundo.', 'Regresa con control, sin forzar la apertura.'],
  abduccion: ['Siéntate con las piernas juntas y las almohadillas por fuera de las rodillas.', 'Apoya bien la espalda.', 'Abre las piernas empujando con las rodillas.', 'Aprieta un segundo y regresa despacio.'],
  talon: ['Apoya la punta de los pies en el borde y deja los talones en el aire.', 'Sube los talones lo más que puedas.', 'Aprieta un segundo arriba.', 'Baja despacio hasta sentir que la pantorrilla se estira.'],
  talonsent: ['Siéntate con la almohadilla sobre los muslos, cerca de las rodillas.', 'Apoya la punta de los pies en la base.', 'Sube los talones y aprieta un segundo.', 'Baja despacio hasta sentir que la pantorrilla se estira.'],
  prensa: ['Apoya bien la espalda y pon los pies al ancho de los hombros.', 'Quita los seguros y baja despacio.', 'Detente antes de que la cadera se despegue del asiento.', 'Empuja con todo el pie, sin bloquear las rodillas.'],
  lagartija: ['Pon las manos un poco más abiertas que tus hombros.', 'Forma una línea recta de la cabeza a los talones.', 'Baja hasta que el pecho quede cerca del piso.', 'Empuja hacia arriba sin hundir la cadera.'],
  abdomen: ['Recuéstate con las rodillas dobladas.', 'Pon las manos junto a la cabeza, sin jalar el cuello.', 'Sube los hombros apretando el abdomen y suelta el aire.', 'Baja despacio.'],
  crunchp: ['Arrodíllate frente a la polea alta y pon la cuerda junto a la cabeza.', 'Deja la cadera quieta.', 'Dobla el torso hacia abajo apretando el abdomen.', 'Sube despacio.'],
  piernas: ['Recuéstate con las piernas estiradas y las manos a los lados.', 'Pega la espalda baja al piso.', 'Sube las piernas hasta que apunten al techo.', 'Baja despacio sin tocar el piso.'],
  patada: ['Engancha el tobillo a la polea baja y sujétate de la máquina.', 'Inclínate un poco, con el abdomen apretado.', 'Lleva la pierna hacia atrás apretando el glúteo.', 'Regresa despacio. Haz las mismas con cada pierna.'],
  cinta: ['Engancha la pinza de seguridad y empieza despacio.', 'Sube la velocidad poco a poco.', 'Mira al frente y no te cuelgues de los barandales.', 'Al final baja el ritmo un par de minutos antes de detenerla.'],
  bici: ['Ajusta la altura para que la rodilla quede un poco doblada abajo.', 'Empieza con poca resistencia.', 'Mantén un ritmo parejo, con la espalda derecha.', 'Baja el ritmo antes de terminar.'],
  eliptica: ['Sube despacio, sujetándote de los barandales fijos.', 'Pon los pies completos sobre los pedales.', 'Mantén la espalda derecha y mueve brazos y piernas a un ritmo parejo.', 'Baja el ritmo y espera a que se detenga para bajarte.'],
  pechomaq: ['Ajusta el asiento para que las manos queden a la altura de la mitad del pecho.', 'Apoya la espalda y junta los omóplatos.', 'Empuja hasta casi estirar los brazos.', 'Regresa despacio sin que el peso golpee.'],
  bancaman: ['Siéntate con las mancuernas sobre los muslos y recuéstate con ellas junto al pecho.', 'Junta los omóplatos y pon los dos pies firmes en el piso.', 'Empuja hacia arriba hasta casi estirar los brazos.', 'Baja despacio hasta la altura del pecho, con los codos algo cerrados.'],
  militar: ['Párate con los pies al ancho de la cadera y la barra a la altura de las clavículas.', 'Aprieta el abdomen y los glúteos.', 'Empuja la barra hacia arriba, moviendo un poco la cabeza hacia atrás para que pase.', 'Baja despacio hasta las clavículas, sin arquear la espalda.'],
  predicador: ['Ajusta el asiento para que las axilas queden en el borde del apoyo.', 'Apoya bien la parte de atrás de los brazos.', 'Sube el peso doblando solo los codos.', 'Baja despacio hasta casi estirar los brazos.'],
  remomaq: ['Ajusta las correas sobre los pies y siéntate derecho.', 'Empuja primero con las piernas.', 'Después echa un poco el torso atrás y jala al abdomen.', 'Regresa en orden: brazos, torso y piernas.'],
};
const ESP = [[/elíptica/, 'eliptica'], [/press de pecho \(máq/, 'pechomaq'], [/^press de banca \(manc/, 'bancaman'], [/press militar/, 'militar'], [/predicador/, 'predicador'], [/cruce/, 'cruce'], [/pullover/, 'pullover'], [/pájaro/, 'pajaro'], [/francés/, 'frances'], [/abducci/, 'abduccion'], [/desplante/, 'desplante'], [/crunch/, 'crunchp']];
const pasos = x => x.id.startsWith('x-') ? null : PASOS[ESP.find(([r]) => r.test(x.n.toLowerCase()))?.[1] || (/^peso muerto \(/i.test(x.n) ? 'pisomuerto' : clave(x))] || null;
