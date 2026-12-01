// Traccia 04 · Il coro dello stadio
// La consegna è nel README, alla voce "04 · Il coro dello stadio".

/*
  STEPS
  1 - chiedo all'utente una parola e un numero di ripetizioni
  2 - in console stampo una riga numerata per ogni ripetizione della parola es "1 Forza" "2Forza"
  3 - Alla fine mostro un alert con dentro tutte le ripetizioni (in una sola riga)
  4 - se il numero isNaN non va
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output


let Parola = prompt("Inserisci una parola")
let Numero = parseInt(prompt("Quante volte la ripeto?"))
let Elenco = " "

if (isNaN(Numero) || !Parola || !Numero) {
  alert("input non valido")
}

else {
  for (let i = 1; i <= Numero; i++) {
    console.log(`${i} . ${Parola}`)
    Elenco = Elenco + " " + Parola
  }
  alert(Elenco)
}