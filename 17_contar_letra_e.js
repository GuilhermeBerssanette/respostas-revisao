const texto = "elefante";
let contador = 0;

for (let i = 0; i < texto.length; i++) {
  if (texto[i].toLowerCase() === "e") {
    contador++;
  }
}

console.log("Quantidade de letras e:", contador);
