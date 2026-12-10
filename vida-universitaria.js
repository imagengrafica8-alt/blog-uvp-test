const storyCards = [...document.querySelectorAll(".vu-story-card")];
const tagButtons = [...document.querySelectorAll(".vu-tags button")];
const tagSelect = document.querySelector("#vu-tag");
const monthSelect = document.querySelector("#vu-month");
const yearSelect = document.querySelector("#vu-year");
const emptyState = document.querySelector(".vu-empty");
let selectedTag = "";

function applyStoryFilters() {
  storyCards.forEach((card) => {
    const [year, month] = card.dataset.date.split("-");
    const matchesTag = !selectedTag || card.dataset.tag === selectedTag;
    const matchesMonth = !monthSelect.value || month === monthSelect.value;
    const matchesYear = !yearSelect.value || year === yearSelect.value;
    card.hidden = !(matchesTag && matchesMonth && matchesYear);
  });
  emptyState.hidden = storyCards.some((card) => !card.hidden);
}

function selectTag(tag) {
  selectedTag = tag;
  tagSelect.value = tag;
  tagButtons.forEach((button) => {
    const active = button.dataset.tag === tag;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  applyStoryFilters();
}

tagButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("selected")));
  button.addEventListener("click", () => selectTag(button.dataset.tag));
});

const advancedButton = document.querySelector("#vu-advanced");
const advancedPanel = document.querySelector("#vu-advanced-panel");
advancedButton.addEventListener("click", () => {
  const isOpen = advancedButton.getAttribute("aria-expanded") !== "true";
  advancedButton.setAttribute("aria-expanded", String(isOpen));
  advancedPanel.hidden = !isOpen;
});

document.querySelector("#vu-apply").addEventListener("click", () => {
  selectTag(tagSelect.value);
  advancedButton.setAttribute("aria-expanded", "false");
  advancedPanel.hidden = true;
});

monthSelect.addEventListener("change", applyStoryFilters);
yearSelect.addEventListener("change", applyStoryFilters);

document.querySelectorAll(".vu-save").forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.classList.toggle("saved");
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute("aria-label", isSaved ? "Quitar de guardados" : "Guardar artículo");
  });
});

document.querySelector("#vu-subscribe").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.querySelector("output").textContent = "¡Gracias! Te has suscrito al boletín de Revista UVP.";
  event.currentTarget.reset();
});

const menuButton = document.querySelector(".menu");
const topicNav = document.querySelector(".nav-row");
menuButton.addEventListener("click", () => {
  const isOpen = topicNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

topicNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    topicNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
  });
});

const searchButton = document.querySelector(".home-search-btn");
const searchForm = document.querySelector("#home-search");
searchButton.addEventListener("click", () => {
  const isOpen = searchButton.getAttribute("aria-expanded") !== "true";
  searchButton.setAttribute("aria-expanded", String(isOpen));
  searchForm.hidden = !isOpen;
  if (isOpen) searchForm.querySelector("input").focus();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchForm.querySelector("input").value.trim().toLocaleLowerCase("es");
  storyCards.forEach((card) => {
    card.hidden = Boolean(query) && !card.textContent.toLocaleLowerCase("es").includes(query);
  });
  emptyState.hidden = storyCards.some((card) => !card.hidden);
  searchForm.hidden = true;
  searchButton.setAttribute("aria-expanded", "false");
  document.querySelector("#historias").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    topicNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    advancedPanel.hidden = true;
    advancedButton.setAttribute("aria-expanded", "false");
    searchForm.hidden = true;
    searchButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".nav-trigger").forEach((trigger) => {
  const item = trigger.closest(".nav-item");
  item.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
  item.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") {
      item.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
  trigger.addEventListener("click", () => {
    const isDesktopHover = window.matchMedia("(hover: hover) and (min-width: 761px)").matches;
    const isOpen = isDesktopHover ? true : item.classList.toggle("is-open");
    item.classList.toggle("is-open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});
