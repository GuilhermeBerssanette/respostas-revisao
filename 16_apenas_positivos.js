const numeros = [-3, 7, 0, 12, -8, 5];
const positivos = [];

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > 0) {
    positivos.push(numeros[i]);
  }
}

console.log("Números positivos:", positivos);
