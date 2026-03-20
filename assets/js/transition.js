// Bouton Hawkins → Upside Down
const toUD = document.getElementById("toUD");
if (toUD) {
  toUD.addEventListener("click", () => {
    window.location.href = "upsidedown.html";
  });
}

// Bouton Upside Down → Hawkins
const toHawkins = document.getElementById("toHawkins");
if (toHawkins) {
  toHawkins.addEventListener("click", () => {
    window.location.href = "hawkins.html";
  });
}
