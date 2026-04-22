const palavra = "sky";
let temVogal = false;

for (let i = 0; i < palavra.length; i++) {
  const letra = palavra[i].toLowerCase();

  if (
    letra === "a" ||
    letra === "e" ||
    letra === "i" ||
    letra === "o" ||
    letra === "u"
  ) {
    temVogal = true;
  }
}

console.log("Contém pelo menos uma vogal?", temVogal);
