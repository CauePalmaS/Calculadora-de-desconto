function calcularDesconto(){
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

     if (altura === 0 || peso === 0){
        document.getElementById("resultado").textContent = "Digite valores válidos.";
        document.getElementById("classificacao").textContent = "";
        return;
    }

    let IMC = peso / (altura * altura);

    let classificacao = "";

    if (IMC <= 18.5){
        classificacao = "abaixo do peso"
    } else if (IMC <= 24.9 && IMC > 18.5 ) {
        classificacao = "com peso normal"
    } else if (IMC <= 29.9 && IMC >= 25) {
        classificacao = "com sobrepeso"
    } else if (IMC <= 34.9 && IMC > 30) {
        classificacao = "com obesidade grau 1"
    } else if (IMC <= 39.9 && IMC > 35){
        classificacao = "com obesidade grau 2"
    } else if (IMC >= 40){
        classificacao = "com obesidade morbida"
    }

    document.getElementById("resultado").textContent = "Seu IMC e: " + IMC;
    document.getElementById("classificacao").textContent = "Voce esta " + classificacao;
}