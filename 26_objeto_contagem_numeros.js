const numeros = [1, 2, 2, 3, 1, 4, 2];
const contagem = {};

for (let i = 0; i < numeros.length; i++) {
  const numero = numeros[i];

  if (contagem[numero]) {
    contagem[numero]++;
  } else {
    contagem[numero] = 1;
  }
}

console.log(contagem);
