const numeros = [4, 12, 25, 7, 18, 3, 11];
let contador = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > 10) {
    contador++;
  }
}

console.log("Quantidade maiores que 10:", contador);
