const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector(".site-menu");

const closeMenu = () => {
  siteMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = !siteMenu.hidden;
  siteMenu.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
});

siteMenu
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("click", (event) => {
  if (
    !siteMenu.hidden &&
    !siteMenu.contains(event.target) &&
    !menuToggle.contains(event.target)
  )
    closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const photoCards = [...document.querySelectorAll(".photo-card")];
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
let activePhoto = 0;

const showPhoto = (index) => {
  activePhoto = (index + photoCards.length) % photoCards.length;
  const card = photoCards[activePhoto];
  const image = card.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = `${card.querySelector("span").textContent} · ${activePhoto + 1} / ${photoCards.length}`;
};

photoCards.forEach((card) =>
  card.addEventListener("click", () => {
    showPhoto(Number(card.dataset.photo));
    lightbox.showModal();
  }),
);

document
  .querySelector(".lightbox-close")
  ?.addEventListener("click", () => lightbox.close());
document
  .querySelector(".lightbox-prev")
  ?.addEventListener("click", () => showPhoto(activePhoto - 1));
document
  .querySelector(".lightbox-next")
  ?.addEventListener("click", () => showPhoto(activePhoto + 1));

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (!lightbox?.open) return;
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});
