// Solo para el simulador: una rutina inventada y una serie marcada.
setTimeout(() => {
  db.rutinas = [{ id: 'prueba', nombre: 'Rutina de prueba', ejs: [{ ej: '79D0BB3A', descanso: 120, nota: '', series: [1, 2, 3].map(() => ({ tipo: 'N', kg: 40, min: 10, max: 12 })) }] }];
  guardar(); empezar('prueba'); setTimeout(() => document.querySelector('[data-a="check"]').click(), 1500);
}, 3000);
