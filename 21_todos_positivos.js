const numeros = [2, 5, 9, 1, 7];
let todosPositivos = true;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] <= 0) {
    todosPositivos = false;
  }
}

console.log("Todos são positivos?", todosPositivos);
