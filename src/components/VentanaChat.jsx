import { useEffect, useRef } from 'react'
import './VentanaChat.css'
import Avatar from './Avatar.jsx'
import Estado from './Estado.jsx'
import FormularioMensaje from './FormularioMensaje.jsx'
import Mensaje from './Mensaje.jsx'

function VentanaChat({ chat, onEnviar, onVolver }) {
  const listaRef = useRef(null)

  // Baja hasta el último mensaje al abrir el chat y con cada mensaje nuevo
  useEffect(() => {
    const lista = listaRef.current
    if (lista) lista.scrollTop = lista.scrollHeight
  }, [chat?.mensajes])

  if (!chat) {
    return (
      <main className="ventana-chat ventana-chat--vacia">
        <p>Elegí un chat para empezar a conversar.</p>
      </main>
    )
  }

  return (
    <main className="ventana-chat">
      <header className="ventana-chat__encabezado">
        <button
          type="button"
          className="ventana-chat__volver"
          aria-label="Volver a la lista de chats"
          onClick={onVolver}
        >
          ←
        </button>
        <Avatar nombre={chat.nombre} />
        <div className="ventana-chat__datos">
          <h2 className="ventana-chat__nombre">{chat.nombre}</h2>
          <Estado texto={chat.estado} />
        </div>
      </header>
      <ul className="ventana-chat__mensajes" ref={listaRef}>
        {chat.mensajes.map((mensaje) => (
          <Mensaje
            key={mensaje.id}
            texto={mensaje.texto}
            autor={mensaje.autor}
            hora={mensaje.hora}
          />
        ))}
      </ul>
      <FormularioMensaje onEnviar={onEnviar} />
    </main>
  )
}

export default VentanaChat
