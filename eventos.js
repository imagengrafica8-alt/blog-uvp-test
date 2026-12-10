const monthLabel = document.querySelector("#calendar-month");
const daysContainer = document.querySelector("#calendar-days");
const results = document.querySelector("#event-results");
const heading = document.querySelector("#events-heading");
const count = document.querySelector("#event-count");
const campusFilter = document.querySelector("#campus-filter");
const eventSearch = document.querySelector("#event-search");
const pagination = document.querySelector("#event-pagination");
const previousPage = document.querySelector("#previous-page");
const nextPage = document.querySelector("#next-page");
const pageStatus = document.querySelector("#page-status");
const pageSize = 5;
let shownMonth = new Date(2026, 11, 1);
let selectedDay = null;
let currentPage = 1;
const matchesCampus = (event) => !campusFilter.value || event.campus.includes(campusFilter.value);
const normalizeText = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-MX");
const matchesFilters = (event) => matchesCampus(event) && normalizeText(event.title).includes(normalizeText(eventSearch.value.trim()));

const monthFormatter = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" });
const dayFormatter = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric" });
const shortMonthFormatter = new Intl.DateTimeFormat("es-MX", { month: "short" });
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const parseDate = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

function renderCalendar() {
  monthLabel.textContent = monthFormatter.format(shownMonth);
  daysContainer.replaceChildren();
  const firstWeekday = (shownMonth.getDay() + 6) % 7;
  const totalDays = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + 1, 0).getDate();
  for (let index = 0; index < firstWeekday; index += 1) {
    const blank = document.createElement("span");
    blank.className = "calendar-blank";
    blank.setAttribute("aria-hidden", "true");
    daysContainer.append(blank);
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(shownMonth.getFullYear(), shownMonth.getMonth(), day);
    const key = dateKey(date);
    const dayEvents = events.filter((event) => event.dates.includes(key) && matchesFilters(event));
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.classList.toggle("has-events", dayEvents.length > 0);
    button.classList.toggle("selected", selectedDay === key);
    button.textContent = day;
    button.setAttribute("aria-label", `${dayFormatter.format(date)}${dayEvents.length ? `, ${dayEvents.length} ${dayEvents.length === 1 ? "evento" : "eventos"}` : ", sin eventos"}`);
    button.setAttribute("aria-pressed", String(selectedDay === key));
    button.addEventListener("click", () => {
      selectedDay = key;
      currentPage = 1;
      renderCalendar();
      renderEvents();
      daysContainer.querySelector(`[aria-label^="${dayFormatter.format(date)}"]`)?.focus();
    });
    daysContainer.append(button);
  }
}

function renderEvents() {
  const monthKey = dateKey(shownMonth).slice(0, 7);
  const filtered = events.filter((event) => matchesFilters(event) && event.dates.some((date) => selectedDay ? date === selectedDay : date.startsWith(monthKey)));
  const totalPages = Math.ceil(filtered.length / pageSize);
  currentPage = Math.min(currentPage, Math.max(totalPages, 1));
  heading.textContent = selectedDay ? `Eventos del ${dayFormatter.format(parseDate(selectedDay))}` : "Eventos del mes";
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "EVENTO" : "EVENTOS"}`;
  results.replaceChildren();
  pagination.hidden = totalPages <= 1;
  previousPage.disabled = currentPage === 1;
  nextPage.disabled = currentPage >= totalPages;
  pageStatus.textContent = `Página ${currentPage} de ${totalPages}`;
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "agenda-empty";
    empty.textContent = "No encontramos actividades con esos criterios. Prueba otra búsqueda, fecha o plantel.";
    results.append(empty);
    return;
  }
  filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize).forEach((event) => {
    const date = parseDate(selectedDay || event.dates.find((value) => value.startsWith(monthKey)));
    const article = document.createElement("article");
    article.className = "agenda-event";
    const time = document.createElement("time");
    time.className = "agenda-event-date";
    time.dateTime = dateKey(date);
    const day = document.createElement("b");
    day.textContent = String(date.getDate()).padStart(2, "0");
    const month = document.createElement("small");
    month.textContent = shortMonthFormatter.format(date).replace(".", "").toLocaleUpperCase("es-MX");
    time.append(day, month);
    const details = document.createElement("div");
    const label = document.createElement("span");
    label.className = "agenda-event-label";
    label.textContent = event.campus.join(" · ");
    const title = document.createElement("h4");
    title.textContent = event.title;
    const info = (icon, text) => {
      const paragraph = document.createElement("p");
      const image = document.createElement("img");
      image.src = icon;
      image.alt = "";
      image.width = 15;
      image.height = 15;
      paragraph.append(image, document.createTextNode(text));
      return paragraph;
    };
    details.append(label, title);
    if (event.place) details.append(info("assets/location.svg", event.place));
    if (event.start || event.end) details.append(info("assets/time.svg", [event.start, event.end].filter(Boolean).join(" – ")));
    if (event.dates.length > 1 && !selectedDay) {
      const dates = document.createElement("p");
      dates.textContent = `Fechas: ${event.dates.map((value) => parseDate(value).getDate()).join(", ")} de diciembre`;
      details.append(dates);
    }
    if (event.responsible) {
      const responsible = document.createElement("p");
      responsible.textContent = `Responsable: ${event.responsible}`;
      details.append(responsible);
    }
    if (event.url) {
      const link = document.createElement("a");
      link.className = "agenda-event-link";
      link.href = event.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Abrir enlace del evento ↗";
      details.append(link);
    }
    article.append(time, details);
    results.append(article);
  });
}

function changeMonth(offset) {
  shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + offset, 1);
  selectedDay = null;
  currentPage = 1;
  renderCalendar();
  renderEvents();
}
document.querySelector("#previous-month").addEventListener("click", () => changeMonth(-1));
document.querySelector("#next-month").addEventListener("click", () => changeMonth(1));
campusFilter.addEventListener("change", () => {
  currentPage = 1;
  renderCalendar();
  renderEvents();
});
eventSearch.addEventListener("input", () => {
  currentPage = 1;
  renderCalendar();
  renderEvents();
});
document.querySelector("#show-month").addEventListener("click", () => {
  selectedDay = null;
  currentPage = 1;
  renderCalendar();
  renderEvents();
});
previousPage.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage -= 1;
    renderEvents();
  }
});
nextPage.addEventListener("click", () => {
  currentPage += 1;
  renderEvents();
});
const menu = document.querySelector(".menu");
const nav = document.querySelector(".nav-row");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Abrir menú");
    menu.focus();
  }
});
renderCalendar();
renderEvents();
