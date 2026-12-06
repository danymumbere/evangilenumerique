export function saveCreation(data) {
    try {
        const history = JSON.parse(localStorage.getItem("evangile_history") || "[]");
        history.push({ ...data, date: new Date().toISOString() });
        localStorage.setItem("evangile_history", JSON.stringify(history));
    } catch (e) {
        console.error("Erreur de sauvegarde", e);
    }
}

export function getHistory() {
    try {
        return JSON.parse(localStorage.getItem("evangile_history") || "[]");
    } catch (e) {
        return [];
    }
}
