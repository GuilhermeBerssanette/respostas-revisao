const numeros = [10, 4, 25, 18, 7, 25, 20];
let maior = -Infinity;
let segundoMaior = -Infinity;

for (let i = 0; i < numeros.length; i++) {
  const numero = numeros[i];

  if (numero > maior) {
    segundoMaior = maior;
    maior = numero;
  } else if (numero > segundoMaior && numero < maior) {
    segundoMaior = numero;
  }
}

console.log("Segundo maior valor:", segundoMaior);
