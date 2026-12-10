const primaryNav = document.querySelector("#primary-navigation");

if (primaryNav) {
  const clearCurrent = () => {
    primaryNav.querySelectorAll(".is-current").forEach((item) => {
      item.classList.remove("is-current");
      item.removeAttribute("aria-current");
    });
  };

  const setCurrent = (element, current = "page") => {
    clearCurrent();
    if (element) {
      element.classList.add("is-current");
      element.setAttribute("aria-current", current);
    }
  };

  const page = window.location.pathname.split("/").pop() || "index.html";
  const isHome = page === "index.html" || page === "";

  if (isHome) {
    const sections = [
      { selector: ".hero", target: 'a[href="index.html"]' },
      { selector: "#actualidad", target: '.nav-trigger[aria-controls="submenu-academia"]' },
      { selector: ".events", target: 'a[href="vida-universitaria.html"]' },
      { selector: "#podcasts", target: ".nav-actions .pill" },
      { selector: "#voces", target: 'a[href="#voces"]' },
    ]
      .map((entry) => ({ ...entry, section: document.querySelector(entry.selector), item: primaryNav.querySelector(entry.target) }))
      .filter((entry) => entry.section && entry.item);

    let frameRequested = false;
    const updateHomeCurrent = () => {
      frameRequested = false;
      let current = sections[0];
      sections.forEach((entry) => {
        if (entry.section.getBoundingClientRect().top <= 220) current = entry;
      });
      setCurrent(current?.item, "location");
    };

    window.addEventListener("scroll", () => {
      if (!frameRequested) {
        frameRequested = true;
        window.requestAnimationFrame(updateHomeCurrent);
      }
    }, { passive: true });
    window.addEventListener("resize", updateHomeCurrent);
    updateHomeCurrent();
  } else {
    const target = {
      "vida-universitaria.html": 'a[href="vida-universitaria.html"]',
      "eventos.html": 'a[href="vida-universitaria.html"]',
      "temaktia.html": 'a[href="vida-universitaria.html"]',
      "podcasts.html": ".nav-actions .pill",
    }[page];
    if (target) setCurrent(primaryNav.querySelector(target));
  }
}
