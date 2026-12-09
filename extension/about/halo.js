// Halo Spaces – Info-Fenster. Texte und Knöpfe verbindet die Erweiterung,
// sobald das Fenster geladen ist (die Seite selbst hat keine Sonderrechte).
"use strict";

// Escape schließt das Fenster; ist die Fläche unter „Say Thanks“ offen,
// klappt Escape zuerst nur sie zu (halofenster.js)
window.addEventListener("keydown", event => {
  if (event.key == "Escape" && !document.getElementById("thanks-fold")?.classList.contains("open")) {
    window.close();
  }
});
