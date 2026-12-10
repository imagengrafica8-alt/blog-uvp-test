const menuButton = document.querySelector(".menu");
const nav = document.querySelector(".nav-row");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menú");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav?.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menú");
    menuButton?.focus();
  }
});

const lightbox = document.querySelector(".temaktia-lightbox");
const galleryButtons = [...document.querySelectorAll(".temaktia-photo-open")];
const lightboxImage = document.querySelector("#temaktia-lightbox-image");
const lightboxCaption = document.querySelector("#temaktia-lightbox-caption");
const lightboxCount = document.querySelector("#temaktia-lightbox-count");
let activePhoto = 0;

function showPhoto(index) {
  activePhoto = (index + galleryButtons.length) % galleryButtons.length;
  const button = galleryButtons[activePhoto];
  const image = button.querySelector("img");
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = button.parentElement.querySelector("figcaption").textContent;
  lightboxCount.textContent = `${activePhoto + 1} de ${galleryButtons.length}`;
}

galleryButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showPhoto(index);
    lightbox.showModal();
    lightbox.querySelector(".temaktia-lightbox-close").focus();
  });
});

lightbox.querySelector(".temaktia-lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".temaktia-lightbox-previous").addEventListener("click", () => showPhoto(activePhoto - 1));
lightbox.querySelector(".temaktia-lightbox-next").addEventListener("click", () => showPhoto(activePhoto + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showPhoto(activePhoto - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(activePhoto + 1);
  }
});
