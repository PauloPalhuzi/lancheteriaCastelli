// ========================= NAV.JS ========================= //
// Este arquivo controla:
// 1. Marcar o link ativo da navegação.
// 2. Abrir/fechar o menu mobile (hamburger).

// -------------------------
// MARCA LINK ATIVO
// -------------------------

// Pega o caminho atual da página (ex.: "index.html", "sobre.html", etc.)
let activePage = window.location.pathname.split("/").pop();

// Seleciona todos os links do menu
document.querySelectorAll("nav .menu a").forEach((link) => {
  let linkPage = link.getAttribute("href");

  // Se o link for igual ao arquivo da página atual → marca como ativo
  if (linkPage === activePage) {
    link.classList.add("active");
  }
});

// -------------------------
// TOGGLE MENU MOBILE
// -------------------------

// Checkbox/hamburger que abre/fecha o menu mobile
let toggleMenu = document.querySelector("#checkbox");

// Container do menu
let openMenu = document.querySelector(".menu");

// Se existir o checkbox e o menu (boa prática para não dar erro)
if (toggleMenu && openMenu) {
  toggleMenu.addEventListener("click", () => {
    openMenu.classList.toggle("menu-opened"); // Adiciona/remove a classe
  });
}

// ========================= FIM NAV.JS ========================= //
