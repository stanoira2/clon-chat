import { useState } from 'react'
import './FormularioMensaje.css'

function FormularioMensaje({ onEnviar }) {
  const [texto, setTexto] = useState('')

  function manejarEnvio(evento) {
    evento.preventDefault()
    const textoLimpio = texto.trim()
    if (textoLimpio === '') return

    onEnviar(textoLimpio)
    setTexto('')
  }

  return (
    <form className="formulario-mensaje" onSubmit={manejarEnvio}>
      <input
        className="formulario-mensaje__campo"
        type="text"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Escribí un mensaje..."
        aria-label="Mensaje"
        autoComplete="off"
      />
      <button type="submit" className="formulario-mensaje__boton">
        Enviar
      </button>
    </form>
  )
}

export default FormularioMensaje
