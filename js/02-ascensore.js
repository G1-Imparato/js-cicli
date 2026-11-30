// Traccia 02 · L'ascensore
// La consegna è nel README, alla voce "02 · L'ascensore".

/*
  STEPS
  1 - variabile per chiedere il piano all'utente
  2 - uso ciclo 4 per stampare i piani dal piano 0 a quello scelto
  3 - alert con messaggio di arrivo 
  4 - se non è un numero o negativo stampo "Piano non valido"
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output


const PianoMassimo = 6
let PianoScelto = parseInt(prompt(`Scegli un Piano da 0 a ${PianoMassimo}`))

if (isNaN(PianoScelto) || PianoScelto < 0 || PianoScelto > PianoMassimo) {
  alert(`Piano non valido`)

}
else {
  for (let i = 0; i <= PianoScelto; i++) {
    console.log(`Piano ${i}`)
  }
  alert(`Piano ${PianoScelto} raggiunto!`)
}
