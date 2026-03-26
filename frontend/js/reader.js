// ── NAVEGACIÓN ──
function showPage(page) {
  ['lector','historial','estudiantes','cursos','reportes'].forEach(p => {
    document.getElementById(`page-${p}`).style.display = 'none';
  });
  document.getElementById(`page-${page}`).style.display = 'block';

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  event.currentTarget.classList.add('active');

  if (page === 'historial')   cargarHistorial();
  if (page === 'estudiantes') cargarEstudiantes();
  if (page === 'reportes')    cargarReportes();
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  const token  = localStorage.getItem('token');
  const nombre = localStorage.getItem('nombre');
  const rol    = localStorage.getItem('rol');

  if (!token) return window.location.href = 'index.html';

  document.getElementById('sidebar-nombre').textContent = nombre || 'Usuario';
  document.getElementById('sidebar-rol').textContent    = rol === 'profesor' ? '👨‍🏫 Profesor' : '🎓 Estudiante';

  if (rol === 'profesor') {
    document.getElementById('menu-profesor').style.display = 'block';
  }
});

function logout() {
  localStorage.clear();
  window.location.href = 'index.html';
}

// ── CARGAR ARCHIVO TXT ──
function cargarArchivo(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('texto-input').value = e.target.result;
    document.getElementById('titulo-doc').value  = file.name.replace('.txt', '');
  };
  reader.readAsText(file);
}

// ── ANALIZAR TEXTO ──
async function analizarTexto() {
  const texto  = document.getElementById('texto-input').value.trim();
  const titulo = document.getElementById('titulo-doc').value.trim();

  if (!texto) return alert('Por favor ingresa un texto para analizar');
  if (texto.length < 100) return alert('El texto debe tener al menos 100 caracteres');

  const btn = document.querySelector('.btn-analizar');
  btn.disabled    = true;
  btn.textContent = '⏳ Analizando con IA...';

  try {
    const token = localStorage.getItem('token');
    const res   = await fetch(`http://localhost:5000/api/llm/analizar`, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ texto, titulo })
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    mostrarResultado(texto, data.analisis);

  } catch (err) {
    alert('Error: ' + err.message);
  } finally {
    btn.disabled    = false;
    btn.textContent = '✨ Analizar con IA';
  }
}

// ── MOSTRAR RESULTADO CON SUBRAYADO ──
function mostrarResultado(texto, analisis) {
  const fragmentos = [];

  analisis.ideas_principales.forEach(i =>
    fragmentos.push({ texto: i.texto, tipo: 'principal' }));
  analisis.ideas_secundarias.forEach(i =>
    fragmentos.push({ texto: i.texto, tipo: 'secundaria' }));
  analisis.conceptos_clave.forEach(i =>
    fragmentos.push({ texto: i.texto, tipo: 'concepto' }));

  fragmentos.sort((a, b) => b.texto.length - a.texto.length);

  let textoHTML = escapeHTML(texto);
  fragmentos.forEach(({ texto: frag, tipo }) => {
    if (!frag || frag.length < 3) return;
    const escaped = escapeHTML(frag);
    const regex   = new RegExp(escaped.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const clase   = tipo === 'principal'  ? 'highlight-principal'  :
                    tipo === 'secundaria' ? 'highlight-secundaria' :
                                           'highlight-concepto';
    textoHTML = textoHTML.replace(regex, `<mark class="${clase}">${escaped}</mark>`);
  });

  document.getElementById('texto-subrayado').innerHTML =
    textoHTML.replace(/\n/g, '<br>');

  document.getElementById('resumen-contenido').textContent = analisis.resumen;

  llenarLista('lista-principales', analisis.ideas_principales,  'principal');
  llenarLista('lista-secundarias', analisis.ideas_secundarias,  'secundaria');
  llenarLista('lista-conceptos',   analisis.conceptos_clave,    'concepto');

  document.getElementById('card-resultado').style.display = 'block';
  document.getElementById('panel-resumen').style.display  = 'block';
  document.getElementById('card-resultado').scrollIntoView({ behavior: 'smooth' });
}

function llenarLista(id, items, tipo) {
  const ul = document.getElementById(id);
  ul.innerHTML = items.length === 0
    ? `<li class="${tipo}" style="color:var(--text-light)">No se encontraron elementos</li>`
    : items.map(i => `<li class="${tipo}">• ${i.texto}</li>`).join('');
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── HISTORIAL ──
async function cargarHistorial() {
  const grid = document.getElementById('historial-grid');
  grid.innerHTML = '<div class="loading"><div class="spinner"></div><span>Cargando...</span></div>';

  try {
    const token = localStorage.getItem('token');
    const res   = await fetch(`http://localhost:5000/api/llm/historial`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const docs  = await res.json();

    if (docs.length === 0) {
      grid.innerHTML = '<p style="color:var(--text-light)">No tienes documentos analizados aún.</p>';
      return;
    }

    grid.innerHTML = docs.map(doc => `
      <div class="doc-card">
        <h4>📄 ${doc.titulo}</h4>
        <p>${doc.resumen ? doc.resumen.substring(0, 100) + '...' : 'Sin resumen'}</p>
        <div class="fecha">📅 ${new Date(doc.created_at).toLocaleDateString('es-PE')}</div>
      </div>
    `).join('');
  } catch {
    grid.innerHTML = '<p style="color:var(--danger)">Error al cargar documentos.</p>';
  }
}

// ── ESTUDIANTES ──
let estudiantesData = [];

async function cargarEstudiantes() {
  try {
    const token = localStorage.getItem('token');
    const res   = await fetch(`http://localhost:5000/api/auth/usuarios`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data  = await res.json();
    estudiantesData = data.filter(u => u.rol === 'estudiante');
    renderTablaEstudiantes(estudiantesData);
  } catch {
    document.getElementById('tabla-estudiantes').innerHTML =
      '<tr><td colspan="4" style="color:var(--danger); text-align:center">Error al cargar</td></tr>';
  }
}

function renderTablaEstudiantes(lista) {
  const tbody = document.getElementById('tabla-estudiantes');
  tbody.innerHTML = lista.length === 0
    ? '<tr><td colspan="4" style="text-align:center; color:var(--text-light); padding:20px">Sin estudiantes registrados</td></tr>'
    : lista.map(u => `
        <tr>
          <td><strong>${u.nombre}</strong></td>
          <td>${u.email}</td>
          <td>—</td>
          <td>${new Date(u.created_at).toLocaleDateString('es-PE')}</td>
        </tr>
      `).join('');
}

function filtrarEstudiantes() {
  const q = document.getElementById('buscar-estudiante').value.toLowerCase();
  renderTablaEstudiantes(
    estudiantesData.filter(u =>
      u.nombre.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    )
  );
}

// ── REPORTES ──
async function cargarReportes() {
  try {
    const token = localStorage.getItem('token');
    const res   = await fetch(`http://localhost:5000/api/llm/historial`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const docs  = await res.json();
    const hoy   = new Date().toDateString();

    document.getElementById('stat-docs').textContent =
      docs.length;
    document.getElementById('stat-hoy').textContent  =
      docs.filter(d => new Date(d.created_at).toDateString() === hoy).length;
    document.getElementById('stat-users').textContent = '—';

    document.getElementById('actividad-reciente').innerHTML =
      docs.slice(0, 5).map(d => `
        <div style="padding:10px 0; border-bottom:1px solid var(--border)">
          📄 <strong>${d.titulo}</strong>
          <span style="float:right; color:var(--text-light); font-size:12px">
            ${new Date(d.created_at).toLocaleDateString('es-PE')}
          </span>
        </div>
      `).join('') || 'Sin actividad reciente';
  } catch {
    document.getElementById('actividad-reciente').textContent = 'Error al cargar';
  }
}