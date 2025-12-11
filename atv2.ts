/*
2-compra e calcule o desconto de R$5,00.
*/

let teclado = require('prompt-sync')();
let saldoTotal: number = 0;

saldoTotal = parseFloat(teclado("Digite o saldo inicial da compra: "));

let desconto: number = saldoTotal - 5;

console.log(desconto);
