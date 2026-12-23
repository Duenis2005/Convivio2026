const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbyCXJ4_zTJohtOFu5jBIwgXFBqnV_s9Iehrn0QPZ1LaWMgFvSSHqdPX8sZjM7X-5dIvFA/exec";
// Cierre: viernes 25 de diciembre, 1:00 PM (hora de Honduras)
const CIERRE = new Date("2026-12-25T13:00:00-06:00");

const formulario = document.getElementById("formulario");
const boton = document.getElementById("boton");
const estado = document.getElementById("estado");

function revisarCierre() {
  if (new Date() < CIERRE) return false;
  formulario.classList.add("cerrado");
  estado.textContent = "Las confirmaciones ya cerraron. ¡Que Dios te bendiga!";
  return true;
}

revisarCierre();
setInterval(revisarCierre, 30000);

formulario.addEventListener("submit", async e => {
  e.preventDefault();
  if (revisarCierre()) return;

  const datos = new URLSearchParams(new FormData(formulario));
  boton.disabled = true;
  estado.textContent = "Enviando...";

  try {
    const respuesta = await fetch(URL_SCRIPT, { method: "POST", body: datos });
    const resultado = await respuesta.json();
    if (!resultado.ok) throw new Error();
    estado.textContent = "¡Gracias! Te esperamos el domingo.";
    formulario.reset();
  } catch (error) {
    estado.textContent = "No se pudo enviar. Intenta de nuevo.";
  }
  boton.disabled = false;
});

// Aparición al bajar
const observador = new IntersectionObserver(lista => {
  lista.forEach(item => {
    if (item.isIntersecting) item.target.classList.add("visible");
  });
}, { threshold: 0.1 });
document.querySelectorAll(".revela").forEach(el => observador.observe(el));

// Nieve
const lienzo = document.getElementById("nieve");
const ctx = lienzo.getContext("2d");
let copos = [];

function ajustar() {
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
  copos = Array.from({ length: Math.min(150, innerWidth / 6) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2.5 + 1,
    v: Math.random() + 0.4
  }));
}

function nevar() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  ctx.fillStyle = "rgba(255,255,255,.8)";
  copos.forEach(c => {
    c.y = c.y > lienzo.height ? -5 : c.y + c.v;
    c.x += Math.sin(c.y / 40) * 0.4;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(nevar);
}

addEventListener("resize", ajustar);
ajustar();
nevar();
