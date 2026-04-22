const numeros = [8, 6, 10, 4, 7];
let soma = 0;

for (let i = 0; i < numeros.length; i++) {
  soma += numeros[i];
}

const media = soma / numeros.length;

console.log("Média:", media);
