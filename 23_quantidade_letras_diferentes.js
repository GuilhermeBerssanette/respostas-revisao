const palavra = "banana";
const contagem = {};
let diferentes = 0;

for (let i = 0; i < palavra.length; i++) {
  const letra = palavra[i];

  if (!contagem[letra]) {
    contagem[letra] = 1;
    diferentes++;
  }
}

console.log("Quantidade de letras diferentes:", diferentes);
