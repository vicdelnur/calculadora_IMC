function calcularIMC() {
  // Captura os valores dos inputs
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  // Verifica se os valores são válidos
  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    document.getElementById("resultado").innerText = "Por favor, insira valores válidos.";
    document.getElementById("classificacao").innerText = "";
    return;
  }

  // Calcula o IMC
  let imc = peso / (altura * altura);

  // Exibe o valor do IMC com duas casas decimais
  document.getElementById("resultado").innerText = `Seu IMC é: ${imc.toFixed(2)}`;

  // Determina a classificação
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 24.9) {
    classificacao = "Peso normal";
  } else if (imc < 29.9) {
    classificacao = "Sobrepeso";
  } else if (imc < 34.9) {
    classificacao = "Obesidade grau I";
  } else if (imc < 39.9) {
    classificacao = "Obesidade grau II";
  } else {
    classificacao = "Obesidade grau III (mórbida)";
  }

  // Exibe a classificação
  document.getElementById("classificacao").innerText = `Classificação: ${classificacao}`;
}
