const numeros = [1, 2, 3, 4, 5, 6];
let somaPares = 0;
let somaImpares = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    somaPares += numeros[i];
  } else {
    somaImpares += numeros[i];
  }
}

const diferenca = somaPares - somaImpares;

console.log("Diferença entre soma dos pares e ímpares:", diferenca);
