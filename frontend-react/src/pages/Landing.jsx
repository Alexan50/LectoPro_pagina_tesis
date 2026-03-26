import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: '#1e293b', background: 'white', overflowX: 'hidden' }}>

     <nav style={{
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '0 60px', height: '68px', position: 'sticky', top: 0, zIndex: 100,
  background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
  backdropFilter: scrolled ? 'blur(10px)' : 'none',
  boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
  transition: 'all 0.3s'
}}>
  <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{
        width: 36, height: 36, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
        borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontWeight: 800, fontSize: '18px'
      }}>L</div>
      <span style={{ fontSize: '22px', fontWeight: 800, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>LectoPro</span>
    </div>
    <div style={{ display: 'flex', gap: '32px' }}>
      {[['#caracteristicas','Características'],['#como-funciona','¿Cómo funciona?'],['#ventajas','Ventajas']].map(([href, label]) => (
        <a key={href} href={href} style={{ color: '#64748b', fontSize: '15px', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={e => e.target.style.color = '#4f46e5'}
          onMouseLeave={e => e.target.style.color = '#64748b'}>{label}</a>
      ))}
    </div>
  </div>
  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
    <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', fontSize: '15px', fontWeight: 500, color: '#1e293b', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
      Iniciar sesión
    </button>
    <button onClick={() => navigate('/login')} style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', color: 'white', border: 'none', fontSize: '15px', fontWeight: 600, padding: '10px 24px', borderRadius: '24px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(79,70,229,0.4)' }}>
      Registrarte gratis
    </button>
  </div>
</nav>
      {/* HERO CON IMAGEN DE FONDO */}
<section style={{
  position: 'relative',
  height: '92vh',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center'
}}>
  {/* IMAGEN DE FONDO */}
  <img
    src="/fondo8.jpg"
    alt="Estudiantes"
    style={{
      position: 'absolute', top: 0, left: 0,
      width: '100%', height: '100%',
      objectFit: 'cover', objectPosition: 'center'
    }}
  />

  {/* OVERLAY OSCURO */}
  <div style={{
    position: 'absolute', top: 0, left: 0,
    width: '100%', height: '100%',
   
  }}/>

  {/* CONTENIDO */}
  <div style={{
    position: 'relative', zIndex: 2,
    maxWidth: '1200px', margin: '0 auto',
    padding: '0 60px', color: 'white'
  }}>

   

    <h1 style={{
  fontSize: '60px', fontWeight: 900, lineHeight: 1.15,
  marginBottom: '24px', letterSpacing: '-1px', maxWidth: '700px',
  color: 'white',
  WebkitTextStroke: '5.5px #7c3aed',
  paintOrder: 'stroke fill'
}}>
  Estudia más inteligente con{' '}
  <span style={{
    color: 'white',
    WebkitTextStroke: '5.5px #4f46e5',
    paintOrder: 'stroke fill'
  }}>
    comprensión lectora IA
  </span>
</h1>

   

    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '60px' }}>
      <button onClick={() => navigate('/login')} style={{
        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
        color: 'white', border: 'none', fontSize: '17px', fontWeight: 700,
        padding: '16px 40px', borderRadius: '32px', cursor: 'pointer',
        boxShadow: '0 8px 30px rgba(79,70,229,0.5)',
        transition: 'transform 0.2s, box-shadow 0.2s'
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(79,70,229,0.6)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(79,70,229,0.5)' }}>
        🚀 Comenzar
      </button>
    </div>

    {/* STATS */}
    
  </div>


  <style>{`
    @keyframes bounce {
      0%, 100% { transform: translateX(-50%) translateY(0); }
      50% { transform: translateX(-50%) translateY(-8px); }
    }
  `}</style>
</section>

      {/* STATS BAR */}
      <section style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', padding: '40px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', maxWidth: '1200px', margin: '0 auto', gap: '20px' }}>
          {[
            ['📖', 'Comprensión lectora', 'Mejora el 95% de estudiantes'],
            ['⚡', 'Ultra rápido', 'Análisis en menos de 5 segundos'],
            ['🎯', 'Alta precisión', '98% de exactitud en análisis'],
            ['🆓', 'Totalmente gratis', 'Para todos los estudiantes Fibonacci'],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ textAlign: 'center', color: 'white' }}>
              <div style={{ fontSize: '28px', marginBottom: '8px' }}>{icon}</div>
              <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{title}</div>
              <div style={{ fontSize: '13px', opacity: 0.8 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

       
{/* CÓMO FUNCIONA */}
    <section id="como-funciona"></section>
      <section style={{
        background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)',
        padding: '100px 60px 80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{ 
          position: 'absolute', 
          top: -100, 
          right: -100, 
          width: 400, 
          height: 400, 
          background: 'radial-gradient(circle, rgba(79,70,229,0.1) 0%, transparent 70%)', 
          borderRadius: '50%' 
        }}/>
        <div style={{ 
          position: 'absolute', 
          bottom: -80, 
          left: -80, 
          width: 300, 
          height: 300, 
          background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)', 
          borderRadius: '50%' 
        }}/>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '80px', 
          alignItems: 'center', 
          maxWidth: '1200px', 
          margin: '0 auto', 
          position: 'relative' 
        }}>
          <div>
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              background: 'rgba(79,70,229,0.1)', 
              color: '#4f46e5', 
              padding: '6px 16px', 
              borderRadius: '20px', 
              fontSize: '13px', 
              fontWeight: 600, 
              marginBottom: '24px' 
            }}>
              ✨ Powered by IA — Instituto Fibonacci
            </div>

            <h1 style={{ 
              fontSize: '52px', 
              fontWeight: 800, 
              lineHeight: 1.15, 
              marginBottom: '24px', 
              letterSpacing: '-1px' 
            }}>
              SUBE EL TEXTO {' '}
              <span style={{ 
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent' 
              }}>
                Y LectoPro hace lo resto
              </span>
            </h1>

            <p style={{ 
              fontSize: '19px', 
              color: '#64748b', 
              lineHeight: 1.7, 
              marginBottom: '40px' 
            }}>
              LectoPro analiza tus textos académicos automáticamente, identifica ideas principales, secundarias y conceptos clave con subrayado de colores en segundos.
            </p>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
              <button 
                onClick={() => navigate('/login')} 
                style={{
                  background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', 
                  color: 'white', 
                  border: 'none',
                  fontSize: '16px', 
                  fontWeight: 700, 
                  padding: '15px 32px', 
                  borderRadius: '28px', 
                  cursor: 'pointer',
                  boxShadow: '0 8px 25px rgba(79,70,229,0.4)', 
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                🚀 Comenzar gratis
              </button>

              <button 
                onClick={() => navigate('/login')} 
                style={{
                  background: 'white', 
                  color: '#4f46e5', 
                  border: '2px solid #e0e7ff',
                  fontSize: '16px', 
                  fontWeight: 600, 
                  padding: '15px 32px', 
                  borderRadius: '28px', 
                  cursor: 'pointer'
                }}
              >
                👨‍🏫 Soy docente
              </button>
            </div>

           
            
          </div>

          {/* Demo Card */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              background: 'white', 
              borderRadius: '20px', 
              padding: '28px', 
              boxShadow: '0 25px 70px rgba(0,0,0,0.12)', 
              border: '1px solid #e2e8f0' 
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                marginBottom: '20px', 
                paddingBottom: '16px', 
                borderBottom: '1px solid #f1f5f9' 
              }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['#ef4444', '#f59e0b', '#10b981'].map(c => (
                    <span 
                      key={c} 
                      style={{ 
                        width: 12, 
                        height: 12, 
                        borderRadius: '50%', 
                        background: c, 
                        display: 'inline-block' 
                      }} 
                    />
                  ))}
                </div>
                <span style={{ 
                  fontSize: '13px', 
                  fontWeight: 600, 
                  color: '#94a3b8', 
                  marginLeft: '8px' 
                }}>
                  📄 Fotosíntesis.txt — Analizando...
                </span>
                <div style={{ 
                  marginLeft: 'auto', 
                  background: '#f0fdf4', 
                  color: '#16a34a', 
                  fontSize: '11px', 
                  fontWeight: 700, 
                  padding: '3px 10px', 
                  borderRadius: '20px' 
                }}>✓ Listo</div>
              </div>

              <p style={{ fontSize: '14px', lineHeight: 2, color: '#334155' }}>
                <mark style={{ background: '#fef08a', borderRadius: 3, padding: '2px 4px', fontWeight: 600 }}>
                  La fotosíntesis es el proceso mediante el cual las plantas convierten la luz solar en energía química.
                </mark>{' '}
                Este proceso ocurre principalmente en los cloroplastos,{' '}
                <mark style={{ background: '#bfdbfe', borderRadius: 3, padding: '2px 4px' }}>
                  donde la clorofila absorbe la luz solar.
                </mark>{' '}
                Las plantas utilizan{' '}
                <mark style={{ background: '#bbf7d0', borderRadius: 3, padding: '2px 4px' }}>
                  dióxido de carbono
                </mark>{' '}
                y agua para producir{' '}
                <mark style={{ background: '#bbf7d0', borderRadius: 3, padding: '2px 4px' }}>
                  glucosa y oxígeno.
                </mark>{' '}
                <mark style={{ background: '#fef08a', borderRadius: 3, padding: '2px 4px', fontWeight: 600 }}>
                  Este proceso es fundamental para la vida en la Tierra.
                </mark>
              </p>

              <div style={{ 
                display: 'flex', 
                gap: '12px', 
                marginTop: '20px', 
                paddingTop: '16px', 
                borderTop: '1px solid #f1f5f9' 
              }}>
                {[
                  ['#fef08a', '#d97706', 'Idea principal'],
                  ['#bfdbfe', '#3b82f6', 'Idea secundaria'],
                  ['#bbf7d0', '#10b981', 'Concepto clave']
                ].map(([bg, border, label]) => (
                  <span 
                    key={label} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '6px', 
                      fontSize: '12px', 
                      fontWeight: 600, 
                      color: '#64748b' 
                    }}
                  >
                    <span style={{ 
                      width: 12, 
                      height: 12, 
                      borderRadius: 3, 
                      background: bg, 
                      border: `1px solid ${border}`, 
                      display: 'inline-block' 
                    }}/>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating cards */}
            <div style={{ 
              position: 'absolute', 
              top: -20, 
              right: -30, 
              background: 'white', 
              borderRadius: '12px', 
              padding: '12px 16px', 
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)', 
              border: '1px solid #e2e8f0', 
              fontSize: '13px', 
              fontWeight: 600, 
              whiteSpace: 'nowrap' 
            }}>
              ⚡ Análisis en 3 segundos
            </div>
            <div style={{ 
              position: 'absolute', 
              bottom: -20, 
              left: -20, 
              background: 'white', 
              borderRadius: '12px', 
              padding: '12px 16px', 
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)', 
              border: '1px solid #e2e8f0', 
              fontSize: '13px', 
              fontWeight: 600 
            }}>
              🧠 IA Llama 3.3
            </div>
          </div>
        </div>
      </section>



      {/* VENTAJAS */}
      <section id="ventajas" style={{ padding: '100px 60px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(239,68,68,0.1)', color: '#dc2626', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, marginBottom: '16px' }}>
              ¿Por qué LectoPro?
            </div>
            <h2 style={{ fontSize: '40px', fontWeight: 800, marginBottom: '16px', letterSpacing: '-0.5px', lineHeight: 1.2 }}>Ventajas que marcan la diferencia</h2>
            <p style={{ color: '#64748b', fontSize: '17px', lineHeight: 1.7, marginBottom: '36px' }}>
              LectoPro no es solo una herramienta de lectura, es tu compañero inteligente de estudio diseñado para el Instituto Fibonacci.
            </p>
            {[
              { icon: '⚡', title: 'Ahorra tiempo', desc: 'Identifica lo más importante en segundos en lugar de horas de lectura.', color: '#f59e0b' },
              { icon: '🧠', title: 'Mejora la retención', desc: 'El subrayado por colores activa la memoria visual y mejora la retención.', color: '#8b5cf6' },
              { icon: '📈', title: 'Mejora tus notas', desc: '95% de estudiantes reportan mejoría en sus calificaciones.', color: '#10b981' },
              { icon: '🔒', title: 'Seguro y privado', desc: 'Tus documentos están protegidos y solo tú puedes verlos.', color: '#4f46e5' },
              { icon: '🆓', title: '100% gratuito', desc: 'Acceso completo para todos los estudiantes del Instituto Fibonacci.', color: '#ef4444' },
            ].map(({ icon, title, desc, color }) => (
              <div key={title} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{ width: 44, height: 44, background: `${color}15`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{icon}</div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{title}</h4>
                  <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.5 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', borderRadius: '20px', padding: '32px', color: 'white', textAlign: 'center' }}>
              <div style={{ fontSize: '60px', fontWeight: 800, lineHeight: 1 }}>95%</div>
              <div style={{ fontSize: '16px', opacity: 0.9, marginTop: '8px' }}>de estudiantes mejoran su comprensión lectora</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {[
                { n: '3x', label: 'Más rápido que método tradicional', color: '#10b981', bg: '#f0fdf4' },
                { n: '98%', label: 'Precisión en el análisis de textos', color: '#f59e0b', bg: '#fffbeb' },
                { n: '+500', label: 'Estudiantes activos en Fibonacci', color: '#8b5cf6', bg: '#faf5ff' },
                { n: '100%', label: 'Gratuito para el instituto', color: '#ef4444', bg: '#fef2f2' },
              ].map(({ n, label, color, bg }) => (
                <div key={n} style={{ background: bg, borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontSize: '36px', fontWeight: 800, color, lineHeight: 1, marginBottom: '8px' }}>{n}</div>
                  <div style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.4 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MÓDULOS DEL SISTEMA */}
      <section style={{ padding: '100px 60px', background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, marginBottom: '16px' }}>
              Sistema Integral
            </div>
            <h2 style={{ fontSize: '40px', fontWeight: 800, color: 'white', marginBottom: '16px', letterSpacing: '-0.5px' }}>Más que un lector inteligente</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px' }}>Un ecosistema tecnológico completo para el Instituto Fibonacci</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>
            {[
              { icon: '🌐', title: 'App Web', desc: 'Lector inteligente y sistema de gestión académica completo.', color: '#818cf8' },
              { icon: '📱', title: 'App Móvil', desc: 'Dashboard IoT en tiempo real desde tu smartphone Android.', color: '#34d399' },
              { icon: '🔌', title: 'IoT', desc: 'Sensor de calidad de aire y ventilación automática en el aula.', color: '#fbbf24' },
              { icon: '🤖', title: 'Machine Learning', desc: 'Detección automática de participación estudiantil en clase.', color: '#f87171' },
            ].map(({ icon, title, desc, color }) => (
              <div key={title} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '28px', border: '1px solid rgba(255,255,255,0.1)', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{icon}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '10px' }}>{title}</h3>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{desc}</p>
                <div style={{ marginTop: '16px', width: '40px', height: '3px', background: color, borderRadius: '2px' }}/>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer style={{ background: '#0f172a', color: 'white', padding: '60px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '18px' }}>L</div>
          <span style={{ fontSize: '22px', fontWeight: 800 }}>LectoPro</span>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginBottom: '8px' }}>Sistema de Comprensión Lectora Inteligente</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>Instituto de Educación Superior Privado Fibonacci © 2025</p>
      </footer>

    </div>
  )
}