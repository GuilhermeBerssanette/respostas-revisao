const numeros = [1, 3, 5, 8, 9];
let existePar = false;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    existePar = true;
  }
}

console.log("Existe número par?", existePar);
