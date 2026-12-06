export function drawToCanvas(containerId, text, theme) {
    const container = document.getElementById(containerId);
    container.innerHTML = ""; // Nettoyage
    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");
    
    // Fond selon thème
    ctx.fillStyle = theme === "classic" ? "#fdf6e3" : theme === "modern" ? "#2c3e50" : "#27ae60";
    ctx.fillRect(0, 0, 300, 300);
    
    // Texte
    ctx.fillStyle = theme === "classic" ? "#333" : "#fff";
    ctx.font = "20px serif";
    ctx.textAlign = "center";
    ctx.fillText(text, 150, 150);
    
    container.appendChild(canvas);
    return canvas.toDataURL("image/png");
}
