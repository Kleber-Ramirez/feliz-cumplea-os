document.addEventListener("DOMContentLoaded", () => {
  const portada = document.getElementById("portada");
  const sobre = document.getElementById("sobre");
  const rosas = document.getElementById("rosas");
  const audio = document.getElementById("flores");

  // Cuando se hace click en el sobre
  sobre.addEventListener("click", () => {
    // Ocultar portada
    portada.style.display = "none";

    // Mostrar rosas
    rosas.style.display = "block";

    // Reproducir música
    audio.play().catch(err => {
      console.log("El navegador bloqueó la reproducción:", err);
    });
  });
});
