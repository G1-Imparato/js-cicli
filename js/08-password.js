// Traccia 08 · La password in 3 tentativi
// La consegna è nel README, alla voce "08 · La password in 3 tentativi".

/*
  STEPS
  1 - dichiaro la password, in questo caso "segreta26"
  2 - dichiaro il limite massimo di 3 tentativi
  3 -a ogni tentativo stampo in console i tentativi rimasti es 3..2..1
  4 - in fine se l'utente riesce ad entrare, alert(Benventuto)
  5- se non riesce, dopo i 3, alert(Bloccato)
*/

// # Fase di preparazione


// # Fase di raccolta dati


// # Fase di elaborazione


// # Fase di output

const Password = "segreta26"
let LimiteTentativi = 3
let Tentativo = prompt("Inserisci la password corretta")

while (Password !== Tentativo && LimiteTentativi > 1) {
  LimiteTentativi = LimiteTentativi - 1
  Tentativo = prompt(`Hai sbagliato, ti rimangono ${LimiteTentativi} riamsti`)
}
if (Password === Tentativo) {
  alert("Benvenuto")
}

else {
  alert("Bloccato")
}