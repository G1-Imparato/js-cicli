// Bonus 2 · Troppo alto, troppo basso
// La consegna è nel README, alla voce "Bonus 2 · Troppo alto, troppo basso".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output

// # Fase di elaborazione
const NumeroComputer = Math.floor(Math.random() * 100) + 1;
console.log("Numero segreto (da togliere alla fine):", NumeroComputer); // Per verificare facilmente!

let Numero = parseInt(prompt("Indovina il Numero tra 1 e 100"));
let Tentativo = 1;

// # Fase di output
while (Numero !== NumeroComputer) {
  if (isNaN(Numero) || Numero < 1 || Numero > 100) {
    alert("Scrivi un numero da 1 a 100");
  }
  else if (Numero > NumeroComputer) {
    alert("Troppo alto");
  }
  else {
    alert("Troppo basso");
  }

  Tentativo = Tentativo + 1;
  Numero = parseInt(prompt("Indovina il Numero tra 1 e 100"));
}

alert(`Indovinato in ${Tentativo} tentativi!`);