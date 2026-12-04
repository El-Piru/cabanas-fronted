import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api'
import SEO from '../components/SEO'
import styles from './Registro.module.css'

export default function Registro() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', email: '', password: '', telefono: '' })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCargando(true)
    setError('')
    
    // Formatear número de teléfono con prefijo fijo +56 9
    let telefonoFormateado = form.telefono.trim()
    if (telefonoFormateado) {
      const soloDigitos = telefonoFormateado.replace(/\D/g, '')
      let digitos = soloDigitos
      if (digitos.startsWith('569') && digitos.length >= 11) {
        digitos = digitos.slice(3)
      } else if (digitos.startsWith('56') && digitos.length >= 10) {
        digitos = digitos.slice(2)
      } else if (digitos.startsWith('9') && digitos.length === 9) {
        digitos = digitos.slice(1)
      }
      telefonoFormateado = `+56 9 ${digitos}`
    }

    try {
      const res = await api.registro({ ...form, telefono: telefonoFormateado })
      if (res.ok) {
        navigate('/login')
      } else {
        setError(res.mensaje || 'Error al registrar usuario')
      }
    } catch (err) {
      console.error('Error de registro:', err)
      setError('Error de comunicación con el servidor. Por favor, intenta más tarde.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className={styles.container}>
      <SEO titulo="Crear Cuenta" descripcion="Regístrate en Cabañas La Higuera Rapel para reservar tu estadía a orillas del Lago Rapel." />
      <div className={styles.card}>
        <h2 className={styles.title}>
          Crear cuenta
        </h2>
        <p className={styles.subtitle}>
          Unete a Cabañas La Higuera
        </p>

        {error && (
          <div className={styles.error}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Nombre completo
            </label>
            <input
              type="text"
              value={form.nombre}
              onChange={e => setForm({...form, nombre: e.target.value})}
              placeholder="Tu nombre"
              required
              className={styles.input}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Correo electronico
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              placeholder="tu@correo.cl"
              required
              className={styles.input}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Teléfono de contacto
            </label>
            <div className={styles.phoneWrapper}>
              <span className={styles.phonePrefix}>+56 9</span>
              <input
                type="tel"
                value={form.telefono}
                onChange={e => setForm({...form, telefono: e.target.value})}
                placeholder="1234 5678"
                maxLength={15}
                className={styles.phoneInput}
              />
            </div>
            <small style={{ color: '#7A8E7B', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>
              Ingresa solo los 8 dígitos (sin repetir el +56 9)
            </small>
          </div>
          <div className={styles.inputGroupLast}>
            <label className={styles.label}>
              Contrasena
            </label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              placeholder="Minimo 6 caracteres"
              required
              className={styles.input}
            />
          </div>
          <button
            type="submit"
            disabled={cargando}
            className={styles.submitBtn}
          >
            {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className={styles.footer}>
          Ya tienes cuenta?{' '}
          <Link to="/login" className={styles.loginLink}>Inicia sesion</Link>
        </p>
      </div>
    </div>
  )
}