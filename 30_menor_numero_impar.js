const numeros = [14, 9, 3, 20, 11, 7, 2];
let menorImpar = null;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 !== 0) {
    if (menorImpar === null || numeros[i] < menorImpar) {
      menorImpar = numeros[i];
    }
  }
}

console.log("Menor número ímpar:", menorImpar);
