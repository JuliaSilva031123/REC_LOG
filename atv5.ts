/*5 -) Foi criado um sistema para cadastrar corredores de rua.
No entanto, a funcionalidade que classifica os participantes pela categoria de
idade está incorreta.
Sua tarefa é reconstruir essa lógica, seguindo a tabela de classificação acima.
O sistema deve receber a idade do atleta e apresentar a categoria correta
    (Juvenil, Adulto, Master ou Sênior).
    Juvenil: 12 a 17 anos
    Adulto: 18 a 39 anos
    Master: 40 a 59 anos
    Sênior: 60 anos ou mais
*/

let teclado = require('prompt-sync')();
let idade: number = parseInt(teclado("Digite a idade do atleta: "));

if (idade >= 12 && idade <= 17) {
    console.log("Categoria: Juvenil");
}
else if (idade >= 18 && idade <= 39) {
    console.log("Categoria: Adulto");
}
else if (idade >= 40 && idade <= 59) {
    console.log("Categoria: Master");
}
else if (idade >= 60) {
    console.log("Categoria: Sênior");
}
else {
    console.log("Idade inválida para as categorias disponíveis.");
}


