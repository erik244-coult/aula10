// o fatorial de um numero n(n!) é a mutiplicação de todos os interios positivos de 1 ate n. escreva um algoritimo que utilize o for para calcular o fatorial de um numero qualquer o exiba o resultado.

let num = parseInt(prompt("Digite um numero"));
let fatorial = 1;

for(let i = 1; i <= num; i++){
    fatorial *= i;
}

console.log(`O fatorial de ${num} é ${fatorial}`);
