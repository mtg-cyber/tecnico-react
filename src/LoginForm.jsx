import React, { useState } from 'react'
import './LoginForm.css'

function LoginForm() {
  const [usuario, setUsuario] = useState('')
  const [contraseña, setContraseña] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Usuario: ${usuario}\nContraseña: ${contraseña}`)
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1 style={{ 
        textAlign: 'center',
        backgroundColor: '#e9ecef',
        padding: '1rem',
        borderRadius: '8px',
        width: '100%',
        boxSizing: 'border-box'
      }}>Technicals App</h1>
      <h2>Iniciar Sesión</h2>
      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        required
      />
      
      <input
        type="password"
        placeholder="Contraseña"
        value={contraseña}
        onChange={(e) => setContraseña(e.target.value)}
        required
      />
      <button type="submit">Validar</button>
    </form>
  )
}

export default LoginForm
