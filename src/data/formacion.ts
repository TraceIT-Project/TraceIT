// Programa de formación en IA para pymes (contenido de los flyers).
// Cambia aquí los niveles, temarios y preguntas: la página /formacion/ se genera sola.

export type Level = {
  n: number;
  id: string;
  tag: string;
  title: string;
  short: string;
  intro: string;
  hours: number;
  sessions: string;
  learn: [string, string][];
  audience: string;
  requirements: string;
  outcomes: string[];
  includes: string[];
  program: { label: string; title: string; items: string[] }[];
  cases: [string, string][];
  needs: string[];
};

export const LEVELS: Level[] = [
  {
    n: 1,
    id: "nivel-1",
    tag: "Básico",
    title: "Primeros pasos con la IA",
    short: "Para toda la plantilla, sin experiencia previa. Qué es la IA y cómo utilizarla correctamente.",
    intro: "La base para que todo tu equipo use la IA con criterio y seguridad desde el primer día.",
    hours: 4,
    sessions: "2 sesiones de 2 horas",
    learn: [
      ["Qué es la IA generativa", "Qué puede hacer y qué no, explicado sin tecnicismos y con ejemplos de tu sector."],
      ["Las herramientas principales", "ChatGPT, Claude, Microsoft Copilot y Gemini: cómo empezar y en qué se diferencian."],
      ["Cómo formular peticiones", "Instrucciones claras (prompts), contexto y ejemplos para obtener respuestas útiles y precisas."],
      ["Tareas del día a día", "Redactar y corregir correos, resumir textos, traducir y preparar ideas en minutos."],
      ["Revisar sus respuestas", "Detectar errores e información inventada, y comprobar los datos antes de usarlos."],
      ["Uso seguro y responsable", "Qué datos no introducir nunca, RGPD y nociones del Reglamento Europeo de IA."],
    ],
    audience: "Toda la plantilla: administración, comercial, atención al cliente, operaciones y dirección. Ideal como primera formación común para toda la empresa.",
    requirements: "Ninguno. Basta con saber usar un ordenador y un navegador.",
    outcomes: ["Usar la IA con autonomía", "Escribir peticiones claras", "Detectar respuestas erróneas", "Evitar compartir datos sensibles"],
    includes: ["Guía rápida de bolsillo", "Plantillas de peticiones", "Certificado y registro de asistencia", "30 días de soporte"],
    program: [
      {
        label: "Sesión 1 · 2 horas",
        title: "Entender la IA y empezar a usarla",
        items: ["Qué es la IA generativa y cómo funciona un chat de IA", "Recorrido por ChatGPT, Claude, Copilot y Gemini", "Creación de la cuenta y primera conversación guiada", "Cómo formular peticiones: tarea, contexto y formato", "Práctica: redactar y mejorar un correo real"],
      },
      {
        label: "Sesión 2 · 2 horas",
        title: "Usar la IA de forma correcta y segura",
        items: ["Resumir documentos largos y traducir textos", "Preparar ideas, listas y borradores", "Errores e información inventada: cómo detectarlos", "Qué datos no introducir nunca y por qué", "El Reglamento Europeo de IA en el día a día", "Test final y entrega de la guía rápida"],
      },
    ],
    cases: [
      ["Administración", "Redactar un correo de reclamación de pago con tono cordial."],
      ["Comercial", "Preparar el primer mensaje a un cliente potencial."],
      ["RR. HH.", "Redactar una oferta de empleo clara e inclusiva."],
      ["Atención al cliente", "Responder a una queja de forma empática y concreta."],
      ["Operaciones", "Convertir notas sueltas en un procedimiento paso a paso."],
      ["Dirección", "Resumir un informe de 20 páginas en cinco puntos clave."],
    ],
    needs: ["Lista de participantes y su puesto", "Una cuenta por persona (la gratuita es suficiente)", "Ordenador con conexión, cámara y micrófono"],
  },
  {
    n: 2,
    id: "nivel-2",
    tag: "Intermedio",
    title: "La IA en tu puesto de trabajo",
    short: "Para quienes ya han probado la IA y quieren aplicarla a documentos, Excel, correo y Copilot.",
    intro: "Para incorporar la IA al trabajo diario, con tareas reales de cada puesto.",
    hours: 8,
    sessions: "4 sesiones de 2 horas",
    learn: [
      ["Peticiones bien estructuradas", "Rol, tarea, contexto y formato. Cómo afinar la respuesta hasta obtener lo que necesitas."],
      ["Trabajar con documentos", "Resumir, comparar y extraer datos de contratos, presupuestos y otros documentos en PDF o Word."],
      ["Excel y datos con IA", "Analizar tablas, crear fórmulas, detectar tendencias y generar gráficos."],
      ["Copilot en Microsoft 365", "Word, Excel, Outlook, PowerPoint y Teams. Alternativa: Gemini en Google Workspace."],
      ["Informes y presentaciones", "Convertir notas en informes, presentaciones o contenido para redes sociales."],
      ["Proyectos y plantillas propias", "Organizar el trabajo recurrente en proyectos y crear una biblioteca de peticiones por departamento."],
    ],
    audience: "Personas que ya han usado alguna IA y quieren aplicarla a su trabajo: administración, finanzas, RR.\u00A0HH., comercial, marketing y atención al cliente.",
    requirements: "Nivel 1 o uso ocasional de IA. Las funciones completas de Copilot requieren una licencia de Microsoft 365 Copilot.",
    outcomes: ["Ahorrar tiempo en sus tareas", "Usar la IA con sus documentos", "Usar Copilot en sus programas", "Reutilizar sus mejores peticiones"],
    includes: ["Ejercicios con tus documentos", "Biblioteca de peticiones por área", "Certificado y registro de asistencia", "30 días de soporte"],
    program: [
      {
        label: "Sesión 1 · 2 horas",
        title: "Peticiones eficaces",
        items: ["Estructura: rol, tarea, contexto y formato", "Dar ejemplos y pedir varias versiones", "Afinar y corregir la respuesta", "Crear plantillas reutilizables"],
      },
      {
        label: "Sesión 2 · 2 horas",
        title: "Documentos y Excel",
        items: ["Resumir y comparar PDF y contratos", "Pasar datos de facturas a una tabla", "Fórmulas, limpieza de datos y gráficos", "Comprobar las cifras antes de usarlas"],
      },
      {
        label: "Sesión 3 · 2 horas",
        title: "Copilot en Microsoft 365",
        items: ["Outlook: resumir hilos y redactar respuestas", "Word y PowerPoint: borradores y presentaciones", "Teams: resúmenes y tareas de las reuniones", "Alternativa: Gemini en Google Workspace"],
      },
      {
        label: "Sesión 4 · 2 horas",
        title: "La IA en cada puesto",
        items: ["Proyectos para el trabajo recurrente", "Biblioteca de peticiones del departamento", "Caso práctico con un proceso real", "Test final y plan personal de uso"],
      },
    ],
    cases: [
      ["Administración", "Pasar los datos de 30 facturas en PDF a una hoja de Excel."],
      ["Comercial", "Preparar una propuesta a partir de las notas de una reunión."],
      ["RR. HH.", "Preparar el plan de acogida de un nuevo empleado."],
      ["Marketing", "Preparar el calendario de publicaciones de un mes, con sus textos."],
      ["Atención al cliente", "Crear respuestas tipo a partir de las preguntas más frecuentes."],
      ["Dirección", "Analizar las ventas del trimestre en cinco diapositivas."],
    ],
    needs: ["Lista de participantes y su puesto", "Acceso a las herramientas y licencias", "Documentos de ejemplo sin datos sensibles"],
  },
  {
    n: 3,
    id: "nivel-3",
    tag: "Avanzado",
    title: "Asistentes y automatización",
    short: "Para usuarios clave que quieren crear asistentes y automatizar tareas sin programar.",
    intro: "Para crear asistentes propios y automatizar tareas repetitivas sin escribir código.",
    hours: 16,
    sessions: "8 sesiones de 2 horas",
    learn: [
      ["Asistentes personalizados", "GPTs, Proyectos de Claude y agentes de Copilot Studio con documentos de la empresa."],
      ["Automatizar sin programar", "Conectar correo, formularios, hojas de cálculo y CRM con Power Automate, Make o n8n."],
      ["Flujos de varios pasos", "De un correo entrante a una tarea, o de un formulario a un informe, sin trabajo manual."],
      ["Investigación en profundidad", "Usar los modos de investigación de la IA para estudios de mercado, competencia y proveedores."],
      ["Calidad y ahorro medibles", "Evaluar respuestas, fijar revisiones humanas y calcular el tiempo ahorrado."],
      ["Normas de uso en la empresa", "Política de uso de IA, herramientas autorizadas y responsabilidades de cada persona."],
    ],
    audience: "Usuarios clave y responsables de área que serán los referentes de IA en su departamento.",
    requirements: "Nivel 2 o uso diario de IA. No hace falta programar. Algunas herramientas requieren licencia de pago.",
    outcomes: ["Crear un asistente o un flujo", "Elegir qué procesos automatizar", "Apoyar a sus compañeros", "Proponer normas de uso de IA"],
    includes: ["Proyecto sobre un proceso real", "Plantilla de política de uso de IA", "Certificado y registro de asistencia", "30 días de soporte"],
    program: [
      {
        label: "Sesiones 1 y 2 · 4 horas",
        title: "Asistentes personalizados",
        items: ["Cuándo conviene crear un asistente", "GPTs, Proyectos de Claude y Copilot Studio", "Instrucciones, documentos y límites", "Práctica: asistente de preguntas internas"],
      },
      {
        label: "Sesiones 3 y 4 · 4 horas",
        title: "Automatización sin código",
        items: ["Disparadores, acciones y condiciones", "Power Automate, Make y n8n: cuál elegir", "Conectar correo, formularios, Excel y CRM", "Práctica: de un formulario a un informe automático"],
      },
      {
        label: "Sesiones 5 y 6 · 4 horas",
        title: "Flujos con IA e investigación",
        items: ["IA dentro de un flujo: clasificar, resumir y extraer", "Revisión humana en los pasos críticos", "Investigación de mercado y competencia", "Práctica: clasificar y responder correos"],
      },
      {
        label: "Sesiones 7 y 8 · 4 horas",
        title: "Proyecto final y normas de uso",
        items: ["Cada persona presenta su asistente o flujo", "Medir el tiempo ahorrado y la calidad", "Política de uso y herramientas autorizadas", "Plan para extenderlo al resto del equipo"],
      },
    ],
    cases: [
      ["Administración", "Registrar las facturas recibidas y avisar de los vencimientos."],
      ["Comercial", "Asistente que prepara ofertas con el catálogo y las tarifas."],
      ["RR. HH.", "Asistente que resuelve dudas sobre el convenio y las vacaciones."],
      ["Marketing", "Convertir un artículo en publicaciones para cada red social."],
      ["Atención al cliente", "Clasificar las consultas entrantes y proponer la respuesta."],
      ["Dirección", "Informe semanal automático con los indicadores clave."],
    ],
    needs: ["Lista de participantes y proceso que quiere mejorar cada persona", "Acceso a las herramientas y licencias", "Documentos de ejemplo sin datos sensibles"],
  },
  {
    n: 4,
    id: "nivel-4",
    tag: "Experto",
    title: "IA a medida para tu empresa",
    short: "Para perfiles técnicos: APIs, agentes e IA conectada a los datos de la empresa.",
    intro: "Para integrar de forma segura la IA en las aplicaciones, los datos y los sistemas de la empresa.",
    hours: 16,
    sessions: "8 sesiones de 2 horas",
    learn: [
      ["Cómo funcionan los modelos", "Tokens, contexto, costes y cómo elegir el más adecuado para cada caso."],
      ["APIs de IA", "Integrar OpenAI, Anthropic, Google o Azure OpenAI en aplicaciones y procesos propios."],
      ["IA con los datos de la empresa", "RAG: respuestas basadas en tus documentos, manuales y bases de datos, con cita de la fuente."],
      ["Agentes conectados", "Agentes que consultan y actúan sobre el ERP, el CRM o bases de datos mediante herramientas y MCP."],
      ["Seguridad y despliegue", "Datos en la UE, modelos locales, control de accesos y riesgos como la inyección de prompts."],
      ["Del piloto a producción", "Evaluación, costes, monitorización y obligaciones del Reglamento Europeo de IA."],
    ],
    audience: "Equipos de IT, desarrollo y datos, y responsables de proyectos de IA o de transformación digital.",
    requirements: "Saber programar (Python o JavaScript) y manejar bases de datos. Recomendable haber hecho el Nivel 3.",
    outcomes: ["Construir un prototipo funcional", "Decidir entre comprar y desarrollar", "Estimar costes y riesgos", "Planificar la implantación"],
    includes: ["Prototipo sobre un caso real", "Hoja de ruta de implantación", "Certificado y registro de asistencia", "30 días de soporte técnico"],
    program: [
      {
        label: "Sesiones 1 y 2 · 4 horas",
        title: "Modelos y APIs",
        items: ["Tokens, contexto y coste de los modelos", "Elegir el modelo por calidad, latencia y precio", "APIs de OpenAI, Anthropic, Google y Azure", "Salidas estructuradas y llamadas a funciones"],
      },
      {
        label: "Sesiones 3 y 4 · 4 horas",
        title: "IA con los datos de la empresa (RAG)",
        items: ["Preparar y fragmentar documentos", "Embeddings y bases de datos vectoriales", "Búsqueda híbrida y citas a la fuente", "Medir si las respuestas son correctas"],
      },
      {
        label: "Sesiones 5 y 6 · 4 horas",
        title: "Agentes e integraciones",
        items: ["Agentes que usan herramientas", "MCP para conectar ERP, CRM y bases de datos", "Flujos con aprobación humana", "Límites, reintentos y control de errores"],
      },
      {
        label: "Sesiones 7 y 8 · 4 horas",
        title: "Seguridad y puesta en producción",
        items: ["Datos en la UE, modelos locales y privacidad", "Inyección de prompts y otros riesgos", "Monitorización, costes y Reglamento de IA", "Presentación del prototipo final"],
      },
    ],
    cases: [
      ["Administración", "Lectura automática de facturas y alta en el ERP."],
      ["Comercial", "Asistente conectado al CRM que prepara cada visita."],
      ["RR. HH.", "Buscador interno de políticas y procedimientos, con citas."],
      ["Atención al cliente", "Chatbot web que responde con la documentación de producto."],
      ["Operaciones", "Agente que consulta el stock y los pedidos en la base de datos."],
      ["Dirección", "Consultar los datos de ventas con preguntas en lenguaje natural."],
    ],
    needs: ["Lista de participantes y su perfil técnico", "Entorno de desarrollo y claves de API", "Un caso real para el prototipo"],
  },
];

// Qué nivel necesita cada persona
export const PATHS: [string, string, string][] = [
  ["Toda la plantilla, dirección incluida", "Nivel 1", "Usar la IA con criterio y seguridad en el día a día"],
  ["Equipos de oficina y atención al cliente", "Nivel 1 → 2", "Ahorrar tiempo en las tareas de cada puesto"],
  ["Responsables de área y referentes de IA", "Nivel 2 → 3", "Crear asistentes y automatizar procesos"],
  ["IT, desarrollo y datos", "Nivel 3 → 4", "Integrar la IA en los sistemas de la empresa"],
];

// Cómo trabajamos
export const METHOD: [string, string, string][] = [
  ["scan-search", "Diagnóstico", "Reunión con dirección y cuestionario previo para situar a cada persona en su nivel."],
  ["monitor-smartphone", "Formación práctica", "Sesiones online en directo, con casos reales y documentos de tu negocio."],
  ["life-buoy", "Acompañamiento", "30 días de soporte para resolver las dudas que surjan al usar la IA en el día a día."],
];

// Un plan tipo para una empresa
export const PLAN: [string, string][] = [
  ["Diagnóstico", "Reunión con dirección y cuestionario previo."],
  ["Nivel 1", "Para toda la plantilla."],
  ["Nivel 2", "Por departamentos, con sus propios casos."],
  ["Niveles 3 y 4", "Para los referentes de cada área y el equipo técnico."],
];

export const ONLINE = ["Por videollamada (Teams, Meet o Zoom)", "Práctica en tu propio ordenador", "Test inicial y final para medir el avance"];

export const FAQS: [string, string][] = [
  ["¿Necesitamos licencias de pago?", "Para empezar, no: el Nivel 1 se hace con las versiones gratuitas. Las funciones completas de Copilot en Word, Excel o Teams requieren Microsoft 365 Copilot, y algunas herramientas de los niveles 3 y 4 son de pago."],
  ["¿Se adapta a nuestro sector?", "Sí. Tras el diagnóstico, preparamos los ejercicios con casos y documentos de tu empresa, sin datos sensibles."],
  ["¿Sirve para cumplir el Reglamento Europeo de IA?", "Ayuda a cumplir su artículo 4, que pide a las empresas que adopten medidas para promover la alfabetización en IA de su personal. El Reglamento no exige un certificado concreto, pero el nuestro y el registro de asistencia te sirven para demostrar la formación realizada."],
  ["¿Es seguro usar datos de la empresa?", "Con las versiones gratuitas, no lo recomendamos. En la formación explicamos qué planes de empresa no usan tus datos para entrenar y qué información no se debe introducir nunca."],
  ["¿Cuánto cuesta?", "Depende del nivel y del número de participantes. Tras una primera reunión gratuita, te enviamos una propuesta a medida."],
  ["¿Es todo online?", "Sí, 100\u00A0% online por videollamada, en directo y con práctica en el ordenador de cada participante. Así podemos formar a equipos de cualquier parte de España y Latinoamérica."],
];
