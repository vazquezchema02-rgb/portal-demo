// Simulación de acceso: no es autenticación real ni protege información privada.
const DEMO_DATE = '2026-12-10';
const DEMO_USER = 'DEMO2026';
const DEMO_PASS = 'Demo123';
const ids = ['login', 'menu', 'grades', 'expired'];
const $ = id => document.getElementById(id);

function active() {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const get = type => parts.find(p => p.type === type).value;
    return `${get('year')}-${get('month')}-${get('day')}` === DEMO_DATE;
  } catch { return false; }
}

function show(id) {
  if (!active()) id = 'expired';
  ids.forEach(x => $(x).hidden = x !== id);
}

function logout() {
  $('form').reset();
  $('error').textContent = '';
  show('login');
}

$('form').addEventListener('submit', e => {
  e.preventDefault();
  if (!active()) { show('expired'); return; }
  if ($('user').value.trim() === DEMO_USER && $('pass').value === DEMO_PASS) {
    $('form').reset();
    $('error').textContent = '';
    show('menu');
  } else {
    $('error').textContent = 'Datos de demostración incorrectos.';
  }
});

$('open').onclick = () => show('grades');
$('back').onclick = () => show('menu');
$('logout').onclick = logout;
$('exit').onclick = logout;
show('login');
setInterval(() => { if (!active()) show('expired'); }, 1000);
document.addEventListener('visibilitychange', () => { if (!active()) show('expired'); });
