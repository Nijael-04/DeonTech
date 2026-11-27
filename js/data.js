/**
 * DEONTECH MAGAZINE - BLOG EDITORIAL DE ÉTICA, TECNOLOGÍA Y SOCIEDAD
 * Base de Datos Centralizada de Publicaciones, Autores y Pilares Conceptuales
 * Universidad Científica del Sur (UCSUR) - HUM-010 (2026-2)
 */

const BLOG_INFO = {
  magazineName: "DEONTECH",
  tagline: "Manifiesto de Identidad Ética · Portafolio Digital",
  subtitle: "Un espacio editorial donde la ingeniería de software, los sistemas empresariales, la agronomía y la economía se articulan en torno a la dignidad humana, la bioética y la justicia distributiva en el Perú.",
  term: "UCSUR · 2026-2",
  institution: "Universidad Científica del Sur",
  course: "HUM-010 Ética y Deontología Profesional",
  edition: "Vol. 1 · Manifiesto de Identidad Ética — EC1 Semana 5",
  publishDate: "Septiembre 2026",
  stats: {
    articlesCount: 4,
    pillarsCount: 8,
    authorsCount: 5
  }
};

const TEAM_MEMBERS = [
  {
    id: "diego",
    name: "Diego Alberto Esquivel",
    career: "Ingeniería de Software",
    icon: "code-slash",
    color: "#06B6D4",
    role: "Arquitectura de Software y Sesgos Algorítmicos",
    bio: "Investiga accesibilidad digital, equidad en interfaces y mitigación de sesgos discriminatorios en algoritmos comerciales.",
    articlesCount: 3
  },
  {
    id: "manuel",
    name: "Manuel Felipe Jara",
    career: "Ingeniería Empresarial y de Sistemas",
    icon: "briefcase",
    color: "#3B82F6",
    role: "Transformación Digital y Gestión Responsable",
    bio: "Enfocado en la digitalización justa de las MYPES peruanas y la prevención de asimetrías de poder en cadenas de suministro.",
    articlesCount: 3
  },
  {
    id: "gabriela",
    name: "Gabriela Mendoza",
    career: "Agronomía y Negocios",
    icon: "leaf",
    color: "#10B981",
    role: "Sostenibilidad Agroambiental y Bioética Rural",
    bio: "Defensora de la inocuidad alimentaria, protección de agricultores familiares en valles costeros y erradicación de pesticidas tóxicos.",
    articlesCount: 3
  },
  {
    id: "naomi",
    name: "Naomi Salomé Quiroz",
    career: "Ingeniería Empresarial y de Sistemas",
    icon: "layers",
    color: "#8B5CF6",
    role: "Gobernanza de Datos y Accesibilidad Inclusiva",
    bio: "Especialista en estructuración de servicios digitales humanocéntricos para adultos mayores y personas con discapacidad.",
    articlesCount: 3
  },
  {
    id: "kevin",
    name: "Kevin Steven Salcedo",
    career: "Ingeniería Económica y de Negocios",
    icon: "trending-up",
    color: "#F59E0B",
    role: "Axiología Económica y Comercio Justo",
    bio: "Analiza modelos económicos alternativos que subordinan la rentabilidad mercantil a la preservación biológica y social.",
    articlesCount: 3
  }
];

const PHILOSOPHICAL_PILLARS = [
  {
    author: "Aristóteles",
    work: "Ética a Nicómaco",
    concept: "La Tríada Virtuosa",
    triad: "Telos · Areté · Eudaimonía",
    quote: "«Toda técnica y toda investigación parecen tender a algún bien; el fin supremo es la vida plena vivida según la virtud.»",
    thesis: "Nuestras profesiones reorientan su fin último (telos): ya no es solo maximizar dividendos financieros, sino garantizar la preservación de la vida, el cuidado ecológico y la justicia en el Perú.",
    badgeColor: "#06b6d4"
  },
  {
    author: "Immanuel Kant",
    work: "Metafísica de las Costumbres",
    concept: "Dignidad Ontológica",
    triad: "Imperativo Categórico",
    quote: "«Obra de tal modo que uses la humanidad, tanto en tu persona como en la de cualquier otro, siempre como fin y nunca como medio.»",
    thesis: "Ninguna persona (adultos mayores, usuarios vulnerables, jornaleros agrícolas) puede ser instrumentalizada como un descarte económico en nombre de la eficiencia o automatización.",
    badgeColor: "#10b981"
  },
  {
    author: "Max Scheler",
    work: "El Formalismo en la Ética",
    concept: "Jerarquía Objetiva de Valores",
    triad: "Espirituales > Vitales > Económicos",
    quote: "«Existe un orden objetivo donde lo vital y espiritual preside irrevocablemente sobre lo útil y placentero.»",
    thesis: "La rentabilidad es solo un medio instrumental operativo. La salud humana, la seguridad alimentaria y la equidad social son fines jerárquicamente superiores y no negociables.",
    badgeColor: "#f59e0b"
  },
  {
    author: "John Stuart Mill",
    concept: "Principio de utilidad",
    quote: "Evalúa las consecuencias de una decisión para el bienestar de las personas afectadas.",
    thesis: "En el caso AndesMed, el equipo sopesa el daño de encubrir el delito y el de interrumpir los tratamientos al denunciarlo."
  },
  {
    author: "Jean-Jacques Rousseau",
    concept: "Bien común",
    quote: "Las reglas compartidas deben orientar la convivencia hacia el bien común.",
    thesis: "El equipo aplica esta idea al proponer normas para reportar irregularidades y proteger la salud de los pacientes."
  },
  {
    author: "Emmanuel Levinas",
    concept: "El rostro del otro",
    quote: "El encuentro con otra persona nos llama a responder por cómo le afectan nuestras decisiones.",
    thesis: "El retrato de Pisac invita al equipo a reconocer la dignidad y las necesidades de los pequeños agricultores."
  },
  {
    author: "Carol Gilligan",
    concept: "Ética del cuidado",
    quote: "La atención a las relaciones y necesidades concretas complementa la justicia.",
    thesis: "El equipo considera las barreras de los pequeños agricultores al diseñar herramientas digitales y opciones de financiamiento."
  },
  {
    author: "Nel Noddings",
    concept: "Encuentro de cuidado",
    quote: "Cuidar requiere prestar atención a la persona y escuchar lo que necesita.",
    thesis: "El equipo se compromete a escuchar a los pequeños agricultores antes de proponer soluciones digitales, financieras o agronómicas."
  }
];

const BLOG_TAGS = [
  "Bioética",
  "Inteligencia Artificial",
  "Sesgo Algorítmico",
  "Agricultura Familiar",
  "Comercio Justo",
  "Mypes Perú",
  "Brecha Digital",
  "Max Scheler",
  "Aristóteles",
  "Immanuel Kant",
  "Deontología CIP",
  "Sostenibilidad ODS"
];

const WORK_VIDEOS = new Map([
  ["ac7", [{
    id: "E1O4hjwNWWI",
    url: "https://youtu.be/E1O4hjwNWWI",
    title: "Podcast del dilema ético de AndesMed",
    action: "Ver podcast"
  }]],
  ["ac8", [{
    id: "yn1WCZ8fZZ0",
    title: "Video de reacción y detección de errores",
    action: "Ver video de reacción"
  }]]
]);

const WORK_COVERS = new Map([
  ["ac5", {
    src: "assets/img/ac5-portada-podcast-dilema.jpg",
    alt: "Un micrófono con un cable que se bifurca hacia un medicamento y un sobre de evidencias"
  }],
  ["ac6", {
    src: "assets/img/ac6-portada-debate-kant-mill.jpg",
    alt: "Dos micrófonos frente a una balanza, en alusión al debate entre Kant y Mill"
  }],
  ["ac7", {
    src: "assets/img/WhatsApp%20Image%202026-11-26%20at%2019.27.58.jpeg",
    alt: "AndesMed: ¿Denunciar o salvar? Un personaje entre una cruz médica y una balanza de justicia",
    note: "Portada del podcast de AndesMed"
  }],
  ["ac8", {
    src: "assets/img/WhatsApp%20Image%202026-11-26%20at%2019.27.57.jpeg",
    alt: "Nuestro peor error ético: tres personajes frente a un micrófono",
    note: "Portada del video de reacción"
  }],
  ["ac10", {
    src: "assets/img/ac10-rostro-del-otro.jpg",
    alt: "Retrato de un hombre andino con vestimenta tradicional de Pisac, Cusco",
    note: "Fotografía seleccionada por el equipo para la Capa 1"
  }],
  ["ac11", {
    src: "assets/img/ac11-valle-de-lurin.jpg",
    alt: "Dos generaciones de agricultores junto a una acequia en Lurín, con un centro de datos al fondo",
    note: "Ilustración generada con Gemini para la Capa 2"
  }]
]);

const INITIAL_TRABAJOS = [
  {
    id: "ac1",
    code: "ENSAYO 01",
    title: "Robot Salvaje y el telos tecnológico: ¿Hacia una convivencia armónica con la vida?",
    category: "Filosofía Práctica y Telos",
    publishDate: "05 de Septiembre, 2026",
    author: "Diego Esquivel, Gabriela Mendoza y Equipo DeonTech",
    authorRole: "Software y Agroecología",
    module: "Módulo 1 — Aspectos Básicos de la Ética",
    week: "Semana 1",
    focusArea: "Metáfora de Identidad y Telos Profesional",
    product: "Ensayo Central de Identidad",
    status: "completed",
    featured: true,
    thumbnail: "assets/img/ac1-metafora-robot-salvaje.jpg",
    pdfUrl: "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%201.pdf",
    tags: ["Aristóteles", "Telos", "Areté", "Eudaimonía", "Robot Salvaje", "Tecnología Humanista"],
    summary: "Reflexión filosófica inspirada en la película 'Robot Salvaje' (2024): cómo la tecnología puede redefinir su telos para adaptarse y cuidar la vida en lugar de imponer una lógica utilitaria destructiva.",
    leadParagraph: "En pleno siglo XXI, cuando la aceleración tecnológica amenaza con desbordar los límites ecológicos y humanos, surge una pregunta ineludible: ¿cuál es el verdadero fin (telos) de nuestras disciplinas profesionales? Inspirados en la travesía del robot ROZZUM 7134, planteamos un giro deontológico urgente.",
    theories: [
      {
        concept: "Telos (Finalidad superior)",
        source: "Aristóteles, Ética a Nicómaco (Libro I)",
        application: "Toda profesión posee un fin último. En el contexto contemporáneo, el software, la gestión empresarial y el agro deben subordinar el beneficio económico a la preservación de la biosfera y el florecimiento de la comunidad."
      },
      {
        concept: "Areté (Excelencia moral como hábito)",
        source: "Aristóteles, Ética a Nicómaco (Libro I)",
        application: "La excelencia profesional no se agota en codificar rápido o reducir costos; es el hábito constante de proceder con equidad, transparencia y responsabilidad ante el impacto social."
      },
      {
        concept: "Eudaimonía (Florecimiento humano)",
        source: "Aristóteles, Ética a Nicómaco (Libro I)",
        application: "La realización del profesional se aleja del productivismo alienante y cobra sentido cuando su trabajo promueve una vida digna y plena para los conciudadanos."
      },
      {
        concept: "El sentido de la ética compartida",
        source: "Giusti, M. (2007). El sentido de la ética",
        application: "La ética no es un corsé restrictivo de sanciones, sino la indagación colectiva sobre las condiciones necesarias para una convivencia justa y digna."
      }
    ],
    details: {
      metaphorTitle: "Robot Salvaje (DreamWorks, 2024) — Coexistencia y Cuidado",
      reference: "Nota. De la película The Wild Robot (Sanders, 2024), DreamWorks Animation.",
      teamPurpose: "Escogimos esta escena de “Robot Salvaje” porque representa la tecnología adaptándose para convivir armónicamente con el ecosistema. Al igual que el autómata náufrago aprende a velar por las criaturas del bosque, nosotros asumimos el deber de ejercer la ingeniería, los negocios y la agronomía como agentes de protección, equidad y regeneración en el Perú.",
      careersPurpose: "Así como la máquina descubre que su verdadero destino es cuidar la vida, nosotros encontramos en la virtud y la deontología la verdadera brújula de nuestra praxis en el país."
    }
  },
  {
    id: "ac2",
    code: "ENSAYO 02",
    title: "¿A quién le debemos responsabilidad? Rostros vulnerables ante el ejercicio profesional",
    category: "Bioética Aplicada y Inclusión",
    publishDate: "12 de Septiembre, 2026",
    author: "Naomi Quiroz, Manuel Jara y Equipo DeonTech",
    authorRole: "Sistemas y Gestión Ética",
    module: "Módulo 1 — Aspectos Básicos de la Ética",
    week: "Semana 2",
    focusArea: "Bioética y Poblaciones Vulnerables",
    product: "Mapa de Responsabilidad y Compromiso Humano",
    status: "completed",
    featured: false,
    thumbnail: "assets/img/ac2-rostros-vulnerables.jpg",
    pdfUrl: "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%202.pdf",
    tags: ["Kant", "Dignidad Ontológica", "Bioética", "Poblaciones Vulnerables", "Brecha Digital", "Mypes", "Agricultura Familiar"],
    summary: "El mapa de responsabilidad ética identifica cuatro grupos afectados por las barreras digitales y económicas en el Perú: personas con discapacidad visual o auditiva, adultos mayores y usuarios con poca experiencia digital, micro y pequeños empresarios, y pequeños agricultores.",
    leadParagraph: "¿Quién queda fuera cuando un trámite pasa a ser digital, un sistema de gestión cuesta demasiado o un agricultor carece de poder de negociación? El equipo analiza estas barreras desde la dignidad, la autonomía y la justicia.",
    theories: [
      {
        concept: "La persona como fin en sí mismo",
        source: "Kant, I. Fundamentación de la metafísica de las costumbres (1785)",
        application: "Ningún ser humano debe ser instrumentalizado jamás como un engranaje o insumo descartable para el lucro corporativo. La tecnología debe rendir cuentas a la dignidad incondicional de cada individuo."
      },
      {
        concept: "Dignidad ontológica vs. utilitaria",
        source: "Sesión 2 — Principios de Dignidad",
        application: "La dignidad intrínseca de una persona mayor o de un agricultor no depende de su velocidad para usar un smartphone ni de su capacidad de consumo; es inviolable y universal."
      },
      {
        concept: "Principios de la Bioética",
        source: "Beauchamp y Childress (Principios de ética biomédica)",
        application: "Autonomía, Beneficencia, No maleficencia y Justicia Distributiva como barreras contra la violencia estructural y el abandono digital."
      }
    ],
    vulnerablePopulations: [
      {
        group: "Usuarios con discapacidades visuales y/o auditivas",
        context: "Los entornos digitales que carecen de opciones de accesibilidad dificultan que las personas con discapacidad visual o auditiva utilicen servicios y realicen tareas cotidianas.",
        principle: "Justicia y autonomía. La accesibilidad favorece la igualdad de oportunidades y permite realizar tareas de manera independiente."
      },
      {
        group: "Adultos mayores y usuarios con poca experiencia digital",
        context: "Al digitalizar trámites esenciales, quienes tienen poca experiencia con la tecnología o carecen de conectividad pueden quedar excluidos o depender de otras personas para realizarlos.",
        principle: "Dignidad, autonomía y justicia. Los trámites esenciales deben estar al alcance de quienes tienen distintas habilidades digitales o limitaciones de conectividad."
      },
      {
        group: "Micro y pequeños empresarios (Mypes) en transformación digital",
        context: "Los sistemas de gestión y las pasarelas de pago con costos altos o de uso complejo dificultan que los pequeños negocios compitan e ingresen al mercado formal.",
        principle: "Dignidad y justicia. El costo de la tecnología puede limitar las oportunidades de los pequeños negocios."
      },
      {
        group: "Pequeños agricultores",
        context: "La falta de capital, tecnología y capacidad de negociación deja a los pequeños agricultores en desventaja ante intermediarios que les ofrecen precios bajos por sus cosechas.",
        principle: "Dignidad y autonomía. Valorar su trabajo también implica respetar su capacidad de decidir sobre su producción."
      }
    ],
    details: {
      reference: "Nota. Elaboración propia.",
      commitment: "Así como en Robot Salvaje la tecnología redefine su telos (propósito) para adaptarse a la vida, nos comprometemos a ejercer nuestras profesiones reconociendo a cada persona como un fin en sí mismo. Diseñaremos soluciones que respeten la dignidad de las personas con discapacidad, las personas de provincias y los pequeños emprendedores, y que se adapten con justicia a las distintas realidades del Perú."
    }
  },
  {
    id: "ac3",
    code: "ENSAYO 03",
    title: "¿Qué valoramos? La tensión axiológica entre la vida y el rendimiento económico",
    category: "Axiología y Economía Ética",
    publishDate: "16 de Septiembre, 2026",
    author: "Kevin Salcedo, Gabriela Mendoza y Equipo DeonTech",
    authorRole: "Economía y Agronomía",
    module: "Módulo 1 — Aspectos Básicos de la Ética",
    week: "Semana 3",
    focusArea: "Axiología y Jerarquía de Scheler",
    product: "Tabla Axiológica y Pirámide DeonTech",
    status: "completed",
    featured: false,
    thumbnail: "assets/img/ac3-jerarquia-valores.jpg",
    pdfUrl: "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%203.pdf",
    tags: ["Max Scheler", "Axiología", "Jerarquía de Valores", "Tensión Ética", "Comercio Justo", "Salud Ocupacional"],
    summary: "Análisis axiológico bajo la escala de Max Scheler sobre el conflicto endémico en el Perú entre el rendimiento económico inmediato y la salud, el medio ambiente y la justicia social.",
    leadParagraph: "En el mundo empresarial y técnico a menudo se presume que 'lo que genera dinero es bueno'. La axiología de Max Scheler nos demuestra lo contrario: los valores económicos son meramente instrumentales y deben supeditarse a los valores vitales y espirituales superiores.",
    theories: [
      {
        concept: "Jerarquía Objetiva de los Valores",
        source: "Scheler, M. El formalismo en la ética y la ética material de los valores (1913-1916)",
        application: "Los valores no son caprichos subjetivos; poseen un orden jerárquico inmutable donde la vida, la salud y la justicia ostentan rango superior sobre la utilidad monetaria."
      },
      {
        concept: "Tensión axiológica en contextos laborales",
        source: "Scheler, M. (Axiología del trabajo)",
        application: "El choque cotidiano entre abaratar costos operativos y respetar los derechos humanos, la salud de los trabajadores y el equilibrio ecológico."
      }
    ],
    schelerMatrix: [
      {
        category: "Valores Vitales",
        description: "Vida, salud, integridad física y equilibrio biológico (lo sano vs. lo mórbido).",
        presence: "Parcial",
        example: "En Agronomía: erradicar agroquímicos neurotóxicos y proteger a los jornaleros. En Software: combatir la cultura del burnout y el insomnio crónico en consultoras de TI."
      },
      {
        category: "Valores de lo Agradable",
        description: "Confort, placer sensorial inmediato y usabilidad ergonómica.",
        presence: "Sí",
        example: "En Sistemas y Software: diseñar interfaces web intuitivas, bellas, fluidas y placenteras de utilizar para cualquier persona."
      },
      {
        category: "Valores Espirituales (Justicia y Verdad)",
        description: "Lo justo, lo verdadero y lo digno; trascienden el interés biológico y mercantil.",
        presence: "Parcial",
        example: "En Economía y Sistemas: transparencia algorítmica, contratos de precio justo con comunidades productoras y erradicación de monopolios de información."
      },
      {
        category: "Valores Económicos",
        description: "Utilidad, eficiencia, rentabilidad y ahorro de costos operativos.",
        presence: "Sí",
        example: "En Gestión y Economía: solvencia financiera como medio de soporte, jamás como el dios supremo que autoriza abusos laborales o ecológicos."
      },
      {
        category: "Valores de lo Sagrado",
        description: "Lo santo vs. lo profano; máxima cúspide en el esquema de Scheler.",
        presence: "No",
        example: "En una praxis profesional laica nos orientamos por los derechos humanos universales, la bioética civil y los códigos deontológicos de los colegios profesionales."
      }
    ],
    details: {
      reference: "Nota. Elaboración propia.",
      tensionTitle: "La Tensión Axiológica en el Escenario Peruano",
      tensionText: "En valles como los de Ica y Piura, algunas agroexportadoras privilegian el uso de pesticidas prohibidos internacionalmente por ser más baratos, arriesgando la salud de cientos de familias trabajadoras. Simultáneamente, en Lima se estructuran modelos de negocio digitales y financieros con tasas usureras hacia pequeñas empresas. DeonTech declara: el beneficio económico jamás debe prevalecer sobre la salud, la vida y la justicia.",
      pyramidExplanation: "Nuestra pirámide axiológica establece de forma categórica: 1° Valores Espirituales (Justicia y Verdad) en la cúspide > 2° Valores Vitales (Salud y Vida) > 3° Valores Económicos (Rentabilidad Sostenible como soporte) > 4° Valores de lo Agradable (Confort y UX)."
    }
  },
  {
    id: "ac4",
    code: "ENSAYO 04",
    title: "Mapa de negligencias éticas y acciones positivas del ejercicio profesional",
    category: "Honestidad Intelectual y Diagnóstico Crítico",
    publishDate: "18 de Septiembre, 2026",
    author: "Equipo DeonTech",
    authorRole: "Software, Sistemas, Agronomía y Economía",
    module: "Módulo 1 — Aspectos Básicos de la Ética",
    week: "Semana 4",
    focusArea: "Negligencias, Falacias y Acciones Positivas",
    product: "Mapa de Negligencias Éticas y Acciones Positivas",
    status: "completed",
    featured: false,
    thumbnail: "assets/img/ac4-infografia-colaborativa.jpg",
    pdfUrl: "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%204.pdf",
    tags: ["Honestidad Intelectual", "Falacias", "Posverdad", "Método Socrático", "Negligencias", "Acciones Positivas", "Mito de la Caverna"],
    summary: "Esta es la última pieza del Manifiesto de Identidad Ética. El equipo ya sabe hacia dónde va (AC1), a quiénes sirve (AC2) y desde qué valores opera (AC3). Ahora mira con honestidad intelectual el campo profesional real: identifica las fallas éticas que persisten en el ejercicio de la ingeniería, la agronomía y la economía en el Perú, nombra las falacias que las sostienen y propone acciones positivas concretas.",
    leadParagraph: "Sin un diagnóstico crítico y honesto, el Manifiesto sería solo aspiracional y no ético. Necesitamos mirar con valentía las sombras del ejercicio profesional —las negligencias que se normalizan, las falacias que las justifican— para poder comprometernos con acciones positivas reales que transformen la praxis en el Perú.",
    theories: [
      {
        concept: "Honestidad intelectual",
        source: "Sesión 4 — Verdad lógica vs. verdad ética",
        application: "Ser honesto intelectualmente implica reconocer las fallas del propio campo profesional, no solo las del 'otro'. El mapa es un ejercicio de honestidad intelectual colectiva."
      },
      {
        concept: "Falacias en el discurso profesional",
        source: "Sesión 4 — Falacias y posverdad",
        application: "Las negligencias éticas frecuentemente se justifican mediante razonamientos falaces. Identificar la falacia que sostiene cada falla le da al diagnóstico rigor filosófico, no solo denuncia."
      },
      {
        concept: "Posverdad",
        source: "Radio Ambulante — Caravana de la desinformación (podcast complementario)",
        application: "La posverdad —cuando las emociones desplazan a los hechos— afecta también el ejercicio profesional. Narrativas populares distorsionan la realidad en perjuicio de poblaciones vulnerables en nuestras disciplinas."
      },
      {
        concept: "El método socrático",
        source: "Sesión 4 — Método socrático para la resolución de problemas",
        application: "Sócrates preguntaba hasta desmontar los supuestos falsos. Cada propuesta de mejora debe responder: ¿qué pregunta socrática revela el problema real detrás de la negligencia?"
      },
      {
        concept: "El mito de la caverna",
        source: "Platón, La República, Libro VII",
        application: "Los prisioneros en la caverna confunden sombras con realidad. ¿Qué 'sombras' —creencias normalizadas— impiden que los profesionales de nuestras carreras vean y corrijan sus fallas éticas?"
      }
    ],
    negligenciasMap: [
      {
        negligencia: "Diseñar o apoyar modelos económicos superficiales como el incremento del salario mínimo, ignorando que estas medidas asfixian financieramente y empujan a la informalidad a los pequeños negocios.",
        falacia: "Posverdad. Las emociones y la creencia popular de que un aumento del salario soluciona la pobreza pesa más que los hechos verificables sobre la pérdida de empleos formales que esto genera.",
        poblacion: "Micro y pequeños empresarios, al crear barreras económicas que precarizan su labor.",
        accionPositiva: "Implementar instrumentos económicos técnicos, como un seguro de desempleo, que proteja al trabajador sin vulnerar la dignidad del pequeño emprendedor ni quebrar su negocio."
      },
      {
        negligencia: "Implementar plataformas digitales obligatorias y complejas para trámites o gestión empresarial, excluyendo a quienes no dominan la tecnología o no tienen recursos técnicos.",
        falacia: "Posverdad. Se acepta emocionalmente la narrativa de que toda digitalización rápida es progreso, ignorando los hechos reales sobre la brecha tecnológica y marginando a los menos familiarizados.",
        poblacion: "Adultos mayores con baja digitalización y Mypes.",
        accionPositiva: "Diseñar software accesible con interfaces fáciles y cómodas, ofreciendo capacitaciones y alternativas de bajo costo que respeten la autonomía y dignidad."
      },
      {
        negligencia: "Utilizar agroquímicos tóxicos y baratos para no perder cosechas y maximizar ganancias, ignorando la protección adecuada de los trabajadores.",
        falacia: "Pendiente resbaladiza. Se afirma exageradamente que exigir equipos de protección caros o químicos seguros llevará inevitablemente a la quiebra de la empresa agrícola.",
        poblacion: "Trabajadores agrícolas y pequeños agricultores.",
        accionPositiva: "Promover tecnología agrícola sostenible que priorice la garantía alimentaria y la salud mental y física, asegurando un trato justo que no anteponga el ahorro de costos a la vida."
      }
    ],
    socraticQuestion: "¿Son correctas y beneficiosas las prácticas de mi ejercicio profesional hacia las poblaciones vulnerables?",
    manifestoClosure: "Inspirados en Robot Salvaje que adapta su tecnología para proteger el ecosistema, reconocemos nuestro deber de servir a poblaciones vulnerables como las Mypes, ancianos y pequeños agricultores, concibiéndolos como fines en sí mismos y no como medios utilitarios. Al confrontar las falacias y negligencias de nuestras carreras, reforzamos los valores vitales por encima del beneficio económico y nos comprometemos a ejercer de manera sostenible e inclusiva.",
    details: {
      reference: "Nota. Elaboración propia.",
      teamPurpose: "Esta es la última pieza del Manifiesto de Identidad Ética antes de la EC1. El equipo ya sabe hacia dónde va (AC1), a quiénes sirve (AC2) y desde qué valores opera (AC3). Ahora necesita mirar con honestidad intelectual el campo profesional real: ¿qué acciones positivas realiza mi profesión por nuestro país? ¿Qué fallas éticas existen hoy en ese ámbito en el Perú? Sin este diagnóstico crítico, el Manifiesto sería solo aspiracional y no ético."
    }
  },
  {
    "id": "ac5",
    "code": "AC5",
    "title": "El dilema que nadie quiere nombrar: guion v.1 del podcast ético",
    "category": "Dilemas Morales y Debate",
    "publishDate": "Semana 6",
    "author": "Equipo DeonTech",
    "module": "Módulo 2 — Aspectos Básicos de la Moral",
    "week": "Semana 6",
    "product": "Guion v.1 y plan de producción del podcast",
    "status": "completed",
    "thumbnail": "",
    "pdfUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%205.pdf",
    "tags": [
      "Podcast",
      "Kant",
      "Autonomía",
      "Dilema ético"
    ],
    "summary": "El primer guion de «El Código de la Medicina y el Veneno» presenta un caso ficticio. Un ingeniero descubre que una empresa peruana usa su operación de cannabis medicinal para encubrir el narcotráfico. Denunciar podría interrumpir el tratamiento de cientos de pacientes, incluida su madre. El equipo plantea dos posturas y organiza la producción del episodio.",
    "leadParagraph": "Un ingeniero descubre un delito en su empresa. Si lo denuncia, su madre y otros pacientes podrían quedarse sin tratamiento. Así comienza el guion del podcast.",
    "discussionQuestion": "¿Qué harías si denunciar un delito pusiera en riesgo el tratamiento de alguien a quien quieres?",
    "theories": [
      {
        "concept": "Ética del deber",
        "source": "Immanuel Kant · Fundamentación de la metafísica de las costumbres",
        "application": "La primera postura pregunta si sería aceptable que todos ocultaran un delito grave para proteger a alguien cercano."
      },
      {
        "concept": "Autonomía y heteronomía",
        "source": "Sesión 6 · Kant",
        "application": "El guion explora la tensión entre actuar por un principio moral y decidir bajo la presión del miedo y la preocupación por un familiar."
      }
    ],
    "evidence": [
      {
        "title": "Guion inicial",
        "description": "El equipo define el dilema, presenta dos posturas y cierra con una pregunta abierta para la audiencia."
      },
      {
        "title": "Plan de producción",
        "description": "La ficha asigna responsables para la grabación, la edición, la plataforma de publicación, la portada y la revisión del guion."
      }
    ]
  },
  {
    "id": "ac6",
    "code": "AC6",
    "title": "Kant vs. Mill en nuestro dilema: guion v.2 del podcast",
    "category": "Dilemas Morales y Debate",
    "publishDate": "Semana 7",
    "author": "Equipo DeonTech",
    "module": "Módulo 2 — Aspectos Básicos de la Moral",
    "week": "Semana 7",
    "product": "Guion v.2 y tabla comparativa de Kant y Mill",
    "status": "completed",
    "thumbnail": "",
    "pdfUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%206.pdf",
    "tags": [
      "Podcast",
      "Kant",
      "Mill",
      "Utilitarismo",
      "AndesMed"
    ],
    "summary": "La segunda versión convierte el caso ficticio de AndesMed en un diálogo dramatizado. Manuel presenta el argumento kantiano a favor de denunciar por deber. Gabriela aplica el utilitarismo de Mill para evaluar las consecuencias para pacientes, trabajadores y la sociedad. El equipo explora cómo denunciar y buscar a la vez la continuidad de los tratamientos.",
    "leadParagraph": "El segundo guion pone a Kant y Mill frente a la decisión de Kevin: denunciar lo que encontró en AndesMed y afrontar las posibles consecuencias para los pacientes.",
    "discussionQuestion": "¿Cómo cambiaría tu decisión si pudieras denunciar y, al mismo tiempo, ayudar a que los pacientes sigan recibiendo su tratamiento?",
    "theories": [
      {
        "concept": "Imperativo categórico",
        "source": "Immanuel Kant · Ética del deber",
        "application": "Manuel plantea que el encubrimiento de un delito por afecto personal no puede convertirse en una regla universal."
      },
      {
        "concept": "Principio de utilidad",
        "source": "John Stuart Mill · El utilitarismo, capítulo 2",
        "application": "Gabriela propone evaluar las consecuencias a corto y largo plazo, incluido el daño que puede causar tanto la interrupción de tratamientos como el encubrimiento."
      }
    ],
    "evidence": [
      {
        "title": "Tabla comparativa",
        "description": "La ficha explica qué entiende cada autor por actuar éticamente, cómo considera las consecuencias y qué límites enfrenta su postura en el caso."
      },
      {
        "title": "Escena de presión",
        "description": "El gerente pide silencio a Kevin y usa la continuidad del tratamiento de su madre para presionarlo. El equipo discute qué haría en su lugar."
      }
    ]
  },
  {
    "id": "ac7",
    "code": "AC7",
    "title": "¿Qué reglas nos daríamos? Normas de conducta para nuestro dilema profesional",
    "category": "Normas de Conducta Profesional",
    "publishDate": "Semana 9",
    "author": "Equipo DeonTech",
    "module": "Módulo 3 — Aspectos Básicos de la Deontología Profesional",
    "week": "Semana 9",
    "product": "Matriz de normas de conducta y vacíos del podcast",
    "status": "completed",
    "thumbnail": "",
    "pdfUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%207.pdf",
    "presentationUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%207%20PPT.pptx",
    "tags": [
      "Normas de conducta",
      "Contrato social",
      "Rousseau",
      "AndesMed"
    ],
    "summary": "El equipo propone cuatro normas para el caso de AndesMed. La matriz examina cómo notificar irregularidades, proteger la salud pública, actuar con integridad ante presiones y asegurar que los cambios en la distribución puedan auditarse. También identifica qué preguntas institucionales dejó abiertas el podcast.",
    "leadParagraph": "¿Qué reglas ayudarían a un equipo profesional a actuar cuando descubre un delito y hay pacientes que dependen de la empresa? Esta actividad propone cuatro.",
    "discussionQuestion": "¿Qué mecanismo debería tener una empresa para que un trabajador pueda reportar irregularidades bajo presión?",
    "theories": [
      {
        "concept": "Normas legales, sociales y morales",
        "source": "Sesión 9 · Tipos de normas",
        "application": "La ficha clasifica las normas según su fundamento jurídico, su compromiso con la comunidad o el deber de conciencia del profesional."
      },
      {
        "concept": "Profesión y cuerpo social",
        "source": "Jean-Jacques Rousseau · El contrato social",
        "application": "El equipo relaciona la responsabilidad profesional con el bien común y la protección de los pacientes."
      }
    ],
    "evidence": [
      {
        "title": "Cuatro normas propuestas",
        "description": "La matriz incluye notificación escrita, compromiso con la salud pública, objeción de conciencia y transparencia en la trazabilidad."
      },
      {
        "title": "Vacíos del podcast",
        "description": "El equipo destaca la falta de un canal formal de denuncia protegida y la necesidad de examinar la fiscalización y la responsabilidad institucional."
      }
    ]
  },
  {
    "id": "ac8",
    "code": "AC8",
    "title": "El código también tiene grietas: guion v.1 del video-reacción",
    "category": "Deontología y Pensamiento Crítico",
    "publishDate": "Semana 10",
    "author": "Equipo DeonTech",
    "module": "Módulo 3 — Aspectos Básicos de la Deontología Profesional",
    "week": "Semana 10",
    "product": "Guion v.1 del video-reacción",
    "status": "completed",
    "thumbnail": "",
    "pdfUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%208.pdf",
    "presentationUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%208%20PPT.pdf",
    "tags": [
      "Video-reacción",
      "Código de Ética",
      "Deontología",
      "AndesMed"
    ],
    "summary": "El guion retoma los vacíos del podcast y revisa los incisos a y c del artículo 29 del Código de Ética del Colegio de Ingenieros del Perú. El equipo propone una denuncia técnica protegida y una medida de continuidad para los pacientes como respuestas al dilema ficticio de AndesMed.",
    "leadParagraph": "El primer guion del video-reacción se pregunta cómo denunciar las irregularidades de AndesMed mientras se protege al profesional y a los pacientes.",
    "discussionQuestion": "¿Qué debería especificar un código de ética para orientar al profesional cuando una denuncia pone en riesgo un servicio esencial?",
    "theories": [
      {
        "concept": "Deber de informar",
        "source": "Código de Ética del CIP · Artículo 29, inciso a",
        "application": "El equipo propone acompañar el deber de informar con un mecanismo de denuncia protegida."
      },
      {
        "concept": "Protección de la salud y el bienestar",
        "source": "Código de Ética del CIP · Artículo 29, inciso c",
        "application": "El guion aplica este deber al caso y plantea prever cómo continuar la atención durante una intervención."
      }
    ],
    "evidence": [
      {
        "title": "Propuesta del equipo",
        "description": "El guion plantea preservar la evidencia y solicitar medidas para dar continuidad a los tratamientos mientras se investiga el caso ficticio."
      },
      {
        "title": "Formato del video",
        "description": "El equipo propone combinar fragmentos del podcast, reacciones en recuadro y comentarios individuales a cámara."
      }
    ]
  },
  {
    "id": "ac10",
    "code": "AC10",
    "title": "El rostro del otro: Capa 1 de la infografía de integridad y sostenibilidad",
    "category": "Ética del Cuidado y Sostenibilidad",
    "publishDate": "Semana 13",
    "author": "Equipo DeonTech",
    "module": "Módulo 4 - Desempeño Profesional y Conciencia Ecológica",
    "week": "Semana 13",
    "product": "Capa 1 de la infografía de integridad y sostenibilidad",
    "status": "completed",
    "pdfUrl": "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%2010.pdf",
    "tags": ["Ética del cuidado", "Pequeños agricultores", "Integridad y sostenibilidad"],
    "summary": "La primera capa de la infografía recupera a los pequeños agricultores del Perú, identificados en la Actividad 2. El equipo eligió el retrato de un hombre de Pisac, Cusco, para reflexionar sobre barreras que afectan a los productores rurales, como la intermediación abusiva, el acceso limitado al financiamiento y las plataformas digitales que ignoran su realidad.",
    "leadParagraph": "El equipo parte de un retrato de Pisac para preguntarse qué responsabilidad tienen sus profesiones con los pequeños agricultores del Perú.",
    "discussionQuestion": "¿Qué cambiaría en un proyecto profesional si escucháramos a los pequeños agricultores antes de diseñarlo?",
    "details": {
      "commitment": "Escuchar a los pequeños agricultores antes de diseñar soluciones y poner a su servicio software accesible, modelos financieros justos y prácticas agronómicas sostenibles."
    },
    "theories": [
      {
        "concept": "El rostro del otro",
        "source": "Emmanuel Levinas · Ética e infinito",
        "application": "El retrato invita a reconocer la dignidad de la persona afectada y a preguntarse qué responsabilidad tenemos hacia ella."
      },
      {
        "concept": "Ética del cuidado y de la justicia",
        "source": "Carol Gilligan · La ética del cuidado",
        "application": "El equipo complementa los criterios de justicia con atención a las relaciones y necesidades concretas de los agricultores."
      },
      {
        "concept": "El encuentro de cuidado",
        "source": "Nel Noddings · Caring: A Relational Approach to Ethics and Moral Education",
        "application": "El equipo propone escuchar a los productores y tener en cuenta sus necesidades al diseñar software, opciones de financiamiento y prácticas agrícolas."
      }
    ],
    "evidence": [
      {
        "title": "Retrato y población representada",
        "description": "La ficha explica por qué se eligió un retrato de Pisac para representar con dignidad a los pequeños agricultores del Perú."
      },
      {
        "title": "Diseño de la primera capa",
        "description": "La propuesta ubica el retrato junto al compromiso de cuidado y reserva la otra mitad del lienzo para la segunda capa."
      }
    ]
  },
  {
    id: "ac11",
    code: "AC11",
    title: "El rostro del otro y la huella del futuro: Capa 2 de la infografía",
    category: "Ecoética y Responsabilidad Generacional",
    publishDate: "Semana 14",
    author: "Equipo DeonTech",
    module: "Módulo 4 — Desempeño Profesional y Conciencia Ecológica",
    week: "Semana 14",
    product: "Infografía de integridad y sostenibilidad",
    status: "completed",
    pdfUrl: "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%2011.pdf",
    infographic: {
      url: "%C3%89tica-trabajos/%C3%89tica%20-%20Actividad%20colaborativa%2011%20-%20Infograf%C3%ADa.pdf",
      preview: "assets/img/ac11-infografia-integridad.jpg",
      alt: "Infografía de dos capas: ética del cuidado hacia los pequeños agricultores y responsabilidad con las generaciones futuras en el valle de Lurín"
    },
    tags: ["Ecoética", "Justicia hídrica", "Generaciones futuras", "IA generativa"],
    leadParagraph: "La Capa 2 retoma la reflexión sobre los pequeños agricultores y se pregunta cómo el diseño de infraestructura digital puede cuidar el agua del valle de Lurín.",
    summary: "La infografía reúne el cuidado de los pequeños agricultores, trabajado en la Actividad 10, con la responsabilidad por el futuro. El equipo analiza la tensión entre el agua que necesita la agricultura en el valle de Lurín y la que puede requerir el enfriamiento de los centros de datos. La ilustración generada con IA pone esa tensión en escena y acompaña el compromiso del equipo con la eficiencia hídrica y la justicia socioambiental.",
    discussionQuestion: "¿Qué condiciones debería cumplir un centro de datos en Lurín para cuidar el acceso al agua de los agricultores de hoy y de las generaciones futuras?",
    details: {
      commitment: "Diseñar tecnologías que usen el agua de forma eficiente, promover agronegocios de bajo impacto y considerar las necesidades de las comunidades en las decisiones sobre infraestructura digital."
    },
    theories: [
      {
        concept: "Imperativo categórico ecológico",
        source: "Hans Jonas · El principio de responsabilidad",
        application: "Evaluar cómo las decisiones sobre consumo de agua y energía afectan la posibilidad de que las generaciones futuras también puedan habitar y cultivar el valle."
      },
      {
        concept: "Ecoética y justicia socioambiental",
        source: "Enrique Leff · Manifiesto por la Vida",
        application: "Considerar a la vez el cuidado de la cuenca y el acceso al agua de los agricultores que dependen de ella."
      }
    ],
    evidence: [
      {
        title: "El agua en el valle de Lurín",
        description: "El trabajo relaciona la demanda de enfriamiento de los centros de datos con el uso de pozos y acequias por parte de los pequeños agricultores."
      },
      {
        title: "La ilustración de la Capa 2",
        description: "El equipo usó Gemini para representar a dos generaciones de agricultores junto a una acequia, con un centro de datos al fondo. El PDF del trabajo incluye el prompt empleado."
      }
    ]
  }
];

// Helper para persistencia local: carga los trabajos guardados o los iniciales
function loadTrabajos() {
  try {
    const saved = localStorage.getItem("deontech_magazine_articles_v7");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return INITIAL_TRABAJOS.map(work => work.id === "ac2" ? work : ({ ...work, ...parsed.find(savedWork => savedWork?.id === work.id), pdfUrl: work.pdfUrl }));
      }
    }
    const previous = JSON.parse(localStorage.getItem("deontech_magazine_articles_v6") || "null");
    if (Array.isArray(previous) && previous.length > 0) {
      const savedById = new Map(previous.map(work => [work.id, work]));
      savedById.delete("ac5-ac6");
      savedById.delete("ac7-ac9");

      const migrated = INITIAL_TRABAJOS.map(work => {
        const savedWork = savedById.get(work.id);
        savedById.delete(work.id);
        return work.id === "ac2" ? work : { ...work, ...savedWork, pdfUrl: work.pdfUrl };
      });
      saveTrabajos(migrated);
      return migrated;
    }
    // Limpieza de claves anteriores
    localStorage.removeItem("deontech_magazine_articles_v5");
    localStorage.removeItem("deontech_magazine_articles_v4");
    localStorage.removeItem("deontech_magazine_articles_v3");
    localStorage.removeItem("deontech_portfolio_trabajos_v2");
    localStorage.removeItem("deontech_portfolio_trabajos");
  } catch (e) {
    console.warn("No se pudo cargar desde localStorage:", e);
  }
  return [...INITIAL_TRABAJOS];
}

// Helper para guardar en localStorage
function saveTrabajos(trabajos) {
  try {
    localStorage.setItem("deontech_magazine_articles_v7", JSON.stringify(trabajos));
  } catch (e) {
    console.error("Error al guardar en localStorage:", e);
  }
}

// Helper para restablecer datos originales
function resetTrabajos() {
  localStorage.removeItem("deontech_magazine_articles_v7");
  localStorage.removeItem("deontech_magazine_articles_v6");
  localStorage.removeItem("deontech_magazine_articles_v5");
  localStorage.removeItem("deontech_magazine_articles_v4");
  localStorage.removeItem("deontech_magazine_articles_v3");
  localStorage.removeItem("deontech_portfolio_trabajos_v2");
  localStorage.removeItem("deontech_portfolio_trabajos");
  return [...INITIAL_TRABAJOS];
}
