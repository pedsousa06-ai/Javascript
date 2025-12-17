console.log("Ola, Mundo");

// Declarando as variáveis
var x;
let y;
const z = 10;

var number = 123;
var text = "Olá, Mundo!";
var list = [1, 2, 3, 4, 5];

let idade = 18;

if (idade >= 18) {
    console.log("Você é maior de idade.");
}

let chuva = true;

if (chuva) {
    console.log("Leve um guarda-chuva!");
}

let sol = false;

if (sol) {
    console.log("Use óculos de sol.");
} else {
    console.log("Você não precisa de óculos de sol.");
}

let temperatura = 15;

if (temperatura > 30) {
    console.log("Está muito quente!");
} else if (temperatura > 20) {
    console.log("Está quente.");
} else {
    console.log("Está frio");
}

let fruta = "maçã";

switch (fruta) {
    case "banana":
        console.log("Eu sou uma banana!");
        break;
    case "maçã":
        console.log("Eu sou uma maçã!");
        break;
    default:
        console.log("Não sei que fruta sou.");
}

let animal = "gato";

switch (animal) {
    case "cachorro":
        console.log("Au au!");
        break;
    case "gato":
        console.log("Miau!");
        break;
    default:
        console.log("Não sei que som faço.");
}
