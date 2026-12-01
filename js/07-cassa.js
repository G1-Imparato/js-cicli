// Traccia 07 · La cassa del supermercato
// La consegna è nel README, alla voce "07 · La cassa del supermercato".

/*
  STEPS
  1 - Chiedo il prezzo di un prodotto in euro interi
  2 -Se il prezzo inserito non è un numero o "Annulla" o negativo stampa
  "Prezzo non valido"
  3 - Se il prezzo è valido, lo sommi al totale e aumenti di 1
  4 -quando viene scritto 0 iul ciclo si ferma
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output

let Somma = 0
let Prodotto = 0
let Prezzo = parseInt(prompt("Inserisci qui il prezzo"))

while (Prezzo !== 0) {
  if (Prezzo < 0 || isNaN(Prezzo)) {
    console.log("Prezzo non valido")
  }
  else {
    Prodotto++
    Somma = Somma + Prezzo
  }
  Prezzo = parseInt(prompt("Inserisci qui il prezzo"))
}

alert(`Prodotti : ${Prodotto} , Totale complessivo = ${Somma} euro`)