function eseguiAnalisi() {
    // Inizializzazione dei Vettori
    const dimensioneV1 = 100;
    const dimensioneV2 = 10;
    let v1 = [];
    
    // Inizializza il vettore v2
    // v2[0] conterrà 1-9
    // v2[9] conterrà 90-99
    let v2 = new Array(dimensioneV2).fill(0); 

    // Caricamento casuale di V1
    for (let i = 0; i < dimensioneV1; i++) {
        // Genera un numero intero casuale tra 1 e 100
        let numeroCasuale = Math.floor(Math.random() * 100) + 1;
        v1.push(numeroCasuale);
    }

    // Analisi di V1 e riempimento di V2
    for (let numero of v1) {
        // Calcola l'indice del vettore v2 in base al numero.
        let indice;

        if (numero >= 1 && numero <= 100) {
            if (numero === 100) {
                indice = 9; 
            } else {
                if (numero < 10) {
                    indice = 0; // Numeri 1-9
                } else {
                    indice = Math.floor(numero / 10);
                }
            }
            
            // Incrementa il contatore nell'indice appropriato
            v2[indice]++;
        }
    }
    

    let outputV2 = '';
    for (let i = 0; i < dimensioneV2; i++) {
        if (i == 0) {
            // Fascia 1
            outputV2 += `${v2[i]} `;
        } else if (i == 9) {
            // Fascia 10
            outputV2 += `${v2[i]} `;
        }
        else {
            // Fasce intermedie
            outputV2 += `${v2[i]} `;
        }
    }
    
    document.getElementById("risultatoV2").textContent = outputV2;
}