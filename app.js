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
  let currentPhase = 0;
  let timerId = null;

  function showPhase(index) {
    currentPhase = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle("hidden", i !== currentPhase);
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

  phaseCarousel.addEventListener("click", () => {
    showPhase(currentPhase + 1);
    startAuto();
  });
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

function getProjectVisual(p) {
  const badge = p.isVibe
    ? '<span class="px-2 py-0.5 rounded bg-amber text-navy font-mono text-[10px] font-bold">VIBE CODING</span>'
    : '<span class="px-2 py-0.5 rounded bg-emerald text-white font-mono text-[10px] font-bold">DEMO IA</span>';

  const scenes = {
    1: `
      <div class="w-full px-4 space-y-2">
        <div class="flex items-center justify-between text-[10px] font-mono text-slate-300">
          <span>LAB-APP v1.0 · 48h</span>
          <span class="text-emerald">● ONLINE</span>
        </div>
        <div class="bg-white/10 rounded p-2 space-y-1.5 font-mono text-[10px]">
          <div class="flex justify-between text-white"><span>M-014 · Ensayo Tracción</span><span class="text-emerald">OK</span></div>
          <div class="flex justify-between text-slate-300"><span>M-015 · Calibración</span><span class="text-amber animate-pulse">EN CURSO</span></div>
          <div class="w-full bg-white/10 h-1.5 rounded overflow-hidden"><div class="bg-amber h-full w-3/4 animate-pulse"></div></div>
        </div>
      </div>`,
    2: `
      <div class="relative w-full h-full flex items-center justify-center px-5">
        <div class="w-full bg-white/10 border border-white/15 rounded p-2.5 space-y-1.5 relative overflow-hidden">
          <div class="anim-scan absolute left-0 right-0 h-0.5 bg-emerald shadow-[0_0_8px_#188B66]"></div>
          <div class="flex justify-between font-mono text-[10px] text-amber"><span>RAG · ORDENANZAS</span><span>99% MATCH</span></div>
          <div class="h-1.5 bg-white/20 rounded w-5/6"></div>
          <div class="h-1.5 bg-white/15 rounded w-2/3"></div>
          <div class="flex gap-1.5 pt-1 font-mono text-[9px]">
            <span class="px-1.5 py-0.5 rounded bg-emerald/30 text-emerald border border-emerald/40">Art. 14</span>
            <span class="px-1.5 py-0.5 rounded bg-amber/20 text-amber border border-amber/40">Triaje OK</span>
          </div>
        </div>
      </div>`,
    3: `
      <svg viewBox="0 0 240 110" class="w-full h-full">
        <rect x="20" y="25" width="200" height="60" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)"/>
        <line x1="20" y1="55" x2="220" y2="55" stroke="#334155" stroke-width="1" class="anim-flow"/>
        <rect x="92" y="34" width="52" height="42" rx="3" fill="none" stroke="#E8A33D" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="118" cy="55" r="7" fill="#E8A33D" opacity="0.85"/>
        <circle cx="118" cy="55" r="14" fill="none" stroke="#E8A33D" stroke-width="1.5" class="anim-ring"/>
        <text x="94" y="29" fill="#E8A33D" font-size="8" font-family="JetBrains Mono">DEFECTO 97.4%</text>
      </svg>`,
    4: `
      <svg viewBox="0 0 240 110" class="w-full h-full">
        <rect x="30" y="22" width="180" height="66" rx="4" fill="rgba(255,255,255,0.05)" stroke="#334155"/>
        <rect x="44" y="54" width="18" height="24" rx="2" fill="#188B66" class="anim-eq" style="animation-delay:0s"/>
        <rect x="72" y="42" width="18" height="36" rx="2" fill="#188B66" class="anim-eq" style="animation-delay:0.2s"/>
        <rect x="100" y="48" width="18" height="30" rx="2" fill="#E8A33D" class="anim-eq" style="animation-delay:0.4s"/>
        <rect x="128" y="36" width="18" height="42" rx="2" fill="#188B66" class="anim-eq" style="animation-delay:0.1s"/>
        <rect x="156" y="50" width="18" height="28" rx="2" fill="#188B66" class="anim-eq" style="animation-delay:0.3s"/>
        <text x="152" y="33" fill="#E8A33D" font-size="9" font-family="JetBrains Mono">-18% kWh</text>
      </svg>`,
    5: `
      <div class="w-full px-5 space-y-2 font-mono text-[10px]">
        <div class="flex justify-between text-emerald"><span>RGPD · ANONIMIZACIÓN</span><span>0 PII</span></div>
        <div class="bg-white/10 rounded p-2.5 space-y-1.5 text-slate-200">
          <div>Paciente: <span class="bg-amber/80 text-amber/0 rounded px-1 animate-pulse">███████</span> · Edad: 64</div>
          <div>NHC: <span class="bg-amber/80 text-amber/0 rounded px-1">█████</span> · Hallazgo: <span class="text-emerald font-bold">Estable</span></div>
        </div>
      </div>`,
    6: `
      <svg viewBox="0 0 240 110" class="w-full h-full">
        <polyline points="20,82 55,70 90,74 125,48 160,52 195,28 220,22" fill="none" stroke="#E8A33D" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="195" cy="28" r="4" fill="#E8A33D"/>
        <circle cx="195" cy="28" r="10" fill="none" stroke="#E8A33D" stroke-width="1.5" class="anim-ring"/>
        <text x="22" y="26" fill="#CBD5E1" font-size="8" font-family="JetBrains Mono">MARGEN PYME · LIVE</text>
        <text x="155" y="92" fill="#188B66" font-size="9" font-family="JetBrains Mono">0€ LICENCIA</text>
      </svg>`,
    7: `
      <svg viewBox="0 0 240 110" class="w-full h-full overflow-hidden">
        <line x1="0" y1="30" x2="240" y2="30" stroke="#E8A33D" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
        <g class="anim-wave">
          <path d="M0,65 Q10,40 20,65 T40,65 T60,65 T80,65 T100,65 T120,65 T140,25 T160,65 T180,65 T200,65 T220,65 T240,65 T260,65 T280,65" fill="none" stroke="#188B66" stroke-width="2.2"/>
        </g>
        <text x="14" y="22" fill="#E8A33D" font-size="8" font-family="JetBrains Mono">UMBRAL VIBRACIÓN · +12d ALERTA</text>
      </svg>`,
    8: `
      <svg viewBox="0 0 240 110" class="w-full h-full">
        <path d="M25,55 L95,55 L145,30 L215,30 M95,55 L145,82 L215,82" fill="none" stroke="#188B66" stroke-width="2.5" class="anim-flow"/>
        <circle cx="25" cy="55" r="5" fill="#188B66"/>
        <circle cx="95" cy="55" r="5" fill="#188B66"/>
        <circle cx="145" cy="82" r="6" fill="#E8A33D"/>
        <circle cx="145" cy="82" r="14" fill="none" stroke="#E8A33D" stroke-width="1.5" class="anim-ring"/>
        <text x="158" y="85" fill="#E8A33D" font-size="8" font-family="JetBrains Mono">FUGA ACOTADA</text>
      </svg>`,
    9: `
      <div class="w-full px-5 space-y-1.5 font-mono text-[10px]">
        <div class="flex justify-between text-amber"><span>PLIEGO 180 PÁGS</span><span>15 MIN</span></div>
        <div class="bg-white/10 rounded p-2 space-y-1 text-slate-200">
          <div class="flex justify-between"><span>✓ Solvencia técnica</span><span class="text-emerald">OK</span></div>
          <div class="flex justify-between"><span>✓ Plazo presentación</span><span class="text-emerald">OK</span></div>
          <div class="flex justify-between"><span>✓ Criterios valoración</span><span class="text-amber animate-pulse">40/60</span></div>
        </div>
      </div>`,
    10: `
      <div class="w-full px-5 flex items-center justify-between gap-3">
        <div class="space-y-1.5 flex-1">
          <div class="font-mono text-[10px] text-amber">LECTURA FÁCIL · VOZ</div>
          <div class="h-2 bg-white/80 rounded w-full"></div>
          <div class="h-2 bg-emerald/70 rounded w-3/4 animate-pulse"></div>
        </div>
        <svg viewBox="0 0 60 44" class="w-14 h-10 shrink-0">
          <rect x="6" y="12" width="6" height="22" rx="2" fill="#E8A33D" class="anim-eq" style="animation-delay:0s"/>
          <rect x="18" y="6" width="6" height="28" rx="2" fill="#188B66" class="anim-eq" style="animation-delay:0.2s"/>
          <rect x="30" y="10" width="6" height="24" rx="2" fill="#E8A33D" class="anim-eq" style="animation-delay:0.4s"/>
          <rect x="42" y="14" width="6" height="20" rx="2" fill="#188B66" class="anim-eq" style="animation-delay:0.15s"/>
        </svg>
      </div>`,
    11: `
      <svg viewBox="0 0 240 110" class="w-full h-full">
        <rect x="55" y="16" width="130" height="78" rx="6" fill="rgba(255,255,255,0.06)" stroke="#334155"/>
        <circle cx="122" cy="54" r="22" fill="rgba(24,139,102,0.22)" stroke="#188B66" stroke-width="1.5"/>
        <circle cx="128" cy="50" r="9" fill="rgba(232,163,61,0.75)"/>
        <circle cx="128" cy="50" r="17" fill="none" stroke="#E8A33D" stroke-width="1.5" class="anim-ring"/>
        <text x="64" y="28" fill="#CBD5E1" font-size="8" font-family="JetBrains Mono">MAPA XAI · CRIBADO</text>
      </svg>`,
    12: `
      <div class="w-full px-5 space-y-2 font-mono text-[10px]">
        <div class="flex justify-between text-amber"><span>AI ACT · RIESGO</span><span>15 MIN</span></div>
        <div class="grid grid-cols-3 gap-1.5 text-center">
          <div class="py-1 rounded bg-emerald/30 text-emerald border border-emerald/40">MÍNIMO</div>
          <div class="py-1 rounded bg-amber/30 text-amber border border-amber animate-pulse">LIMITADO</div>
          <div class="py-1 rounded bg-white/10 text-slate-400">ALTO</div>
        </div>
      </div>`
  };

  return `
    <div class="relative h-36 bg-navy rounded-md overflow-hidden border border-navy flex items-center justify-center mb-4">
      <div class="absolute top-2.5 left-2.5 z-10">${badge}</div>
      ${scenes[p.id] || ""}
    </div>
  `;
}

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
    <article class="project-card bg-stone border border-stoneBorder border-t-[3px] ${p.isVibe ? "border-t-amber" : "border-t-emerald"} rounded-lg p-5 flex flex-col justify-between hover:-translate-y-1 hover:shadow-md hover:border-navy/40 transition-all duration-200 cursor-pointer" onclick="openProject(${p.id})">
      <div>
        ${getProjectVisual(p)}
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="font-mono text-[11px] font-semibold ${p.isVibe ? "text-amberDark" : "text-emerald"}">${p.code}</span>
        </div>
        <h3 class="font-display font-bold text-base text-navy leading-snug">${p.title}</h3>
        <p class="text-sm text-muted mt-2 leading-relaxed">${p.summary}</p>
      </div>
      <div class="mt-4 pt-3.5 border-t border-stoneBorder">
        <div class="font-mono text-xs text-navy bg-cream border border-stoneBorder rounded px-2.5 py-1.5 mb-3">${p.metric}</div>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>${p.area}</span>
          <span class="font-semibold text-emerald">Ver ficha &rarr;</span>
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
  const modalVisual = document.getElementById("modalVisual");
  if (modalVisual) modalVisual.innerHTML = getProjectVisual(p).replace("mb-4", "");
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
