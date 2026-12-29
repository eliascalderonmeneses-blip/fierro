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
  [/piernas? acostado/, 'acostado'], [/curl de pierna/, 'sentado'], [/extensi[oó]n de pierna/, 'extension'], [/curl/, 'curl'], [/aducci|abducci/, 'aduccion'], [/b[uú]lgara|desplante/, 'bulgara'], [/sentadilla/, 'sentadilla'], [/pantorrilla.*sentado/, 'talonsent'], [/pantorrilla/, 'talon'], [/prensa/, 'prensa'],
  [/empuje de cadera/, 'cadera'], [/patada/, 'patada'], [/elevaci[oó]n de pierna/, 'piernas'], [/abdom|crunch/, 'abdomen'], [/bici|el[ií]ptica/, 'bici'], [/cinta/, 'cinta']];
// Más figuras: planchas, saltos, cargadas, caminar con peso y demás.
const SUELO = L('M5 44H45'), K = (x, y) => `<path d="M${x - 2.5} ${y}C${x - 5} ${y - 7} ${x + 5} ${y - 7} ${x + 2.5} ${y}" stroke-width="2"/><circle cx="${x}" cy="${y + 3.5}" r="4.300" fill="#26282c"/>`;
const peso = (u, x, y, r = 5) => u === 'n' ? '' : u === 'm' ? M(x, y) : u === 'k' ? K(x, y) : P(x, y, r);
Object.assign(FIG, {
  sentadilla: u => [[23, 11], 'M22 17L17 29', 'M17 29L29 31 25 43', u === 'q' ? L('M12 14L24 36M30 45H18M9 8V45') + P(12, 14, 4) : u === 'n' || u === 'c' ? L('M23 20L35 21') + SUELO : u === 'b' ? P(20, 17, 6) : L('M22 19L30 23') + peso(u, 32, 22)],
  bulgara: u => [[23, 9], 'M23 15V27L30 37 39 34M23 17L22 29', 'M23 27L14 31 15 43', L('M34 37H45M43 37V44') + (u === 'b' ? P(23, 16, 5) : peso(u, 22, 31))],
  desplante: u => [[23, 8], 'M23 14V27L31 34 34 43 41 43M23 17L22 27', 'M23 27L13 31 13 43', SUELO + (u === 'b' ? P(23, 15, 5) : peso(u, 22, 30))],
  cadera: u => [[10, 22], 'M29 27L36 27 37 42', 'M14 25L29 27', L('M7 31H17V43') + (u === 'n' ? '' : u === 'm' ? M(28, 21) : P(28, 20.5, 6))],
  puente: u => [[9, 38], 'M29 29L36 29 37 42M14 39L22 42', 'M14 38L29 29', SUELO + (u === 'n' ? '' : u === 'm' ? M(28, 23) : P(28, 22, 5))],
  plancha: () => [[9, 25], 'M14 27L43 40M15 28V40H23', 'M18 28.500L32 35', L('M5 44H46')],
  planchal: () => [[10, 20], 'M14 23L43 40M15 25L14 40H22M15 23L20 11', 'M20 26.500L32 33.500', L('M5 44H46')],
  escalador: () => [[9, 21], 'M14 23L31 30 45 41M15 24V41', 'M31 30L22 35 28 41', L('M5 44H46')],
  encoge: u => [[25, 10], 'M25 17V31M25 31L21 37V44M25 31L29 37V44M17 20V31M33 20V31', 'M25 18L17 20M25 18L33 20', u === 'm' ? M(17, 34) + M(33, 34) : L('M8 32H42') + P(8, 32, 4) + P(42, 32, 4)],
  frontal: u => [[20, 10], 'M20 16V29M20 29L17 36V44M20 29L23 36V44', 'M20 18L35 19', u === 'c' ? L('M35 19L43 43') : u === 'm' ? M(38, 19) : P(38, 19, 5)],
  removert: u => [[25, 9], 'M25 15V30M25 30L21 37V44M25 30L29 37V44', 'M25 17L14 17 21 26M25 17L36 17 29 26', u === 'm' ? M(20, 28) + M(30, 28) : L('M11 28H39') + P(11, 28, 4) + P(39, 28, 4)],
  patadat: () => [[11, 18], 'M15 21L29 25 26 34 30 43', 'M18 22L27 19 37 24', M(39, 25)],
  muneca: () => [[14, 11], 'M14 17V31H27V43M14 20L19 28', 'M19 28L31 27 36 22', L('M8 35H21M10 35V44M19 35V44') + P(37, 21, 4)],
  buenos: () => [[10, 19], 'M29 26L31 35 27 43', 'M14 21L29 26', P(17, 17, 5) + SUELO],
  superman: () => [[11, 29], 'M15 33L5 26', 'M16 33L29 37 45 30', SUELO],
  birddog: () => [[12, 20], 'M16 24L31 26M31 26V42M16 24V42', 'M16 24L4 18M31 26L46 22', SUELO],
  colgado: () => [[25, 14], 'M25 20V31M25 21L19 15 18 7M25 21L31 15 32 7', 'M25 31L42 30', L('M10 6H40')],
  colgarse: () => [[25, 15], 'M25 21V33M25 33L23 44M25 33L27 44', 'M25 22L20 15 19 7M25 22L30 15 31 7', L('M10 6H40')],
  ruso: u => [[17, 14], 'M22 35L33 27 43 33', 'M18 20L22 35M18 22L28 29', SUELO + (u === 'n' ? '' : P(31, 30, 4))],
  rueda: () => [[17, 24], 'M21 27L34 31 36 42 45 42M19 28L10 36', 'M21 27L34 31', P(9, 38, 4) + SUELO],
  uve: () => [[13, 21], 'M16 26L30 24', 'M16 26L24 39 38 21', SUELO],
  pies: () => [[8, 38], 'M13 39H25M13 38L24 27', 'M25 39L29 20', SUELO],
  inclina: u => [[33, 14], 'M24 31L20 38V44M24 31L28 38V44M30 20L35 32', 'M24 31Q24 24 30 20', u === 'n' ? SUELO : M(36, 34)],
  salto: () => [[25, 8], 'M25 14V26M25 16L17 9M25 16L33 9', 'M25 26L17 30 19 39M25 26L33 30 31 39', SUELO],
  cajon: u => [[20, 8], 'M20 14V26L15 34 14 44M20 17L18 26', 'M20 26L30 27 31 35', L('M26 36H43V45H26z') + (u === 'n' ? '' : M(18, 29))],
  carga: u => [[25, 8], 'M25 14V27M25 16L19 21V29M25 16L31 21V29', 'M25 27L17 35 14 43M25 27L31 35 37 42', M(19, 32) + M(32, 32)],
  trineo: () => [[25, 15], 'M22 20L13 30M23 21L34 25', 'M13 30L19 36 11 43M13 30L6 36 3 43', L('M35 16V43H46M35 43') + P(41, 37, 4)],
  correr: () => [[27, 8], 'M26 14L22 26M25 16L32 21 37 17M25 16L16 19 14 25', 'M22 26L31 30 28 41M22 26L16 34 6 33', SUELO],
  nadar: () => [[13, 21], 'M18 24L32 27M32 27L45 24M32 27L44 32', 'M18 23L11 13 3 18', L('M4 36q5-5 10 0t10 0 10 0 10 0M4 42q5-5 10 0t10 0 10 0 10 0')],
  escaladora: () => [[21, 8], 'M21 14V27M21 17L31 21', 'M21 27L30 28 30 35M21 27L18 35 18 41', L('M11 43H22V37H34V30H44M32 30V17')],
  cuerda: () => [[25, 12], 'M25 18V29M25 19L16 26M25 19L34 26', 'M25 29L21 35 23 41M25 29L29 35 27 41', L('M15 26C1 8 12 2 25 2S49 8 35 26M16 27C14 50 36 50 34 27')],
  batalla: () => [[14, 11], 'M14 17V29M14 29L20 36 18 44M14 29L9 36 8 44', 'M14 19L26 17M14 21L26 26', L('M27 17C32 9 34 25 40 17S45 29 48 38M27 26C32 19 34 35 40 30S45 42 48 43')],
  boxeo: () => [[18, 10], 'M18 16V29M18 29L12 37 10 44M18 29L25 36 27 44', 'M18 19L34 17M18 20L25 25 28 19', P(37, 17, 3.500) + P(29, 17, 3)],
  pared: () => [[15, 13], 'M15 19V31', 'M15 31H29V43', L('M9 5V44H42')],
  yoga: () => [[18, 32], 'M25 16L38 42', 'M25 16L13 40', SUELO],
  estira: () => [[22, 18], 'M13 37L41 37', 'M18 23L13 36M19 25L36 33', SUELO],
  manos: u => [[25, 34], 'M25 28V16M25 16L22 9 23 2M25 16L28 9 27 2', 'M25 28L18 34 19 43M25 28L32 34 31 43', SUELO],
  cargada: u => u === 'k' || u === 'm' ? [[22, 9], 'M22 15V28M22 28L16 34V44M22 28L28 34V44', 'M22 17L30 23 29 15', u === 'k' ? K(33, 14) : M(31, 13)] : [[25, 9], 'M25 15V28M25 28L16 33 18 43M25 28L34 33 32 43', 'M25 17L15 22 18 16M25 17L35 22 32 16', L('M5 16H45') + P(6, 16, 5) + P(44, 16, 5)],
  arranque: u => u === 'k' || u === 'm' ? [[23, 14], 'M23 20V31M23 31L15 35 17 44M23 31L31 35 29 44M23 22L16 29', 'M23 21L31 14 31 7', u === 'k' ? K(31, 4) : M(31, 5)] : [[25, 17], 'M25 23V32M25 32L16 35 18 44M25 32L34 35 32 44', 'M25 24L14 17 12 8M25 24L36 17 38 8', L('M3 7H47') + P(5, 7, 5) + P(45, 7, 5)],
  swing: () => [[18, 11], 'M18 18L33 19M16 30L22 36 20 44M16 30L11 37 10 44', 'M18 17L16 30', K(36, 19)],
  turca: () => [[10, 34], 'M15 37L30 39 37 29 41 42', 'M16 35L18 19', K(18, 13) + SUELO],
  cuello: () => [[8, 25], 'M18 30H42', 'M18 30L12 27', L('M16 35H45M20 35V44M41 35V44')],
  sumo: u => [[25, 10], 'M25 16V29', 'M25 29L13 33 12 43M25 29L37 33 38 43', SUELO + (u === 'n' ? '' : L('M25 18V32') + (u === 'b' ? L('M8 34H42') + P(9, 34, 4) + P(41, 34, 4) : peso(u, 25, 35)))],
  abrepierna: u => [[22, 9], 'M22 15V28M22 28V44M22 17L15 22', 'M22 28L36 38', u === 'c' ? L('M10 7V44M10 41L36 38') : SUELO],
  hidrante: () => [[11, 22], 'M15 26L31 27M15 26V42M31 27V42', 'M31 27L41 24 42 33', SUELO],
  almeja: () => [[8, 33], 'M13 36L27 38L37 41 28 43', 'M27 38L36 28 38 39', SUELO],
  pisopatada: () => [[11, 22], 'M15 26L31 27M15 26V42M31 27V42', 'M31 27L41 22 40 11', SUELO],
  nordico: () => [[15, 14], 'M31 36L30 42 45 42M19 21L17 30', 'M17 19L31 36', SUELO + L('M43 38V45')],
  curlpie: () => [[21, 9], 'M21 15V28M21 28V44M21 17L31 20', 'M22 28L25 37 36 34', L('M33 15V44') + P(38, 34, 3)],
  lado: () => [[15, 12], 'M17 18L19 29M19 29L41 43M17 20L25 25', 'M19 29L10 33 11 43', SUELO],
  invertido: () => [[13, 23], 'M17 26L43 42', 'M19 27L21 11', L('M10 10H32M12 10V44')],
  balon: () => [[25, 16], 'M25 22V32M25 32L20 38V44M25 32L30 38V44', 'M25 23L17 15 22 8M25 23L33 15 28 8', P(25, 5, 4.500)],
  pallof: () => [[17, 10], 'M17 28L12 36V44M17 28L23 36V44M17 19L31 20', 'M17 16V28', L('M31 20H43M43 5V44')],
  landmine: () => [[17, 10], 'M17 16V29M17 29L12 36V44M17 29L23 36V44', 'M17 19L26 24 31 16', L('M31 15L46 43') + P(32, 15, 4)],
  frontallever: () => [[12, 25], 'M17 26L45 27M18 26L22 7M22 7', 'M17 26L33 26.500', L('M10 6H36')],
  escuadra: () => [[20, 13], 'M20 19V31M20 21L17 32', 'M20 31H41', L('M10 34H24M12 34V44M22 34V44')],
  hiperinv: () => [[9, 25], 'M14 27H27', 'M27 27L44 25', L('M12 31H29M16 31V44M26 31V44')],
  oso: () => [[9, 24], 'M14 27L31 23M15 27V42', 'M31 23L27 33 34 41', SUELO],
  jalpies: () => [[13, 18], 'M17 21L30 25 32 34 28 43M19 23L26 33', 'M30 25L32 34 28 43', L('M26 33L45 38M45 28V44')],
  yalta: u => [[23, 11], 'M23 17V30M23 30L19 37V44M23 30L27 37V44', 'M23 19L13 9M23 19L33 9', u === 'c' ? L('M13 9L4 40M33 9L42 40') : M(12, 6) + M(34, 6)],
  patin: () => [[29, 11], 'M26 17L18 26M26 18L34 25M25 19L16 15', 'M18 26L27 32 25 41M18 26L10 35 3 37', L('M19 44H33M1 40L6 41')],
  esqui: () => [[24, 11], 'M23 17L17 27M22 19L31 24', 'M17 27L26 32 22 41', L('M8 38L40 46M31 24L26 42')],
});
// Van antes que las reglas generales porque sus nombres comparten palabras.
REGLAS.unshift([/remo \(máq/, 'remomaq'], [/remo de esquí/, 'triceps'], [/plancha lateral/, 'planchal'], [/plancha frontal|elevación frontal colgado/, 'frontallever'], [/remo en plancha|^plancha|hueco/, 'plancha'], [/escaladores/, 'escalador'], [/escaladora/, 'escaladora'], [/encogimiento/, 'encoge'], [/elevación frontal/, 'frontal'], [/remo vertical|jalón alto/, 'removert'],
  [/patada de tríceps/, 'patadat'], [/muñeca/, 'muneca'], [/buenos días/, 'buenos'], [/superman/, 'superman'], [/perro de caza|bicho/, 'birddog'], [/(rodillas|piernas) (colgado|en paralelas)|pies a la barra/, 'colgado'], [/colgarse|escapular/, 'colgarse'], [/giro ruso/, 'ruso'], [/rueda/, 'rueda'], [/en v$|navaja|libélula/, 'uve'], [/toque de puntas|bandera|aleteo|tijeras de abdomen|elevación de (piernas|rodillas)/, 'pies'], [/inclinación lateral/, 'inclina'],
  [/en la pared$/, 'pared'], [/pullover \(manc/, 'banca'], [/lanzamiento|azotes|elevación sobre la cabeza/, 'balon'], [/subida al cajón/, 'cajon'], [/caminata del oso/, 'oso'], [/caminata/, 'carga'], [/desplantes? con salto|salto (lateral )?al cajón|saltos|con salto|burpee|aeróbico/, 'salto'], [/trineo/, 'trineo'], [/correr|carreras|caminar|senderismo|rodillas altas|intervalos|calentamiento/, 'correr'], [/natación/, 'nadar'], [/saltar la cuerda/, 'cuerda'], [/batalla/, 'batalla'], [/boxeo/, 'boxeo'], [/patinaje/, 'patin'], [/^esquí|nieve/, 'esqui'], [/escalada/, 'dominada'], [/abajo$|yoga/, 'yoga'], [/estiramiento|pilates/, 'estira'],
  [/lagartijas en parada|parada de manos/, 'manos'], [/pica/, 'yoga'], [/arranque|sobre la cabeza|entrada bajo/, 'arranque'], [/cargada|envión|sentadilla con empuje/, 'cargada'], [/balanceo \(pesa/, 'swing'], [/turca/, 'turca'], [/cuello/, 'cuello'], [/sumo/, 'sumo'], [/aducción de cadera \(cable|abducción de cadera \(cable|lateral de pierna|pasos laterales/, 'abrepierna'], [/hidrantes/, 'hidrante'], [/almeja/, 'almeja'], [/glúteo en el piso/, 'pisopatada'],
  [/nórdico|glúteo e isquios/, 'nordico'], [/pierna de pie/, 'curlpie'], [/desplante lateral|sentadilla lateral/, 'lado'], [/remo invertido|remo bajo \(sus/, 'invertido'], [/pallof|giro de torso|rotación de torso/, 'pallof'], [/barra anclada/, 'landmine'], [/escuadra/, 'escuadra'], [/inversa \(máq/, 'hiperinv'], [/entre las piernas/, 'jalpies'], [/elevación en y/, 'yalta'], [/puente|bombeo/, 'puente'], [/apretado|hexagonal \(manc|svend|press de pecho \(disco/, 'banca'], [/press en el piso|press jm|declinado \((barra|manc|máq)|agarre (abierto|cerrado) \(barra/, 'banca'],
  [/tríceps (sentado|\(máq)/, 'fondos'], [/extensión de tríceps \(cable/, 'triceps'], [/press de tríceps|extensión de tríceps/, 'cabeza'], [/press arnold|press con impulso|halo|vuelta al cuerpo/, 'hombro'], [/vuelta al mundo|aperturas hacia/, 'lateral'], [/remo inclinado/, 'remo'], [/pecho apoyado/, 'remo'], [/curl .*inclinado|curl martillo inclinado/, 'curl'], [/lagartijas/, 'lagartija'], [/press de pecho inclinado/, 'inclinado'], [/peso muerto|jalón de cargada/, 'muerto'], [/desplante|dividida/, 'desplante'], [/muscle up|colgado/, 'dominada'], [/tracción/, 'jalon'], [/patada/, 'patada'], [/gemelos sentado/, 'talonsent'], [/gemelos/, 'talon'], [/codo a rodilla|crunch|toques de talón/, 'abdomen'], [/toques de hombro/, 'plancha']);
const PORGRUPO = { Pecho: 'banca', Espalda: 'remo', Hombro: 'hombro', Brazo: 'curl', Pierna: 'sentadilla', 'Glúteo': 'cadera', Abdomen: 'abdomen', Cardio: 'cinta', Cuerpo: 'salto' };
const CLAVES = new Map();
const clave = x => { if (!CLAVES.has(x.n)) CLAVES.set(x.n, REGLAS.find(([r]) => r.test(x.n.toLowerCase()))?.[1]); return CLAVES.get(x.n); };
// Dibujos propios de dos posiciones, para los ejercicios que no están en las colecciones.
const TR = 'M25 18V30M25 30L20 37V44M25 30L30 37V44', DOS = {
  '582ADA23': [[[25, 11], TR, 'M25 19L11 18M25 19L39 18', L('M3 4V44M47 4V44M11 18L3 7M39 18L47 7')], [[25, 11], TR, 'M25 19L13 18 19 10M25 19L37 18 31 10', L('M3 4V44M47 4V44M19 10L3 7M31 10L47 7')]],
  '72297E8C': [[[22, 10], 'M22 16V29M22 29L20 36V44M22 29L25 36V44', 'M22 18L22 27 30 31', L('M32 25V33') + P(32, 24, 3) + P(32, 34, 3)], [[22, 10], 'M22 16V29M22 29L20 36V44M22 29L25 36V44', 'M22 18L23 27 30 20', L('M32 13V21') + P(32, 12, 3) + P(32, 22, 3)]],
  'E23F1F2B': [[[25, 15], 'M25 21V31M25 31L17 34 18 42M25 31L32 37 31 45', 'M25 21L18 15 17 6M25 21L33 21 35 14', P(17, 5, 2) + P(35, 13, 2) + P(18, 44, 2) + P(31, 46, 2) + P(41, 28, 2) + P(9, 24, 2)], [[25, 11], 'M25 17V27M25 27L18 33 19 42M25 27L33 30 32 38', 'M25 17L17 18 15 11M25 17L32 12 33 3', P(17, 5, 2) + P(35, 13, 2) + P(18, 44, 2) + P(31, 40, 2) + P(33, 3, 2) + P(9, 24, 2)]],
  '84325755': [[[24, 9], 'M23 15L18 26M22 17L31 23', 'M18 26L26 32 22 41', L('M6 40L40 45M31 23L27 42')], [[25, 15], 'M23 21L16 30M22 23L32 27', 'M16 30L27 34 22 41', L('M6 40L40 45M32 27L16 38')]],
  '911A58D3': [[[23, 11], 'M23 17L22 28M23 18L12 21M23 18L34 21', 'M22 28L15 33 16 41M22 28L30 33 31 41', L('M6 38Q8 43 13 43H36Q41 43 43 38')], [[27, 13], 'M26 19L20 29M26 20L15 18M25 21L35 27', 'M20 29L14 32 15 39M20 29L29 34 30 43', L('M5 33Q6 38 11 39L36 46Q41 46 43 43')]],
  'B60A678F': [[[13, 23], 'M18 25L32 28M32 28L45 24M32 28L44 33', 'M18 24L8 23 1 22M19 26L24 34', L('M4 38q5-5 10 0t10 0 10 0 10 0')], [[13, 23], 'M18 25L32 28M32 28L45 32M32 28L44 25', 'M18 24L20 12 10 11M19 26L9 31', L('M4 38q5-5 10 0t10 0 10 0 10 0')]],
  'A8814C06': [[[13, 18], 'M13 24L10 34M10 34L21 34 18 44', 'M13 25L28 26', L('M28 26L45 40M45 8V44')], [[16, 9], 'M16 15V29M16 29L14 36V44M16 29L19 36V44', 'M16 17L9 24 19 25', L('M19 25L45 40M45 8V44')]],
  '55BA475A': [[[25, 10], TR, 'M25 18L17 23 19 31M25 18L30 24 21 31', K(20, 33)], [[25, 10], TR, 'M25 18L33 23 35 30M25 18L18 24 17 31', K(36, 32)]],
  'D4A2FE7E': [[[25, 13], 'M25 19V31M25 31L18 34V44M25 31L32 34V44', 'M25 20L15 24 12 33M25 20L35 24 38 33', L('M20 6H30V34H20z') + P(12, 35, 3) + P(38, 35, 3)], [[25, 13], 'M25 19V31M25 31L18 34V44M25 31L32 34V44', 'M25 20L15 14 18 5M25 20L35 14 32 5', L('M20 8H30V34H20z') + P(18, 4, 3) + P(32, 4, 3)]],
};
function figura(x, t = 50, f = null) {
  const n = x.n.toLowerCase(), k = clave(x) || PORGRUPO[x.g] || 'curl';
  const q = equipo(x), u = q === 'Mancuerna' ? 'm' : q === 'Pesa Rusa' ? 'k' : /cable|cuerda|banda|suspensión/.test(n) ? 'c' : /smith/.test(n) ? 'b' : /máquina|hack|péndulo/.test(n) ? 'q' : q === 'Ninguno' || (q === 'Otro' && x.t !== 'peso') ? 'n' : 'b', [[cx, cy], c, m, a] = f || DOS[x.id]?.[0] || FIG[k](u);
  return `<svg class="dib" width="${t}" height="${t}" viewBox="-4 -2 58 54" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#26282c" stroke-width="1.600">${a}</g><path d="${c}" stroke="#8b9098" stroke-width="4.600"/><path d="${m}" stroke="#3d8bf8" stroke-width="4.600"/></g><circle cx="${cx}" cy="${cy}" r="4.200" fill="#8b9098"/></svg>`;
}
// Miniatura de la animación, o el dibujo de línea si no hay.
function dibujo(x, t = 50) {
  const f = ANIMA[x.id]; if (!f) return figura(x, t);
  const n = CUADROS[f.replace('~', '')][3], c = n % MINI_C, r = (n - c) / MINI_C;
  return `<span class="mn" style="width:${t}px;height:${t}px;background-size:${MINI_C * 100}% ${MINI_F * 100}%;background-position:${c / (MINI_C - 1) * 100}% ${r / (MINI_F - 1) * 100}%"></span>`;
}
// Animación grande: pasa de una posición a la siguiente. Con «juntas» las muestra una al lado de la otra.
function mueve(x, juntas) {
  const f = ANIMA[x.id], a = f && f.replace('~', ''), q = a ? CUADROS[a] : DOS[x.id] ? [2, 1, 1] : null;
  if (!q) return `<div class="gde">${figura(x, 219)}</div>`;
  const [n, w, h] = q, i = [...Array(n).keys()].map(k => a ? `<i style="background-image:url(anim/${a}.webp);background-size:${n * 100}% 100%;background-position:${n > 1 ? k / (n - 1) * 100 : 0}% 0"></i>` : `<i class="lin">${figura(x, '100%', DOS[x.id][k])}</i>`).join('');
  return `<div class="an n${n} ${juntas && n > 1 ? 'jun' : ''}" style="--w:${w};--h:${h};--n:${n}" role="img" aria-label="Cómo se hace: ${x.n.replace(/"/g, '')}"><div>${i}</div></div>`;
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
// Qué indicaciones le tocan a cada ejercicio. Solo los que de verdad se hacen así; los demás no muestran ninguna.
const INDICA = Object.fromEntries(Object.entries({
  banca: '79D0BB3A 0FBF7195', inclinado: '50DFDFAB 07B38369 3A6FA3D1', aperturas: '78683336 9DCE2D64', cruce: '651F844C', remo: '08A2974E F1E57334 55E6546F 23E92538 EB813C91', remosent: '0393F233 F1D60854 C3BCABB3 1DF4A847', jalon: '6A6C31A5 473CF5B8', pullover: 'D2387AB1 9273BA17', dominada: '1B2B1E7C 729237D1 7C50F118', espalda: '4F5866F8',
  curl: 'A5AC6449 8BAB2735 234897AB 7E3BC8B6 ADA8623C 37FCC2BB 01A35BF9 36E8F14E 112FC6B7 B567DD46 9F48F858 4E239ED8', predicador: '4F942934 FAB6EB2F 1E9A6B8E', triceps: '93A552C6 CDC472B1 94B7239B 552AB030 8B5BED30', cabeza: 'B5EFBF9C', frances: '875F585F 68F8A292', fondos: '28BB4A95 10347BAC', hombro: '9930DF71 9237BAD1 91AF29E0 059E835D', militar: '073032BB 7B8D84E8', lateral: '422B08F1', pajaro: 'E5988A0A', cara: 'BE640BA0',
  sentadilla: 'D04AC939 30E293E3 1E42FD5F 9694DA61 DCFF3E9F DDCC3821', muerto: '2B4B7310 0B9B92BA', pisomuerto: 'C6272009', cadera: 'D57C2EC7 291ABA92', bulgara: 'B5D3A742 0F24286A', desplante: 'B537D09F', extension: '75A4F6C4', sentado: '11A123F3', acostado: 'B8127AD1', aduccion: '8BEBFED6', abduccion: 'F4B4C6EE', talon: 'E05C2C38 06745E58 E53CCBE5 6DA40660 AA52E8D2', talonsent: '062AB91A', prensa: 'C7973E0E', lagartija: '392887AA 19372ABC',
  abdomen: 'DCF3B31B', crunchp: '23A48484', piernas: '09C9F635', patada: 'ACB2751D', cinta: '243710DE', bici: 'D8F7F851 213AB238', eliptica: '3303376C', pechomaq: '7EB3F7C3', bancaman: '3601968B', remomaq: '0222DB42',
}).flatMap(([k, l]) => l.split(' ').map(id => [id, k])));
const pasos = x => PASOS[INDICA[x.id]] || null;
// Indicaciones completas: [cómo acomodarte, cómo hacerlo, cuida esto]
function guia(x) {
  if (GUIA[x.id]) return GUIA[x.id];
  const r = TEXTO_R[GUIA_R[x.id]], p = pasos(x); return r || p ? [[], p || r[0], r ? r[1] : []] : null;
}
Object.assign(IC, {
  bote: '<path d="M4 6.500h16M9 6.500V3.500h6v3M6 6.500l1 14.500h10l1-14.500M10 10.500v6.500M14 10.500v6.500"/>',
  sube: '<path d="M7 14l5-5 5 5"/>',
  perillas: '<path d="M2 7.500h12M20 7.500h2M2 16.500h2M10 16.500h12"/><circle cx="17" cy="7.500" r="2.800"/><circle cx="7" cy="16.500" r="2.800"/>',
  medalla: '<circle cx="12" cy="8.500" r="6.500" fill="currentColor"/><path d="M8 14l-2 8 6-3 6 3-2-8"/>',
  hojita: '<path d="M6 3h8l4.500 4.500V21H6zM14 3v4.500h4.500"/>', chinche: '<path d="M9 3h6M10 3v6l-3.500 4.500h11L14 9V3M12 13.500V21"/>',
  baja: '<path d="M12 3v12.500M7 11l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>', enlace: '<path d="M9 7H7a5 5 0 0 0 0 10h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8"/>', nivel: '<path d="M4 20v-5M12 20v-9M20 20V5" stroke-width="4"/>',
});
