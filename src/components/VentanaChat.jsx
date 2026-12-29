import './VentanaChat.css'
import Avatar from './Avatar.jsx'
import Estado from './Estado.jsx'

function VentanaChat({ chat }) {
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
        <Avatar nombre={chat.nombre} />
        <div className="ventana-chat__datos">
          <h2 className="ventana-chat__nombre">{chat.nombre}</h2>
          <Estado texto={chat.estado} />
        </div>
      </header>
    </main>
  )
}

export default VentanaChat
