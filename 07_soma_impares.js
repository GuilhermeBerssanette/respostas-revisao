const numeros = [1, 2, 3, 4, 5, 6, 7];
let somaImpares = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 !== 0) {
    somaImpares += numeros[i];
  }
}

console.log("Soma dos ímpares:", somaImpares);
