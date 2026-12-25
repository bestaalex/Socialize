
// CONFIGURACIÓN DE SOCIALIZE
const CONFIG = {
  whatsapp: "https://chat.whatsapp.com/PEGA_AQUI_TU_ENLACE"
};

// MENÚ DE NAVEGACIÓN
const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// BOTONES PARA UNIRSE
const joinButtons = [
  document.querySelector("#joinButton"),
  document.querySelector("#joinButtonBottom")
];

joinButtons.forEach((button) => {
  if (button) {
    button.href = CONFIG.whatsapp;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  }
});
