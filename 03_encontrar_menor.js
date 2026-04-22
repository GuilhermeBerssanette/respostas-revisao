const numeros = [12, 5, 8, 1, 19, 3];
let menor = numeros[0];

for (let i = 1; i < numeros.length; i++) {
  if (numeros[i] < menor) {
    menor = numeros[i];
  }
}

console.log("Menor valor:", menor);
