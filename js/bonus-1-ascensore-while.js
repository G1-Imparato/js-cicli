// Bonus 1 · L'ascensore con while
// La consegna è nel README, alla voce "Bonus 1 · L'ascensore con while".

/*
  STEPS
  1 - variabile per chiedere il piano all'utente
  2 - uso while per stampare i piani dallo 0 quello scelto
  3 - alert con messaggio di arrivo
  4 - se non è un numero o negativo stampo "Piano non valido"
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output

let Piano = parseInt(prompt("Quale piano vuoi raggiungere?"))
let TotalePiani = 0


if (isNaN(Piano) || Piano < 0) {
  console.log("piano non raggiungibile")
}
else {
  while (TotalePiani <= Piano) {
    console.log(`Piano ${TotalePiani}`)
    TotalePiani = TotalePiani + 1
  }
  alert(`Piano Raggiunto`)
}