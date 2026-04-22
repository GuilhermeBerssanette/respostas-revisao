const numeros = [7, 12, 4, 19, 28, 3, 16];
let maiorPar = null;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    if (maiorPar === null || numeros[i] > maiorPar) {
      maiorPar = numeros[i];
    }
  }
}

console.log("Maior número par:", maiorPar);
