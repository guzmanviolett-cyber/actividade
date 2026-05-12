const prompt = require("prompt-sync")();

let numero = Number(prompt("Digite um Numero: "));

if(numero>0){
    console.log("Seu numero é positivo!")
}
else if(numero<0){
    console.log("Seu numero é negativo")
}
else if(numero==0){
    console.log("Teu numero é igual 0")
}
else{
    console.log("mensagem invalida!")
}