const podcastEpisodes = [
  { id: "neuro-01", program: "NEURONAUTAS", guest: "Dra. Laura Medina", title: "La ciencia de aprender mejor", description: "Memoria, atención y hábitos que ayudan a convertir el estudio en aprendizaje duradero.", date: "20 JUN 2025", duration: "32:18", type: "Podcast" },
  { id: "neuro-02", program: "NEURONAUTAS", guest: "Dr. Emilio Paredes", title: "¿Cómo aprende nuestro cerebro?", description: "Una charla sobre curiosidad, conexiones neuronales y las pausas que también forman parte del aprendizaje.", date: "13 JUN 2025", duration: "28:42", type: "Podcast" },
  { id: "neuro-03", program: "NEURONAUTAS", guest: "Mtra. Rebeca Luna", title: "Concentración en un mundo lleno de notificaciones", description: "Estrategias sencillas para recuperar la atención y hacer espacio para el pensamiento profundo.", date: "06 JUN 2025", duration: "35:10", type: "Podcast" },
  { id: "neuro-04", program: "NEURONAUTAS", guest: "Dra. Laura Medina", title: "Dormir también es estudiar", description: "Qué sucede con la memoria mientras descansamos y cómo crear rutinas de sueño más amables.", date: "30 MAY 2025", duration: "30:05", type: "Podcast" },
  { id: "can-01", program: "CANACINTRA", guest: "Ing. Paula Jiménez", title: "Talento joven y futuro industrial", description: "Tres miradas sobre innovación, empleabilidad y las habilidades que están transformando la industria.", date: "12 JUN 2025", duration: "41:05", type: "Conversación" },
  { id: "can-02", program: "CANACINTRA", guest: "Lic. Arturo Reyes", title: "Emprender desde lo local", description: "Empresas poblanas comparten cómo convertir necesidades de su comunidad en proyectos sostenibles.", date: "05 JUN 2025", duration: "37:24", type: "Conversación" },
  { id: "can-03", program: "CANACINTRA", guest: "Mtra. Elena Ortiz", title: "Liderazgo que abre oportunidades", description: "Una conversación sobre equipos diversos, mentoría y nuevas rutas de crecimiento profesional.", date: "29 MAY 2025", duration: "34:48", type: "Conversación" },
  { id: "can-04", program: "CANACINTRA", guest: "Ing. Mauricio Vela", title: "La fábrica inteligente, explicada sin tecnicismos", description: "Automatización, análisis de datos y el papel de las personas en las industrias del futuro.", date: "22 MAY 2025", duration: "39:16", type: "Conversación" },
  { id: "sint-01", program: "SINTONÍA UVP", guest: "Comunidad UVP", title: "Música que acompaña el camino", description: "Estudiantes comparten las canciones que se volvieron parte de su vida universitaria.", date: "18 JUN 2025", duration: "24:32", type: "Video" },
  { id: "sint-02", program: "SINTONÍA UVP", guest: "Dúo Norte", title: "Sesión acústica: canciones para volver a empezar", description: "Una presentación íntima y una charla sobre creatividad, ensayo y colaboración entre artistas.", date: "11 JUN 2025", duration: "19:45", type: "Video" },
  { id: "sint-03", program: "SINTONÍA UVP", guest: "Colectivo Umbral", title: "Escuchar la ciudad", description: "Una exploración sonora de los lugares, voces y ritmos que hacen de Puebla una ciudad universitaria.", date: "04 JUN 2025", duration: "22:17", type: "Video" },
  { id: "sint-04", program: "SINTONÍA UVP", guest: "Sara Montes", title: "Detrás de una canción", description: "Del primer apunte a la presentación en vivo: así nace una pieza musical en colectivo.", date: "28 MAY 2025", duration: "26:08", type: "Video" },
  { id: "miy-01", program: "MIYANA", guest: "Arq. Sofía Torres", title: "Ciudades, diseño y comunidad", description: "Cómo imaginar espacios cotidianos más accesibles, habitables y cercanos para todas las personas.", date: "05 JUN 2025", duration: "27:44", type: "Podcast" },
  { id: "miy-02", program: "MIYANA", guest: "Mtro. Diego Fuentes", title: "Diseñar para encontrarnos", description: "Plazas, campus y espacios públicos como escenarios para compartir y construir comunidad.", date: "29 MAY 2025", duration: "31:12", type: "Podcast" },
  { id: "miy-03", program: "MIYANA", guest: "Lic. Renata Castillo", title: "La memoria que habita en los edificios", description: "Una conversación sobre patrimonio, identidad y las historias que cuentan nuestros espacios.", date: "21 MAY 2025", duration: "29:53", type: "Podcast" },
  { id: "miy-04", program: "MIYANA", guest: "Arq. Luis Merino", title: "Un campus para todas las personas", description: "Accesibilidad y diseño universal: decisiones pequeñas que pueden cambiar la experiencia de un lugar.", date: "14 MAY 2025", duration: "33:09", type: "Podcast" },
  { id: "neuro-05", program: "NEURONAUTAS", guest: "Mtra. Irene Solís", title: "Aprender con otras personas", description: "El valor de explicar, preguntar y construir respuestas en comunidad durante el proceso de estudio.", date: "16 MAY 2025", duration: "29:34", type: "Podcast" },
  { id: "can-05", program: "CANACINTRA", guest: "Dra. Marisol Vega", title: "Sostenibilidad que sí llega a la operación", description: "Prácticas concretas para integrar decisiones responsables en el trabajo diario de las organizaciones.", date: "15 MAY 2025", duration: "36:27", type: "Conversación" },
  { id: "sint-05", program: "SINTONÍA UVP", guest: "Ensambles UVP", title: "Un ensayo, muchas voces", description: "Integrantes de distintos ensambles cuentan cómo se preparan para tocar juntos por primera vez.", date: "07 MAY 2025", duration: "21:50", type: "Video" },
  { id: "miy-05", program: "MIYANA", guest: "Dra. Elisa Campos", title: "Espacios que cuidan", description: "Luz, naturaleza y bienestar: ideas para pensar el impacto del entorno en nuestra vida cotidiana.", date: "30 ABR 2025", duration: "32:41", type: "Podcast" },
];

const grid = document.querySelector("#podcast-grid");
const filters = [...document.querySelectorAll("[data-program]")];
const count = document.querySelector("#podcast-results-count");
const pagination = document.querySelector("#podcast-pagination");
const pageStatus = document.querySelector("#podcast-page-status");
const previousButton = document.querySelector("#podcast-previous");
const nextButton = document.querySelector("#podcast-next");
const pageSize = 8;
let selectedProgram = "";
let currentPage = 1;

function renderEpisodes() {
  const episodes = podcastEpisodes.filter((episode) => !selectedProgram || episode.program === selectedProgram);
  const totalPages = Math.ceil(episodes.length / pageSize);
  currentPage = Math.min(currentPage, Math.max(1, totalPages));
  count.textContent = `${episodes.length} ${episodes.length === 1 ? "episodio" : "episodios"}`;
  pagination.hidden = totalPages <= 1;
  pageStatus.textContent = `Página ${currentPage} de ${totalPages}`;
  previousButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages;
  grid.replaceChildren();

  episodes.slice((currentPage - 1) * pageSize, currentPage * pageSize).forEach((episode) => {
    const card = document.createElement("article");
    card.className = "podcast-card";
    card.id = `episodio-${episode.id}`;
    const cover = document.createElement("div");
    cover.className = "podcast-card-cover";
    const image = document.createElement("img");
    image.src = "assets/podcast.png";
    image.alt = "";
    image.loading = "lazy";
    const type = document.createElement("span");
    type.textContent = episode.type;
    cover.append(image, type);
    const content = document.createElement("div");
    content.className = "podcast-card-content";
    const eyebrow = document.createElement("span");
    eyebrow.className = "podcast-card-program";
    eyebrow.textContent = episode.program;
    const title = document.createElement("h3");
    title.textContent = episode.title;
    const description = document.createElement("p");
    description.textContent = episode.description;
    const meta = document.createElement("div");
    meta.className = "podcast-card-meta";
    meta.textContent = `${episode.guest} · ${episode.date} · ${episode.duration}`;
    const note = document.createElement("span");
    note.className = "podcast-sample-label";
    note.textContent = "Episodio de muestra";
    content.append(eyebrow, title, description, meta, note);
    card.append(cover, content);
    grid.append(card);
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    selectedProgram = button.dataset.program;
    currentPage = 1;
    filters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    renderEpisodes();
  });
});
previousButton.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage -= 1;
    renderEpisodes();
  }
});
nextButton.addEventListener("click", () => {
  currentPage += 1;
  renderEpisodes();
});
const menuButton = document.querySelector(".menu");
const nav = document.querySelector(".nav-row");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

renderEpisodes();
if (window.location.hash) {
  requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView());
}
