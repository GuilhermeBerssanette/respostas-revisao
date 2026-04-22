const numeros = [3, -1, 7, -5, 0, -2, 10];
let contador = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] < 0) {
    contador++;
  }
}

console.log("Quantidade menores que zero:", contador);
