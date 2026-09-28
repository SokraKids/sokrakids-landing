export type LegalTabId = 'privacidad' | 'voz' | 'terminos' | 'coppa' | 'guia-padres';

export interface LegalSection {
  id: string;
  title: string;
  badge?: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    type: 'info' | 'warning' | 'success' | 'highlight';
    title: string;
    text: string;
  };
}

export interface LegalDocument {
  id: LegalTabId;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  lastUpdated: string;
  readTime: string;
  iconName: 'Shield' | 'Mic' | 'FileText' | 'Lock' | 'BookOpen';
  summary: string;
  sections: LegalSection[];
  pdfDownloadUrl?: string;
}

export const LEGAL_DOCUMENTS: Record<LegalTabId, LegalDocument> = {
  privacidad: {
    id: 'privacidad',
    title: 'Política de Privacidad Infantil',
    shortTitle: 'Privacidad Infantil',
    subtitle: 'Protección integral, cero explotación de datos y privacidad estricta para menores',
    badge: 'COPPA & RGPD-K Compliant',
    badgeColor: '#38B000',
    lastUpdated: 'Septiembre 2026 · Versión 3.2',
    readTime: '6 min de lectura',
    iconName: 'Shield',
    summary: 'En SokraKids, la privacidad infantil es un principio fundacional no negociable. Diseñamos nuestra plataforma para que ningún menor pueda ser identificado, rastreado ni perfilado comercialmente.',
    sections: [
      {
        id: 'declaracion-principios',
        title: '1. Compromiso Fundamental de Protección al Menor',
        paragraphs: [
          'SokraKids Educational Technologies S.L. (en adelante, "SokraKids") opera una plataforma de tutoría socrática matemática guiada por voz para niños y adolescentes de 6 a 14 años.',
          'Reconocemos la vulnerabilidad inherente de los menores en entornos digitales. Por ello, nuestra arquitectura tecnológica implementa el principio de "Privacidad por Diseño y por Defecto" (Privacy by Design), cumpliendo estrictamente con la Ley de Protección de la Privacidad Infantil en Internet de EE. UU. (COPPA, 15 U.S.C. §§ 6501–6506), el Reglamento General de Protección de Datos de la UE (RGPD / GDPR-K para menores), la Ley Orgánica 3/2018 (LOPDGDD) y los marcos normativos internacionales más exigentes.'
        ],
        callout: {
          type: 'success',
          title: 'Regla de Oro SokraKids',
          text: 'Nunca vendemos, alquilamos ni comercializamos datos de menores. Nunca mostramos anuncios. Nunca creamos perfiles comerciales de ningún niño.'
        }
      },
      {
        id: 'consentimiento-parental',
        title: '2. Consentimiento Parental Previo y Verificable',
        paragraphs: [
          'Ningún menor de edad puede abrir una cuenta ni interactuar de manera autónoma con SokraKids sin la intervención directa de un adulto.',
          'El registro de cualquier perfil infantil requiere el consentimiento previo, explícito e informado de su padre, madre o tutor legal ("Usuario Tutor"), o la autorización formal del centro educativo en el marco de una licencia escolar autorizada (cumpliendo con FERPA y normativas escolares autonómicas e internacionales).'
        ],
        bullets: [
          'Verificación por tarjeta bancaria o pasarela de pago segura de adulto autorizada.',
          'Confirmación por correo electrónico con verificación de doble factor del tutor.',
          'Notificación periódica al tutor con el resumen de actividades del menor y opciones directas de revocación.'
        ]
      },
      {
        id: 'datos-recopilados',
        title: '3. Qué Información Recopilamos (y la que Jamás Solicitamos)',
        paragraphs: [
          'Aplicamos un principio de minimización radical de datos. Solo recopilamos los datos estrictamente necesarios para calibrar el andamiaje cognitivo matemático del niño.',
          'A continuación detallamos con total transparencia qué datos se procesan y cuáles están expresamente prohibidos en nuestros servidores:'
        ],
        bullets: [
          'DATOS QUE NUNCA SOLICITAMOS NI ALMACENAMOS: Apellidos reales del menor, dirección física o domicilio, número de teléfono infantil, fotografías o vídeos del rostro, datos biométricos permanentes, identificadores publicitarios (IDFA / GAID), ni geolocalización precisa.',
          'DATOS QUE SÍ PROCESAMOS: Un alias o nombre de pila ficticio elegido por la familia (ej. "Lucas" o "Explorador Euler"), rango de edad escolar orientativo (ej. 8-9 años) para adaptar el vocabulario y currículum, y el grafo de progreso en nodos matemáticos (conceptos comprendidos, titubeos y tiempo de resolución).',
          'VOZ DEL MENOR: El stream de voz es procesado de forma efímera en memoria RAM para transcripción acústica fonética y razonamiento socrático. El archivo de voz original se destruye de inmediato una vez completado el turno conversacional.'
        ],
        callout: {
          type: 'info',
          title: 'Cero Huella Biométrica',
          text: 'SokraKids no genera "fingerprinting" acústico ni analiza la voz para identificar biometría del menor. La voz es solo un medio para que el niño piense en voz alta sin barreras de teclado.'
        }
      },
      {
        id: 'cero-publicidad',
        title: '4. Cero Publicidad y Ausencia Total de Rastreo Comercial',
        paragraphs: [
          'SokraKids se financia exclusivamente a través de suscripciones familiares transparentes y licencias para centros educativos.',
          'No admitimos publicidad en la aplicación ni en ningún canal del entorno de aprendizaje. No incluimos SDKs de redes sociales, píxeles de retargeting, herramientas de analítica conductual de terceros (como trackers de Meta, Google Ads o TikTok) dentro de la experiencia del estudiante.'
        ]
      },
      {
        id: 'derechos-parentales',
        title: '5. Derechos de los Padres: Acceso, Rectificación y Derecho al Olvido',
        paragraphs: [
          'Los padres y tutores legales son los únicos dueños del historial pedagógico de sus hijos. En todo momento disponen de los siguientes derechos inalienables:'
        ],
        bullets: [
          'Derecho de Acceso: Visualizar en el panel de control familiar qué áreas matemáticas ha practicado el menor.',
          'Derecho de Rectificación: Modificar alias, edad o preferencias pedagógicas del perfil en cualquier momento.',
          'Derecho al Olvido y Purga Inmediata: Solicitar la eliminación total, permanente e irreversible de todos los datos asociados a su cuenta con un solo clic o enviando un email a privacidad@sokrakids.com.',
          'Derecho a la Portabilidad: Exportar un informe con las lagunas conceptuales y avances en formato abierto (JSON/PDF).'
        ],
        callout: {
          type: 'highlight',
          title: 'Purga Inmediata en 48 Horas',
          text: 'Cuando solicitas la baja de un perfil infantil, los registros de progreso se desvinculan y eliminan en caliente de la base de datos operativa y se purgan totalmente de copias de seguridad en un plazo máximo de 48 horas.'
        }
      },
      {
        id: 'contacto-dpo',
        title: '6. Delegado de Protección de Datos (DPO) y Contacto Legal',
        paragraphs: [
          'Para cualquier duda, ejercicio de derechos ARCO-POL o solicitud relativa a la protección de menores, puedes dirigirte a nuestro Delegado de Protección de Datos independiente:',
          'Correo electrónico exclusivo: privacidad@sokrakids.com (asunto: "Atención Privacidad Infantil")',
          'Dirección postal: SokraKids Educational Technologies S.L., Calle Gran Vía 42, 28013 Madrid, España.'
        ]
      }
    ]
  },

  voz: {
    id: 'voz',
    title: 'Compromiso Ético de Voz e Inteligencia Artificial',
    shortTitle: 'Compromiso Ético de Voz',
    subtitle: 'Manifiesto bioético sobre el uso de la voz infantil, empatía artificial y límites pedagógicos',
    badge: 'Bioética & IA Infantil',
    badgeColor: '#FF8C42',
    lastUpdated: 'Septiembre 2026 · Versión 2.0',
    readTime: '5 min de lectura',
    iconName: 'Mic',
    summary: 'La voz de un niño expresa su curiosidad, emoción y desarrollo cognitivo. En SokraKids establecemos un estándar ético inflexible para proteger su bienestar psicológico.',
    sections: [
      {
        id: 'manifiesto-voz',
        title: '1. Manifiesto: La Voz Infantil no es un Input Mercantil',
        paragraphs: [
          'Aprender matemáticas en voz alta es un acelerador neurocognitivo comprobado: ayuda a estructurar el pensamiento, autorregularse y detectar contradicciones lógicas. Sin embargo, hablar con una inteligencia artificial exige una protección ética sin precedentes.',
          'SokraKids declara expresamente que la voz de los menores es sagrada y jamás será utilizada como combustible algorítmico comercial ni expuesta a vulneraciones de privacidad.'
        ]
      },
      {
        id: 'procesamiento-efimero',
        title: '2. Procesamiento de Voz Efímero (Zero Retention Guarantee)',
        paragraphs: [
          'Cuando el niño pulsa el botón del micrófono o activa el modo conversación fluida, el flujo de audio es enviado a través de un canal criptográfico seguro TLS 1.3 directamente a un microservicio de inferencia en memoria RAM volátil.',
          'Dicho microservicio convierte los fonemas a texto para alimentar el motor socrático. En el preciso milisegundo en que la transcripción se completa, los paquetes de audio crudo son purgados de la memoria.'
        ],
        bullets: [
          'CERO almacenamiento en discos duros, bases de datos o almacenamiento en la nube (S3/GCS).',
          'CERO grabaciones archivadas en perfiles de usuario.',
          'CERO extracción de huella o biometría vocal del menor.'
        ],
        callout: {
          type: 'warning',
          title: 'Garantía Cero Entrenamiento en Modelos Públicos',
          text: 'Las intervenciones de voz de los niños NUNCA se utilizan para reentrenar modelos fundacionales públicos (como GPT de OpenAI, Gemini de Google o Claude de Anthropic). La infraestructura corre en entornos cerrados y aislados con acuerdos estrictos de confidencialidad B2B de cero retención.'
        }
      },
      {
        id: 'anti-parasocial',
        title: '3. Transparencia de Identidad y Prevención del Apego Parasocial',
        paragraphs: [
          'Sokra el Búho es un tutor de software pedagógico, y nos aseguramos de que el niño siempre sea consciente de ello.',
          'Rechazamos deliberadamente el diseño manipulador y las relaciones parasociales tóxicas comunes en aplicaciones infantiles comerciales:'
        ],
        bullets: [
          'Transparencia Ontológica: Si el niño pregunta "¿Sokra, eres una persona?", Sokra siempre responderá con simpatía y claridad: "¡Soy un búho digital hecho con código y matemáticas para ayudarte a pensar!".',
          'Sin Chantaje Emocional: Sokra nunca dirá "Me pondré triste si no estudias hoy" ni utilizará frases diseñadas para inducir culpa o adicción de pantalla.',
          'Sin Secretos: El tutor nunca incentivará guardar secretos frente a padres o profesores.'
        ]
      },
      {
        id: 'frustracion-saludable',
        title: '4. Detección Ética de la Frustración sin Perfilado Clínico',
        paragraphs: [
          'El motor socrático analiza pausas prosódicas y patrones de duda con una única intención pedagógica: calibrar el andamiaje.',
          'Si un niño guarda silencio prolongado (más de 6 segundos) o manifiesta desaliento verbal ("No sé qué hacer", "Es muy difícil"), Sokra interviene con calidez validando el esfuerzo y reduciendo la complejidad del reto.'
        ],
        callout: {
          type: 'success',
          title: 'Mentalidad de Crecimiento (Growth Mindset)',
          text: 'Sokra premia la perseverancia y la estrategia, no la rapidez memorística. Enseña a ver el error matemático como la pista más valiosa del detective numérico.'
        }
      },
      {
        id: 'guardarrailes-seguridad',
        title: '5. Guardarraíles Infranqueables y Derivación a Adultos',
        paragraphs: [
          'SokraKids está blindado contra fugas temáticas. Si un menor intenta conversar sobre contenidos inapropiados, temas violentos o situaciones de crisis emocional personal, el sistema suspende inmediatamente la interacción matemática y responde con un mensaje protector preprogramado:',
          '"Ese es un tema muy importante para hablar con alguien que te cuida de verdad, como tu mamá, papá o tu profesor. ¿Te parece si cerramos la sesión y vas a comentárselo?".'
        ]
      }
    ]
  },

  terminos: {
    id: 'terminos',
    title: 'Términos de Servicio',
    shortTitle: 'Términos de Servicio',
    subtitle: 'Condiciones de uso, responsabilidades familiares, licencias escolares y política de reembolso',
    badge: 'Legal & Condiciones',
    badgeColor: '#2B5B84',
    lastUpdated: 'Septiembre 2026 · Versión 2.8',
    readTime: '7 min de lectura',
    iconName: 'FileText',
    summary: 'Claridad, honestidad y garantías para familias y centros educativos que confían en SokraKids para el aprendizaje de las matemáticas.',
    sections: [
      {
        id: 'objeto-servicio',
        title: '1. Objeto del Servicio y Titularidad',
        paragraphs: [
          'Los presentes Términos de Servicio regulan el acceso y uso de la plataforma digital SokraKids, propiedad de SokraKids Educational Technologies S.L., con domicilio fiscal en Madrid, España.',
          'SokraKids es una herramienta de software educativo diseñada para estimular el razonamiento matemático y el pensamiento crítico mediante diálogo socrático guiado por voz y pizarra interactiva reactiva.'
        ]
      },
      {
        id: 'responsabilidad-tutor',
        title: '2. Registro, Cuentas y Responsabilidad Parental',
        paragraphs: [
          'El acceso a SokraKids requiere la creación de una cuenta de usuario principal a nombre de un adulto legalmente capaz ("Usuario Tutor").',
          'El Usuario Tutor es responsable de mantener la confidencialidad de sus credenciales de acceso y de supervisar el uso general que los menores a su cargo hagan de la plataforma.'
        ],
        bullets: [
          'Las cuentas familiares permiten configurar hasta 4 perfiles infantiles por suscripción.',
          'El tutor se compromete a aportar datos verídicos en el proceso de facturación y a seleccionar el rango de edad real del estudiante para una correcta adecuación curricular.'
        ]
      },
      {
        id: 'suscripciones-reembolso',
        title: '3. Modalidades de Suscripción, Pagos y Cancelación',
        paragraphs: [
          'SokraKids ofrece modalidades de suscripción mensual y anual, así como licencias colegiales por aula o centro.',
          'Todos los precios se muestran con impuestos aplicables según la jurisdicción del usuario.'
        ],
        bullets: [
          'Garantía de Devolución de 14 Días: Si durante las dos primeras semanas consideras que SokraKids no cumple con tus expectativas pedagógicas, te devolvemos el 100% de tu dinero sin preguntas.',
          'Cancelación en 1 Clic: Puedes cancelar la renovación automática de tu suscripción en cualquier momento desde el panel de ajustes de tu cuenta. No existen penalizaciones ni periodos de permanencia forzosos.',
          'Continuidad de Servicio: Tras cancelar, mantendrás acceso completo hasta la fecha de finalización del periodo ya facturado.'
        ],
        callout: {
          type: 'info',
          title: 'Sin Cargos Ocultos ni Compras Dentro de la App',
          text: 'SokraKids es una suscripción transparente. La plataforma nunca ofrece compras dentro de la aplicación dirigidas a los niños, micropagos, monedas virtuales ni compras por impulso.'
        }
      },
      {
        id: 'propiedad-intelectual',
        title: '4. Propiedad Intelectual y Licencia de Uso',
        paragraphs: [
          'Todos los elementos que componen SokraKids —incluyendo el código fuente, la metodología de andamiaje socrático, los modelos de pizarra dinámica en KaTeX, el personaje de Sokra el Búho, gráficos, animaciones sonoras y materiales curriculares— son propiedad exclusiva de SokraKids Educational Technologies S.L. o cuentan con las debidas licencias de terceros.',
          'Se concede al usuario una licencia personal, no exclusiva, intransferible y revocable para el uso de la plataforma con fines estrictamente educativos y no comerciales dentro del ámbito doméstico o escolar autorizado.'
        ]
      },
      {
        id: 'limite-responsabilidad',
        title: '5. Alcance Pedagógico y Limitación de Responsabilidad',
        paragraphs: [
          'SokraKids es un complemento pedagógico de refuerzo cognitivo de vanguardia, pero no sustituye la escolarización formal ni la imprescindible labor de los docentes y educadores.',
          'Aunque nos esforzamos en mantener un currículo riguroso alineado con estándares internacionales (Singapur, Common Core, currículo LOMLOE y estándares de la OCDE), SokraKids no garantiza resultados en exámenes específicos, ya que el rendimiento escolar responde a múltiples factores personales y contextuales.'
        ]
      },
      {
        id: 'ley-jurisdiccion',
        title: '6. Legislación Aplicable y Resolución de Controversias',
        paragraphs: [
          'Estos Términos se rigen por la legislación española y la normativa comunitaria europea en materia de protección de consumidores y usuarios.',
          'En caso de cualquier discrepancia, las partes intentarán resolverla de buena fe a través del correo soporte@sokrakids.com. Los consumidores de la Unión Europea pueden recurrir a la plataforma de resolución de litigios en línea de la Comisión Europea.'
        ]
      }
    ]
  },

  coppa: {
    id: 'coppa',
    title: 'Seguridad de Datos y Cumplimiento COPPA',
    shortTitle: 'Seguridad de Datos COPPA',
    subtitle: 'Arquitectura técnica de ciberseguridad, cifrado de grado militar y cumplimiento legal de protección a menores',
    badge: 'Arquitectura Segura FTC',
    badgeColor: '#2B5B84',
    lastUpdated: 'Septiembre 2026 · Versión 3.0',
    readTime: '6 min de lectura',
    iconName: 'Lock',
    summary: 'La infraestructura de SokraKids está concebida bajo principios de defensa en profundidad, garantizando que los datos de las familias estén blindados contra cualquier acceso no autorizado.',
    sections: [
      {
        id: 'estandar-coppa',
        title: '1. Qué es COPPA y Cómo lo Cumple SokraKids',
        paragraphs: [
          'La Ley de Protección de la Privacidad Infantil en Internet (Children\'s Online Privacy Protection Act - COPPA), supervisada por la Comisión Federal de Comercio de EE. UU. (FTC), establece los estándares globales más exigentes para plataformas digitales dirigidas a menores de 13 años.',
          'SokraKids no solo cumple la letra de la ley, sino que supera sus directrices incorporando las mejores prácticas del Reglamento Europeo de Protección de Datos (RGPD) y el marco británico Age-Appropriate Design Code.'
        ],
        bullets: [
          'Aviso Directo Integral a los Padres antes de recopilar cualquier interacción.',
          'Consentimiento Parental Previo Verificable para el acceso a las funciones interactivas de voz.',
          'Control total de los padres para revisar, limitar o eliminar cualquier información generada.',
          'Prohibición estricta de condicionar la participación a la cesión de datos no indispensables.'
        ]
      },
      {
        id: 'cifrado-infraestructura',
        title: '2. Cifrado Criptográfico de Extremo a Extremo',
        paragraphs: [
          'Implementamos criptografía de última generación en todas las etapas del ciclo de vida de los datos:'
        ],
        bullets: [
          'Datos en Tránsito: Todo el tráfico de red está blindado mediante TLS 1.3 con cifrado ECDSA y claves de curva elíptica con Perfect Forward Secrecy (PFS). Se impone HSTS (HTTP Strict Transport Security) permanente.',
          'Datos en Reposo: Las bases de datos que albergan las cuentas familiares y los grafos pedagógicos se cifran utilizando el estándar militar AES-256 (Advanced Encryption Standard).',
          'Gestión de Claves Criptográficas: Las claves maestras se rotan periódicamente y se custodian en módulos de seguridad de hardware dedicados (Cloud HSM) certificados bajo FIPS 140-2 Nivel 3.'
        ],
        callout: {
          type: 'success',
          title: 'Memoria Volátil sin Persistencia de Voz',
          text: 'Los canales de voz se ejecutan exclusivamente en RAM en instancias aisladas de procesamiento rápido. No existe persistencia en disco ni volcados de audio en registros de depuración (debug logs).'
        }
      },
      {
        id: 'aislamiento-multitenant',
        title: '3. Aislamiento Lógico y Segmentación Zero-Trust',
        paragraphs: [
          'Nuestra infraestructura en la nube está segmentada mediante redes virtuales privadas aisladas (VPC) con directivas Zero-Trust estrictas:',
          'Los datos de una familia o centro escolar están sellados lógicamente y no pueden ser leídos por otros usuarios. Los ingenieros de SokraKids no tienen acceso en claro a datos de sesiones infantiles, requiriendo autorización de seguridad de doble factor y registro inmutable para labores de soporte expresamente solicitadas.'
        ]
      },
      {
        id: 'auditorias-pentesting',
        title: '4. Auditorías Continuas y Evaluaciones de Vulnerabilidad',
        paragraphs: [
          'Sometemos nuestra infraestructura a pruebas de penetración (pentesting) y análisis de vulnerabilidades según el marco OWASP Top 10 y directivas de seguridad para aplicaciones de voz.',
          'Asimismo, evaluamos permanentemente vectores de "Prompt Injection" y ataques de desbordamiento semántico para garantizar que el tutor se mantenga estrictamente en su rol educativo.'
        ]
      },
      {
        id: 'respuesta-incidentes',
        title: '5. Plan de Notificación y Respuesta ante Incidentes',
        paragraphs: [
          'En el caso hipotético de una brecha de seguridad que afecte a información de usuarios, SokraKids cuenta con un protocolo operativo de respuesta inmediata:',
          'Nos comprometemos a notificar formalmente a los padres afectados y a las autoridades de control competentes en un plazo máximo de 72 horas desde la detección del incidente, detallando la naturaleza del evento, las medidas de mitigación aplicadas y las recomendaciones para los usuarios.'
        ]
      }
    ]
  },

  'guia-padres': {
    id: 'guia-padres',
    title: 'Guía para Padres SokraKids: El Arte de Aprender a Pensar',
    shortTitle: 'Guía para Padres (PDF)',
    subtitle: 'Manual pedagógico práctico para acompañar a tu hijo sin darle las respuestas y cultivar su perseverancia matemática',
    badge: 'Manual Oficial para Familias',
    badgeColor: '#FF8C42',
    lastUpdated: 'Edición Escolar 2026-2027',
    readTime: '8 min de lectura · Descargable en PDF',
    iconName: 'BookOpen',
    summary: 'Aprende a transformar el momento de las matemáticas en casa: de peleas y bloqueos frustrantes a descubrimientos brillantes guiados por la curiosidad.',
    pdfDownloadUrl: '/docs/guia-padres-sokrakids.pdf',
    sections: [
      {
        id: 'trampa-respuesta',
        title: 'Capítulo 1: La Trampa de la Respuesta Rápida',
        paragraphs: [
          'Cuando un niño dice "Papá, no me sale la división", nuestro instinto inmediato como adultos suele ser tomar el lápiz y resolver el primer paso por él. Lo hacemos con amor para aliviar su sufrimiento.',
          'Sin embargo, la neurociencia del aprendizaje ha demostrado que cada vez que le damos la respuesta a un niño, privamos a su cerebro de la experiencia más valiosa: la sinapsis del andamiaje cognitivo.',
          'El método socrático invierte esta dinámica. En lugar de dar soluciones, hace la pregunta adecuada que ilumina el siguiente peldaño del razonamiento.'
        ],
        callout: {
          type: 'highlight',
          title: 'El Secreto de la Pregunta Socrática',
          text: 'No preguntes "¿Cuánto es 8x7?". Pregunta: "¿Recuerdas cuánto era 8x5? ¿Cuántos ochos más nos faltan para llegar a siete?". La mente del niño construye el puente.'
        }
      },
      {
        id: 'rutina-15-minutos',
        title: 'Capítulo 2: La Rutina Mágica de 15 Minutos Diarios',
        paragraphs: [
          'Las maratones de estudio de 2 horas el domingo por la tarde generan agotamiento y fobia a los números. SokraKids está diseñado en torno al concepto de micro-práctica deliberada:',
          'Quince minutos al día de conversación focalizada por voz tienen un impacto pedagógico 4 veces mayor gracias al principio de repetición espaciada.'
        ],
        bullets: [
          'Minutos 1 a 3: Calentamiento verbal con Sokra (activación de conceptos previos).',
          'Minutos 4 a 12: Desafío de razonamiento socrático adaptativo con pizarra reactiva.',
          'Minutos 13 a 15: Metacognición: el niño resume con sus propias palabras qué ha descubierto hoy.'
        ]
      },
      {
        id: 'radar-lagunas',
        title: 'Capítulo 3: Cómo Interpretar el Radar de Lagunas Conceptuales',
        paragraphs: [
          'Las matemáticas no son una colección de temas independientes, sino una pirámide conceptual. Si un niño tiene problemas con las fracciones en 5º de primaria, el 85% de las veces la causa no son las fracciones en sí, sino una inseguridad en las tablas de multiplicar o la noción de parte-todo.',
          'En el Panel de Padres de SokraKids verás tu Radar Conceptual dividido en 4 cuadrantes:'
        ],
        bullets: [
          'Nodos Consolidados (Verde): Conceptos que el niño domina y verbaliza con soltura y sin titubeos.',
          'Nodos en Andamiaje (Naranja): Conceptos en los que el niño necesita 1 o 2 pistas socráticas para llegar a la solución.',
          'Lagunas Raíz Ocultas (Rojo): Conexiones previas no afianzadas que bloquean temas avanzados. Sokra las detecta y las refuerza suavemente antes de continuar.',
          'Índice de Perseverancia: El valor más importante: no mide si acierta a la primera, sino cuántas veces prueba una estrategia alternativa antes de rendirse.'
        ]
      },
      {
        id: 'gestion-frustracion',
        title: 'Capítulo 4: Qué Hacer Cuando Tu Hijo se Frustra (Mentalidad de Crecimiento)',
        paragraphs: [
          'El bloqueo matemático genera una respuesta de amenaza en la amígdala cerebral. Si notas que tu hijo se tensa, respira hondo y aplica estas tres pautas de la investigadora Carol Dweck:'
        ],
        bullets: [
          'Añade la palabra mágica "TODAVÍA": En vez de aceptar "No se me dan bien las matemáticas", dile: "Aún no te salen estas ecuaciones, pero tu cerebro está fabricando nuevas conexiones neuronales ahora mismo".',
          'Elogia el esfuerzo y la estrategia, nunca la inteligencia innata: Sustituye el "¡Qué listo eres!" por un "¡Me encanta cómo probaste dibujándolo cuando no veías los números!".',
          'Fomenta el diálogo en voz alta: Escuchar su propio razonamiento le permite auto-corregirse sin sentir que un adulto lo está juzgando.'
        ]
      },
      {
        id: 'tiempos-ergonomia',
        title: 'Capítulo 5: Recomendaciones por Edades y Pantallas Saludables',
        paragraphs: [
          'SokraKids reduce la fatiga visual porque sustituye el tecleo y el scroll frenético por conversación natural por voz y una pizarra de alto contraste tiza/azul.',
          'Recomendamos las siguientes pautas ergonómicas según la edad de tus hijos:'
        ],
        bullets: [
          '6 a 8 años (1º a 3º Primaria): 10 a 15 minutos al día. Se recomienda tener papel y rotuladores cerca para garabatear mientras conversan con Sokra.',
          '9 a 11 años (4º a 6º Primaria): 15 a 20 minutos al día. Ideal como antesala a la realización de los deberes escolares.',
          '12 a 14 años (1º y 2º ESO): 20 a 25 minutos al día. Enfoque en álgebra temprana, proporcionalidad y problemas de la vida real.'
        ]
      },
      {
        id: 'decalogo-familia',
        title: 'Capítulo 6: El Decálogo de la Familia Socrática (Para Pegar en el Frigorífico)',
        paragraphs: [
          'Diez principios sencillos para recordar cada día en casa:'
        ],
        bullets: [
          '1. Equivocarse es el primer paso de aprender algo fascinante.',
          '2. Una buena pregunta vale más que diez respuestas memorizadas.',
          '3. Si un problema parece un gigante, córtalo en tres trozos pequeños.',
          '4. Pensar despacio es pensar como un verdadero matemático.',
          '5. No hay cerebros de letras ni cerebros de números: todo cerebro crece con práctica.',
          '6. Cuando no sepas por dónde empezar, dibújalo o invéntate un ejemplo fácil.',
          '7. Respeta los silencios: cuando tu hijo calla, su cerebro está procesando.',
          '8. Las matemáticas no son para competir contra otros, sino para entender el universo.',
          '9. Celebra la perseverancia por encima del acierto rápido.',
          '10. En esta casa no decimos "No puedo", decimos "¿Qué pista puedo buscar?".'
        ],
        callout: {
          type: 'success',
          title: '¡Descarga tu Guía Completa en PDF!',
          text: 'Pulsa el botón de arriba "Descargar Guía en PDF" para guardar el documento oficial maquetado en alta resolución, listo para imprimir o leer en tu tablet.'
        }
      }
    ]
  }
};
