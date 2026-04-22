const numeros = [1, 2, 3, 2, 4, 5, 1, 6, 7, 7, 8];
const contagem = {};
const resultado = [];

for (let i = 0; i < numeros.length; i++) {
  const numero = numeros[i];

  if (contagem[numero]) {
    contagem[numero]++;
  } else {
    contagem[numero] = 1;
  }
}

for (let numero in contagem) {
  if (contagem[numero] === 2) {
    resultado.push(Number(numero));
  }
}

console.log("Valores que aparecem exatamente duas vezes:", resultado);
