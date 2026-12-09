// 1. Valore iniziale del counter impostato a 0
let count = 0;

// Variabile che conterrà l'elemento HTML in cui mostreremo il numero
let valueDisplay;

// 2. Funzione dedicata esclusivamente alla visualizzazione del valore aggiornato
function updateDisplay() {
    valueDisplay.textContent = count;
}

// 3. Funzioni dedicate esclusivamente al cambio del valore
function increment() {
    count++;
    updateDisplay();
}

function decrement() {
    count--;
    updateDisplay();
}

// 4. Funzione che crea dinamicamente gli elementi dell'interfaccia nel DOM
function createCounterUI() {
    // Recuperiamo il tag <main id="app"> scritto in index.html
    const app = document.getElementById("app");

    // Creiamo il riquadro contenitore
    const container = document.createElement("div");
    container.className = "counter-container";

    // Creiamo l'elemento che mostra il numero (inizialmente 0)
    valueDisplay = document.createElement("span");
    valueDisplay.className = "counter-value";
    valueDisplay.textContent = count;

    // Creiamo il contenitore per i due pulsanti
    const buttonsGroup = document.createElement("div");
    buttonsGroup.className = "buttons-group";

    // Creiamo il pulsante per decrementare (−)
    const decrementButton = document.createElement("button");
    decrementButton.className = "counter-btn";
    decrementButton.textContent = "−";
    decrementButton.addEventListener("click", decrement);

    // Creiamo il pulsante per incrementare (+)
    const incrementButton = document.createElement("button");
    incrementButton.className = "counter-btn";
    incrementButton.textContent = "+";
    incrementButton.addEventListener("click", increment);

    // Inseriamo i due pulsanti dentro il loro contenitore
    buttonsGroup.appendChild(decrementButton);
    buttonsGroup.appendChild(incrementButton);

    // Inseriamo il valore e il gruppo pulsanti nel riquadro principale
    container.appendChild(valueDisplay);
    container.appendChild(buttonsGroup);

    // Inseriamo tutto dentro <main id="app"> per renderlo visibile nella pagina
    app.appendChild(container);
}

// 5. Avviamo la creazione dell'interfaccia
createCounterUI();
