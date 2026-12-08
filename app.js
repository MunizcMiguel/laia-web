// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// 3-phase dynamic carousel on index.html
const phaseCarousel = document.getElementById("phaseCarousel");
if (phaseCarousel) {
  const slides = phaseCarousel.querySelectorAll(".phase-slide");
  const dots = phaseCarousel.querySelectorAll(".phase-dot");
  const prevBtn = document.getElementById("phasePrev");
  const nextBtn = document.getElementById("phaseNext");
  let currentPhase = 0;
  let timerId = null;

  function showPhase(index) {
    currentPhase = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle("hidden", i !== currentPhase);
    });
    dots.forEach((d, i) => {
      d.className =
        i === currentPhase
          ? "phase-dot px-2.5 py-1 rounded font-mono text-xs font-semibold bg-navy text-white transition-colors"
          : "phase-dot px-2.5 py-1 rounded font-mono text-xs font-semibold bg-stone text-muted hover:text-navy transition-colors";
    });
  }

  function startAuto() {
    stopAuto();
    timerId = setInterval(() => showPhase(currentPhase + 1), 4000);
  }

  function stopAuto() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  dots.forEach((d) => {
    d.addEventListener("click", () => {
      showPhase(Number(d.dataset.phase));
      startAuto();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showPhase(currentPhase - 1);
      startAuto();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showPhase(currentPhase + 1);
      startAuto();
    });
  }

  phaseCarousel.addEventListener("mouseenter", stopAuto);
  phaseCarousel.addEventListener("mouseleave", startAuto);
  showPhase(0);
  startAuto();
}

// Role tabs on index.html
window.switchRole = function (role) {
  const tabEmp = document.getElementById("tab-empresas");
  const tabPdi = document.getElementById("tab-pdi");
  const panelEmp = document.getElementById("panel-empresas");
  const panelPdi = document.getElementById("panel-pdi");
  if (!tabEmp || !tabPdi || !panelEmp || !panelPdi) return;

  if (role === "empresas") {
    tabEmp.className = "px-4 py-2 text-xs sm:text-sm font-semibold rounded bg-navy text-white transition-all";
    tabPdi.className = "px-4 py-2 text-xs sm:text-sm font-semibold rounded text-muted hover:text-navy transition-all";
    panelEmp.classList.remove("hidden");
    panelPdi.classList.add("hidden");
  } else {
    tabPdi.className = "px-4 py-2 text-xs sm:text-sm font-semibold rounded bg-navy text-white transition-all";
    tabEmp.className = "px-4 py-2 text-xs sm:text-sm font-semibold rounded text-muted hover:text-navy transition-all";
    panelPdi.classList.remove("hidden");
    panelEmp.classList.add("hidden");
  }
};

// Projects data
const PROJECTS = [
  {
    id: 1,
    category: "vibe",
    code: "01 / VIBE CODING",
    tag: "Vibe Coding · Software Abierto",
    isVibe: true,
    title: "App de control de ensayos de laboratorio creada en 48 h",
    summary: "Aplicación web interna desarrollada sin equipo de software dedicado para registrar muestras, lotes y alertas de calibración.",
    problem: "Un laboratorio de ensayos gestionaba sus registros en hojas de cálculo dispersas con errores de transcripción frecuentes.",
    solution: "Sesión intensiva de vibe coding asistido por IA para generar una app web ligera con validación automática, trazabilidad y exportación CSV/PDF.",
    metric: "48h prototipo · -65% tiempo registro",
    stack: "Vibe Coding (LLM + HTML/JS) · Base de datos local · Licencia abierta",
    area: "Línea 04 · Democratización"
  },
  {
    id: 2,
    category: "tramites",
    code: "02 / PROCEDIMIENTOS",
    tag: "Simplificación de Trámites",
    isVibe: false,
    title: "Asistente de triaje documental para concejos asturianos",
    summary: "Clasificación automática de instancias ciudadanas y generación de borradores de respuesta basados en ordenanzas municipales.",
    problem: "Ayuntamientos con plantillas reducidas dedican horas semanales a localizar normativa local y clasificar solicitudes heterogéneas.",
    solution: "Sistema RAG sobre ordenanzas y procedimientos del concejo con citas verificables a cada artículo y control humano obligatorio.",
    metric: "4x más rápido · 100% trazabilidad",
    stack: "RAG + OCR + LLM local/RGPD · Control humano en bucle",
    area: "Línea 01 · Procedimientos"
  },
  {
    id: 3,
    category: "auto",
    code: "03 / INDUSTRIA",
    tag: "Automatización Industrial",
    isVibe: false,
    title: "Inspección visual automatizada de defectos superficiales",
    summary: "Detección en tiempo real de microfisuras, rebabas y anomalías de acabado mediante visión artificial en planta.",
    problem: "La inspección visual manual presentaba fatiga del operario y variabilidad en turnos de alta cadencia.",
    solution: "Modelo de visión por computador entrenado con pocas muestras y desplegado en cámara industrial en borde (edge).",
    metric: ">97% detección · -28% mermas",
    stack: "Visión Artificial · Edge Computing · Python / ONNX",
    area: "Línea 02 · Automatización"
  },
  {
    id: 4,
    category: "gemelos",
    code: "04 / SIMULACIÓN",
    tag: "Gemelos Digitales",
    isVibe: false,
    title: "Gemelo digital térmico y energético para edificios y campus",
    summary: "Simulación predictiva de consumo eléctrico y climatización integrada con sensórica IoT para optimizar horarios y consignas.",
    problem: "Edificios terciarios y docentes con sobrecostes energéticos por climatización fija sin considerar ocupación ni previsión meteorológica.",
    solution: "Gemelo digital acoplado a datos históricos y sensores IoT que recomienda consignas óptimas por zona y franja horaria.",
    metric: "-18% consumo · ROI < 1 año",
    stack: "Gemelo Digital · Series Temporales · IoT / MQTT",
    area: "Línea 03 · Gemelos Digitales"
  },
  {
    id: 5,
    category: "salud",
    code: "05 / BIOMEDICINA",
    tag: "Salud y Biomedicina",
    isVibe: false,
    title: "Estructuración y resumen de informes clínicos anonimizados",
    summary: "Extracción automática de variables clave y líneas temporales clínicas con anonimización verificada previa al procesado.",
    problem: "Gran volumen de texto libre en informes clínicos dificulta la revisión rápida y la explotación estadística para investigación.",
    solution: "Pipeline NLP en entorno controlado con anonimización previa (RGPD/LOPDGDD) y validación bajo protocolo ético.",
    metric: "-70% revisión · 0 datos expuestos",
    stack: "NLP Clínico · Anonimización verificada · Cumplimiento RGPD",
    area: "Línea 05 · Salud y Biomedicina"
  },
  {
    id: 6,
    category: "vibe",
    code: "06 / VIBE CODING",
    tag: "Vibe Coding · Pyme",
    isVibe: true,
    title: "Generador de cuadros de mando y presupuestos para pymes",
    summary: "Herramienta construida con técnicas de vibe coding para que personal no programador genere informes de costes y márgenes.",
    problem: "Pymes industriales y de servicios dependen de consultoras externas para cualquier ajuste en sus informes de gestión.",
    solution: "Plantilla abierta y guía de prompts para que referentes internos creen y adapten paneles interactivos con sus propios Excel/ERP.",
    metric: "Autonomía en 1 taller · 0€ licencia",
    stack: "Vibe Coding · HTML/JS autocontenido · Guía de implantación abierta",
    area: "Línea 04 · Democratización"
  },
  {
    id: 7,
    category: "auto",
    code: "07 / INDUSTRIA",
    tag: "Automatización · Mantenimiento",
    isVibe: false,
    title: "Mantenimiento predictivo de maquinaria rotativa por vibración",
    summary: "Detección temprana de desgaste de rodamientos y desalineaciones antes de que provoquen paradas no planificadas.",
    problem: "Paradas imprevistas en planta con alto coste de reparación y pérdida de producción.",
    solution: "Análisis espectral y detección de anomalías sobre acelerómetros de bajo coste conectados a panel de alertas.",
    metric: "10–15d anticipación · -40% paradas",
    stack: "Señal y Vibración · Detección de anomalías · Dashboard tiempo real",
    area: "Línea 02 · Automatización"
  },
  {
    id: 8,
    category: "gemelos",
    code: "08 / TERRITORIO",
    tag: "Gemelos Digitales · Agua",
    isVibe: false,
    title: "Gemelo hidráulico para detección de fugas en redes rurales",
    summary: "Modelado de presiones y caudales nocturnos para localizar sectores con pérdidas hídricas en concejos.",
    problem: "Redes de abastecimiento extensas con pérdidas significativas difíciles de acotar sin excavaciones exploratorias.",
    solution: "Modelo hidráulico calibrado con caudalímetros y análisis de patrones nocturnos para priorizar inspecciones.",
    metric: "3x precisión · Ahorro hídrico",
    stack: "Simulación hidráulica · Machine Learning · SIG / Territorio",
    area: "Línea 03 · Gemelos Digitales"
  },
  {
    id: 9,
    category: "tramites",
    code: "09 / PROCEDIMIENTOS",
    tag: "Simplificación de Trámites",
    isVibe: false,
    title: "Extractor inteligente de requisitos en pliegos y licitaciones",
    summary: "Lectura estructurada de pliegos administrativos y técnicos para identificar solvencia, plazos, criterios y riesgos en minutos.",
    problem: "Las pymes tecnológicas descartan licitaciones por el tiempo necesario para leer cientos de páginas de pliegos.",
    solution: "Agente documental que extrae checklist de requisitos obligatorios, fechas límite y pesos de valoración en tabla exportable.",
    metric: "De 4h a 15min por licitación",
    stack: "Agentes Documentales · Extracción estructurada · Exportación DOCX/CSV",
    area: "Línea 01 · Procedimientos"
  },
  {
    id: 10,
    category: "vibe",
    code: "10 / ACCESIBILIDAD",
    tag: "Vibe Coding · Social",
    isVibe: true,
    title: "Adaptador a lectura fácil y asistente vocal para entidades sociales",
    summary: "Aplicación accesible co-diseñada mediante vibe coding para transformar documentos complejos en textos claros con lectura en voz alta.",
    problem: "Personas mayores o con dificultades cognitivas encuentran barreras para comprender notificaciones y formularios públicos.",
    solution: "Interfaz minimalista de alto contraste creada en sesión intensiva con entidades sociales asturianas.",
    metric: "Validada con usuarios · Replicable",
    stack: "Vibe Coding · Síntesis de voz · Accesibilidad WCAG",
    area: "Línea 04 y 05 · Social y Salud"
  },
  {
    id: 11,
    category: "salud",
    code: "11 / BIOMEDICINA",
    tag: "Salud y Biomedicina",
    isVibe: false,
    title: "Apoyo al cribado y segmentación en imagen y señal biomédica",
    summary: "Herramientas de soporte al diagnóstico con mapas de explicabilidad visual (XAI) para validación por personal clínico.",
    problem: "Alta carga asistencial en la revisión de estudios repetitivos donde un segundo lector automatizado reduce errores.",
    solution: "Redes neuronales explicables que resaltan regiones de interés sin sustituir el criterio médico.",
    metric: "Menor tiempo de cribado · XAI",
    stack: "Deep Learning · XAI (Explicabilidad) · Validación clínica",
    area: "Línea 05 · Salud y Biomedicina"
  },
  {
    id: 12,
    category: "tramites",
    code: "12 / AI ACT",
    tag: "IA Responsable · AI Act",
    isVibe: true,
    title: "Autoevaluador de cumplimiento RGPD y Reglamento Europeo de IA",
    summary: "Herramienta interactiva abierta desarrollada con vibe coding para clasificar el nivel de riesgo de un sistema de IA según el AI Act.",
    problem: "Pymes y grupos desconocen qué obligaciones documentales exige el Reglamento (UE) 2024/1689 antes de desplegar un piloto.",
    solution: "Cuestionario guiado que clasifica el caso de uso y genera una lista de verificación reutilizable de privacidad, sesgos y transparencia.",
    metric: "Evaluación en 15min · Protocolo LAIA",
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
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p) => `
    <article class="bg-stone border border-stoneBorder border-t-[3px] ${p.isVibe ? "border-t-amber" : "border-t-emerald"} rounded-lg p-6 flex flex-col justify-between hover:border-navy/40 transition-colors">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="font-mono text-[11px] font-semibold ${p.isVibe ? "text-amberDark" : "text-emerald"}">${p.code}</span>
          <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-cream border border-stoneBorder text-muted">${p.isVibe ? "Vibe Coding" : "IA Aplicada"}</span>
        </div>
        <h3 class="font-display font-bold text-base text-navy leading-snug">${p.title}</h3>
        <p class="text-sm text-muted mt-2 leading-relaxed">${p.summary}</p>
      </div>
      <div class="mt-5 pt-4 border-t border-stoneBorder">
        <div class="font-mono text-xs text-navy bg-cream border border-stoneBorder rounded px-2.5 py-1.5 mb-3">${p.metric}</div>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>${p.area}</span>
          <button onclick="openProject(${p.id})" class="font-semibold text-emerald hover:underline">Ver ficha &rarr;</button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

window.openProject = function (id) {
  if (!modal) return;
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("modalTag").textContent = p.code + " · " + p.tag;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalProblem").innerHTML = "<strong class='text-navy'>1 · Problema:</strong> " + p.problem;
  document.getElementById("modalSolution").innerHTML = "<strong class='text-navy'>2 · Solución:</strong> " + p.solution;
  document.getElementById("modalMetric").innerHTML = "<strong class='text-navy'>3 · Resultado medido:</strong> " + p.metric;
  document.getElementById("modalStack").innerHTML = "<strong class='text-navy'>Stack / Enfoque:</strong> " + p.stack + " · <em>" + p.area + "</em>";
  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

if (modalClose && modal) {
  modalClose.addEventListener("click", () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
  });
}

if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.className = "filter-btn px-3.5 py-1.5 text-xs font-semibold rounded border border-stoneBorder bg-stone text-muted hover:text-navy transition-colors";
    });
    btn.className = "filter-btn px-3.5 py-1.5 text-xs font-semibold rounded border border-navy bg-navy text-white transition-colors";
    renderProjects(btn.dataset.filter);
  });
  renderProjects();
}

// Forms
const formEmpresa = document.getElementById("formEmpresa");
if (formEmpresa) {
  formEmpresa.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("empNombre").value.trim();
    const linea = document.getElementById("empLinea").value;
    const toast = document.getElementById("toastEmpresa");
    toast.classList.remove("hidden");
    toast.innerHTML = `<strong>Solicitud preparada para ${nombre}</strong> (${linea}). Se registrará en el Registro Único de Demandas en menos de 24 h.`;
  });
}

const formPDI = document.getElementById("formPDI");
if (formPDI) {
  formPDI.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("pdiNombre").value.trim();
    const rol = document.getElementById("pdiRol").value;
    const toast = document.getElementById("toastPDI");
    toast.classList.remove("hidden");
    toast.innerHTML = `<strong>Adhesión registrada para ${nombre}</strong> (${rol}). Se remitirá ficha de capacidades y estatutos para su alta.`;
  });
}
