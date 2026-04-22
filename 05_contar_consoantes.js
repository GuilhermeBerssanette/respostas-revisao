const palavra = "javascript";
let quantidadeConsoantes = 0;

for (let i = 0; i < palavra.length; i++) {
  const letra = palavra[i].toLowerCase();

  if (
    letra !== "a" &&
    letra !== "e" &&
    letra !== "i" &&
    letra !== "o" &&
    letra !== "u"
  ) {
    quantidadeConsoantes++;
  }
}

console.log("Quantidade de consoantes:", quantidadeConsoantes);
