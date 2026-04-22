const palavra = "computador";
let vogais = "";

for (let i = 0; i < palavra.length; i++) {
  const letra = palavra[i].toLowerCase();

  if (
    letra === "a" ||
    letra === "e" ||
    letra === "i" ||
    letra === "o" ||
    letra === "u"
  ) {
    vogais += letra;
  }
}

console.log("Somente vogais:", vogais);
