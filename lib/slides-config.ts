export interface SlideConfig {
  id: string;
  title: string;
  subtitle?: string;
  notes: string[];
}

export const SLIDES_CONFIG: SlideConfig[] = [
  {
    id: "slide_1_title",
    title: "Algo grande está sucediendo",
    subtitle: "Javier Rivero 2026",
    notes: [
      "Abre despacio. Deja que la sala sienta que un cambio histórico ya está en marcha.",
      "Usa el espacio reservado para una división cinematográfica de antes/después, un horizonte o una ruptura con textura.",
      "La idea central: un antes y un después se está abriendo en la historia humana.",
    ],
  },
  {
    id: "slide_2_intro",
    title: "Javier Rivero",
    subtitle: "Sección 02",
    notes: [
      "Esta es la pausa humana antes de que arranque la narrativa.",
      "Retrato + bio: Stripe, Uber, PMI, Collective Academy, Google, TEDx, comunidad de IA en México.",
      "Mantenla espaciosa y personal. Todavía no sobreexpliques.",
    ],
  },
  {
    id: "slide_3_catalyst",
    title: "El punto de giro",
    subtitle: "Sección 03",
    notes: [
      "Establece el tono del Acto I: duro, inmediato y ligeramente intenso.",
      "Compara el momento de la IA con despertar en 2020 en un mundo con nuevas reglas de operación.",
      "Usa el espacio reservado para una onda abstracta, ola o quiebre de línea de tiempo, no para imágenes literales de pandemia.",
    ],
  },
  {
    id: "slide_3_normalcy_bias",
    title: "El Sesgo de Normalidad",
    notes: [],
  },
  {
    id: "slide_4_curve_intro",
    title: "La curva exponencial",
    subtitle: "Sección 04",
    notes: [
      "Diapositiva de apertura del Acto I: deja que la imagen y el título carguen el tono antes del gráfico.",
      "Mantén la pausa. La curva es la protagonista de la siguiente sección.",
    ],
  },
  {
    id: "slide_4_curve",
    title: "La curva exponencial",
    subtitle: "Sección 04",
    notes: [
      "La curva es la protagonista. Lleva a la audiencia de 2021 a 2026.",
      "Enfatiza que esto habla de inteligencia y capacidad, no de ingresos.",
      "Recorre los hitos en este orden: conocimiento general, aritmética, exámenes profesionales, razonamiento, generalización y descubrimiento.",
      "En 2026, haz una pausa después de «80 años». La conjetura de Erdős sobre distancias unitarias se planteó en 1946. En mayo de 2026, un modelo encontró un contraejemplo y un equipo de matemáticos verificó la demostración.",
      "Llévalo a la sala: ¿qué problema lleva meses esperando en tu empresa porque nadie tiene tiempo de investigarlo?",
      "Fuente — Alon y colaboradores, mayo de 2026. https://arxiv.org/abs/2605.20695",
    ],
  },
  {
    id: "slide_4_water_rise",
    title: "No fue como un light switch",
    notes: [
      "Haz una pausa después de la primera frase. Avanza una vez y deja que el agua cubra la pantalla antes de decir la segunda frase.",
    ],
  },
  {
    id: "slide_6_entrena_intro",
    title: "¿Cómo se entrena la IA?",
    subtitle: "Sección 06",
    notes: [
      "Diapositiva de apertura del Acto sobre entrenamiento: deja que la imagen y la pregunta carguen el tono antes de AlphaGo.",
      "Mantén la pausa. La siguiente diapositiva compara cómo aprendieron AlphaGo y AlphaGo Zero.",
    ],
  },
  {
    id: "slide_6_paradox",
    title: "AlphaGo Zero",
    subtitle: "Sección 06",
    notes: [
      "AlphaGo empezó con partidas humanas y siguió aprendiendo con autojuego. AlphaGo Zero partió de las reglas del Go y aprendió jugando contra sí mismo, sin partidas humanas de entrenamiento.",
      "Cuando se vean ambos métodos, pregunta: «¿Cuántas partidas creen que ganó cada uno cuando se enfrentaron?». Avanza para revelar el marcador.",
    ],
  },
  {
    id: "slide_6_self_play_result",
    title: "Tres días de autojuego",
    subtitle: "AlphaGo Zero 100–0 AlphaGo",
    notes: [
      "Deja que se lea el marcador antes de hablar. Di: «Tres días jugando contra sí mismo. Cien partidas ganadas. Cero perdidas.»",
      "En Go, un juego con reglas y resultados claros, el autojuego permitió que AlphaGo Zero superara a la versión de AlphaGo que había empezado estudiando partidas humanas.",
      "Fuente — Silver y colaboradores, Nature, 2017. https://doi.org/10.1038/nature24270",
    ],
  },
  {
    id: "slide_6_human_feedback",
    title: "¿Dónde está mi pedido?",
    subtitle: "RLHF",
    notes: [
      "Conecta con Go: el juego da una señal clara de quién ganó. Para entrenar un asistente, las personas también pueden aportar una señal al indicar qué respuesta les parece más útil.",
      "Dile a la sala que el pedido efectivamente llega mañana y deja que comparen las dos respuestas de la IA. Pregunta: «¿Quién enviaría la A? ¿Quién enviaría la B?». Pausa y avanza para destacar la B.",
      "Explica que, durante el entrenamiento, muchas personas comparan respuestas y esas preferencias ayudan a ajustar el modelo. A eso se le llama aprendizaje por refuerzo con retroalimentación humana, o RLHF.",
      "Fuente — Ouyang y colaboradores, NeurIPS, 2022. https://arxiv.org/abs/2203.02155",
    ],
  },
  {
    id: "slide_6_improvement_loop",
    title: "El bucle: explosión de inteligencia",
    notes: [
      "Sigue el pulso conforme se ilumina cada etapa. Modelos con mayor razonamiento pueden ayudar a mejorar el código y la ingeniería. Esas mejoras pueden acelerar el entrenamiento de la siguiente generación de modelos.",
      "Deja que el público vea cómo el pulso vuelve al primer punto y se acelera antes de pasar a Realidad exponencial.",
    ],
  },
  {
    id: "slide_5_velocity",
    title: "Realidad exponencial",
    subtitle: "Sección 05",
    notes: [
      "Usa los botones en la diapositiva para avanzar de Cursor a OpenAI y luego a Anthropic.",
      "Las barras de IA muestran ingresos anualizados en USD. Las barras de referencia muestran ingresos anuales. El ritmo anualizado extrapola el nivel reciente de ventas.",
      "Cursor — alrededor de $4.6 mil millones anualizados, estimados a partir de los $608 millones que SpaceX reportó del 14 de agosto al 30 de septiembre de 2026 (48 días). https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm",
      "Cursor anunció que había superado $1,000 millones de ingresos anualizados en noviembre de 2025. https://cursor.com/blog/series-d",
      "Crocs, Inc. reportó $4.04 mil millones de ingresos globales consolidados en 2025. https://investors.crocs.com/news-and-events/press-releases/press-release-details/2026/Crocs-Inc--Reports-Fourth-Quarter-and-Full-Year-2025-Results-Issues-First-Quarter-and-Full-Year-2026-Outlook/default.aspx",
      "OpenAI — cerca de $50 mil millones al cierre de septiembre de 2026, según la directora financiera Sarah Friar. El dato de diciembre de 2023 y el corte de septiembre de 2026 aparecen en la presentación de SoftBank. https://group.softbank/media/Project/sbg/sbg/pdf/ir/presentations/2026/earnings-presentation_q2fy2026_01_en.pdf",
      "Nike reportó $46.4 mil millones de ingresos globales en el ejercicio fiscal cerrado el 31 de mayo de 2026. https://investors.nike.com/news-events/press-releases/detail/571/nike-inc-reports-fiscal-2026-fourth-quarter-and-full-year-results",
      "El prospecto de Anthropic reporta un ritmo anualizado de aproximadamente US$81 mil millones al 31 de octubre de 2026, frente a US$71 mil millones al 30 de septiembre. https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
      "The Coca-Cola Company reportó US$47.9 mil millones de ingresos globales en 2025. El ritmo anualizado de Anthropic en octubre de 2026 equivalía a unas 1.7 veces esa cifra. https://investors.coca-colacompany.com/filings-reports/annual-filings-10-k/content/0001628280-26-010047/ko-20251231.htm",
      "Para comparar ingresos reportados del mismo trimestre, di «En el tercer trimestre de 2026, Anthropic reportó más ingresos globales que The Coca-Cola Company: US$17 mil millones frente a US$13.4 mil millones». Coca-Cola cerró su trimestre el 2 de octubre y Anthropic, el 30 de septiembre. https://investors.coca-colacompany.com/filings-reports/all-sec-filings/content/0001628280-26-067844/ko-20261002.htm",
    ],
  },
  {
    id: "slide_4_futuro",
    title: "El futuro ya está aquí",
    subtitle: "Sección 04",
    notes: [
      "Después de mostrar lo rápido que crecieron estas empresas, deja que la imagen y la frase aterricen el mensaje.",
      "Haz una pausa antes de mostrar dónde se usan los agentes en el trabajo.",
    ],
  },
  {
    id: "slide_4_agent_domains",
    title: "¿En qué dominios se despliegan los agentes?",
    subtitle: "Anthropic Economic Index",
    notes: [
      "Conecta el mensaje anterior con datos reales: los agentes ya están desplegados en el mundo laboral.",
      "El dato dominante es desarrollo de software con casi el 50% de tool calls; el resto se reparte en back-office, marketing, ventas y más.",
      "Fuente: investigación reciente de Anthropic sobre uso de agentes por dominio.",
    ],
  },
  {
    id: "slide_4_mexico_ai_adoption",
    title: "Agentes de IA en la operación",
    subtitle: "México · Work:InProgress 2026",
    notes: [
      "Tras el gráfico de Anthropic, pregunta qué tan lejos ha llegado la adopción en México. El 13% corresponde a quienes reportaron una adopción consolidada, con gobernanza e integración entre procesos. La base son 650 profesionales encuestados en México.",
      "El 40% ya ubicaba a su empresa en la etapa de aceleración. Todavía hay margen para adelantarse, y otros equipos ya se están moviendo.",
      "Dilo así: «Imagina que un competidor detecta que un vehículo necesita mantenimiento antes de que se quede parado en plena ruta. Eso le da tiempo para actuar y cumplir la entrega. ¿Qué señal en tu operación le daría esa ventaja a tu equipo? Elige un proceso, prueba una herramienta con tus datos y mide si bajan las horas de paro.»",
      "Fuente — Work:InProgress 2026, IDC y Provokers para Google Workspace, pregunta C4 y tabla de México, pp. 24–25. https://thestandardcio.com/wp-content/uploads/sites/2/2026/10/wip-spla-2026.pdf#page=25",
    ],
  },
  {
    id: "slide_4_agent_workflow",
    title: "Cómo funcionan los agentes",
    notes: [
      "La simulación arranca sola. El agente recibe una tarea de mantenimiento, lee el código y reproduce la prueba que falla.",
      "Pausa en la regresión si quieres explicarla. El primer parche arregla el dato faltante, pero rompe el caso de 0 km. El agente lee el resultado, se corrige y vuelve a probar.",
      "Cierra con el resultado. El agente deja el cambio y las pruebas listos para revisión humana.",
    ],
  },
  {
    id: "slide_4_linkberto",
    title: "Linkberto",
    subtitle: "Mi agente de soporte",
    notes: [
      "Presenta a Linkberto. Cada semana ejecuta una habilidad que lee 10,000 transcripciones de los casos de soporte de la semana anterior. Deja que los correos se aceleren y se conviertan en una espiral antes de avanzar.",
      "Avanza. Agrupa los casos por tipo de problema e investiga el 50%.",
      "Avanza al informe. Cada lunes a las 6:00 a. m. recibo los tipos de problema, tendencias y propuestas listas para ejecutar. Yo decido si apruebo. Los botones ilustran esa decisión en la diapositiva.",
      "Elige Aprobar o avanza para mostrar el resultado de una aprobación. Linkberto resuelve en bloque los tickets aptos y asigna el resto a una persona.",
    ],
  },
  {
    id: "slide_4_linkberto_workload",
    title: "¿Y si lo hiciera yo?",
    subtitle: "El trabajo humano detrás de una semana de casos",
    notes: [
      "Deja que se vea la fila de semanas. Di «Una sola semana de casos me tomaría casi 38 semanas, si esto fuera todo mi trabajo».",
      "Avanza una vez. Las mismas semanas de trabajo se convierten en un equipo. Di «Para terminar ese mismo lote en una semana, necesitaría a 38 personas a tiempo completo».",
      "El escenario supone 3 minutos de lectura y 1 de clasificación por transcripción, 10 minutos de investigación para la mitad de los casos y jornadas de 40 horas. En total son 1,500 horas, o 37.5 semanas de una persona.",
      "La estimación cubre lectura, clasificación e investigación. La preparación del informe y la resolución de los tickets quedan fuera del cálculo.",
    ],
  },
  {
    id: "slide_5_musk_algorithm",
    title: "El algoritmo de Musk",
    subtitle: "Sección 05",
    notes: [
      "Cada clic revela un paso del algoritmo de Musk, en orden estricto.",
      "Paso 1: cuestiona los requisitos. Paso 2: elimina lo innecesario. Paso 3: simplifica u optimiza.",
      "Paso 4: acelera el ciclo. Paso 5: automatiza al final — solo cuando lo anterior ya está resuelto.",
      "Al terminar el quinto paso, aparecen las etiquetas AI en los tres últimos. Deja que se vean y explica dónde puede ayudar la IA: simplificar, acelerar y automatizar.",
      "Conecta con la realidad exponencial: en un mundo que acelera, este marco evita optimizar lo que no debería existir.",
    ],
  },
  {
    id: "slide_7_trap",
    title: "¿Y si la IA puede hacer mi trabajo?",
    subtitle: "Sección 07",
    notes: [
      "Deja que aparezcan los logos. El primer clic revela «¿Y si la IA puede hacer mi trabajo?». Haz una pausa.",
      "Dilo así: «Cuando ves a una herramienta hacer en minutos algo que te tomó años aprender, es normal que te preguntes qué va a pasar con tu trabajo.»",
      "El segundo clic pasa a «Lo que sigue en tus manos».",
    ],
  },
  {
    id: "slide_8_pivot",
    title: "Lo que sigue en tus manos",
    subtitle: "Sección 08",
    notes: [
      "Dilo así: «Cuando cambia el trabajo que llevas años haciendo, también cambia lo que puedes imaginar para ti. Todavía puedes decidir qué aprender y qué construir.»",
      "Pasa a las tres habilidades: curiosidad para volver a aprender, iniciativa para dar el primer paso y optimismo para imaginar un futuro en el que quieras participar.",
    ],
  },
  {
    id: "slide_9_curiosity",
    title: "Curiosidad",
    subtitle: "Sección 09",
    notes: [
      "Pilar uno: curiosidad. El diseño se ha simplificado al máximo: la hermosa imagen de exploración y la palabra gigante 'Curiosidad' hablan por sí solas.",
      "Idea clave: Cuando las respuestas son gratis e infinitas, el valor se mueve hacia preguntas hermosas y atrevidas. La curiosidad es nuestro motor de exploración.",
    ],
  },
  {
    id: "slide_10_initiative",
    title: "Iniciativa",
    subtitle: "Sección 10",
    notes: [
      "Pilar dos: iniciativa. Foco absoluto en la fuerza visual de la imagen y el concepto.",
      "Idea clave: La audiencia ya no es solo un operador inerte de sistemas de IA, sino un director creativo. La iniciativa toma el timón de los resultados.",
    ],
  },
  {
    id: "slide_11_optimism",
    title: "Optimismo",
    subtitle: "Sección 11",
    notes: [
      "Pilar tres: optimismo. Cierre del tríptico visual de habilidades del Stack Humano.",
      "Idea clave: El miedo congela; el optimismo mueve. Es una decisión estratégica activa y audaz de aprovechar la tormenta y construir sobre el cambio.",
    ],
  },
  {
    id: "slide_12_synthesis",
    title: "El viento a tu favor",
    subtitle: "Sección 12",
    notes: [
      "Entrega la línea de síntesis en español y déjala respirar.",
      "La idea clave: la IA pregunta quién vas a ser cuando el trabajo aburrido desaparezca.",
      "Esto debe sentirse equilibrado, armónico y poderoso.",
    ],
  },
  {
    id: "slide_13_outro",
    title: "Disfruta el viaje",
    subtitle: "Sección 13",
    notes: [
      "Paso 1: Cierra con los tres rasgos del Stack Humano (curiosidad, iniciativa, optimismo radical).",
      "Paso 2 (Haz clic para colapsar): Transición sutil y creativa donde el texto se disuelve hacia el centro y surge el logo de Collective, '¡Gracias!' y tu nombre.",
      "Haz una pausa en el agradecimiento antes de mostrar la oferta de cursos y bootcamps.",
    ],
  },
  {
    id: "slide_14_course_offer",
    title: "Invierte en tu desarrollo",
    subtitle: "Collective Academy · SAMSARA30",
    notes: [],
  },
];

/** Static deck images preloaded when the site first loads. */
export const DECK_IMAGE_URLS = [
  "/assets/cover.png",
  "/assets/collective-logo-white.png",
  "/assets/Javier.webp",
  "/assets/curva.png",
  "/assets/futuro.png",
  "/assets/entrena.png",
  "/assets/falsostack.png",
  "/assets/verdadero.png",
  "/assets/curiosidad.png",
  "/assets/iniciativa.png",
  "/assets/optimismo.png",
  "/assets/collective-courses-qr.png",
] as const;
