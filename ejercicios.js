// Catálogo: id | nombre | músculos (el primero es el principal) | equipo y forma de anotar.
const LETRA_M = { a: 'Abdominales', n: 'Antebrazos', b: 'Bíceps', c: 'Cuello', d: 'Dorsales', j: 'Espalda Baja', s: 'Espalda Superior', h: 'Hombros', p: 'Pecho', z: 'Trapecio', t: 'Tríceps', x: 'Abductores', y: 'Aductores', q: 'Cuádriceps', g: 'Glúteos', i: 'Isquiotibiales', l: 'Pantorrillas', k: 'Cardio', e: 'Cuerpo Entero', o: 'Otro' };
const LETRA_E = { N: 'Ninguno', R: 'Banda de Resistencia', S: 'Banda de Suspensión', B: 'Barra', D: 'Disco', M: 'Mancuerna', Q: 'Máquina', P: 'Pesa Rusa', O: 'Otro' };
// Formas de anotar: peso (kg y reps) · corporal (reps, kg extra opcional) · ayuda (reps y kg de ayuda) · tiempo · carga (kg y metros) · cardio (km y tiempo) · escalon y piso (cantidad y tiempo)
const LETRA_T = { r: 'corporal', a: 'ayuda', t: 'tiempo', c: 'carga', k: 'cardio', e: 'escalon', f: 'piso' };
const MUSCULOS = { 'Tren superior': ['Abdominales', 'Antebrazos', 'Bíceps', 'Cuello', 'Dorsales', 'Espalda Baja', 'Espalda Superior', 'Hombros', 'Pecho', 'Trapecio', 'Tríceps'], 'Tren inferior': ['Abductores', 'Aductores', 'Cuádriceps', 'Glúteos', 'Isquiotibiales', 'Pantorrillas'], Otros: ['Cardio', 'Cuerpo Entero', 'Otro'] };
const EQUIPO = ['Ninguno', 'Banda de Resistencia', 'Banda de Suspensión', 'Barra', 'Disco', 'Mancuerna', 'Máquina', 'Pesa Rusa', 'Otro'];
const MG = { Pecho: 'Pecho', Espalda: 'Dorsales', Hombro: 'Hombros', Brazo: 'Bíceps', Pierna: 'Cuádriceps', 'Glúteo': 'Glúteos', Abdomen: 'Abdominales', Cardio: 'Cardio' };
const GRUPO_DE = { Pecho: 'Pecho', Dorsales: 'Espalda', 'Espalda Superior': 'Espalda', 'Espalda Baja': 'Espalda', Trapecio: 'Espalda', Cuello: 'Espalda', Hombros: 'Hombro', 'Bíceps': 'Brazo', 'Tríceps': 'Brazo', Antebrazos: 'Brazo', 'Cuádriceps': 'Pierna', Isquiotibiales: 'Pierna', Pantorrillas: 'Pierna', Aductores: 'Pierna', Abductores: 'Glúteo', 'Glúteos': 'Glúteo', Abdominales: 'Abdomen', Cardio: 'Cardio', 'Cuerpo Entero': 'Cuerpo', Otro: 'Cuerpo' };
// Los seis grandes grupos de las gráficas.
const GRANDE = { Pecho: 'Pecho', Dorsales: 'Espalda', 'Espalda Superior': 'Espalda', 'Espalda Baja': 'Espalda', Trapecio: 'Espalda', Hombros: 'Hombros', 'Bíceps': 'Brazos', 'Tríceps': 'Brazos', Antebrazos: 'Brazos', 'Cuádriceps': 'Piernas', Isquiotibiales: 'Piernas', Pantorrillas: 'Piernas', Aductores: 'Piernas', Abductores: 'Piernas', 'Glúteos': 'Piernas', Abdominales: 'Core' };
const CATALOGO = `
DCF3B31B|Abdominales|a|Nr
022DF610|Abdominales Completos|a|Nr
9237BA12|Abdominales Completos con Peso|a|Nr
A41C7261|Abdominales en Bicicleta|a|Nr
594450D2|Abdominales en Bicicleta con Piernas Elevadas|a|Nr
32B0B590|Abdominales en Navaja|a|Nr
6BE68B62|Abdominales en V|a|Nr
C469EA70|Abducción de Cadera (Cable)|x|Q
F4B4C6EE|Abducción de Cadera (Máquina)|x|Q
22578A94|Aducción de Cadera (Cable)|y|Q
8BEBFED6|Aducción de Cadera (Máquina)|y|Q
5E0DDACE|Aeróbicos|k|Nt
CC016611|Almeja (Banda)|g|Rr
DDB7C19F|Aperturas (Banda)|p|R
12017185|Aperturas (Mancuerna)|p|M
78683336|Aperturas (Máquina)|p|Q
720B0D70|Aperturas (Suspensión)|p|Sr
A351AED7|Aperturas Declinadas (Mancuerna)|p|M
9DCE2D64|Aperturas en Contractora (Máquina)|p|Q
E8D86EE8|Aperturas hacia Atrás (Banda)|hs|Rr
D3E2AB55|Aperturas Inclinadas (Mancuerna)|p|M
6B4C797E|Aperturas Sentado (Cable)|p|Q
FB09C938|Arranque (Barra)|e|B
F3717B0E|Arranque (Mancuerna)|e|M
89304423|Arranque (Pesa Rusa)|e|P
F4E77594|Arranque Colgante (Barra)|e|B
E22F9358|Arranque de Potencia (Barra)|e|B
F51D9080|Azotes de Balón|e|O
F8A0FCCA|Balanceo (Pesa Rusa)|e|P
970ADF87|Balanceo Hueco|a|Nt
AFC29472|Bandera de Dragón|a|Nr
D8911FC4|Bicho Muerto|a|Nr
D8F7F851|Bicicleta|k|Qk
43573BB8|Bicicleta de Aire|k|Qt
213AB238|Bicicleta de Spinning|k|Qt
7FD2EC3E|Bicicleta Reclinada|k|Qk
F6948F17|Bombeo de Glúteo (Mancuerna)|gi|M
A0D8FA1B|Boxeo|k|Nt
4180C405|Buenos Días (Barra)|igjsd|B
BB792A36|Burpees|e|Nr
115CC72C|Burpees con Salto Largo|e|Nk
86B00DDE|Burpees sobre la Barra|e|Nr
79EF4E4F|Calentamiento|e|Nt
33EDD7DB|Caminar|k|Nk
7593855D|Caminata con Carga de Un Lado (Mancuerna)|e|Mc
50C613D0|Caminata de Granjero|e|Oc
B3B1D947|Caminata del Oso|e|Nk
ABB00838|Cargada (Barra)|e|B
F99C211D|Cargada (Pesa Rusa)|e|P
BD4E7E53|Cargada Colgante (Barra)|e|B
C628D768|Cargada de Potencia (Barra)|e|B
9E09CEC3|Cargada y Envión (Barra)|e|B
D3095577|Cargada y Press (Barra)|e|B
9283BABA|Carreras Cortas|k|Nk
243710DE|Cinta|k|Qk
A01BE509|Codo a Rodilla|a|Nr
B9380898|Colgarse de la Barra|sdn|Nt
AC1BB830|Correr|k|Nk
8372BBCC|Cruce de Polea a Un Brazo (Cable)|p|Q
651F844C|Cruce de Poleas (Cable)|p|Q
293483AD|Cruce de Poleas Bajo (Cable)|p|Q
23A48484|Crunch (Cable)|a|Q
EB43ADD4|Crunch (Máquina)|a|Q
D928C232|Crunch con Peso|a|Nr
BC10A922|Crunch Declinado|a|Nr
B2398CD1|Crunch Declinado con Peso|a|Nr
7952B5CD|Crunch Inverso|a|Nr
DBE341AA|Crunch Oblicuo|a|Nr
084A67CA|Cuerdas de Batalla|k|Qt
B33B526E|Curl a Un Brazo (Cable)|b|Q
2348AB72|Curl Araña (Barra)|b|B
90427D4A|Curl Araña (Mancuerna)|b|M
D950429E|Curl Arrastrado (Barra)|b|B
582ADA23|Curl con Brazos en Alto (Cable)|b|Q
234897AB|Curl con Cuerda (Cable)|bn|Q
724CDE60|Curl Concentrado (Mancuerna)|b|M
1FF4097B|Curl Concentrado Inverso (Mancuerna)|bn|M
01A35BF9|Curl de Bíceps (Barra Z)|b|B
A5AC6449|Curl de Bíceps (Barra)|b|B
ADA8623C|Curl de Bíceps (Cable)|b|Q
9283ABD5|Curl de Bíceps (Disco)|bn|D
37FCC2BB|Curl de Bíceps (Mancuerna)|b|M
AF328E3D|Curl de Bíceps (Máquina)|b|Q
4E239ED8|Curl de Bíceps (Pesa Rusa)|b|P
0B4C1902|Curl de Bíceps (Suspensión)|b|Sr
3BC06AD3|Curl de Bíceps 21 (Barra)|b|B
8BAB2735|Curl de Bíceps Inclinado (Mancuerna)|b|M
72297E8C|Curl de Mesero (Mancuerna)|bn|M
D8460FA6|Curl de Muñeca Inverso (Mancuerna)|n|M
DDB29047|Curl de Muñeca por Detrás (Barra)|n|B
95F2E076|Curl de Muñeca Sentado (Barra)|n|B
1006DF48|Curl de Muñeca Sentado (Mancuerna)|n|M
6120CAAB|Curl de Pierna de Pie (Máquina)|il|Q
11A123F3|Curl de Pierna Sentado|il|Q
B8127AD1|Curl de Piernas Acostado (Máquina)|il|Q
112FC6B7|Curl Inverso (Barra)|bn|B
9F48F858|Curl Inverso (Cable)|bn|Q
B567DD46|Curl Inverso (Mancuerna)|bn|M
1D4B3D6B|Curl Martillo (Banda)|bn|R
36E8F14E|Curl Martillo (Cable)|bn|Q
7E3BC8B6|Curl Martillo (Mancuerna)|bn|M
942BAD12|Curl Martillo Alterno al Pecho (Mancuerna)|bn|M
32C4D4A2|Curl Martillo Cruzado (Mancuerna)|bn|M
C01F58D1|Curl Martillo Inclinado (Mancuerna)|bn|M
108D7A14|Curl Nórdico|ig|Nr
2DBCA395|Curl por Detrás del Cuerpo (Cable)|b|Q
4F942934|Curl Predicador (Barra)|b|B
FAB6EB2F|Curl Predicador (Mancuerna)|b|M
1E9A6B8E|Curl Predicador (Máquina)|b|Q
123EE239|Curl Zottman (Mancuerna)|bn|M
D39EC9EB|Desplante Cruzado (Mancuerna)|qgiy|M
C284D923|Desplante hacia Atrás|qig|Nr
818BA121|Desplante hacia Atrás (Barra)|qig|B
FFDA283B|Desplante hacia Atrás (Mancuerna)|qgi|M
F2A37357|Desplante Lateral|qigx|Nr
5E1A7777|Desplantes|qig|Nr
6E6EE645|Desplantes (Barra)|qig|B
B537D09F|Desplantes (Mancuerna)|qig|M
32HKJ34K|Desplantes Caminando|qgi|Nr
A733CC5B|Desplantes Caminando (Mancuerna)|qgi|Mc
F30A4F01|Desplantes Caminando (Saco)|qig|Oc
4C6721B9|Desplantes con Brazos en Alto (Mancuerna)|qights|M
5CC07A1F|Desplantes con Salto|qigl|Nr
1B2B1E7C|Dominadas|dsbn|Qr
7C50F118|Dominadas Abiertas|dsbn|Qr
EE2938D1|Dominadas al Esternón|dsbn|Qr
29083183|Dominadas con Agarre Supino|dsbn|Qr
D23C609B|Dominadas con Agarre Supino, con Ayuda|dsbn|Qa
023943F1|Dominadas con Agarre Supino, con Peso|dsbn|Qr
56808FD2|Dominadas con Ayuda (Banda)|dsbn|Ra
2C37EC5E|Dominadas con Ayuda (Máquina)|dsbn|Qa
A91838C0|Dominadas con Impulso|dsbn|Qr
729237D1|Dominadas con Peso|dsbn|Qr
5F09F0FC|Dominadas en Anillas|dsbn|Or
C7AE420A|Dominadas Escapulares|sdn|Nr
F60BDDF8|Dominadas Negativas|dsbn|Nr
238BA231|Elevación de Gemelos a Una Pierna|l|Nr
E51CCBE5|Elevación de Gemelos a Una Pierna (Barra)|l|B
5DA40761|Elevación de Gemelos a Una Pierna (Mancuerna)|l|M
B05C2C29|Elevación de Gemelos a Una Pierna (Máquina)|l|Q
06745E58|Elevación de Gemelos de Pie|l|Nr
E53CCBE5|Elevación de Gemelos de Pie (Barra)|l|B
6DA40660|Elevación de Gemelos de Pie (Mancuerna)|l|M
AA52E8D2|Elevación de Gemelos de Pie (Máquina Smith)|l|Q
E05C2C38|Elevación de Gemelos de Pie (Máquina)|l|Q
062AB91A|Elevación de Gemelos Sentado|l|Q
68B83EE0|Elevación de Glúteo e Isquios|ig|Qr
09C9F635|Elevación de Piernas|a|Nr
F8356514|Elevación de Piernas Colgado|an|Nr
0482DA98|Elevación de Piernas en Paralelas|a|Qr
BD5935CF|Elevación de Rodillas Acostado|a|Nr
08590920|Elevación de Rodillas Colgado|an|Nr
98237BA2|Elevación de Rodillas en Paralelas|a|Qr
F21D5693|Elevación en Y con Pecho Apoyado (Mancuerna)|hs|M
28927A36|Elevación en Y de Pie (Cable)|hs|Q
47B036EF|Elevación Frontal (Banda)|h|R
BD86EFD5|Elevación Frontal (Barra)|h|B
DBB91A3C|Elevación Frontal (Cable)|h|Q
DBF9273A|Elevación Frontal (Disco)|h|D
8293E554|Elevación Frontal (Mancuerna)|h|M
796E8E2C|Elevación Frontal (Suspensión)|h|Sr
30F03BF0|Elevación Frontal Colgado|e|Nr
DF200976|Elevación Lateral (Banda)|h|R
BE289E45|Elevación Lateral (Cable)|h|Q
422B08F1|Elevación Lateral (Mancuerna)|h|M
D5D0354D|Elevación Lateral (Máquina)|h|Q
DE68C825|Elevación Lateral a Un Brazo (Cable)|h|Q
DC59D143|Elevación Lateral de Pierna|gx|Nr
9372FFAA|Elevación Lateral Sentado (Mancuerna)|h|M
54E60954|Elevación sobre la Cabeza (Disco)|hz|D
3303376C|Elíptica|k|Qk
AC0A1BF3|Empujar el Trineo|e|Oc
92B8C7E1|Empuje de Caderas|giq|Nr
D57C2EC7|Empuje de Caderas (Barra)|giqy|B
DA5430FC|Empuje de Caderas (Mancuerna)|giqy|M
291ABA92|Empuje de Caderas (Máquina Smith)|giqy|Q
68CE0B9B|Empuje de Caderas (Máquina)|giqy|Q
487B3755|Empuje de Caderas a Una Pierna|giq|Nr
D1CD146F|Empuje de Caderas a Una Pierna (Mancuerna)|giq|M
BA3DE542|Encogimiento con Salto (Barra)|e|B
0B841777|Encogimiento de Hombros (Barra)|zc|B
FFABC123|Encogimiento de Hombros (Cable)|zc|Q
ABEC557F|Encogimiento de Hombros (Mancuerna)|zc|M
742E5BD5|Encogimiento de Hombros (Máquina Smith)|zc|Q
19A38071|Encogimiento de Hombros (Máquina)|zc|Q
84A77566|Entrada bajo la Barra|e|B
E764B907|Envión con Tijera (Barra)|e|B
E23F1F2B|Escalada|k|Nt
4377A52C|Escaladora (Escalones)|k|Qe
4377A52B|Escaladora (Pisos)|k|Qf
F49E31D6|Escaladores|e|Nr
6D54A050|Escuadra en L|at|Nt
84325755|Esquí|k|Nt
527DA061|Estiramiento|o|Nt
0910BD28|Extensión de Cuello Acostado|c|Nr
D6A73CF2|Extensión de Cuello Acostado (Disco)|c|D
4F5866F8|Extensión de Espalda (Hiperextensión)|jig|Qr
A05C064D|Extensión de Espalda (Máquina)|j|Q
091737FA|Extensión de Espalda con Peso|jig|Qr
47B9DF13|Extensión de Gemelos (Máquina)|l|Q
9202CC23|Extensión de Muñeca Sentado (Barra)|n|B
75A4F6C4|Extensión de Pierna|q|Q
629AE73D|Extensión de Pierna a Una Pierna (Máquina)|q|Q
2F8D3067|Extensión de Tríceps (Barra)|t|B
21310F5F|Extensión de Tríceps (Cable)|t|Q
3765684D|Extensión de Tríceps (Mancuerna)|t|M
3092FADD|Extensión de Tríceps (Máquina)|t|Q
6182EE83|Extensión de Tríceps (Suspensión)|t|Sr
8347DFD1|Extensión de Tríceps a Un Brazo (Mancuerna)|t|M
B5EFBF9C|Extensión de tríceps por encima de la cabeza (cable)|t|Q
22FEDCA4|Flexión de Cuello Acostado|c|Nr
31B8DA0F|Flexión de Cuello Acostado (Disco)|c|D
6FCD7755|Fondos de Pecho|pht|Qr
E9E4089F|Fondos de Pecho con Ayuda|pth|Qa
29472BE1|Fondos de Pecho con Peso|pth|Qr
28BB4A95|Fondos de Tríceps|tph|Qr
4B4BF8C2|Fondos de Tríceps con Ayuda|tph|Qa
10347BAC|Fondos de Tríceps con Peso|tph|Qr
A57D38D5|Fondos de Tríceps en el Piso|th|Nr
51A0EDAA|Fondos en Anillas|pht|Nr
CD6DC8E5|Fondos en Banco|thp|Or
5122E7D9|Fondos Sentado (Máquina)|tph|Q
923874CA|Giro con Barra Anclada|ahpszbn|B
92D858EA|Giro de Torso de Abajo hacia Arriba (Cable)|a|Q
A2D838BD|Giro de Torso de Arriba hacia Abajo (Cable)|a|Q
BB83BDDE|Giro Ruso|a|Nr
2982AA23|Giro Ruso con Peso|a|D
4288G454|Halo (Pesa Rusa)|hzs|P
2AF8B552|Hidrantes|g|Nr
7C0028C3|Hiperextensión Inversa (Máquina)|gij|Q
37F9EDA7|Inclinación Lateral|a|Nr
026FD047|Inclinación Lateral (Mancuerna)|a|M
023947AB|Intervalos de Alta Intensidad (HIIT)|k|Nt
7D1BD41D|Jalar el Trineo|e|Oc
2EE45F81|Jalón a Un Brazo (Cable)|dsbn|Q
D2FE7B2E|Jalón al Pecho (Banda)|dsbn|R
6A6C31A5|Jalón al Pecho (Cable)|dsbn|Q
473CF5B8|Jalón al Pecho (Máquina)|dsbn|Q
4E5257DE|Jalón al Pecho Agarre Cerrado (Cable)|dsbn|Q
046E25A2|Jalón al Pecho Agarre Inverso (Cable)|dsb|Q
9B13BA4B|Jalón Alto (Pesa Rusa)|ez|P
D82EA543|Jalón Arrodillado (Banda)|dsbn|Q
652FEA39|Jalón de Cargada (Barra)|e|B
552AB030|Jalón de Tríceps a Un Brazo (Cable)|t|Q
8B5BED30|Jalón de Tríceps Agarre Inverso (Cable)|t|Q
CDC472B1|Jalón de Tríceps con Barra (Cable)|t|Q
94B7239B|Jalón de Tríceps con Cuerda (Cable)|t|Q
93A552C6|Jalón de Tríceps en Polea|t|Q
8C331CD8|Jalón entre las Piernas (Cable)|gij|Q
392887AA|Lagartijas|pth|Nr
B140095E|Lagartijas a Un Brazo|pht|Nr
947DAC23|Lagartijas Cerradas|pth|Nr
10D76E8F|Lagartijas con Aplauso|pth|Nr
19372ABC|Lagartijas con Peso|pth|Nr
B74A95BB|Lagartijas de Rodillas|pth|Nr
C43825EA|Lagartijas Declinadas|pht|Or
6575F52D|Lagartijas Diamante|tph|Nr
AEA56BDC|Lagartijas en Anillas|pht|Or
90B04F96|Lagartijas en Parada de Manos|hpt|Nr
0EFE8162|Lagartijas en Pica|htp|Nr
39C99849|Lagartijas Inclinadas|pht|Nr
A1F47ACC|Lanzamiento de Balón a la Pared|e|O
5F8903BF|Levantada Turca (Pesa Rusa)|e|P
B7192800|Libélula|a|Nr
9F9C164B|Muscle Up|e|Qr
B60A678F|Natación|k|Nk
D410F649|Navaja (Suspensión)|a|Sr
BE3615CF|Parada de Manos|e|Nt
EC02979E|Pasos Laterales (Banda)|gx|Rr
ACB2751D|Patada de Glúteo (Cable)|gi|Q
CBA02382|Patada de Glúteo (Máquina)|gi|Q
987234AB|Patada de Glúteo en el Piso|gi|Nr
EC3B69A3|Patada de Tríceps (Cable)|t|Q
6127A3AD|Patada de Tríceps (Mancuerna)|t|M
1ADF8723|Patada hacia Atrás (Máquina)|gi|Q
2FA77B28|Patadas de Aleteo|a|Nr
24A809EF|Patinaje|k|Nt
BD0AD077|Perro de Caza|gih|Nr
7DA843A3|Perro hacia Abajo|e|Nr
99507114|Peso Muerto (Banda)|giqjsdz|R
B923B230|Peso Muerto (Barra Hexagonal)|giqjsdz|B
C6272009|Peso Muerto (Barra)|giqjsdz|B
5F4E6DD3|Peso Muerto (Mancuerna)|giqjsdz|M
20870ED5|Peso Muerto (Máquina Smith)|giqjsdz|Q
FA5D0DE1|Peso Muerto con Jalón Alto (Barra)|e|B
2A48E443|Peso Muerto con Piernas Rectas (Barra)|igjsdz|B
FE389074|Peso Muerto desde Soportes (Barra)|sgijdz|B
2B4B7310|Peso Muerto Rumano (Barra)|igjsd|B
72CFFAD5|Peso Muerto Rumano (Mancuerna)|igjsd|M
0B9B92BA|Peso Muerto Rumano (Máquina Smith)|igjsd|Q
93472AC1|Peso Muerto Rumano a Una Pierna (Barra)|igjsd|B
937292AB|Peso Muerto Rumano a Una Pierna (Mancuerna)|igj|M
D20D7BBE|Peso Muerto Sumo (Barra)|giqyjsdz|B
B94E35E1|Pies a la Barra|an|Nr
EC2510CD|Pilates|e|Nt
C6C9B8A0|Plancha|a|Nt
C10A5AC9|Plancha Araña|a|Nr
31436F5D|Plancha con Lagartija|phta|Nr
0E608350|Plancha Frontal Colgado|e|Nt
99B49684|Plancha Inversa|at|Nt
E3EDA509|Plancha Lateral|a|Nt
3FD83744|Prensa a Una Pierna (Máquina)|qgi|Q
C7973E0E|Prensa de Pierna (Máquina)|qgi|Q
0EB695C9|Prensa de Pierna Horizontal (Máquina)|qig|Q
1837BA23|Press a Un Brazo con Barra Anclada|htp|B
F72FA239|Press Apretado (Mancuerna)|pht|M
A69FF221|Press Arnold (Mancuerna)|ht|M
542F3CD5|Press con Impulso (Barra)|htq|B
79D0BB3A|Press de Banca (Barra)|pth|B
99C1F2AD|Press de Banca (Cable)|pht|Q
3601968B|Press de Banca (Mancuerna)|pth|M
0FBF7195|Press de Banca (Máquina Smith)|pht|Q
E644F828|Press de Banca Agarre Abierto (Barra)|pht|B
35B51B87|Press de Banca Agarre Cerrado (Barra)|tph|B
867AC3B6|Press de Banca con Pies Arriba (Barra)|pht|B
DA0F0470|Press de Banca Declinado (Barra)|pht|B
18487FA7|Press de Banca Declinado (Mancuerna)|pht|M
FFC106CB|Press de Banca Declinado (Máquina Smith)|pht|Q
FAF31231|Press de Banca Declinado (Máquina)|pht|Q
50DFDFAB|Press de Banca Inclinado (Barra)|pth|B
07B38369|Press de Banca Inclinado (Mancuerna)|pth|M
3A6FA3D1|Press de Banca Inclinado (Máquina Smith)|pht|Q
91237BDD|Press de Gemelos (Máquina)|l|Q
7B8D84E8|Press de Hombros (Barra)|hta|B
878CD1D0|Press de Hombros (Mancuerna)|ht|M
B09A1304|Press de Hombros (Máquina Smith)|ht|Q
9237BAD1|Press de Hombros (Máquina)|ht|Q
6433CD93|Press de Hombros (Pesa Rusa)|ht|P
059E835D|Press de Hombros con Discos (Máquina)|ht|Q
6AC96645|Press de Hombros de Pie (Mancuerna)|ht|M
91AF29E0|Press de Hombros Sentado (Barra)|ht|B
9930DF71|Press de Hombros Sentado (Mancuerna)|ht|M
EAC7D9C5|Press de Pecho (Banda)|pht|R
982734D4|Press de Pecho (Disco)|pht|D
7EB3F7C3|Press de Pecho (Máquina)|pht|Q
FBF92739|Press de Pecho Inclinado (Máquina)|pht|Q
24706DCD|Press de Pecho por Lado (Máquina)|pht|Q
B31EB524|Press de Tríceps con Codos Abiertos (Mancuerna)|tph|M
234BC743|Press de Tríceps Sentado (Máquina)|t|Q
D53F2886|Press en el Piso (Barra)|pht|B
756EE329|Press en el Piso (Mancuerna)|pht|M
875F585F|Press Francés (Barra)|t|B
68F8A292|Press Francés (Mancuerna)|t|M
BE89C631|Press Hexagonal (Mancuerna)|pht|M
74103F24|Press JM (Barra)|tph|B
073032BB|Press Militar (Barra)|ht|B
CC55119B|Press Pallof (Cable)|apht|Q
9373FSD1|Press Svend (Disco)|pht|D
CDA23948|Puente de Glúteo|giq|Nr
49C922A1|Puente de Glúteo (Barra)|giyq|B
CBC0D834|Puente de Glúteo a Una Pierna|giq|Nr
FBEE8279|Puente de Glúteo Parcial (Barra)|giy|B
D2387AB1|Pullover (Cable)|dt|Q
67280085|Pullover (Mancuerna)|dpst|M
B123DD01|Pullover (Máquina)|dspt|Q
9273BA17|Pullover con Cuerda (Cable)|dt|Q
C315DC2A|Pájaros (Cable)|hs|Q
E5988A0A|Pájaros (Mancuerna)|hs|M
D8281C62|Pájaros (Máquina)|hs|Q
9264ADA1|Pájaros a Un Brazo (Cable)|hs|Q
B582299E|Pájaros con Pecho Apoyado (Mancuerna)|hs|M
F1E57334|Remo (Mancuerna)|dsbn|M
0222DB42|Remo (Máquina)|k|Qk
D0C4A899|Remo a Un Brazo (Cable)|sdbn|Q
DF3BDB9C|Remo Acostado en Banco (Barra)|sdbn|B
7E93E23F|Remo Acostado en Banco (Mancuerna)|sdbn|M
BC3492DA|Remo Alto por Lado (Máquina)|dsbn|Q
8A2E6481|Remo Bajo (Suspensión)|sdbn|Sr
91FAFBA3|Remo Bajo por Lado (Máquina)|sdbn|Q
55E6546F|Remo con Barra|sdbn|B
D7D7FCCE|Remo con Barra Anclada|sdbn|B
914F3A96|Remo con Pecho Apoyado (Mancuerna)|sdbn|M
5D99A2FA|Remo de Esquí (Máquina)|k|Qk
1B89CA1B|Remo en Plancha (Mancuerna)|sdbn|M
08A2974E|Remo en T|sdbn|Q
6A8D3193|Remo en T con Pecho Apoyado (Máquina)|sdbn|Q
05487216|Remo Gorila (Pesa Rusa)|sdbn|P
EA820646|Remo Inclinado (Banda)|sdbn|R
23E92538|Remo Inclinado (Mancuerna)|sdbn|M
EB813C91|Remo Inclinado (Máquina Smith)|sdbn|Q
425805F4|Remo Invertido|sdbn|Qr
C732C341|Remo Meadows (Barra)|sdbn|B
018ADC12|Remo Pendlay (Barra)|sdbn|B
AA1EB7D8|Remo por Lado (Máquina)|sdbn|Q
0393F233|Remo Sentado (Cable)|sdbn|Q
1DF4A847|Remo Sentado (Máquina)|sdbn|Q
C3BCABB3|Remo Sentado Agarre Abierto (Cable)|sdzbn|Q
F1D60854|Remo Sentado con Barra (Cable)|sdbn|Q
7AB9A362|Remo Vertical (Barra)|hzsbn|B
286C1D0B|Remo Vertical (Cable)|hzsbn|Q
797F0782|Remo Vertical (Mancuerna)|hzsbn|M
150E076B|Rodillas Altas|e|Nr
0E4523F4|Rodillo de Muñeca|nh|Q
FBB62888|Rotación de Torso (Máquina)|a|Q
99D5F10E|Rueda Abdominal|a|Or
040BA2E3|Saltar la Cuerda|k|Ot
56092DD1|Salto al Cajón|qigl|Or
07EBC4DC|Salto Lateral al Cajón|qigl|Or
C9CCB878|Saltos con Rodilla Alta|e|Nr
207DC636|Saltos de Rana|qgil|Nr
991833C2|Saltos de Tijera|e|Nr
1C34A172|Senderismo|k|Nk
9694DA61|Sentadilla|qig|Nr
F1258206|Sentadilla (Banda)|qig|R
D04AC939|Sentadilla (Barra)|qig|B
DCFF3E9F|Sentadilla (Mancuerna)|qig|M
DDCC3821|Sentadilla (Máquina Smith)|qig|Q
CC35A01F|Sentadilla (Máquina)|qig|Q
B82D6418|Sentadilla (Suspensión)|qgi|Sr
3FF6A22E|Sentadilla a Una Pierna|qig|Nr
5BFF35BA|Sentadilla a Una Pierna con Ayuda|qig|Nr
38FC1AB9|Sentadilla al Cajón (Barra)|qig|B
0F24286A|Sentadilla Búlgara (Barra)|qgi|B
B5D3A742|Sentadilla Búlgara (Mancuerna)|qgi|M
2CFED196|Sentadilla con Barra sobre la Cabeza|e|B
3D1CDC75|Sentadilla con Cinturón (Máquina)|qgi|Q
90E506D5|Sentadilla con Empuje (Barra)|e|B
10313AFD|Sentadilla con Empuje (Pesa Rusa)|e|P
CE1054CE|Sentadilla con Pausa (Barra)|qgi|B
983274DD|Sentadilla con Press (Barra Anclada)|e|B
A8814C06|Sentadilla con Remo (Cable)|e|Q
70D4EBBF|Sentadilla con Salto|qigl|Nr
3D0C7C75|Sentadilla Copa (Mancuerna)|qig|M
A127DA73|Sentadilla Copa (Pesa Rusa)|qgi|P
20C1A3CB|Sentadilla Dividida (Mancuerna)|qig|M
C8706C80|Sentadilla en la Pared|qa|Ot
5046D0A9|Sentadilla Frontal (Barra)|qig|B
AC5A4C58|Sentadilla Hack (Barra)|qig|B
1E42FD5F|Sentadilla Hack (Máquina)|qgi|Q
D731CCA8|Sentadilla Lateral|qigx|Nr
1283BBA6|Sentadilla Profunda (Barra)|qig|B
30E293E3|Sentadilla Péndulo (Máquina)|qgi|Q
F5DEF1EB|Sentadilla Sissy con Peso|q|N
3F5F8D40|Sentadilla Sumo|qgyi|Nr
6622E5A0|Sentadilla Sumo (Barra)|qigy|B
05293BCA|Sentadilla Sumo (Mancuerna)|qgyi|M
5E10D0E6|Sentadilla Sumo (Pesa Rusa)|qgyi|P
40C6A9FC|Sentadilla Zercher (Barra)|qigb|B
128A2381|Subida al Cajón|qig|Or
BF6ECE89|Subida al Cajón (Mancuerna)|qgi|M
218DA87C|Superman|jgi|Nr
911A58D3|Tabla de Nieve|k|Nt
B4F2FF72|Tijeras de Abdomen|a|Nr
BE640BA0|Tirón a la Cara|hb|Q
75BAC5C3|Toque de Puntas Acostado|a|Nr
502FCE31|Toques de Hombro|hpt|Nr
567FB505|Toques de Talón|a|Nr
72880C57|Tracción Vertical (Máquina)|dsbn|Q
55BA475A|Vuelta al Cuerpo (Pesa Rusa)|hzpa|P
D4A2FE7E|Vuelta al Mundo (Mancuerna)|pshd|M
8C9D2928|Yoga|e|Nt`.trim().split('\n').map(l => { const [id, n, m, q] = l.split('|'), ms = [...m].map(c => LETRA_M[c]); return { id, n, ms, eq: LETRA_E[q[0]], t: LETRA_T[q[1]] || 'peso', g: GRUPO_DE[ms[0]] }; });
const POR_ID = new Map(CATALOGO.map(e => [e.id, e]));
// Identificadores que usaba Fierro 0.4 y anteriores. Los datos guardados se convierten al abrir.
const IDS_VIEJOS = { 'p-inc-m': '07B38369', 'p-cruce': '651F844C', 'p-maq': '7EB3F7C3', 'p-lag': '392887AA', 'e-remob': '55E6546F', 'e-remop': '0393F233', 'e-dom': '1B2B1E7C', 'e-pm': 'C6272009', 'e-pull': 'D2387AB1', 'h-mil': '073032BB', 'h-maq': '9237BAD1', 'h-paj': 'E5988A0A', 'b-mart': '7E3BC8B6', 'b-pred': '4F942934', 'b-fran': '875F585F', 'l-sent': 'D04AC939', 'l-prensa': 'C7973E0E', 'l-hack': '1E42FD5F', 'l-desp': 'B537D09F', 'g-pat': 'ACB2751D', 'a-crunch': 'DCF3B31B', 'a-pier': '09C9F635', 'a-polea': '23A48484', 'c-bici': 'D8F7F851', 'c-elip': '3303376C', 'c-remo': '0222DB42' };
// Los ejercicios del catálogo traen sus músculos y equipo; los creados a mano guardan uno (m) o se deducen del nombre.
const musculos = x => x.ms || (x.m ? [x.m] : [MG[x.g] || 'Otro']);
const equipo = x => { if (x.eq) return x.eq; const n = x.n.toLowerCase(); return /mancuerna/.test(n) ? 'Mancuerna' : /máquina|cable|polea|cuerda|prensa/.test(n) || x.t === 'cardio' ? 'Máquina' : /barra/.test(n) ? 'Barra' : x.t === 'corporal' ? 'Ninguno' : 'Otro'; };
