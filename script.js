const botaolançamentos = document.getElementById("botao-lançamentos");
const textolançamentos = document.getElementById("texto-lançamentos");

botaolançamentos.addEventListener("click", function () {

if (
textolançamentos.style.display === "none" ||
textolançamentos.style.display === ""
) {
textolançamentos.style.display = "block";
botaolançamentos.textContent = "Ver menos";
} else {
textolançamentos.style.display = "none";
botaolançamentos.textContent = "Ver mais";
}

});

const botaoCríticas = document.getElementById("botao-críticas");
const textoCríticas = document.getElementById("texto-críticas");

botaoCríticas.addEventListener("click", function () {

if (
textoCríticas.style.display === "none" ||
textoCríticas.style.display === ""
) {
textoCríticas.style.display = "block";
botaoCríticas.textContent = "Ver menos";
} else {
textoCríticas.style.display = "none";
botaoCríticas.textContent = "Ver mais";
}

});