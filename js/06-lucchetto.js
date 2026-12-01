// Traccia 06 · Il lucchetto
// La consegna è nel README, alla voce "06 · Il lucchetto".

/*
  STEPS
  1 - Dichiaro la costante con la password "482"
  2 - uso un ciclo while per continuare a chiedere la password finche sbagliata
  3 - se è giusta (alert : Lucchetto aperto!.)


// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output

*/

const Password = 482
let Tentativo = parseInt(prompt("Scrivi la Combinazione"))

while (Password !== Tentativo || !Tentativo || isNaN(Tentativo)) {
  Tentativo = parseInt(prompt("Combinazione Errata, riprovare"))
  console.log("Combinazione sbagliata, riprova")
}
alert("Lucchetto Aperto!")



