/* ==========================================================
   Datos del bloque - 14 dias, 4 sesiones, 9 ejercicios tecnicos
   Fuente: guia_entrenamiento.pdf + manual_tecnico_ejercicios.pdf
   ========================================================== */

const CALENDAR = [
  // Semana 1 - Acumulacion
  { day: 1,  week: 1, weekday: "Lunes",     session: "A",  intensity: "high",   minutes: 110, label: "Tecnica y potencia" },
  { day: 2,  week: 1, weekday: "Martes",    session: "B",  intensity: "medium", minutes: 95,  label: "Resistencia" },
  { day: 3,  week: 1, weekday: "Miercoles", session: "C",  intensity: "low",    minutes: 80,  label: "Recuperacion activa" },
  { day: 4,  week: 1, weekday: "Jueves",    session: "A",  intensity: "high",   minutes: 110, label: "Tecnica y potencia" },
  { day: 5,  week: 1, weekday: "Viernes",   session: "B",  intensity: "medium", minutes: 95,  label: "Resistencia" },
  { day: 6,  week: 1, weekday: "Sabado",    session: "D",  intensity: "high",   minutes: 120, label: "Acondicionamiento total" },
  { day: 7,  week: 1, weekday: "Domingo",   session: "REST", intensity: "rest", minutes: 0,   label: "Descanso total" },
  // Semana 2 - Intensificacion + descarga
  { day: 8,  week: 2, weekday: "Lunes",     session: "A+", intensity: "high",   minutes: 105, label: "Tecnica y potencia +" },
  { day: 9,  week: 2, weekday: "Martes",    session: "B+", intensity: "medium", minutes: 90,  label: "Resistencia +" },
  { day: 10, week: 2, weekday: "Miercoles", session: "C",  intensity: "low",    minutes: 80,  label: "Recuperacion activa" },
  { day: 11, week: 2, weekday: "Jueves",    session: "A+", intensity: "high",   minutes: 105, label: "Tecnica y potencia +" },
  { day: 12, week: 2, weekday: "Viernes",   session: "B+", intensity: "medium", minutes: 90,  label: "Resistencia +" },
  { day: 13, week: 2, weekday: "Sabado",    session: "D-", intensity: "medium", minutes: 90,  label: "Acondicionamiento al 70% - descarga" },
  { day: 14, week: 2, weekday: "Domingo",   session: "REST", intensity: "rest", minutes: 0,   label: "Descanso - fin del bloque en pico" },
];

const SESSIONS = {
  "A": {
    code: "A",
    title: "Tecnica y potencia",
    minutes: 110,
    intensity: "high",
    goal: "Mecanica de golpes rectos, paso pendular y potencia explosiva. Es el dia mas sovietico del bloque.",
    blocks: [
      { name: "0. Pies primero", time: "10'", detail: "2x10 pie corto por pie + 2x10 arrugar toalla + 2x12 inversion con banda por pie + 2x12 elevaciones de talon lentas (3 seg bajando)." },
      { name: "1. Movilidad + cuerda", time: "20'", detail: "Movilidad articular 8 min. Cuerda: 4 rondas de 2 min (descanso 1 min), ritmo comodo, aterrizaje suave en antepie. Ronda 4: cambios de ritmo cada 30 seg sin saltos dobles." },
      { name: "2. Sombra tecnica (espejo o pareja)", time: "16'", detail: "4 rondas de 3 min (desc. 1 min). R1: solo paso pendular y desplazamientos. R2: jab y doble jab saliendo en angulo. R3: jab-cruzado (1-2) con retorno rapido de manos. R4: libre, solo golpes rectos, maximo 60% de velocidad, tecnica perfecta." },
      { name: "3. Sombra con banda elastica", time: "16'", detail: "4 rondas de 3 min (desc. 1 min). Banda por la espalda, un extremo en cada mano. Enfasis: extension completa y RETRACCION explosiva del jab. La banda castiga la mano que vuelve lenta." },
      { name: "4. Balon medicinal - potencia (en pareja)", time: "18'", detail: "4x8 pase de pecho explosivo entre ambos (distancia 3-4 m) + 4x8 lanzamiento rotacional por lado (girando el tronco como un cruzado). Descanso 90 seg entre series: la potencia se entrena fresco." },
      { name: "5. OFP calistenia", time: "18'", detail: "4 vueltas: 15 flexiones + 12 sentadillas (sin salto en semana 1) + 8 burpees sin salto vertical (paso atras, flexion, paso adelante, extension sin despegar) + plancha 45 seg. Descanso 90 seg entre vueltas." },
      { name: "6. Pesas de pierna - footwork lento", time: "9'", detail: "Tobilleras puestas: 3x2 min de desplazamientos LENTOS de boxeo (paso pendular pausado, laterales, pivotes). Control total, cero saltos. Descanso 1 min." },
      { name: "7. Vuelta a la calma", time: "12'", detail: "Caminata 3 min + estiramiento de pantorrilla con rodilla recta y flexionada (soleo), planta del pie sobre una botella o pelota, isquios, hombros y cuello." },
    ],
    variantTitle: "Semana 2 (A+)",
    variant: "Sombra con banda sube a 5 rondas; calistenia baja a 3 vueltas pero cronometradas (intentar batir el tiempo de la semana 1 con buena forma); las sentadillas pasan a sentadilla con salto SUAVE (aterrizar como en la cuerda) solo si los pies no han dado molestias en la semana 1; descansos de calistenia bajan a 60 seg.",
  },
  "B": {
    code: "B",
    title: "Resistencia",
    minutes: 95,
    intensity: "medium",
    goal: "Resistencia especifica de hombros y piernas, defensa y core. Volumen continuo a intensidad media.",
    blocks: [
      { name: "0. Pies primero", time: "10'", detail: "Misma rutina de la Sesion A." },
      { name: "1. Movilidad + cuerda", time: "22'", detail: "Movilidad 6 min. Cuerda: 4 rondas de 2:30 (desc. 1 min). Rondas 2 y 4 con 'alta rodilla' los ultimos 30 seg (rodillas al frente, mismo aterrizaje suave). Sin dobles." },
      { name: "2. Sombra libre + defensa en pareja", time: "16'", detail: "4 rondas de 3 min (desc. 1 min). R1 y R3: sombra libre. R2 y R4 en pareja: uno lanza jabs LENTOS y al aire (sin contacto), el otro solo practica esquivas laterales, bloqueos y paso atras pendular; cambian roles cada ronda." },
      { name: "3. Banda elastica - resistencia de hombro", time: "12'", detail: "3x15 elevaciones laterales + 3x15 press de hombro + 3x15 remo (pisando la banda). Descanso 45 seg. Hombros que aguantan la guardia arriba 12 asaltos." },
      { name: "4. Balon medicinal - core (en pareja)", time: "15'", detail: "3x20 giros rusos pasandose el balon espalda con espalda + 3x12 abdominal con pase (uno hace el abdominal y lanza el balon al compañero de pie) + 3x10 azotes al piso (slams) cada uno." },
      { name: "5. OFP escalera", time: "12'", detail: "Escalera descendente sin pausa: 10-9-8-...-1 alternando flexiones y sentadillas (10 flexiones, 10 sentadillas, 9 y 9...). En pareja: uno trabaja mientras el otro corrige postura, luego cambian." },
      { name: "6. Aerobico suave", time: "10'", detail: "Trote suave 10 min O cuerda a ritmo muy bajo en intervalos 1 min saltando / 30 seg caminando (elegir trote si los pies estan cargados)." },
      { name: "7. Vuelta a la calma", time: "10'", detail: "Estiramiento completo, enfasis en pantorrillas y planta del pie." },
    ],
    variantTitle: "Semana 2 (B+)",
    variant: "Cada ronda de cuerda termina con 20 seg de maxima frecuencia de giro (velocidad de muñecas, no de salto: saltos igual de bajos y suaves); la escalera se cronometra; el bloque aerobico final se reduce a 5 min.",
  },
  "C": {
    code: "C",
    title: "Recuperacion activa",
    minutes: 80,
    intensity: "low",
    goal: "Acelerar la recuperacion y pulir tecnica. La intensidad percibida nunca debe pasar de 4/10. Identica en ambas semanas.",
    blocks: [
      { name: "0. Pies primero", time: "12'", detail: "Rutina completa + 2 min de caminar descalzo en puntas y talones sobre superficie blanda." },
      { name: "1. Cuerda suave", time: "9'", detail: "3 rondas de 2 min a ritmo comodo, como meditacion en movimiento." },
      { name: "2. Sombra tecnica lenta", time: "16'", detail: "4 rondas de 3 min frente a espejo o en pareja (uno ejecuta, el otro observa y corrige; cambian cada ronda). Velocidad 40%. Solo mecanica: paso pendular, jab, pivote." },
      { name: "3. Movilidad profunda", time: "20'", detail: "20 min de cadera, tobillos, columna toracica y hombros. Sentadilla profunda sostenida, rotaciones de tobillo con banda suave." },
      { name: "4. Pesas de pierna acostado", time: "12'", detail: "3x15 elevaciones de pierna recta + 3x15 tijeras lentas + 3x12 abduccion lateral acostado por lado. Lento, fortalece cadera sin impacto." },
      { name: "5. Estiramiento + respiracion", time: "11'", detail: "Estiramiento profundo 8 min + 3 min de respiracion diafragmatica (inhalar 4 seg, exhalar 6 seg)." },
    ],
  },
  "D": {
    code: "D",
    title: "Acondicionamiento total",
    minutes: 120,
    intensity: "high",
    goal: "Simular las demandas de una pelea completa. Es la sesion mas dura de la semana.",
    blocks: [
      { name: "0. Pies primero", time: "10'", detail: "Rutina completa de la Sesion A." },
      { name: "1. Cuerda 'simulacion de pelea'", time: "20'", detail: "5 rondas de 3 min (desc. 1 min): 2:30 a ritmo medio + 30 seg de alta frecuencia de muñeca (NO saltos mas altos). Si los pies avisan, sustituir las rondas 4-5 por sombra a alta intensidad." },
      { name: "2. Sombra con banda", time: "12'", detail: "3 rondas de 3 min (desc. 1 min), combinaciones de rectos con salida en angulo." },
      { name: "3. Circuito 'campeonato' (en pareja, estaciones)", time: "35'", detail: "5 vueltas, descanso 2 min entre vueltas. Mientras uno hace la estacion, el otro descansa/corrige y luego cambian: 10 slams de balon + 8 burpees sin salto + 20 escaladores + 10 pases de pecho explosivos + 1 min de sombra a maxima velocidad." },
      { name: "4. Pesas de pierna", time: "12'", detail: "3x2 min footwork lento + 3x15 elevaciones de talon (subir 1 seg, bajar 3 seg) SIN tobilleras para los talones: el peso del cuerpo basta y protege el arco." },
      { name: "5. Core final", time: "12'", detail: "Plancha 3x1 min + plancha lateral 2x45 seg por lado + 2x15 'dead bug' lento." },
      { name: "6. Vuelta a la calma", time: "15'", detail: "Caminata 5 min + estiramiento largo de cuerpo completo, 10 min." },
    ],
    variantTitle: "Semana 2 (D al 70% - descarga)",
    variant: "El circuito baja a 3 vueltas, la cuerda a 3 rondas y se eliminan los bloques 4 y 5 de fuerza. Total ~90 min al 70% de esfuerzo. Esta descarga es la que permite llegar supercompensados al final del bloque: no es opcional.",
  },
};

// Variantes intensificadas - referencian la sesion base
SESSIONS["A+"] = Object.assign({}, SESSIONS["A"], {
  code: "A+",
  title: "Tecnica y potencia +",
  minutes: 105,
  goal: "Igual estructura que la Sesion A, con mas densidad. Descansos mas cortos, velocidad de ejecucion mas alta.",
  note: SESSIONS["A"].variant,
});

SESSIONS["B+"] = Object.assign({}, SESSIONS["B"], {
  code: "B+",
  title: "Resistencia +",
  minutes: 90,
  goal: "Igual estructura que la Sesion B, con intervalos de sprint en la cuerda y escalera cronometrada.",
  note: SESSIONS["B"].variant,
});

SESSIONS["D-"] = Object.assign({}, SESSIONS["D"], {
  code: "D-",
  title: "Acondicionamiento al 70% - descarga",
  minutes: 90,
  goal: "Descarga final del bloque. Total ~90 min al 70% de esfuerzo. Esta descarga es la que permite llegar supercompensados al final del bloque: no es opcional.",
  note: "El circuito baja a 3 vueltas, la cuerda a 3 rondas y se eliminan los bloques 4 y 5 de fuerza.",
});

const EXERCISES = [
  {
    n: 1,
    title: "Ejercicio de 'pie corto' (fortalecimiento del arco)",
    why: "En el pie plano, el arco colapsa hacia adentro al recibir carga. El 'pie corto' entrena la musculatura intrinseca de la planta para reconstruir un arco activo. Es la base de todo el bloque 'pies primero': sin esto, el resto del impacto del plan cae sobre estructuras pasivas (ligamentos y tendon tibial posterior) que terminan doliendo.",
    how: [
      "Descalzo, sentado al inicio (de pie cuando se domine), pie completamente apoyado.",
      "Sin doblar los dedos, intentar 'acortar' el pie deslizando la base de los dedos hacia el talon. La sensacion correcta: el arco se eleva como una cupula y aparece tension bajo la planta.",
      "Mantener 5 segundos, relajar. 2 series de 10 por pie.",
    ],
    errors: [
      "Agarrar el suelo doblando los dedos como garra: eso es otro ejercicio. Los dedos quedan largos y relajados.",
      "Levantar el borde externo del pie o el dedo gordo del suelo.",
    ],
  },
  {
    n: 2,
    title: "Inversion del pie con banda elastica (tibial posterior)",
    why: "El tibial posterior es el musculo que sostiene el arco desde arriba; en el pie plano suele estar debil y sobrecargado. Fortalecerlo es la intervencion con mejor relacion costo-beneficio para entrenar boxeo con pie plano, y la banda corta es la herramienta perfecta.",
    how: [
      "Sentados en el piso, pierna estirada. Anclar la banda a un punto fijo lateral (o el compañero la sostiene) de modo que tire del pie hacia afuera.",
      "Con el talon apoyado y quieto, girar la planta del pie hacia adentro y ligeramente hacia arriba contra la resistencia, como mostrando la planta al otro pie.",
      "Subir en 1 segundo, bajar en 3 segundos (la fase lenta de regreso es donde mas se gana). 2 series de 12 por pie.",
    ],
    errors: [
      "Mover toda la pierna rotando la cadera: solo se mueve el pie/tobillo.",
      "Ir rapido en el regreso: se pierde la mitad del ejercicio.",
    ],
  },
  {
    n: 3,
    title: "Salto de cuerda adaptado a pie plano",
    why: "La cuerda es insustituible en boxeo: ritmo, coordinacion, condicion y muñecas. El problema con pie plano no es la cuerda, es COMO se aterriza y CUANTO volumen se acumula de golpe. Con tecnica de aterrizaje correcta y progresion gradual, la cuerda incluso fortalece el pie.",
    how: [
      "Saltos minimos: 2-3 cm del suelo. La cuerda es delgada; no necesita mas altura.",
      "Aterrizar sobre el antepie (base de los dedos) y dejar que el talon BESE el suelo en cada salto sin apoyarse del todo: ese roce descarga el tendon de Aquiles y la pantorrilla.",
      "Rodillas siempre ligeramente flexionadas, actuan de amortiguador.",
      "El giro sale de las muñecas, no de los hombros. Codos cerca del cuerpo.",
      "Cuando un protocolo pide 'alta frecuencia' o 'sprint', se acelera el giro de muñeca manteniendo los saltos igual de bajos; nunca se salta mas alto ni mas duro.",
      "Superficie: madera, caucho o cesped firme. El concreto puro queda prohibido en este bloque.",
    ],
    signals: [
      "Dolor punzante en el arco o cara interna del tobillo durante el salto: cambiar a sombra de alta intensidad el resto de la sesion y revisar la progresion.",
      "Dolor en espinillas que aparece cada vez mas temprano en la sesion: bajar el volumen semanal de cuerda a la mitad durante una semana.",
    ],
  },
  {
    n: 4,
    title: "El paso pendular (mayatnik)",
    why: "Es el sello de la escuela sovietica y la base del estilo de Bivol: un balanceo ritmico y constante del peso entre pierna adelantada y atrasada. Mantiene al boxeador en movimiento perpetuo sin gastar de mas, disfraza el momento de entrada y permite salir de la distancia en el instante en que llega el contraataque. Ademas distribuye la carga entre ambos pies en vez de plantarse estatico: con pie plano, eso es una ventaja.",
    how: [
      "Guardia normal, pies a anchura de hombros, el peso oscila suavemente adelante-atras (60/40 hacia adelante, 40/60 hacia atras) con un ritmo elastico, como un pendulo.",
      "El balanceo nace de los tobillos y las rodillas, no de inclinar el torso. La cabeza apenas sube y baja.",
      "Sobre ese ritmo se montan los pasos: para entrar, el balanceo hacia adelante se convierte en paso de la pierna adelantada acompañado del jab; para salir, el balanceo hacia atras se convierte en paso de la pierna trasera.",
      "Practicar primero sin golpes (Sesion A, ronda 1 de sombra) hasta que el ritmo sea automatico; luego sumar el jab sincronizado: el puño llega junto con el pie.",
    ],
    errors: [
      "Saltar en vez de balancear: los pies casi no despegan del suelo, se deslizan.",
      "Cruzar los pies o juntarlos al desplazarse: la base se mantiene siempre.",
      "Balancear el torso adelante-atras con los pies muertos: es exactamente al reves.",
    ],
  },
  {
    n: 5,
    title: "Jab con banda elastica (retraccion explosiva)",
    why: "El golpe sovietico clasico es recto, rapido y vuelve mas rapido todavia: la mano que se queda extendida es la que recibe el contragolpe. La banda por la espalda resiste la extension (fuerza el empuje desde el suelo y la rotacion de cadera) y, al soltar la tension, literalmente tira la mano de vuelta a la guardia, enseñando al sistema nervioso ese patron de retorno.",
    how: [
      "Banda alrededor de la espalda a la altura de los omoplatos, un extremo en cada mano, en guardia.",
      "Lanzar el jab completo: empuje del pie trasero, rotacion leve de cadera y hombro, puño que gira al final. La banda debe quedar tensa en la extension maxima.",
      "Dejar que la banda ayude el regreso, pero ACOMPAÑARLO activamente: la mano vuelve por el mismo camino, directo al pomulo.",
      "Velocidad al 70-80%; con resistencia, la tecnica se degrada antes. Si la mano empieza a bajar al volver o el codo se abre, descansar.",
    ],
    errors: [
      "Usar una banda tan dura que el golpe se vuelve un empujon lento: debe permitir velocidad real.",
      "Hacer todo el trabajo con el brazo: el jab sovietico empieza en el suelo, sube por la pierna y la cadera, y el brazo solo lo entrega.",
      "Hacer mas de 3-5 rondas: la fatiga con banda arruina la mecanica del resto de la sesion.",
    ],
  },
  {
    n: 6,
    title: "Trabajo de balon medicinal en pareja",
    why: "El balon medicinal era el aparato favorito de la preparacion sovietica: enseña a producir fuerza explosiva en cadena (piernas -> cadera -> tronco -> brazos), exactamente la secuencia de un golpe, y en pareja añade reaccion y precision, porque hay que leer y atrapar el lanzamiento del compañero.",
    variants: [
      {
        sub: "Pase de pecho explosivo",
        steps: [
          "Frente a frente a 3-4 metros, postura atletica con rodillas flexionadas.",
          "Balon al pecho y lanzarlo con extension TOTAL y violenta de brazos y piernas, como queriendo atravesar al compañero.",
          "Quien recibe, absorbe el balon flexionando codos y rodillas (amortiguacion = mitad del beneficio) y devuelve inmediatamente.",
        ],
      },
      {
        sub: "Lanzamiento rotacional",
        steps: [
          "De lado al compañero, balon a la altura del abdomen.",
          "Girar el tronco cargando hacia atras y lanzar girando cadera y hombros, pivotando el pie trasero exactamente como en un cruzado.",
          "La fuerza sale de la cadera; los brazos solo guian. Alternar lados.",
        ],
      },
      {
        sub: "Slam (azote al piso)",
        steps: [
          "Balon por encima de la cabeza en maxima extension, cuerpo como un arco.",
          "Azotarlo al piso delante de los pies contrayendo todo el core, acompañando con flexion de cadera y rodillas. Recogerlo con espalda recta usando las piernas.",
        ],
      },
    ],
    errors: [
      "Lanzar solo con brazos: si los pies no empujan el suelo, es ejercicio de hombro, no de potencia.",
      "En el slam, redondear la espalda al recoger el balon: la lesion tipica del ejercicio no es por el azote sino por recogerlo mal.",
      "Convertirlo en cardio: la potencia exige descansos completos (90 seg). Si la velocidad del lanzamiento cae, la serie termino.",
    ],
  },
  {
    n: 7,
    title: "Pesas de pierna: uso seguro (y lo que NUNCA se hace)",
    why: "Las tobilleras añaden resistencia al trabajo lento de footwork y al fortalecimiento de cadera acostado, donde no hay impacto. La cadera fuerte (gluteo medio en particular) controla la alineacion de rodilla y pie: en pie plano, una cadera debil empeora el colapso del arco. Ese es su unico papel en este bloque.",
    variants: [
      {
        sub: "Como (footwork lento)",
        steps: [
          "Tobilleras puestas, guardia, y ejecutar desplazamientos de boxeo a camara lenta: paso pendular, pasos laterales, pivotes. Cada paso, perfecto y silencioso.",
          "Pensar en 'deslizar' los pies: si las pesas suenan al caer, el paso fue un salto.",
        ],
      },
      {
        sub: "Como (fortalecimiento acostado)",
        steps: [
          "Elevaciones de pierna recta, tijeras lentas y abduccion lateral acostado: subir en 1-2 seg, bajar en 3 seg, sin balancear el cuerpo.",
        ],
      },
    ],
    forbidden: [
      "Saltar cuerda con tobilleras: multiplica el impacto sobre un arco que no lo absorbe bien.",
      "Lanzar golpes o patadas rapidas con peso en las extremidades: el lastre acelera la articulacion al final del movimiento, justo donde no hay quien frene. Es la receta clasica de lesion de rodilla y cadera.",
      "Caminar todo el dia con ellas 'para sumar': el estimulo sin recuperacion solo suma fatiga.",
    ],
  },
  {
    n: 8,
    title: "Elevaciones de talon con enfasis excentrico",
    why: "La pantorrilla (gemelos y soleo) y el tendon de Aquiles absorben gran parte del impacto que el arco plano no amortigua. La fase de bajada lenta (excentrica) es la que mas fortalece el tendon y la que mejor previene las molestias de espinilla tipicas de la cuerda.",
    how: [
      "De pie, manos apoyadas en pared para equilibrio (no para empujar). Sin tobilleras: el peso corporal es suficiente y suficiente es la palabra clave con pie plano.",
      "Subir a la punta de los pies en 1 segundo, empujando ligeramente hacia el dedo gordo para que el tobillo no se venza hacia afuera.",
      "Pausa arriba de 1 segundo, y bajar en 3-4 segundos controlados hasta apoyar el talon.",
      "2-3 series de 12-15. Progresion futura: hacerlo a una pierna antes que añadir peso.",
    ],
    errors: [
      "Rebotar abajo usando el tendon como resorte: la bajada lenta ES el ejercicio.",
      "Dejar que los tobillos caigan hacia afuera arriba: el empuje termina en el dedo gordo.",
    ],
  },
  {
    n: 9,
    title: "Sombra en espejo y juegos de reaccion en pareja",
    why: "Entrenar solo frente a la propia imaginacion tiene un techo. La metodologia sovietica usaba el grupo: un compañero que se mueve obliga a leer ritmo, distancia y telegrafias reales. Son ejercicios sin contacto, perfectos para dos personas sin guantes ni costales.",
    variants: [
      {
        sub: "Sombra en espejo",
        steps: [
          "Frente a frente a distancia de dos brazos. Uno es 'lider': se desplaza con paso pendular, cambia angulos, marca golpes al aire.",
          "El otro es 'espejo': replica los desplazamientos en tiempo real manteniendo la distancia constante, como si una barra invisible los uniera. Cambiar roles cada ronda.",
          "Progresion: el espejo, en vez de copiar, RESPONDE (lider marca jab -> espejo esquiva y marca contra). Siempre fuera de distancia real de contacto.",
        ],
      },
      {
        sub: "Juego de toques (variante clasica de gimnasio)",
        steps: [
          "Objetivo: tocar con la palma abierta el hombro del compañero mientras se evita que el toque el propio. Solo hombros, toque suave, 1-2 min por ronda.",
          "Entrena distancia, timing y reaccion mejor que casi cualquier ejercicio individual, y es el mejor termometro de quien esta aplicando el paso pendular de verdad.",
        ],
      },
    ],
    errors: [
      "Acercarse a distancia de contacto real lanzando golpes: sin equipo de proteccion, todo se marca fuera de alcance.",
      "Competir en el juego de toques hasta convertirlo en manotazos: el que gana es el que toca con tecnica, no el que mas agita los brazos.",
    ],
  },
];
