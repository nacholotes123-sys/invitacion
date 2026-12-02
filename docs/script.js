// ====== EDITA AQUÍ ======
const FECHA = "2027-01-17T16:00:00";   // año-mes-día T hora (formato 24 h)
const TELEFONO = "5210000000000";      // 52 + tu número a 10 dígitos
// ========================

// Letras de colores en la portada
const colores = ['#e58aab', '#eb9bb7', '#f0acc3', '#f4a8c3', '#f0acc3', '#eb9bb7'];
['l1', 'l2'].forEach(id => {
  const el = document.getElementById(id);
  const texto = el.textContent;
  el.textContent = '';
  [...texto].forEach((letra, i) => {
    const s = document.createElement('span');
    if (letra === ' ') {
      s.innerHTML = '&nbsp;';
    } else {
      s.textContent = letra;
      s.style.color = colores[i % colores.length];
      s.style.animationDelay = (i * 0.1) + 's';
    }
    el.appendChild(s);
  });
});

// Botón de WhatsApp
document.getElementById('wa').href =
  'https://wa.me/' + TELEFONO + '?text=' + encodeURIComponent('¡Hola! Confirmo mi asistencia al cumpleaños 🌸');

// Cuenta regresiva
function actualizar() {
  let t = new Date(FECHA) - new Date();
  if (t < 0) t = 0;
  document.getElementById('d').textContent = Math.floor(t / 86400000);
  document.getElementById('h').textContent = Math.floor((t % 86400000) / 3600000);
  document.getElementById('m').textContent = Math.floor((t % 3600000) / 60000);
}
actualizar();
setInterval(actualizar, 30000);