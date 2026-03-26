import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = 'http://localhost:5000/api'

export default function Login() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('login')
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' })
  const [loading, setLoading] = useState(false)

  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [regData,   setRegData]   = useState({ nombre: '', email: '', password: '', rol: 'estudiante' })

  const showMensaje = (texto, tipo) => setMensaje({ texto, tipo })

  const handleLogin = async () => {
    if (!loginData.email || !loginData.password)
      return showMensaje('Completa todos los campos', 'error')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API}/auth/login`, loginData)
      localStorage.setItem('token',  data.token)
      localStorage.setItem('nombre', data.user.nombre)
      localStorage.setItem('rol',    data.user.rol)
      showMensaje('¡Bienvenido! Redirigiendo...', 'success')
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      showMensaje(err.response?.data?.message || 'Error de conexión', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!regData.nombre || !regData.email || !regData.password)
      return showMensaje('Completa todos los campos', 'error')
    setLoading(true)
    try {
      const { data } = await axios.post(`${API}/auth/register`, regData)
      localStorage.setItem('token',  data.token)
      localStorage.setItem('nombre', data.user.nombre)
      localStorage.setItem('rol',    data.user.rol)
      showMensaje('¡Cuenta creada! Redirigiendo...', 'success')
      setTimeout(() => navigate('/dashboard'), 1000)
    } catch (err) {
      showMensaje(err.response?.data?.message || 'Error de conexión', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)'
    }}>
      <div style={{
        background: 'white', borderRadius: '16px', padding: '40px',
        width: '100%', maxWidth: '420px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: 60, height: 60, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '28px', fontWeight: 800, color: 'white', margin: '0 auto 12px'
          }}>L</div>
          <h1 style={{ fontSize: '22px', fontWeight: 700 }}>LectoPro</h1>
          <p style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Instituto Fibonacci</p>
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '8px', marginBottom: '24px',
          background: '#f1f5f9', padding: '4px', borderRadius: '8px'
        }}>
          {['login', 'register'].map(t => (
            <button key={t} onClick={() => { setTab(t); setMensaje({ texto: '', tipo: '' }) }} style={{
              flex: 1, padding: '10px', border: 'none', borderRadius: '6px', fontSize: '14px',
              fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
              background: tab === t ? 'white' : 'transparent',
              color: tab === t ? '#4f46e5' : '#64748b',
              boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'
            }}>
              {t === 'login' ? 'Iniciar sesión' : 'Registrarse'}
            </button>
          ))}
        </div>

        {/* Login form */}
        {tab === 'login' && (
          <div>
            {[
              { label: 'Correo electrónico', key: 'email',    type: 'email',    placeholder: 'correo@fibonacci.edu' },
              { label: 'Contraseña',         key: 'password', type: 'password', placeholder: '••••••••' }
            ].map(({ label, key, type, placeholder }) => (
              <div key={key} style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>{label}</label>
                <input type={type} placeholder={placeholder}
                  value={loginData[key]}
                  onChange={e => setLoginData({ ...loginData, [key]: e.target.value })}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '8px', fontSize: '14px', outline: 'none'
                  }}
                />
              </div>
            ))}
            <button onClick={handleLogin} disabled={loading} style={{
              width: '100%', padding: '12px', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px',
              fontWeight: 600, marginTop: '4px', opacity: loading ? 0.7 : 1
            }}>
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </div>
        )}

        {/* Register form */}
        {tab === 'register' && (
          <div>
            {[
              { label: 'Nombre completo',    key: 'nombre',   type: 'text',     placeholder: 'Tu nombre completo' },
              { label: 'Correo electrónico', key: 'email',    type: 'email',    placeholder: 'correo@fibonacci.edu' },
              { label: 'Contraseña',         key: 'password', type: 'password', placeholder: '••••••••' }
            ].map(({ label, key, type, placeholder }) => (
              <div key={key} style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>{label}</label>
                <input type={type} placeholder={placeholder}
                  value={regData[key]}
                  onChange={e => setRegData({ ...regData, [key]: e.target.value })}
                  style={{
                    width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0',
                    borderRadius: '8px', fontSize: '14px', outline: 'none'
                  }}
                />
              </div>
            ))}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Rol</label>
              <select value={regData.rol} onChange={e => setRegData({ ...regData, rol: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '14px' }}>
                <option value="estudiante">Estudiante</option>
                <option value="profesor">Profesor</option>
              </select>
            </div>
            <button onClick={handleRegister} disabled={loading} style={{
              width: '100%', padding: '12px', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px',
              fontWeight: 600, opacity: loading ? 0.7 : 1
            }}>
              {loading ? 'Creando cuenta...' : 'Crear cuenta'}
            </button>
          </div>
        )}

        {/* Mensaje */}
        {mensaje.texto && (
          <div style={{
            marginTop: '14px', padding: '10px 14px', borderRadius: '8px',
            fontSize: '13px', textAlign: 'center',
            background: mensaje.tipo === 'error' ? '#fef2f2' : '#f0fdf4',
            color:      mensaje.tipo === 'error' ? '#dc2626' : '#16a34a'
          }}>
            {mensaje.texto}
          </div>
        )}
      </div>
    </div>
  )
}