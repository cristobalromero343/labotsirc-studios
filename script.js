const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const langButton = document.getElementById("langButton");

menuToggle?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Abrir menú");
    }
  });
});

let currentLanguage = "es";
langButton?.addEventListener("click", () => {
  currentLanguage = currentLanguage === "es" ? "en" : "es";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-es][data-en]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
  langButton.innerHTML = currentLanguage === "es" ? 'EN <span>↗</span>' : 'ES <span>↗</span>';
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
