// Variabili rese globali per essere accessibili da entrambe le funzioni
let pari = [];
let dispari = [];

function genera() {
    // Reset e acquisizione elementi
    pari = [];
    dispari = [];
    
    const n = parseInt(document.getElementById("numeri").value);
    const form = document.getElementById("formArray");
    const ris = document.getElementById("ris");
    
    // Pulisce i contenitori
    form.innerHTML = '';
    ris.innerHTML = '';

    if (isNaN(n) || n <= 0) {
        alert("Errore: Inserisci un numero intero positivo maggiore di zero per la quantità di numeri.");
        return;
    }

    // Disabilita l'input principale e genera gli input per i numeri dell'array
    document.getElementById("numeri").disabled = true;
    document.getElementById("genera").disabled = true;

    for (let i = 0; i < n; i++) {
        const input = document.createElement("input");
        input.type = "number";
        input.className = "inputArray";
        input.id = "num";
        input.placeholder = "Numero " + (i + 1);
        form.appendChild(input);
        form.appendChild(document.createElement("br"));
    }
    
    // Aggiunge il Bottone Calcola
    const bottoneCalcola = document.createElement("button");
    bottoneCalcola.textContent = "Pari e dispari";
    bottoneCalcola.type = "button";
    bottoneCalcola.onclick = () => PariDispari(); 
    form.appendChild(bottoneCalcola);
}

function PariDispari() {
    pari = [];
    dispari = [];

    // Seleziona tutti gli elementi di input con la classe ".inputArray"
    const inputs = document.querySelectorAll(".inputArray"); 

    // Ciclo per ciascun elemento di input trovato
    for (let input of inputs) {
        let numero = parseInt(input.value); 

        if (numero % 2 == 0) {
            pari.push(numero);
        } else {
             dispari.push(numero);
            }
    }

    // Visualizzazione del risultato
    ris.innerHTML = `I numeri pari sono: ${pari.join(', ')}<br>I numeri dispari sono: ${dispari.join(', ')}`;
    
    // Riabilita i bottoni
    document.getElementById("numeri").disabled = false;
    document.getElementById("genera").disabled = false;
}