botaoMenu = document.getElementById("botao-menu");
menuMobile = document.querySelector("nav");

botaoMenu.addEventListener("click", () => {
    menuMobile.classList.toggle("aberto");
});

document.addEventListener("click", (evento) => {
    if (!menuMobile.contains(evento.target) && !botaoMenu.contains(evento.target)) {
        menuMobile.classList.remove("aberto");
    }
});

const form = document.getElementById("form-cadastro");
const sucesso = document.getElementById("mensagem-sucesso");

form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    sucesso.classList.remove("visivel");

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const confirmar = document.getElementById("confirmar-senha").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    // Limpa os erros anteriores
    document.querySelectorAll(".erro").forEach((erro) => {
        erro.textContent = "";
    });

    let valido = true;

    if (nome.length < 3) {
        document.getElementById("erro-nome").textContent = "Digite seu nome (mínimo 3 letras).";
        valido = false;
    }

    if (!email.includes("@")) {
        document.getElementById("erro-email").textContent = "O e-mail precisa ter @.";
        valido = false;
    }

    if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(telefone)) {
        document.getElementById("erro-telefone").textContent = "Use o formato (84) 98888-8888.";
        valido = false;
    }

    if (senha.length < 6) {
        document.getElementById("erro-senha").textContent = "A senha precisa ter no mínimo 6 caracteres.";
        valido = false;
    }

    if (confirmar !== senha) {
        document.getElementById("erro-confirmar-senha").textContent = "As senhas não são iguais.";
        valido = false;
    }

    if (valido) {
        sucesso.textContent = "Cadastro realizado com sucesso!";
        sucesso.classList.add("visivel");
    }
});
form.addEventListener("reset", (evento) => {
    const confirmou = confirm("Deseja realmente limpar todos os campos?");

    if (!confirmou) {
        evento.preventDefault();
        return;
    }

    document.querySelectorAll(".erro").forEach((erro) => {
        erro.textContent = "";
    });
    document.querySelectorAll(".invalido").forEach((campo) => {
        campo.classList.remove("invalido");
    });
    sucesso.classList.remove("visivel");
    sucesso.textContent = "";
});