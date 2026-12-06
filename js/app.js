import { verses } from "./data.js";
import { drawToCanvas } from "./canvas.js";
import { saveCreation, getHistory } from "./storage.js";

// Enregistrement Service Worker et configuration
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/js/sw.js');
}

// Navigation explicite
const navButtons = {
    "nav-editor": "view-editor",
    "nav-library": "view-library",
    "nav-history": "view-history"
};

Object.keys(navButtons).forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".view").forEach(v => v.style.display = "none");
            const targetId = navButtons[id];
            document.getElementById(targetId).style.display = "block";
            if (targetId === "view-history") renderHistory();
            if (targetId === "view-library") renderLibrary();
        });
    }
});

// Éditeur & Initialisation
function generateDefault() {
    const verseInput = document.getElementById("input-verse");
    if (verseInput && !verseInput.value) {
        verseInput.value = verses[0].text;
    }
    const text = verseInput ? verseInput.value : verses[0].text;
    const themeSelect = document.getElementById("select-theme");
    const theme = themeSelect ? themeSelect.value : "classic";
    drawToCanvas("canvas-preview", text, theme);
}

document.addEventListener("DOMContentLoaded", () => {
    generateDefault();
    renderLibrary();
});

// Génération manuelle
document.getElementById("btn-generate").addEventListener("click", () => {
    const text = document.getElementById("input-verse").value || verses[0].text;
    const theme = document.getElementById("select-theme").value;
    const dataUrl = drawToCanvas("canvas-preview", text, theme);
    saveCreation({ text, theme, dataUrl });
});

// Partage
document.getElementById("btn-share-wa").addEventListener("click", () => {
    const text = document.getElementById("input-verse").value;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
});

// Téléchargement
document.getElementById("btn-download").addEventListener("click", () => {
    const canvas = document.querySelector("#canvas-preview canvas");
    if (canvas) {
        const link = document.createElement("a");
        link.download = "verset.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    }
});

function renderLibrary() {
    const list = document.getElementById("list-verses");
    list.innerHTML = verses.map(v => `<li>${v.text} (${v.ref})</li>`).join("");
}

function renderHistory() {
    const container = document.getElementById("history-container");
    const history = getHistory();
    container.innerHTML = history.map(h => `<img src="${h.dataUrl}" width="100">`).join("");
}
