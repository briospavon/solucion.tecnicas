const WHATSAPP = "5491158712345";

const videos = document.querySelectorAll("video");
videos.forEach((v) => v.addEventListener("play", () => videos.forEach((o) => o !== v && o.pause())));

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = e.target.nombre.value.trim();
  const zona = e.target.zona.value.trim();
  const problema = e.target.problema.value.trim();
  const aviso = document.getElementById("aviso");
  if (!nombre || !zona || !problema) { aviso.textContent = "Completá tu nombre, zona y el problema."; return; }
  const texto = `Hola, soy ${nombre} (Zona: ${zona}). Mi problema: ${problema}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  aviso.textContent = "Se abrió WhatsApp. Tocá enviar para que nos llegue.";
});
