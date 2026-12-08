const PROJECTS = [
  {
    id: 1,
    category: "vibe",
    tag: "Vibe Coding · Software Abierto",
    isVibe: true,
    title: "App de control de ensayos de laboratorio creada en 48 h mediante Vibe Coding",
    summary: "Aplicación web interna desarrollada sin equipo de software dedicado para registrar muestras, lotes y alertas de calibración.",
    problem: "Un laboratorio de ensayos gestionaba sus registros en hojas de cálculo dispersas con errores de transcripción frecuentes.",
    solution: "Sesión intensiva de vibe coding asistido por IA para generar una app web ligera con validación automática, trazabilidad y exportación CSV/PDF.",
    metric: "Prototipo operativo en 48 h · -65 % tiempo de registro diario",
    stack: "Vibe Coding (LLM + HTML/JS) · Base de datos local · Licencia abierta",
    area: "Línea 04 · Democratización"
  },
  {
    id: 2,
    category: "tramites",
    tag: "Simplificación de Trámites",
    isVibe: false,
    title: "Asistente de triaje documental y respuesta para concejos asturianos",
    summary: "Clasificación automática de instancias ciudadanas y generación de borradores de respuesta basados en ordenanzas municipales.",
    problem: "Ayuntamientos con plantillas reducidas dedican horas semanales a localizar normativa local y clasificar solicitudes heterogéneas.",
    solution: "Sistema RAG sobre ordenanzas y procedimientos del concejo con citas verificables a cada artículo y control humano obligatorio.",
    metric: "Triaje 4x más rápido · 100 % trazabilidad documental",
    stack: "RAG + OCR + LLM local/RGPD · Control humano en bucle",
    area: "Línea 01 · Procedimientos"
  },
  {
    id: 3,
    category: "auto",
    tag: "Automatización Industrial",
    isVibe: false,
    title: "Inspección visual automatizada de defectos superficiales en línea",
    summary: "Detección en tiempo real de microfisuras, rebabas y anomalías de acabado mediante visión artificial en planta.",
    problem: "La inspección visual manual presentaba fatiga del operario y variabilidad en turnos de alta cadencia.",
    solution: "Modelo de visión por computador entrenado con pocas muestras y desplegado en cámara industrial en borde (edge).",
    metric: "Detección > 97 % · Reducción de mermas del 28 %",
    stack: "Visión Artificial · Edge Computing · Python / ONNX",
    area: "Línea 02 · Automatización"
  },
  {
    id: 4,
    category: "gemelos",
    tag: "Gemelos Digitales",
    isVibe: false,
    title: "Gemelo digital térmico y energético para edificios públicos y campus",
    summary: "Simulación predictiva de consumo eléctrico y climatización integrada con sensórica IoT para optimizar horarios y consignas.",
    problem: "Edificios terciarios y docentes con sobrecostes energéticos por climatización fija sin considerar ocupación ni previsión meteorológica.",
    solution: "Gemelo digital acoplado a datos históricos y sensores IoT que recomienda consignas óptimas por zona y franja horaria.",
    metric: "-18 % consumo energético estimado · Amortización < 1 año",
    stack: "Gemelo Digital · Series Temporales · IoT / MQTT",
    area: "Línea 03 · Gemelos Digitales"
  },
  {
    id: 5,
    category: "salud",
    tag: "Salud y Biomedicina",
    isVibe: false,
    title: "Estructuración y resumen de informes clínicos anonimizados",
    summary: "Extracción automática de variables clave y líneas temporales clínicas con anonimización verificada previa al procesado.",
    problem: "Gran volumen de texto libre en informes clínicos dificulta la revisión rápida y la explotación estadística para investigación.",
    solution: "Pipeline NLP en entorno controlado con anonimización previa (RGPD/LOPDGDD) y validación bajo protocolo ético.",
    metric: "-70 % tiempo de revisión documental · 0 datos identificativos expuestos",
    stack: "NLP Clínico · Anonimización verificada · Cumplimiento RGPD",
    area: "Línea 05 · Salud y Biomedicina"
  },
  {
    id: 6,
    category: "vibe",
    tag: "Vibe Coding · Pyme",
    isVibe: true,
    title: "Generador de cuadros de mando y presupuestos rápidos para pymes",
    summary: "Herramienta construida con técnicas de vibe coding para que personal no programador genere informes de costes y márgenes.",
    problem: "Pymes industriales y de servicios dependen de consultoras externas para cualquier ajuste en sus informes de gestión.",
    solution: "Plantilla abierta y guía de prompts para que referentes internos creen y adapten paneles interactivos con sus propios Excel/ERP.",
    metric: "Autonomía interna en 1 taller · Coste de licencia 0 €",
    stack: "Vibe Coding · HTML/JS autocontenido · Guía de implantación abierta",
    area: "Línea 04 · Democratización"
  },
  {
    id: 7,
    category: "auto",
    tag: "Automatización · Mantenimiento",
    isVibe: false,
    title: "Mantenimiento predictivo de maquinaria rotativa mediante vibración",
    summary: "Detección temprana de desgaste de rodamientos y desalineaciones antes de que provoquen paradas no planificadas.",
    problem: "Paradas imprevistas en planta con alto coste de reparación y pérdida de producción.",
    solution: "Análisis espectral y detección de anomalías sobre acelerómetros de bajo coste conectados a panel de alertas.",
    metric: "Anticipación de fallos de 10–15 días · -40 % paradas no programadas",
    stack: "Señal y Vibración · Detección de anomalías · Dashboard tiempo real",
    area: "Línea 02 · Automatización"
  },
  {
    id: 8,
    category: "gemelos",
    tag: "Gemelos Digitales · Territorio",
    isVibe: false,
    title: "Gemelo hidráulico para detección de fugas en redes rurales de agua",
    summary: "Modelado de presiones y caudales nocturnos para localizar sectores con pérdidas hídricas en concejos.",
    problem: "Redes de abastecimiento extensas con pérdidas significativas difíciles de acotar sin excavaciones exploratorias.",
    solution: "Modelo hidráulico calibrado con caudalímetros y análisis de patrones nocturnos para priorizar inspecciones.",
    metric: "Localización de fugas 3x más precisa · Ahorro hídrico medido",
    stack: "Simulación hidráulica · Machine Learning · SIG / Territorio",
    area: "Línea 03 · Gemelos Digitales"
  },
  {
    id: 9,
    category: "tramites",
    tag: "Simplificación de Trámites",
    isVibe: false,
    title: "Extractor inteligente de requisitos en pliegos y licitaciones públicas",
    summary: "Lectura estructurada de pliegos administrativos y técnicos para identificar solvencia, plazos, criterios y riesgos en minutos.",
    problem: "Las pymes tecnológicas descartan licitaciones por el tiempo necesario para leer cientos de páginas de pliegos.",
    solution: "Agente documental que extrae checklist de requisitos obligatorios, fechas límite y pesos de valoración en tabla exportable.",
    metric: "De 4 horas a 15 minutos por licitación analizada",
    stack: "Agentes Documentales · Extracción estructurada · Exportación DOCX/CSV",
    area: "Línea 01 · Procedimientos"
  },
  {
    id: 10,
    category: "vibe",
    tag: "Vibe Coding · Accesibilidad",
    isVibe: true,
    title: "Adaptador a lectura fácil y asistente vocal para entidades sociales",
    summary: "Aplicación accesible co-diseñada mediante vibe coding para transformar documentos complejos en textos claros con lectura en voz alta.",
    problem: "Personas mayores o con dificultades cognitivas encuentran barreras para comprender notificaciones y formularios públicos.",
    solution: "Interfaz minimalista de alto contraste creada en sesión intensiva con entidades sociales asturianas.",
    metric: "Validada con usuarios reales · Replicable por cualquier asociación",
    stack: "Vibe Coding · Síntesis de voz · Accesibilidad WCAG",
    area: "Línea 04 y 05 · Social y Salud"
  },
  {
    id: 11,
    category: "salud",
    tag: "Salud y Biomedicina",
    isVibe: false,
    title: "Apoyo al cribado y segmentación en imagen médica y señal biomédica",
    summary: "Herramientas de soporte al diagnóstico con mapas de explicabilidad visual (XAI) para validación por personal clínico.",
    problem: "Alta carga asistencial en la revisión de estudios repetitivos donde un segundo lector automatizado reduce errores.",
    solution: "Redes neuronales explicables que resaltan regiones de interés sin sustituir el criterio médico.",
    metric: "Reducción del tiempo de cribado · Explicabilidad visual integrada",
    stack: "Deep Learning · XAI (Explicabilidad) · Validación clínica",
    area: "Línea 05 · Salud y Biomedicina"
  },
  {
    id: 12,
    category: "tramites",
    tag: "IA Responsable · AI Act",
    isVibe: true,
    title: "Autoevaluador rápido de cumplimiento RGPD y Reglamento Europeo de IA",
    summary: "Herramienta interactiva abierta desarrollada con vibe coding para clasificar el nivel de riesgo de un sistema de IA según el AI Act.",
    problem: "Pymes y grupos desconocen qué obligaciones documentales exige el Reglamento (UE) 2024/1689 antes de desplegar un piloto.",
    solution: "Cuestionario guiado que clasifica el caso de uso y genera una lista de verificación reutilizable de privacidad, sesgos y transparencia.",
    metric: "Evaluación inicial en 15 min · Protocolo reutilizable en todos los proyectos LAIA",
    stack: "Vibe Coding · Reglamento (UE) 2024/1689 · RGPD / LOPDGDD",
    area: "Eje Transversal · IA Responsable"
  }
];

const grid = document.getElementById("projectsGrid");
const filterBar = document.getElementById("filterBar");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

function renderProjects(filter = "all") {
  if (!grid) return;
  const list = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => `
    <article class="project-card ${p.isVibe ? "is-vibe" : ""}">
      <div>
        <div class="project-tag">${p.tag}</div>
        <h4>${p.title}</h4>
        <p>${p.summary}</p>
      </div>
      <div>
        <div class="project-metric">${p.metric}</div>
        <div class="project-footer">
          <span>${p.area}</span>
          <button class="link-btn" onclick="openProject(${p.id})">Ver ficha &rarr;</button>
        </div>
      </div>
    </article>
  `).join("");
}

window.openProject = function(id) {
  if (!modal) return;
  const p = PROJECTS.find(item => item.id === id);
  if (!p) return;
  document.getElementById("modalTag").textContent = p.tag;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalProblem").innerHTML = "<strong>1 · Problema:</strong> " + p.problem;
  document.getElementById("modalSolution").innerHTML = "<strong>2 · Solución:</strong> " + p.solution;
  document.getElementById("modalMetric").innerHTML = "<strong>3 · Resultado medido:</strong> " + p.metric;
  document.getElementById("modalStack").innerHTML = "<strong>Enfoque / Stack:</strong> " + p.stack + " · <em>" + p.area + "</em>";
  modal.classList.add("open");
};

if (modalClose && modal) {
  modalClose.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.remove("open");
  });
}

if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
  renderProjects();
}

const formEmpresa = document.getElementById("formEmpresa");
if (formEmpresa) {
  formEmpresa.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("empNombre").value.trim();
    const linea = document.getElementById("empLinea").value;
    const toast = document.getElementById("toastEmpresa");
    toast.style.display = "block";
    toast.innerHTML = `<strong>Solicitud preparada para ${nombre}</strong> (${linea}). Se registrará en el Registro Único de Demandas de la Clínica de IA en menos de 24 h.`;
  });
}

const formPDI = document.getElementById("formPDI");
if (formPDI) {
  formPDI.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("pdiNombre").value.trim();
    const rol = document.getElementById("pdiRol").value;
    const toast = document.getElementById("toastPDI");
    toast.style.display = "block";
    toast.innerHTML = `<strong>Adhesión registrada para ${nombre}</strong> (${rol}). Se remitirá ficha de capacidades y estatutos para su alta en la Junta Directiva.`;
  });
}
