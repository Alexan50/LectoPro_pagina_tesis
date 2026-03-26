import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = 'http://localhost:5000/api'

export default function Dashboard() {
  const navigate = useNavigate()
  const [pagina, setPagina] = useState('lector')
  const nombre = localStorage.getItem('nombre') || 'Usuario'
  const rol = localStorage.getItem('rol') || 'estudiante'
  const token = localStorage.getItem('token')

  const logout = () => { localStorage.clear(); navigate('/') }

  const navItems = [
    { id: 'lector',    icon: '📖', label: 'Lector Inteligente' },
    { id: 'historial', icon: '📂', label: 'Mis Documentos' },
    ...(rol === 'profesor' ? [
      { id: 'estudiantes', icon: '👥', label: 'Estudiantes' },
      { id: 'cursos',      icon: '📚', label: 'Cursos' },
      { id: 'reportes',    icon: '📊', label: 'Reportes' },
    ] : [])
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f1f5f9' }}>

      {/* HEADER */}
      {/* HEADER — igual al Landing */}
<header style={{
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '0 60px', height: '68px', position: 'sticky', top: 0, zIndex: 100,
  background: 'rgba(255,255,255,0.97)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
}}>
  {/* Logo */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{
        width: 36, height: 36, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
        borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontWeight: 800, fontSize: '18px'
      }}>L</div>
      <span style={{ fontSize: '22px', fontWeight: 800, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>LectoPro</span>
    </div>

    {/* Nav links */}
    <div style={{ display: 'flex', gap: '4px' }}>
      {navItems.map(item => (
        <button key={item.id} onClick={() => setPagina(item.id)} style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '8px 14px', borderRadius: '8px', border: 'none',
          fontSize: '14px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
          background: pagina === item.id ? 'rgba(79,70,229,0.1)' : 'transparent',
          color: pagina === item.id ? '#4f46e5' : '#64748b'
        }}
          onMouseEnter={e => { if (pagina !== item.id) e.currentTarget.style.color = '#4f46e5' }}
          onMouseLeave={e => { if (pagina !== item.id) e.currentTarget.style.color = '#64748b' }}>
          <span>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </div>
  </div>

  {/* Usuario y logout */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
    <div style={{ textAlign: 'right' }}>
      <div style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>{nombre}</div>
      <div style={{ fontSize: '11px', color: '#64748b' }}>
        {rol === 'profesor' ? '👨‍🏫 Profesor' : '🎓 Estudiante'}
      </div>
    </div>
    <div style={{
      width: 36, height: 36, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
      borderRadius: '50%', display: 'flex', alignItems: 'center',
      justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '15px'
    }}>
      {nombre.charAt(0).toUpperCase()}
    </div>
    <button onClick={logout} style={{
      background: 'none', border: '1.5px solid #e2e8f0',
      color: '#64748b', fontSize: '13px', fontWeight: 600,
      padding: '7px 14px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s'
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.color = '#ef4444' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#64748b' }}>
      🚪 Salir
    </button>
  </div>
</header>

      {/* CONTENIDO */}
      <main style={{ flex: 1, padding: '32px', maxWidth: '1400px', width: '100%', margin: '0 auto' }}>
        {pagina === 'lector'      && <Lector     token={token} />}
        {pagina === 'historial'   && <Historial   token={token} />}
        {pagina === 'estudiantes' && <Estudiantes token={token} />}
        {pagina === 'cursos'      && <Cursos />}
        {pagina === 'reportes'    && <Reportes    token={token} />}
      </main>

      {/* FOOTER — igual al Landing */}
<footer style={{ background: '#0f172a', color: 'white', padding: '40px 60px', textAlign: 'center' }}>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '12px' }}>
    <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '18px' }}>L</div>
    <span style={{ fontSize: '22px', fontWeight: 800 }}>LectoPro</span>
  </div>
  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginBottom: '4px' }}>Sistema de Comprensión Lectora Inteligente</p>
  <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>Instituto de Educación Superior Privado Fibonacci © 2025</p>
</footer>

    </div>
  )
}

// ── LECTOR ──
function Lector({ token }) {
  const [texto,    setTexto]    = useState('')
  const [titulo,   setTitulo]   = useState('')
  const [analisis, setAnalisis] = useState(null)
  const [loading,  setLoading]  = useState(false)

  const analizar = async () => {
    if (!texto) return alert('Ingresa un texto para analizar')
    if (texto.length < 100) return alert('El texto debe tener al menos 100 caracteres')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API}/llm/analizar`,
        { texto, titulo },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setAnalisis(data.analisis)
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message))
    } finally {
      setLoading(false)
    }
  }

  const cargarArchivo = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setTexto(ev.target.result)
      setTitulo(file.name.replace('.txt', ''))
    }
    reader.readAsText(file)
  }

  const textoSubrayado = () => {
    if (!analisis) return ''
    let html = texto.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    const frags = [
      ...analisis.ideas_principales.map(i => ({ texto: i.texto, clase: 'principal' })),
      ...analisis.ideas_secundarias.map(i => ({ texto: i.texto, clase: 'secundaria' })),
      ...analisis.conceptos_clave.map(i =>   ({ texto: i.texto, clase: 'concepto' })),
    ].sort((a,b) => b.texto.length - a.texto.length)

    const colores = { principal: '#fef08a', secundaria: '#bfdbfe', concepto: '#bbf7d0' }
    frags.forEach(({ texto: f, clase }) => {
      if (!f || f.length < 3) return
      const esc   = f.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      const regex = new RegExp(esc.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), 'g')
      html = html.replace(regex, `<mark style="background:${colores[clase]};border-radius:3px;padding:1px 3px">${esc}</mark>`)
    })
    return html.replace(/\n/g,'<br>')
  }

  return (
    <div>
      {/* PAGE HEADER */}
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#1e293b' }}>📖 Lector Inteligente</h2>
        <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
          Sube un texto y la IA identificará ideas principales, secundarias y conceptos clave
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: analisis ? '1fr 340px' : '1fr', gap: '24px', alignItems: 'start' }}>
        <div>
          {!analisis && (
            <div style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: '#1e293b' }}>📝 Ingresa tu texto</h3>

              <div onClick={() => document.getElementById('file-input').click()} style={{
                border: '2px dashed #c7d2fe', borderRadius: '12px', padding: '36px',
                textAlign: 'center', cursor: 'pointer', marginBottom: '20px',
                background: '#fafaff', transition: 'all 0.2s'
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#4f46e5'; e.currentTarget.style.background = '#f0f0ff' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#c7d2fe'; e.currentTarget.style.background = '#fafaff' }}>
                <div style={{ fontSize: '44px', marginBottom: '10px' }}>📄</div>
                <p style={{ color: '#4f46e5', fontSize: '14px', fontWeight: 600 }}>Haz clic para subir un archivo <strong>.txt</strong></p>
                <p style={{ color: '#94a3b8', fontSize: '12px', marginTop: '4px' }}>o escribe directamente abajo</p>
              </div>
              <input id="file-input" type="file" accept=".txt" style={{ display: 'none' }} onChange={cargarArchivo} />

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>Título del documento</label>
                <input type="text" placeholder="Ej: Capítulo 3 — Fotosíntesis"
                  value={titulo} onChange={e => setTitulo(e.target.value)}
                  style={{ width: '100%', padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor = '#4f46e5'}
                  onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <textarea placeholder="Pega o escribe el texto aquí..." value={texto}
                onChange={e => setTexto(e.target.value)}
                style={{ width: '100%', padding: '14px', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '14px', lineHeight: 1.7, resize: 'vertical', minHeight: '220px', fontFamily: 'inherit', outline: 'none', transition: 'border-color 0.2s' }}
                onFocus={e => e.target.style.borderColor = '#4f46e5'}
                onBlur={e => e.target.style.borderColor = '#e2e8f0'}
              />

              <button onClick={analizar} disabled={loading} style={{
                width: '100%', padding: '14px',
                background: loading ? '#94a3b8' : 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                color: 'white', border: 'none', borderRadius: '10px',
                fontSize: '15px', fontWeight: 700, marginTop: '16px',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: loading ? 'none' : '0 4px 15px rgba(79,70,229,0.3)',
                transition: 'all 0.2s'
              }}>
                {loading ? '⏳ Analizando con IA...' : '✨ Analizar con IA'}
              </button>
            </div>
          )}

          {analisis && (
            <div style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700 }}>📌 Texto analizado</h3>
                <button onClick={() => setAnalisis(null)} style={{
                  background: '#f1f5f9', border: 'none', borderRadius: '8px',
                  padding: '8px 16px', fontSize: '13px', fontWeight: 600,
                  cursor: 'pointer', color: '#4f46e5'
                }}>← Analizar otro</button>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
                {[['#fef08a','#d97706','Idea principal'],['#bfdbfe','#3b82f6','Idea secundaria'],['#bbf7d0','#10b981','Concepto clave']].map(([bg, border, label]) => (
                  <span key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: '#374151' }}>
                    <span style={{ width: 14, height: 14, borderRadius: 3, background: bg, border: `1px solid ${border}`, display: 'inline-block' }}/>
                    {label}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: '15px', lineHeight: 2 }}
                dangerouslySetInnerHTML={{ __html: textoSubrayado() }} />
            </div>
          )}
        </div>

        {analisis && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '12px' }}>📋 Resumen</h3>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: '#64748b', background: '#f8fafc', padding: '14px', borderRadius: '10px' }}>
                {analisis.resumen}
              </p>
            </div>
            {[
              { title: '💡 Ideas principales', items: analisis.ideas_principales, bg: '#fef08a', color: '#92400e', border: '#d97706' },
              { title: '🔵 Ideas secundarias', items: analisis.ideas_secundarias, bg: '#bfdbfe', color: '#1e40af', border: '#3b82f6' },
              { title: '🟢 Conceptos clave',   items: analisis.conceptos_clave,   bg: '#bbf7d0', color: '#065f46', border: '#10b981' },
            ].map(({ title, items, bg, color, border }) => (
              <div key={title} style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '12px', color }}>{title}</h3>
                {items.map((item, i) => (
                  <div key={i} style={{ background: bg, borderRadius: '8px', padding: '8px 12px', marginBottom: '8px', fontSize: '13px', lineHeight: 1.5, borderLeft: `3px solid ${border}` }}>
                    {item.texto}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── HISTORIAL ──
function Historial({ token }) {
  const [docs,    setDocs]    = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${API}/llm/historial`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setDocs(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#1e293b' }}>📂 Mis Documentos</h2>
        <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Historial de textos analizados</p>
      </div>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>⏳</div>Cargando...
        </div>
      ) : docs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8', background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
          <div style={{ fontSize: '16px', fontWeight: 600 }}>No tienes documentos analizados aún</div>
          <div style={{ fontSize: '14px', marginTop: '8px' }}>Analiza tu primer texto en el Lector Inteligente</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))', gap: '16px' }}>
          {docs.map(doc => (
            <div key={doc.id} style={{
              background: 'white', borderRadius: '16px', padding: '20px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0',
              cursor: 'pointer', transition: 'all 0.2s',
              borderTop: '3px solid #4f46e5'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>📄 {doc.titulo}</h4>
                <span style={{ background: '#f0fdf4', color: '#16a34a', fontSize: '11px', fontWeight: 700, padding: '3px 8px', borderRadius: '20px' }}>✓</span>
              </div>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.5 }}>
                {doc.resumen ? doc.resumen.substring(0, 100) + '...' : 'Sin resumen'}
              </p>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                📅 {new Date(doc.created_at).toLocaleDateString('es-PE')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── ESTUDIANTES ──
function Estudiantes({ token }) {
  const [lista,   setLista]   = useState([])
  const [filtro,  setFiltro]  = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${API}/auth/usuarios`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setLista(r.data.filter(u => u.rol === 'estudiante')))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtrados = lista.filter(u =>
    u.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    u.email.toLowerCase().includes(filtro.toLowerCase())
  )

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#1e293b' }}>👥 Gestión de Estudiantes</h2>
        <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Administra los estudiantes del instituto</p>
      </div>

      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <input placeholder="🔍 Buscar estudiante..." value={filtro} onChange={e => setFiltro(e.target.value)}
            style={{ width: '300px', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '14px', outline: 'none' }}
            onFocus={e => e.target.style.borderColor = '#4f46e5'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />
          <div style={{ fontSize: '13px', color: '#64748b', background: '#f8fafc', padding: '8px 16px', borderRadius: '8px' }}>
            {filtrados.length} estudiante{filtrados.length !== 1 ? 's' : ''}
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: 'linear-gradient(135deg, #f8fafc, #f0f4ff)' }}>
              {['#','Nombre','Correo','Registro'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 16px', color: '#4f46e5', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Cargando...</td></tr>
            ) : filtrados.length === 0 ? (
              <tr><td colSpan={4} style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>Sin estudiantes registrados</td></tr>
            ) : filtrados.map((u, i) => (
              <tr key={u.id} style={{ borderTop: '1px solid #f1f5f9', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#fafaff'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '14px 16px', color: '#94a3b8', fontSize: '13px' }}>{i + 1}</td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '13px', fontWeight: 700 }}>
                      {u.nombre.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontWeight: 600, color: '#1e293b' }}>{u.nombre}</span>
                  </div>
                </td>
                <td style={{ padding: '14px 16px', color: '#64748b' }}>{u.email}</td>
                <td style={{ padding: '14px 16px', color: '#64748b' }}>{new Date(u.created_at).toLocaleDateString('es-PE')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── CURSOS ──
function Cursos() {
  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#1e293b' }}>📚 Gestión de Cursos</h2>
        <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Administra los cursos del instituto</p>
      </div>
      <div style={{ background: 'white', borderRadius: '16px', padding: '60px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚧</div>
        <div style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>Módulo en desarrollo</div>
        <div style={{ fontSize: '14px', color: '#64748b' }}>El módulo de gestión de cursos estará disponible próximamente</div>
      </div>
    </div>
  )
}

// ── REPORTES ──
function Reportes({ token }) {
  const [docs,     setDocs]     = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` }
        const [docsRes, usersRes] = await Promise.all([
          axios.get(`${API}/llm/todos`,     { headers }),
          axios.get(`${API}/auth/usuarios`, { headers })
        ])
        setDocs(docsRes.data)
        setUsuarios(usersRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const hoy    = new Date().toDateString()
  const semana = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)

  const actividadPorDia = () => {
    const mapa = {}
    docs.forEach(d => {
      const fecha = new Date(d.created_at).toLocaleDateString('es-PE')
      mapa[fecha] = (mapa[fecha] || 0) + 1
    })
    return Object.entries(mapa).slice(-7).map(([fecha, cantidad]) => ({ fecha, cantidad }))
  }

  const docsPorEstudiante = () => {
    const mapa = {}
    docs.forEach(d => {
      mapa[d.usuario_id] = (mapa[d.usuario_id] || 0) + 1
    })
    return Object.entries(mapa).map(([uid, cantidad]) => {
      const user = usuarios.find(u => u.id === parseInt(uid))
      return { nombre: user?.nombre || 'Usuario', cantidad }
    }).sort((a, b) => b.cantidad - a.cantidad).slice(0, 5)
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>⏳</div>Cargando reportes...
    </div>
  )

  return (
    <div>
      <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#1e293b' }}>📊 Reportes</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>Estadísticas de uso del sistema</p>
        </div>
        <div style={{ fontSize: '13px', color: '#64748b', background: 'white', padding: '8px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          📅 {new Date().toLocaleDateString('es-PE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Total análisis', value: docs.length,                                                             color: '#4f46e5', bg: '#ede9fe', icon: '📄' },
          { label: 'Análisis hoy',   value: docs.filter(d => new Date(d.created_at).toDateString() === hoy).length, color: '#10b981', bg: '#dcfce7', icon: '📊' },
          { label: 'Esta semana',    value: docs.filter(d => new Date(d.created_at) >= semana).length,              color: '#f59e0b', bg: '#fef9c3', icon: '📈' },
          { label: 'Estudiantes',    value: usuarios.filter(u => u.rol === 'estudiante').length || '—',             color: '#ef4444', bg: '#fee2e2', icon: '👥' },
        ].map(({ label, value, color, bg, icon }) => (
          <div key={label} style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', borderTop: `3px solid ${color}` }}>
            <div style={{ width: 44, height: 44, background: bg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', marginBottom: '12px' }}>{icon}</div>
            <div style={{ fontSize: '32px', fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
            <div style={{ color: '#64748b', fontSize: '13px', marginTop: '6px' }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px', color: '#1e293b' }}>📈 Actividad últimos 7 días</h3>
          {actividadPorDia().length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>Sin datos aún</div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '160px' }}>
              {actividadPorDia().map(({ fecha, cantidad }) => {
                const max = Math.max(...actividadPorDia().map(d => d.cantidad))
                const altura = max > 0 ? (cantidad / max) * 140 : 0
                return (
                  <div key={fecha} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#4f46e5' }}>{cantidad}</div>
                    <div style={{ width: '100%', height: `${altura}px`, background: 'linear-gradient(180deg, #4f46e5, #7c3aed)', borderRadius: '4px 4px 0 0', minHeight: '4px' }}/>
                    <div style={{ fontSize: '10px', color: '#94a3b8', textAlign: 'center' }}>{fecha.split('/').slice(0,2).join('/')}</div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px', color: '#1e293b' }}>🏆 Top estudiantes más activos</h3>
          {docsPorEstudiante().length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>Sin datos aún</div>
          ) : docsPorEstudiante().map(({ nombre, cantidad }, i) => {
            const max = docsPorEstudiante()[0].cantidad
            const pct = (cantidad / max) * 100
            const medallas = ['🥇','🥈','🥉','4️⃣','5️⃣']
            return (
              <div key={nombre} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>{medallas[i]} {nombre}</span>
                  <span style={{ fontSize: '13px', color: '#64748b' }}>{cantidad} análisis</span>
                </div>
                <div style={{ background: '#f1f5f9', borderRadius: '6px', height: '8px' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #4f46e5, #7c3aed)', borderRadius: '6px' }}/>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: '#1e293b' }}>🕐 Actividad reciente</h3>
        {docs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#94a3b8' }}>Sin actividad aún</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: 'linear-gradient(135deg, #f8fafc, #f0f4ff)' }}>
                {['Documento','Fecha','Estado'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '12px 16px', color: '#4f46e5', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {docs.slice(0, 10).map(d => (
                <tr key={d.id} style={{ borderTop: '1px solid #f1f5f9', transition: 'background 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafaff'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, color: '#1e293b' }}>📄 {d.titulo}</td>
                  <td style={{ padding: '12px 16px', color: '#64748b' }}>{new Date(d.created_at).toLocaleDateString('es-PE')}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ background: '#dcfce7', color: '#16a34a', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>
                      ✓ Analizado
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}