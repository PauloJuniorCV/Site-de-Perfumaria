botaoMenu = document.getElementById("botao-menu");
menuMobile = document.querySelector("nav");

botaoMenu.addEventListener("click", () => {
    menuMobile.classList.toggle("aberto");
});