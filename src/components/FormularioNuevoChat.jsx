import { useState } from 'react'
import './FormularioNuevoChat.css'

function FormularioNuevoChat({ onCrear }) {
  const [nombre, setNombre] = useState('')

  function manejarEnvio(evento) {
    evento.preventDefault()
    const nombreLimpio = nombre.trim()
    if (nombreLimpio === '') return

    onCrear(nombreLimpio)
    setNombre('')
  }

  return (
    <form className="formulario-nuevo-chat" onSubmit={manejarEnvio}>
      <input
        className="formulario-nuevo-chat__campo"
        type="text"
        value={nombre}
        onChange={(evento) => setNombre(evento.target.value)}
        placeholder="Nombre del nuevo chat"
        aria-label="Nombre del nuevo chat"
        autoComplete="off"
      />
      <button type="submit" className="formulario-nuevo-chat__boton">
        Crear
      </button>
    </form>
  )
}

export default FormularioNuevoChat
