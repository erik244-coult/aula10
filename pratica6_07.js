// Faça um programa que receba várias idades e que calcule e mostre a média das idades digitadas. Finalize digitando idade igual a 0.

let soma = 0;
let quantidade = 0;
let idade = -1;

while(idade !== 0){
    idade = Number(prompt(`Digite uma idade (0 para finalizar):`));
    if (idade !== 0){
        soma += idade;
        quantidade++;
    }
}
if (quantidade > 0){
    let media = soma / quantidade;
    console.log(`A média das idades é: ${media.toFixed(2)}`);
} else{
    console.log(`Nenhuma idade foi digitada.`);
}