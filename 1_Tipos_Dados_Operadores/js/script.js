//1 - Number

console.log(1234); //integer
console.log(typeof 1234); // integer
console.log(12.34); //float
console.log(typeof 12.34); // float
console.log(1.2e3); // 1.2 * 10^3 
console.log(typeof 1.2e3); // 1.2 * 10^3
console.log(-43); // 1.2 * 10^-3
console.log(typeof -43); // 1.2 * 10^-3

// 9 - Operador Infinity

// 10 - String
console.log("Isso é uma string"); // string com aspas simples
console.log("Isso é uma string"); // string com aspas duplas
console.log(`Isso é uma string`); // string com crase
console.log(typeof "Isso é uma string"); // string 
console.log(typeof 'Isso é uma string'); // string
console.log(typeof `Isso é uma string`); // string

// 11 - Concatenação de Strings
console.log("Isso é uma " + "string"); // concatenação com o operador +
console.log("Isso é uma " + 123); // concatenação com o operador +, número é convertido para string

// 14 - Boolean
console.log(true); // boolean true
console.log(false); // boolean false
console.log(typeof true); // boolean
console.log(typeof false); // boolean

// 15 - Operadores de Comparação
console.log(2 > 3); // false - maior que
console.log(2 < 3); // true - menor que
console.log(2 >= 3); // false - maior ou igual que
console.log(2 <= 3); // true - menor ou igual que


let a = 10;
let b = 5;
console.log(a + b); // 15
console.log(a > b && b > 0); // true 

// 19 - Mundança de Tipo (Coerção)
console.log('5' + 5); // '55' - concatenação, número convertido
console.log('5' - 5); // 0 - subtração, string convertida
console.log('5' * 5); // 25 - multiplicação, string convertida
console.log('10' / 2); // 5 - divisão, string convertida




let pessoa ={nome: "Ana", idade: 25};

let cores = ["vermelho", "azul"];

console.log(cores[0])
 
let idade = 18;
if (idade >= 18) {
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}

let nota = 7;
if (nota >= 9) {
    console.log("Excelente");
} else if (nota >= 6) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");       
}
let diaSemana = parseInt(prompt("Digite um número de 1 a 7 para o dia da semana:"));
switch (diaSemana) {
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda-feira");
        break;
    case 3:
        console.log("Terça-feira");
        break;
    case 4:
        console.log("Quarta-feira");
        break;
    case 5:
        console.log("Quinta-feira");
        break;
    case 6:
        console.log("Sexta-feira");
        break;
    case 7:
        console.log("Sábado");
        break;
    default:
        console.log("Número inválido! Digite um número de 1 a 7.");
        break
}   