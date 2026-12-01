// Traccia 05 · La media dei voti
// La consegna è nel README, alla voce "05 · La media dei voti".

/*
  STEPS
  1 - Chiedo Quanti voti ha preso
  2 -Chiedo Che voti sono
  3 - Controllo se il numero di voti è un numero (sennò alert : Nessun voto da calcolare)
  4 -mostro alert finale con la media dei voti a un solo decimale
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output


let NumeroVoti = parseInt(prompt("Quanti voti hai preso?"))

if (isNaN(NumeroVoti) || NumeroVoti < 1) {
  alert("Nessun voto da calcolare")
}
else {
  let Somma = 0
  for (let i = 1; i <= NumeroVoti; i++) {
    let Voto = parseint(prompt("Scrivi i voti"))
    Somma = Somma + Voto
    console.log(`Voto ${i} di ${NumeroVoti} : ${Voto}`)
  }
  let Media = Somma / NumeroVoti
  alert(`La media dei tuoi voti è di ${Media.toFixed(1)}`)
}