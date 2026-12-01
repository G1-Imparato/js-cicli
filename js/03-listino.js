// Traccia 03 · Il listino dei biglietti
// La consegna è nel README, alla voce "03 · Il listino dei biglietti".

/*
  STEPS
  1 - Prima cosa, imposto il LimiteBiglietti
  2 - Seconda cosa,  chiedo all utente il costo del singolo biglietto
  3 - metto un ciclo for che da uno arrivi a 10, in cui il 1 vale il costo del singolo
  4 - scrivo in console.log il costo moltiplicato
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output

const LimiteBiglietti = 10
let CostoBiglietto = parseInt(prompt("Inserisci il costo del biglietto"))

if (isNaN(CostoBiglietto) || CostoBiglietto < 1) {
  alert(`Non è un numero o numero biglietti non consono`)
}
else {
  for (let i = 1; i <= LimiteBiglietti; i++) {
    console.log(`Quantità ${i}: ${i * CostoBiglietto} €`)
  }
}
