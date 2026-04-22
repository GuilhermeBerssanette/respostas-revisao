const palavra = "abacate";
let contador = 0;

for (let i = 0; i < palavra.length; i++) {
  if (palavra[i].toLowerCase() === "a") {
    contador++;
  }
}

console.log("Quantidade de letras a:", contador);
