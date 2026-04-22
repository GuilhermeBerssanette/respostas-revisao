const palavra = "abacaxi";
let novaPalavra = "";

for (let i = 0; i < palavra.length; i++) {
  const letra = palavra[i].toLowerCase();

  if (
    letra === "a" ||
    letra === "e" ||
    letra === "i" ||
    letra === "o" ||
    letra === "u"
  ) {
    novaPalavra += "*";
  } else {
    novaPalavra += palavra[i];
  }
}

console.log("Resultado:", novaPalavra);
