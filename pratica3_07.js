let num;
let somaPares;

for(i=1; i<=10; i++){
    num = parseInt(prompt('Digite seu numero'));
    if(num%2 == 0){
        somaPares +=num;
    }
    else{
        multiimpar *= num;
    }
}
console.log(`O produto dos impares é: ${multiimpar}\n e a soma dos pares é: ${somaPares}`);