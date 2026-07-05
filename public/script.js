const header = document.getElementById('header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 60));

const io = new IntersectionObserver(
  es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }),
  { threshold: .14 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Número de WhatsApp del estudio (cambiar por el real, sin + ni espacios)
const WHATSAPP = '34644587949';

function enviar() {
  const n = document.getElementById('f-nombre').value || '';
  const s = document.getElementById('f-servicio').value || '';
  const m = document.getElementById('f-msg').value || '';
  const t = encodeURIComponent('Hola, soy ' + n + '. Me interesa: ' + s + '. ' + m);
  window.open('https://wa.me/' + WHATSAPP + '?text=' + t, '_blank');
}
