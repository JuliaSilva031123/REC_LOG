/*
3-) Receba o valor total da compra e calcule o desconto de 10%
*/

let teclado = require('prompt-sync')();
let saldoTotal: number = 0;

saldoTotal = parseFloat(teclado("Digite o saldo inicial da compra: "));

let desconto2: number = saldoTotal - (saldoTotal * 0.10);

console.log(desconto2);


