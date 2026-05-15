//faça um programa que receba a idade e o peso de sete pessoas. Calcule e mostre;
//a quantidade com mais de 90 kilos
//a media das idades das setes pessoas

let peso, idade, cont90 = 0, somaIdade = 0;

for (let i = 1; i <= 7; i++) {
    peso = parseFloat(prompt("Digite o peso da pessoa " + i + ":"));
    idade = parseInt(prompt("Digite a idade da pessoa " + i + ":"));
    if (peso > 90) {
        cont90++;
    }
    somaIdade += idade;
}
mediaIdade = somaIdade / 7;
alert("Quantidade de pessoas com mais de 90 kg: " + cont90);
alert("Média das idades: " + mediaIdade.to.fixed(2));
