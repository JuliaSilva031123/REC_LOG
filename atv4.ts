/*
4-) Em um jogo de aventura, o jogador só pode entrar na Missão Especial se
tiver nível 10 ou superior.
Faça um programa que:
1. Receba o nível do jogador (número inteiro).
2. Use um IF simples para verificar:
o Se o nível for 10 ou mais, exiba:
&quot;Acesso liberado à Missão Especial!&quot;
o Caso contrário, exiba:
&quot;Acesso negado. Suba de nível para continuar.&quot;
*/

let teclado = require('prompt-sync')();

let nivel: number = parseInt(teclado("Digite o nível do jogador: "));

if (nivel >= 10) {
    console.log("Acesso liberado à Missão Especial!");
} else {
    console.log("Acesso negado. Suba de nível para continuar.");
}


