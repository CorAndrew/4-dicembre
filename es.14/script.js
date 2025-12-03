function genera() {
    let numeri = [];
    const dimensione = 100;
    const maxValore = 20;

    // Caricamento casuale del vettore
    for (let i = 0; i < dimensione; i++) {
        let numCasuale = Math.floor(Math.random() * maxValore) + 1;
        numeri.push(numCasuale);
    }

    // Calcolo della frequenza
    let frequenze = [];
    for (let numero of numeri) {
        if (frequenze[numero]) {
            frequenze[numero]++;
        } else {
            frequenze[numero] = 1;
        }
    }
    let risultato = "";

    // Ordina i numeri per visualizzazione
    for (let i = 1; i <= maxValore; i++) {
        const freq = frequenze[i] || 0; // Frequenza = 0 se non appare
        risultato += `${i} appare ${freq} volte.<br>`;
    }

    // Visualizzazione del risultato
    document.getElementById("ris").innerHTML = risultato;
}