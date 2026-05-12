const prompt = require("prompt-sync")();

let numero = Number(prompt("Digite um Numero: "));

for(i = 1; i<=10; i++){
    console.log(numero + "x" + i + "=" + (numero*i));
}


