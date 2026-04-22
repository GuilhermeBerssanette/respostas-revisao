const palavra = "abacaxi";
const contagem = {};

for (let i = 0; i < palavra.length; i++) {
  const letra = palavra[i];

  if (contagem[letra]) {
    contagem[letra]++;
  } else {
    contagem[letra] = 1;
  }
}

console.log(contagem);
