const API = 'http://localhost:5000/api';

function showTab(tab) {
  document.getElementById('login-form').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('register-form').style.display = tab === 'register' ? 'block' : 'none';
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1));
  });
  showMensaje('', '');
}

function showMensaje(texto, tipo) {
  const el = document.getElementById('mensaje');
  el.textContent = texto;
  el.className = 'mensaje ' + tipo;
}

async function login() {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !password) return showMensaje('Completa todos los campos', 'error');

  const btn = document.querySelector('#login-form .btn-primary');
  btn.disabled = true;
  btn.textContent = 'Ingresando...';

  try {
    const res  = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) return showMensaje(data.message, 'error');

    localStorage.setItem('token',  data.token);
    localStorage.setItem('nombre', data.user.nombre);
    localStorage.setItem('rol',    data.user.rol);

    showMensaje('¡Bienvenido! Redirigiendo...', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  } catch {
    showMensaje('Error de conexión con el servidor', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Ingresar';
  }
}

async function register() {
  const nombre   = document.getElementById('reg-nombre').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const rol      = document.getElementById('reg-rol').value;

  if (!nombre || !email || !password) return showMensaje('Completa todos los campos', 'error');

  const btn = document.querySelector('#register-form .btn-primary');
  btn.disabled = true;
  btn.textContent = 'Creando cuenta...';

  try {
    const res  = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password, rol })
    });
    const data = await res.json();

    if (!res.ok) return showMensaje(data.message, 'error');

    localStorage.setItem('token',  data.token);
    localStorage.setItem('nombre', data.user.nombre);
    localStorage.setItem('rol',    data.user.rol);

    showMensaje('¡Cuenta creada! Redirigiendo...', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1000);
  } catch {
    showMensaje('Error de conexión con el servidor', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Crear cuenta';
  }
}