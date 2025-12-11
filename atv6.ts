/* 6 -) Foi desenvolvido um sistema para cadastrar todos os boxeadores.

    Porém, a funcionalidade responsável por classificar o atleta pela categoria de
peso está apresentando erros.
Sua tarefa é refazer a lógica dessa funcionalidade, seguindo corretamente a
tabela de classificação abaixo.
Categoria Peso (kg)
Palha até 48 kg
Mosca Ligeiro até 51 kg
Mosca até 54 kg
Galo até 57 kg
Pena até 60 kg
Leve até 64 kg
Meio-Médio Ligeiro até 69 kg
Meio-Médio até 75 kg
Médio até 81 kg
Meio-Pesado até 91 kg
Pesado acima de 9do = require('prompt-sync')();
let peso: number = parseFloat(teclado("Digite o peso do boxeador (em kg): "));
*/

let teclado = require('prompt-sync')();
let peso: number = parseFloat(teclado("Digite o peso do boxeador (em kg): "));


if (peso <= 48) {
    console.log("Categoria: Palha");
}
else if (peso <= 51) {
    console.log("Categoria: Mosca Ligeiro");
}
else if (peso <= 54) {
    console.log("Categoria: Mosca");
}
else if (peso <= 57) {
    console.log("Categoria: Galo");
}

else if (peso <= 60) {
    console.log("Categoria: Pena");
}

else if (peso <= 64) {
    console.log("Categoria: Leve");
}

else if (peso <= 69) {
    console.log("Categoria: Meio-Médio Ligeiro");
}

else if (peso <= 75) {
    console.log("Categoria: Meio-Médio");
}   

else if (peso <= 81) {
    console.log("Categoria: Médio");
}

else if (peso <= 91) {
    console.log("Categoria: Meio-Pesado");
}

else {
    console.log("Categoria: Pesado");
}




