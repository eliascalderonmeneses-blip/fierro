// Programas y rutinas propios de Fierro. Cada ejercicio: id:series:reps:descanso (reps «8-12»; «s30» son segundos; «m20» son minutos)
const PROGRAMAS = [
  { id: 'base3', n: 'Primeros pasos: todo el cuerpo', niv: 'Principiante', obj: 'Salud', lug: 'Gimnasio', c: '#1f6feb', d: 'Dos rutinas que se alternan tres días por semana, con un día de descanso en medio. Casi todo es en máquina, para aprender el movimiento con calma.', r: [
    ['Todo el cuerpo A', 'C7973E0E:3:10-12:120 7EB3F7C3:3:10-12:120 6A6C31A5:3:10-12:120 9237BAD1:2:10-12:90 11A123F3:2:12-15:90 C6C9B8A0:3:s30:60'],
    ['Todo el cuerpo B', '3D0C7C75:3:10-12:120 0393F233:3:10-12:120 3601968B:3:10-12:120 72CFFAD5:3:10-12:120 422B08F1:2:12-15:60 DCF3B31B:3:12-15:60']] },
  { id: 'dos4', img: '6A6C31A5', n: 'Arriba y abajo, cuatro días', niv: 'Intermedio', obj: 'Ganar músculo', lug: 'Gimnasio', c: '#8250df', d: 'Dos días de tren superior y dos de tren inferior. Cada músculo trabaja dos veces por semana, una con más peso y otra con más repeticiones.', r: [
    ['Arriba, pesado', '79D0BB3A:4:6-8:150 55E6546F:4:6-8:150 9930DF71:3:8-10:120 6A6C31A5:3:8-10:120 A5AC6449:3:8-10:90 875F585F:3:8-10:90'],
    ['Abajo, pesado', 'D04AC939:4:6-8:180 2B4B7310:3:8-10:150 C7973E0E:3:10-12:120 11A123F3:3:10-12:90 E05C2C38:4:10-12:60'],
    ['Arriba, ligero', '07B38369:3:10-12:120 0393F233:3:10-12:120 78683336:3:12-15:60 422B08F1:4:12-15:60 7E3BC8B6:3:12-15:60 94B7239B:3:12-15:60'],
    ['Abajo, ligero', '1E42FD5F:3:10-12:120 D57C2EC7:3:10-12:120 75A4F6C4:3:12-15:60 B8127AD1:3:12-15:60 062AB91A:4:12-15:60 09C9F635:3:12-15:60']] },
  { id: 'tres3', n: 'Empujar, jalar y pierna', niv: 'Principiante', obj: 'Ganar músculo', lug: 'Gimnasio', c: '#bf5a0a', d: 'Tres días por semana: uno para pecho, hombro y tríceps; otro para espalda y bíceps; y otro para pierna y glúteo.', r: [
    ['Empujar', '79D0BB3A:3:8-12:120 07B38369:3:8-12:120 9237BAD1:3:10-12:90 422B08F1:3:12-15:60 93A552C6:3:10-12:60'],
    ['Jalar', '6A6C31A5:3:8-12:120 0393F233:3:8-12:120 F1E57334:3:10-12:90 BE640BA0:3:12-15:60 37FCC2BB:3:10-12:60'],
    ['Pierna y glúteo', 'C7973E0E:3:8-12:120 2B4B7310:3:8-12:120 75A4F6C4:3:12-15:60 11A123F3:3:12-15:60 D57C2EC7:3:10-12:120 E05C2C38:3:12-15:60']] },
  { id: 'fuerza3', n: 'Fuerza con barra', niv: 'Avanzado', obj: 'Fuerza', lug: 'Gimnasio', c: '#b42318', d: 'Tres días por semana con los levantamientos grandes, pocas repeticiones y descansos largos. Hazlo solo si ya dominas la técnica, con seguros en el soporte.', r: [
    ['Día de sentadilla', 'D04AC939:5:3-5:210 CE1054CE:3:5-6:180 11A123F3:3:8-10:90 C6C9B8A0:3:s45:60'],
    ['Día de press', '79D0BB3A:5:3-5:210 073032BB:4:5-6:180 018ADC12:4:5-6:150 875F585F:3:8-10:90'],
    ['Día de peso muerto', 'C6272009:4:3-5:240 5046D0A9:3:5-6:180 729237D1:3:5-8:150 4F5866F8:3:10-12:90']] },
  { id: 'casa3', n: 'En casa con mancuernas', niv: 'Principiante', obj: 'Ganar músculo', lug: 'En casa', c: '#0a7f5a', d: 'Tres días por semana con un par de mancuernas y espacio en el piso.', r: [
    ['Mancuernas 1', '3D0C7C75:3:10-12:90 756EE329:3:10-12:90 F1E57334:3:10-12:90 422B08F1:3:12-15:60 37FCC2BB:3:10-12:60'],
    ['Mancuernas 2', '72CFFAD5:3:10-12:90 878CD1D0:3:10-12:90 23E92538:3:10-12:90 FFDA283B:3:10-12:90 3765684D:3:10-12:60'],
    ['Mancuernas 3', 'B537D09F:3:10-12:90 BE89C631:3:10-12:90 E5988A0A:3:12-15:60 7E3BC8B6:3:10-12:60 2982AA23:3:12-16:60']] },
  { id: 'peso3', n: 'Solo con tu cuerpo', niv: 'Principiante', obj: 'Salud', lug: 'En casa', c: '#0e7490', d: 'Tres días por semana, sin ningún equipo. Para subir la dificultad, agrega repeticiones antes de cambiar de ejercicio.', r: [
    ['Cuerpo 1', '9694DA61:3:12-15:60 392887AA:3:8-12:90 CDA23948:3:12-15:60 C6C9B8A0:3:s30:60'],
    ['Cuerpo 2', 'C284D923:3:10-12:60 B74A95BB:3:10-15:60 218DA87C:3:12-15:60 E3EDA509:3:s20:45'],
    ['Cuerpo 3', '3F5F8D40:3:12-15:60 0EFE8162:3:6-10:90 CBC0D834:3:10-12:60 D8911FC4:3:10-12:60']] },
];
// Rutinas sueltas por lugar o equipo.
const LISTAS = [
  { id: 'casa', n: 'En casa', i: 'casa', r: [['Casa: todo el cuerpo', '9694DA61:3:12-15:60 392887AA:3:8-12:90 5E1A7777:3:10-12:60 CDA23948:3:12-15:60 C6C9B8A0:3:s30:60'], ['Casa: abdomen', 'DCF3B31B:3:12-15:45 09C9F635:3:10-12:45 BB83BDDE:3:16-20:45 E3EDA509:3:s20:45']] },
  { id: 'viaje', n: 'De viaje', i: 'lugar', r: [['Cuarto de hotel', '9694DA61:4:15-20:45 CD6DC8E5:3:8-12:60 392887AA:3:8-12:60 C8706C80:3:s30:60 F49E31D6:3:20-30:45']] },
  { id: 'manc', n: 'Solo mancuernas', i: 'pesa', r: [['Mancuernas: arriba', '3601968B:3:8-12:90 F1E57334:3:8-12:90 878CD1D0:3:8-12:90 37FCC2BB:3:10-12:60 3765684D:3:10-12:60'], ['Mancuernas: abajo', '3D0C7C75:4:10-12:90 72CFFAD5:3:10-12:90 B5D3A742:3:8-12:90 6DA40660:3:12-15:60']] },
  { id: 'banda', n: 'Con banda', i: 'enlace', r: [['Banda: todo el cuerpo', 'F1258206:3:12-15:60 EAC7D9C5:3:12-15:60 EA820646:3:12-15:60 E8D86EE8:3:12-15:45 EC02979E:3:12-15:45']] },
  { id: 'cardio', n: 'Cardio', i: 'fuego', r: [['Cinta y bicicleta', '243710DE:1:m15:0 D8F7F851:1:m15:0'], ['Circuito rápido', '991833C2:3:30-40:30 F49E31D6:3:20-30:30 150E076B:3:30-40:30 BB792A36:3:6-10:60']] },
  { id: 'gym', n: 'Gimnasio', i: 'fierro', r: [['Brazo completo', 'A5AC6449:3:8-12:90 875F585F:3:8-12:90 7E3BC8B6:3:10-12:60 94B7239B:3:10-12:60'], ['Glúteo', 'D57C2EC7:4:8-12:120 2B4B7310:3:8-12:120 B5D3A742:3:8-12:90 F4B4C6EE:3:12-15:60']] },
  { id: 'cuerpo', n: 'Con tu peso', i: 'persona', r: [['Barra y paralelas', '1B2B1E7C:4:5-10:120 28BB4A95:3:6-12:90 425805F4:3:8-12:90 08590920:3:8-12:60']] },
  { id: 'susp', n: 'Banda de suspensión', i: 'cambia', r: [['Suspensión: todo el cuerpo', 'B82D6418:3:12-15:60 8A2E6481:3:10-12:60 720B0D70:3:8-12:60 0B4C1902:3:10-12:60 6182EE83:3:10-12:60 D410F649:3:8-12:60']] },
];
const ejsDe = l => l.split(' ').map(q => { const [id, n, r, d] = q.split(':'), s = /^[sm]/.test(r) ? { tipo: 'N', s: +r.slice(1) * (r[0] === 'm' ? 60 : 1) } : { tipo: 'N', min: +r.split('-')[0], max: +r.split('-')[1] }; return { ej: id, descanso: +d, nota: '', series: Array.from({ length: +n }, () => ({ ...s })) }; });
