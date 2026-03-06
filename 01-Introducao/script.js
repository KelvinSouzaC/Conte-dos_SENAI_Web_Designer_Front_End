const text = document.getElementById("hello");

let inputName = prompt("Insira seu nome: ");

text.innerText = `Seja bem vindo, ${inputName}!`;

