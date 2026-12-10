const categoryButtons = document.querySelectorAll(".filters:not(.podcast-filters) button");
const articles = document.querySelectorAll(".article-card");
const emptyMessage = document.querySelector(".filter-empty");
const advancedButton = document.querySelector("#advanced");
const advancedForm = document.querySelector("#advanced-filters");
const monthFilter = advancedForm.elements.month;
const yearFilter = advancedForm.elements.year;
const tagFilter = advancedForm.elements.tag;
let activeCategory = "";

document.querySelector(".cards")?.addEventListener("click", (event) => {
  const card = event.target.closest(".article-card");
  if (card && !event.target.closest("button, a")) {
    window.location.href = "articulo.html";
  }
});

const years = [...new Set([...articles].map((article) => article.dataset.date.slice(0, 4)))].sort().reverse();
years.forEach((year) => {
  yearFilter.add(new Option(year, year));
});

function updateCategoryButtons(selectedCategory = "") {
  categoryButtons.forEach((button) => {
    const isSelected = button.textContent.trim() === (selectedCategory || "Todas");
    button.classList.toggle("active", isSelected);
  });
}

function applyArticleFilters() {
  const month = monthFilter.value;
  const year = yearFilter.value;

  articles.forEach((article) => {
    const [articleYear, articleMonth] = article.dataset.date.split("-");
    const matchesCategory = !activeCategory || article.dataset.category.includes(activeCategory);
    const matchesMonth = !month || articleMonth === month;
    const matchesYear = !year || articleYear === year;
    article.hidden = !(matchesCategory && matchesMonth && matchesYear);
  });
  emptyMessage.hidden = [...articles].some((article) => !article.hidden);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.textContent.trim() === "Todas" ? "" : button.textContent.trim();
    tagFilter.value = activeCategory;
    updateCategoryButtons(activeCategory);
    applyArticleFilters();
  });
});

advancedButton.addEventListener("click", () => {
  const isOpen = advancedButton.getAttribute("aria-expanded") !== "true";
  advancedButton.setAttribute("aria-expanded", String(isOpen));
  advancedForm.hidden = !isOpen;
});

advancedForm.addEventListener("submit", (event) => {
  event.preventDefault();
  activeCategory = tagFilter.value;
  updateCategoryButtons(activeCategory);
  applyArticleFilters();
  advancedButton.setAttribute("aria-expanded", "false");
  advancedForm.hidden = true;
});

advancedForm.addEventListener("reset", () => {
  requestAnimationFrame(() => {
    activeCategory = "";
    updateCategoryButtons();
    applyArticleFilters();
  });
});

document.querySelectorAll(".podcast-filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".podcast-filters button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".save").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    button.setAttribute("aria-label", saved ? "Quitar de guardados" : "Guardar artículo");
    button.setAttribute("aria-pressed", String(saved));
  });
});

document.querySelector("#subscribe").addEventListener("submit", (event) => {
  event.preventDefault();
  const output = event.currentTarget.querySelector("output");
  output.textContent = "¡Gracias! Te has suscrito al boletín de Revista UVP.";
  event.currentTarget.reset();
});


const copyrightYear = document.querySelector("#copyright-year");
if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();

const podcastPill = document.querySelector(".pill");
const podcastAnimationContainer = document.querySelector(".podcast-lottie");

if (window.lottie && podcastPill && podcastAnimationContainer) {
  const podcastAnimation = window.lottie.loadAnimation({
    container: podcastAnimationContainer,
    renderer: "svg",
    loop: true,
    autoplay: false,
    path: "assets/system-solid-188-microphone-hover-pinch.json",
  });
  let podcastAnimationReady = false;

  const playPodcastAnimation = () => {
    if (!podcastAnimationReady) return;
    podcastAnimation.goToAndPlay(0, true);
  };

  const resetPodcastAnimation = () => {
    if (podcastAnimationReady) podcastAnimation.goToAndStop(0, true);
  };

  podcastAnimation.addEventListener("DOMLoaded", () => {
    podcastAnimationReady = true;
    podcastAnimation.goToAndStop(0, true);
  });
  podcastPill.addEventListener("mouseenter", playPodcastAnimation);
  podcastPill.addEventListener("mouseleave", resetPodcastAnimation);
  podcastPill.addEventListener("focus", playPodcastAnimation);
  podcastPill.addEventListener("blur", resetPodcastAnimation);
}

const menuButton = document.querySelector(".menu");
const navRow = document.querySelector(".nav-row");
const homeSearchButton = document.querySelector(".home-search-btn");
const homeSearchForm = document.querySelector("#home-search");
homeSearchButton?.addEventListener("click", () => {
  const isOpen = homeSearchButton.getAttribute("aria-expanded") !== "true";
  homeSearchButton.setAttribute("aria-expanded", String(isOpen));
  homeSearchForm.hidden = !isOpen;
  if (isOpen) document.querySelector("#home-search-query").focus();
});
homeSearchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (document.querySelector("#home-search-query").value.trim()) {
    window.location.hash = "#actualidad";
  }
});

menuButton?.addEventListener("click", () => {
  const isOpen = navRow.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

navRow.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 760px)").matches) {
      navRow.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Abrir menú");
    }
  });
});

document.addEventListener("click", (event) => {
  if (
    window.matchMedia("(max-width: 760px)").matches &&
    navRow.classList.contains("is-open") &&
    !event.target.closest(".site-header")
  ) {
    navRow.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menú");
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
    document.querySelectorAll(".nav-item").forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("is-open");
        otherItem.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
      }
    });
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-item")) {
    document.querySelectorAll(".nav-item.is-open").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
    });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".nav-item.is-open").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
      item.querySelector(".nav-trigger").focus();
    });
    if (navRow.classList.contains("is-open")) {
      navRow.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Abrir menú");
      menuButton?.focus();
    }
  }
});
