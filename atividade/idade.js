const prompt = require("prompt-sync")();

let idade = Number(prompt("Digite sua idade: "));

if(idade>=18){
    console.log("Voce é maior de idade")
}
else{
    console.log("Voce é menor de idade")
}