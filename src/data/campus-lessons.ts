import type { CampusLesson } from "@/types/studio";

export const CAMPUS_LESSONS: CampusLesson[] = [
  // NIVEL 0: Tu Primer Día
  {
    slug: "preparar-la-mesa-y-materiales",
    level: 0,
    levelLabel: "Nivel 0 · Tu Primer Día",
    order: 1,
    title: "Preparar la mesa sin estrés",
    subtitle: "Los 2 frascos de agua, la servilleta y cómo fijar el papel.",
    category: "Tecnicas",
    durationMinutes: 8,
    waterConsistencyFocus: "tea",
    summary:
      "El 50% de un buen resultado en acuarela ocurre antes de tocar el papel. Aprendé a armar tu mesa para mantener el agua limpia y evitar manchas accidentales.",
    materialsNeeded: [
      "Papel de acuarela 300g/m²",
      "Cinta de enmascarar (de papel)",
      "2 frascos con agua",
      "Servilleta o paño de algodón",
    ],
    steps: [
      {
        title: "La regla de los 2 frascos",
        detail:
          "Usá el frasco 1 para lavar el pincel sucio y el frasco 2 exclusivamente para tomar agua cristalina para tus mezclas y amarillos.",
      },
      {
        title: "Servilleta en la mano contraria",
        detail:
          "Antes de apoyar el pincel en el papel, descargá el exceso de agua de la férula tocando la servilleta un segundo.",
      },
      {
        title: "Pegá los bordes con cinta",
        detail:
          "Fijá el papel a una tabla o a la mesa con 5 mm de cinta en los cuatro lados. Al terminar, tendrás un marco blanco prolijo.",
      },
    ],
    practiceExercise:
      "Armá tu mesa con los dos frascos, pegá un papel pequeño (A5) y practicá mojar y descargar el pincel en la servilleta 5 veces.",
    goldenTip:
      "Si sos diestro, poné la paleta, los frascos y la servilleta a tu derecha para no cruzar el brazo goteando por encima del dibujo.",
    commonMistake:
      "Usar un solo vasito de agua: a los 5 minutos el agua se vuelve gris y contamina todos tus colores luminosos.",
  },
  {
    slug: "despertar-pastillas-y-cargar-pincel",
    level: 0,
    levelLabel: "Nivel 0 · Tu Primer Día",
    order: 2,
    title: "Despertar las pastillas y cargar el pincel",
    subtitle: "Cómo sacar color suave sin arruinar las cerdas ni raspar.",
    category: "Tecnicas",
    durationMinutes: 10,
    waterConsistencyFocus: "milk",
    summary:
      "Las pastillas secas son duras si las atacás directo. Despertarlas con una gotita de agua transforma la acuarela en seda líquida.",
    materialsNeeded: [
      "Tu caja de acuarelas (pastillas o tubos)",
      "Pincel redondo #6 u #8",
      "Agua limpia",
    ],
    steps: [
      {
        title: "Una gota 2 minutos antes",
        detail:
          "Dejá caer una sola gota de agua limpia sobre los colores que vas a usar y esperá 1 o 2 minutos mientras preparás el papel.",
      },
      {
        title: "Girá el pincel con suavidad",
        detail:
          "Pasá el pincel suavemente por la superficie como acariciando jabón húmedo, sin clavar la punta ni abrir las cerdas.",
      },
      {
        title: "Mezclá en el pocillo, no en la pastilla",
        detail:
          "Llevá el pigmento a un pocillo limpio de tu paleta para ajustar el agua y ver el tono real antes de pintar.",
      },
    ],
    practiceExercise:
      "Despertá 3 colores con una gota, hacé un charquito consistencia Leche en la paleta y pintá 3 rectángulos uniformes.",
    goldenTip:
      "Acariciar la pastilla rinde mucho más pigmento que frotarla fuerte y mantiene tus pinceles con punta fina por años.",
    commonMistake:
      "Meter el pincel seco directo en la pastilla seca o mezclar un color encima de la pastilla de otro.",
  },
  {
    slug: "tu-primera-carta-de-color",
    level: 0,
    levelLabel: "Nivel 0 · Tu Primer Día",
    order: 3,
    title: "Tu primera carta de color real",
    subtitle: "Cómo se ven realmente tus pastillas al secar en el papel.",
    category: "Teoria del Color",
    durationMinutes: 15,
    waterConsistencyFocus: "coffee",
    summary:
      "Una pastilla oscura en la caja puede verse completamente distinta en el papel. Pintar una tarjeta de muestras es el mapa que te ahorrará errores.",
    materialsNeeded: [
      "Tarjeta de papel 300g",
      "Marcador indeleble o lápiz",
      "Tus pastillas",
    ],
    steps: [
      {
        title: "Dibujá un rectángulo por color",
        detail:
          "Anotá debajo el nombre en español o el código de la marca (ej. PB29 Azul Ultramar).",
      },
      {
        title: "Pintá de oscuro a claro",
        detail:
          "Empezá el lado izquierdo bien concentrado (Crema), lavá/descargá el pincel y estirá hacia la derecha solo con agua limpia.",
      },
      {
        title: "Observá al secar",
        detail:
          "Fijate cuáles granulán, cuáles son transparentes y cuánto se aclaran después de 5 minutos.",
      },
    ],
    practiceExercise:
      "Hacé una tira degradada de 6 de tus colores favoritos y pegala cerca de tu mesa de pintura.",
    goldenTip:
      "Una vez seca, dibujá una línea negra con microfibra debajo antes de pintar la siguiente: verás al instante qué colores son transparentes y cuáles opacos.",
    commonMistake:
      "Elegir los colores mirando el color seco de la pastilla en lugar del lavado en papel.",
  },

  // NIVEL 1: Agua y Lavados
  {
    slug: "lavado-plano-uniforme",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    order: 4,
    title: "El lavado plano sin marcas",
    subtitle: "Cómo cubrir un área pareja sin líneas ni parches.",
    category: "Tecnicas",
    durationMinutes: 12,
    waterConsistencyFocus: "coffee",
    summary:
      "El secreto de un lavado parejo es trabajar con gravedad: inclinar un poco el papel y llevar siempre una 'gotita guía' (bead) de arriba hacia abajo.",
    materialsNeeded: [
      "Papel 300g inclinado ~15 grados",
      "Pincel redondo #8 o plano",
      "Un color medio en consistencia Café",
    ],
    steps: [
      {
        title: "Prepará mezcla de sobra",
        detail:
          "Mezclá más charco del que creés necesitar. Quedarse sin pintura a mitad del cielo es la causa #1 de cortes.",
      },
      {
        title: "Primera franja arriba",
        detail:
          "Pasá una pincelada horizontal de izquierda a derecha. Abajo se formará un pequeño borde húmedo brillante (la gota guía).",
      },
      {
        title: "Solapá la franja siguiente",
        detail:
          "Volvé a cargar el pincel, tocá justo el borde inferior de esa gota guía y arrastrala hacia abajo hasta terminar.",
      },
    ],
    practiceExercise:
      "Pintá 2 cuadrados de 8×8 cm en consistencia Café intentando que no quede ninguna línea horizontal marcada al secar.",
    goldenTip:
      "Cuando llegues abajo, secá el pincel en la servilleta y absorbé suavemente la gota sobrante de la última línea para que no vuelva hacia arriba (coliflor).",
    commonMistake:
      "Volver a pasar el pincel por una franja que ya empezó a perder el brillo para 'emparejarla'. ¡Nunca vuelvas atrás!",
  },
  {
    slug: "degradado-de-cielo",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    order: 5,
    title: "Degradado suave para cielos",
    subtitle: "De azul intenso arriba a luz casi blanca en el horizonte.",
    category: "Tecnicas",
    durationMinutes: 12,
    waterConsistencyFocus: "tea",
    summary:
      "Los cielos reales son más oscuros y saturados arriba y se aclaran hacia el horizonte. Se logra sumando agua limpia paso a paso.",
    materialsNeeded: [
      "Azul Cerúleo o Cobalto",
      "Papel inclinado ~15°",
      "Pincel grande suave",
    ],
    steps: [
      {
        title: "Arrancá arriba con consistencia Leche",
        detail:
          "Hacé 2 pasadas horizontales arriba con tu azul bien vivo.",
      },
      {
        title: "Sumá un toque de agua limpia",
        detail:
          "Mojá apenas la punta del pincel en el frasco limpio y pasá la tercera franja solapando la anterior.",
      },
      {
        title: "Terminá casi en agua pura (Té)",
        detail:
          "Enjuagá suave y terminá las últimas franjas casi transparentes para fundir con el blanco del papel.",
      },
    ],
    practiceExercise:
      "Pintá 2 degradados de cielo: uno con Azul Cerúleo y otro fundiendo Azul arriba con un toque muy aguado de Amarillo o Rosa abajo (atardecer).",
    goldenTip:
      "Dejá 2 o 3 espacios secos sin pintar en medio del cielo para que funcionen como nubes blancas luminosas al instante.",
    commonMistake:
      "Mezclar azul y naranja demasiado fuerte en el centro del cielo y convertirlo en gris sucio.",
  },
  {
    slug: "humedo-sobre-humedo",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    order: 6,
    title: "Magia húmedo sobre húmedo",
    subtitle: "Controlar el brillo espejo para nubes y fondos desenfocados.",
    category: "Tecnicas",
    durationMinutes: 15,
    waterConsistencyFocus: "milk",
    summary:
      "La técnica más característica de la acuarela: dejar que el agua haga el trabajo de difuminar por vos sin bordes duros.",
    materialsNeeded: [
      "Papel 300g",
      "Agua limpia",
      "2 colores contrastantes (ej. Azul y Rosa o Amarillo)",
    ],
    steps: [
      {
        title: "Mojá el papel con agua limpia",
        detail:
          "Pasá agua pareja y mirá el papel de costado contra la luz. Esperá 30 segundos si hay charcos hasta ver un 'brillo espejo' parejo.",
      },
      {
        title: "Cargá consistencia Leche o Crema",
        detail:
          "Como el papel ya tiene agua, tu pincel NO debe estar chorreando. Usá mezcla algo espesa para evitar coliflores.",
      },
      {
        title: "Tocá suavemente y mirá fluir",
        detail:
          "Apoyá la punta del pincel y dejá que el color camine por la humedad del papel.",
      },
    ],
    practiceExercise:
      "Dibujá un círculo suave a lápiz, mojalo solo por dentro con agua limpia y dejá caer gotitas de 2 colores para ver cómo se abrazan sin salirse del borde.",
    goldenTip:
      "Si el papel empieza a verse opaco (húmedo mate), ¡frená! Si agregás pintura en ese punto saldrán coliflores.",
    commonMistake:
      "Poner el pincel más aguado que el papel. Recordá: el papel mojado pide pincel más espeso.",
  },
  {
    slug: "humedo-sobre-seco-y-bordes",
    level: 1,
    levelLabel: "Nivel 1 · Agua y Lavados",
    order: 7,
    title: "Húmedo sobre seco y control de bordes",
    subtitle: "Cómo lograr formas nítidas y cómo suavizarlas si querés.",
    category: "Tecnicas",
    durationMinutes: 12,
    waterConsistencyFocus: "milk",
    summary:
      "Pintar sobre papel totalmente seco te da control absoluto de la silueta: ideal para hojas, frutas, edificios y sombras definidas.",
    materialsNeeded: ["Papel seco", "Pincel redondo con buena punta", "1 color en Leche"],
    steps: [
      {
        title: "Pintá la forma con seguridad",
        detail:
          "Usá el cuerpo del pincel para rellenar y la punta fina para dibujar los bordes de una hoja o taza.",
      },
      {
        title: "Suavizar un borde (lost edge)",
        detail:
          "Mientras la pincelada sigue fresca, lavá el pincel, secalo en la servilleta y pasalo rozando solo un lado del borde para desvanecerlo.",
      },
    ],
    practiceExercise:
      "Pintá 4 pétalos sobre papel seco: dejá 2 con bordes nítidos y suavizá la base de los otros 2 con pincel limpio húmedo.",
    goldenTip:
      "Combinar bordes nítidos (donde da la luz) con bordes suaves (en sombras) hace que una pintura parezca profesional.",
    commonMistake:
      "Tocar la capa húmeda con demasiada agua al intentar suavizar un borde, inundando todo el pétalo.",
  },

  // NIVEL 2: Teoría del Color
  {
    slug: "calidos-vs-frios-en-tu-caja",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    order: 8,
    title: "Cálidos y fríos: el secreto de las mezclas limpias",
    subtitle: "Por qué a veces tu violeta sale marrón (¡y cómo evitarlo!).",
    category: "Teoria del Color",
    durationMinutes: 14,
    waterConsistencyFocus: "milk",
    summary:
      "Cada color tiene una tendencia. Un Azul Ultramar tira un poco al rojo (cálido) y un Azul Cerúleo tira al verde (frío). Elegir la pareja correcta lo cambia todo.",
    materialsNeeded: [
      "2 amarillos, 2 rojos y 2 azules de tu caja",
      "Papel 300g",
    ],
    steps: [
      {
        title: "Verdes vibrantes vs. verdes oliva",
        detail:
          "Amarillo Limón (frío) + Azul Cerúleo/Ftalo (frío) = verde limpio brillante. Amarillo Cadmio (cálido) + Azul Ultramar = verde bosque natural.",
      },
      {
        title: "Violetas limpios vs. grises",
        detail:
          "Rosa Permanente / Carmesí (frío) + Azul Ultramar = violeta puro. Rojo Cadmio (cálido) + Azul Cerúleo = marrón grisáceo.",
      },
    ],
    practiceExercise:
      "Hacé un cuadro comparativo de 4 mezclas en tu papel y anotá cuál te dio verde brillante, verde oliva, violeta puro y naranja vivo.",
    goldenTip:
      "Si una mezcla te quedó más apagada de lo que esperabas, probablemente juntaste un primario cálido con uno frío de lados opuestos.",
    commonMistake:
      "Pensar que 'cualquier rojo + cualquier azul' da violeta brillante. ¡Solo los rojos rosados/fríos dan violetas limpios!",
  },
  {
    slug: "sombras-naturales-sin-negro",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    order: 9,
    title: "Adiós al negro puro: sombras luminosas",
    subtitle: "Cómo crear grises vivos mezclando complementarios.",
    category: "Teoria del Color",
    durationMinutes: 14,
    waterConsistencyFocus: "milk",
    summary:
      "El negro de tubo suele dejar sombras planas y muertas. Mezclar Azul Ultramar + Tierra Siena Tostada (o rojo + verde) da sombras llenas de aire.",
    materialsNeeded: [
      "Azul Ultramar + Tierra Siena Tostada",
      "Carmesí + Verde Vejiga (o Viridian)",
    ],
    steps: [
      {
        title: "La fórmula mágica Ultramar + Siena Tostada",
        detail:
          "50/50 da un gris neutro hermoso. Más Ultramar = gris azulado frío para sombras de nieve o paredes blancas. Más Siena = marrón cálido.",
      },
      {
        title: "Sombra cromática sobre frutas",
        detail:
          "La sombra de un limón amarillo no es negra: es amarillo con un toque diminuto de violeta o azul.",
      },
    ],
    practiceExercise:
      "Creá una escala de 5 tonos desde azul cielo hasta casi negro usando únicamente Azul Ultramar + Tierra Siena Tostada.",
    goldenTip:
      "Agregá un toque mínimo del color del objeto dentro de su sombra proyectada para que todo se vea conectado.",
    commonMistake:
      "Usar Negro Marfil diluido para todas las sombras, apagando la luminosidad natural del papel.",
  },
  {
    slug: "veladuras-capas-transparentes",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    order: 10,
    title: "Veladuras: pintar con luz en capas",
    subtitle: "Superponer capas transparentes 100% secas para dar profundidad.",
    category: "Tecnicas",
    durationMinutes: 15,
    waterConsistencyFocus: "coffee",
    summary:
      "En acuarela podés mezclar colores directamente en el papel: si ponés una capa transparente de azul sobre amarillo seco, la luz atraviesa ambas y ves un verde vibrante.",
    materialsNeeded: [
      "Pigmentos transparentes (ej. Limón, Rosa, Ultramar)",
      "Secador de pelo (opcional)",
    ],
    steps: [
      {
        title: "Capa 1 ligera y 100% seca",
        detail:
          "Pintá 3 tiras horizontales claras (Té/Café) de Amarillo, Rosa y Azul. Esperá a que sequen por completo.",
      },
      {
        title: "Capa 2 cruzada sin frotar",
        detail:
          "Pintá encima 3 tiras verticales pasando el pincel suave una sola vez para no levantar la capa de abajo.",
      },
    ],
    practiceExercise:
      "Completá la cuadrícula 3×3 de veladuras y observá los naranjas, verdes y violetas ópticos que nacieron en las intersecciones.",
    goldenTip:
      "Revisá en Mi Paleta qué colores tienen la etiqueta 'Transparente': son los reyes de las veladuras limpias.",
    commonMistake:
      "Repasar varias veces con el pincel sobre la capa inferior o no esperar a que esté completamente seca.",
  },
  {
    slug: "armonia-paleta-limitada",
    level: 2,
    levelLabel: "Nivel 2 · Teoría del Color",
    order: 11,
    title: "Armonía instantánea con Paleta Limitada",
    subtitle: "Por qué usar solo 3 colores hace que todo combine solo.",
    category: "Teoria del Color",
    durationMinutes: 16,
    waterConsistencyFocus: "milk",
    summary:
      "Cuando usás 12 colores sin plan, los cuadros se sienten desordenados. Con solo 3 colores (una tríada), cada mezcla comparte ADN con el resto del cuadro.",
    materialsNeeded: [
      "Solo 3 pigmentos activos en Acuarela Studio (Tríada)",
      "Ejemplo clásico: Amarillo + Rosa/Carmesí + Azul Ultramar",
    ],
    steps: [
      {
        title: "Activá el botón 'Tríada de 3 colores' en Mi Paleta",
        detail:
          "Dejá activos solo tu amarillo, tu rojo/rosa y tu azul. Todo el Mezclador trabajará solo con esos 3.",
      },
      {
        title: "Explorá sus mezclas de a dos y de a tres",
        detail:
          "De a 2 obtenés verdes, naranjas y violetas. Mezclando los 3 juntos en distintas dosis nacen todos tus tierras y grises.",
      },
    ],
    practiceExercise:
      "Activá la Tríada de 3 colores en Mi Paleta, abrí la Carta de Mezclas y pintá una tarjeta con los tonos que salen de esos 3 pigmentos.",
    goldenTip:
      "Muchos acuarelistas profesionales pintan paisajes enteros usando solo Ultramar, Tierra Siena Tostada y un Amarillo.",
    commonMistake:
      "Querer imitar cada detalle de una foto usando un tubo diferente de la caja.",
  },

  // NIVEL 3: Volumen y Texturas
  {
    slug: "reservar-el-blanco-del-papel",
    level: 3,
    levelLabel: "Nivel 3 · Volumen y Texturas",
    order: 12,
    title: "Pintar en negativo y reservar el blanco",
    subtitle: "La luz más brillante de la acuarela es el papel sin pintar.",
    category: "Tecnicas",
    durationMinutes: 15,
    waterConsistencyFocus: "coffee",
    summary:
      "Como la acuarela va de claro a oscuro, el secreto del brillo en un vaso de vidrio, nieve o pétalos blancos es rodear la luz en lugar de pintarla.",
    materialsNeeded: ["Lápiz suave HB", "Papel 300g", "1 o 2 colores"],
    steps: [
      {
        title: "Marcá suavemente dónde irá el brillo",
        detail:
          "Antes de mojar el pincel, decidí qué pequeño rectángulo o punto quedará 100% blanco.",
      },
      {
        title: "Pintá alrededor de la luz",
        detail:
          "Rodeá la reserva de blanco en la Capa 1 y conectá los tonos suaves hacia la sombra.",
      },
    ],
    practiceExercise:
      "Pintá una cereza o esfera simple dejando un brillito blanco intacto en la parte superior izquierda sin usar pintura blanca.",
    goldenTip:
      "Dejá el blanco ligeramente más grande de lo necesario en la capa 1; siempre es fácil achicarlo después con el pincel, pero difícil recuperarlo.",
    commonMistake:
      "Cubrir todo el papel con color en la primera capa y luego tratar de arreglar el brillo con Blanco Chino opaco.",
  },
  {
    slug: "pintar-en-tres-valores",
    level: 3,
    levelLabel: "Nivel 3 · Volumen y Texturas",
    order: 13,
    title: "El secreto del volumen: 3 valores",
    subtitle: "Claro (Té), Medio (Leche) y Oscuro (Crema) en 3 capas.",
    category: "Tecnicas",
    durationMinutes: 18,
    waterConsistencyFocus: "milk",
    summary:
      "El volumen tridimensional no depende tanto del color exacto sino del contraste entre luz, tono medio y sombra.",
    materialsNeeded: ["1 solo pigmento oscuro (ej. Azul Ultramar o Gris de Payne)"],
    steps: [
      {
        title: "Capa 1 · Valor Claro (Té)",
        detail:
          "Cubrí toda la forma (excepto los brillos blancos) con un lavado muy claro. Dejá secar.",
      },
      {
        title: "Capa 2 · Valor Medio (Leche)",
        detail:
          "Pintá solo las caras en sombra suave y el color local del objeto. Dejá secar.",
      },
      {
        title: "Capa 3 · Valor Oscuro (Crema)",
        detail:
          "Aplicá pequeños acentos en la sombra proyectada debajo del objeto y en los pliegues profundos.",
      },
    ],
    practiceExercise:
      "Elegí una referencia monocroma o pintá una taza simple usando un solo color en 3 capas (Té → Leche → Crema).",
    goldenTip:
      "Si entrecerrás los ojos mirando tu cuadro y seguís distinguiendo claro, medio y oscuro, tu pintura funciona.",
    commonMistake:
      "Hacer todas las partes con la misma consistencia (Leche) sin atreverse a dejar luces muy claras ni sombras oscuras en Crema.",
  },
  {
    slug: "lifting-y-pincel-seco",
    level: 3,
    levelLabel: "Nivel 3 · Volumen y Texturas",
    order: 14,
    title: "Levantamiento (Lifting) y Pincel Seco",
    subtitle: "Rescatar luces en húmedo y crear texturas en seco.",
    category: "Tecnicas",
    durationMinutes: 14,
    waterConsistencyFocus: "butter",
    summary:
      "Dos recursos expresivos clave: el levantamiento te permite sacar nubes o corregir errores; el pincel seco crea destellos en agua, rocas y cortezas.",
    materialsNeeded: [
      "Azul Cobalto o Ultramar (baja tinción)",
      "Servilleta arrugada",
      "Papel con textura (prensado en frío)",
    ],
    steps: [
      {
        title: "Levantamiento en húmedo",
        detail:
          "Sobre un cielo azul recién pintado (aún brillante), apoyá suave una servilleta arrugada para abrir nubes esponjosas.",
      },
      {
        title: "Pincel seco (Mantequilla)",
        detail:
          "Cargá pintura espesa, descargá apenas en la servilleta y acostá el pincel casi paralelo al papel seco para que roce solo los relieves del grano.",
      },
    ],
    practiceExercise:
      "Hacé un cielo con nubes levantadas con servilleta y debajo una franja de mar brillante usando pincel seco horizontal.",
    goldenTip:
      "Para levantar pintura ya seca funcionan mucho mejor los colores que no tiñen (ej. Ultramar, Cobalto, Ocre) que los de alta tinción (Ftalo, Rosa).",
    commonMistake:
      "Hacer pincel seco con el pincel perpendicular al papel o demasiado aguado: hay que acostarlo casi plano.",
  },
];
