import { useState } from 'react'
import './App.css'
import BarraLateral from './components/BarraLateral.jsx'
import VentanaChat from './components/VentanaChat.jsx'
import chatsIniciales from './data/chatsIniciales.js'

function obtenerHora() {
  return new Date().toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function App() {
  const [chats, setChats] = useState(chatsIniciales)
  const [chatActivoId, setChatActivoId] = useState(null)

  const chatActivo = chats.find((chat) => chat.id === chatActivoId)

  function agregarMensaje(chatId, texto, autor) {
    const hora = obtenerHora()

    setChats((chatsPrevios) =>
      chatsPrevios.map((chat) => {
        if (chat.id !== chatId) return chat

        const mensaje = { id: chat.mensajes.length + 1, texto, autor, hora }
        return { ...chat, mensajes: [...chat.mensajes, mensaje] }
      }),
    )
  }

  function enviarMensaje(texto) {
    agregarMensaje(chatActivoId, texto, 'usuario')
  }

  return (
    <div className="app">
      <BarraLateral
        chats={chats}
        chatActivoId={chatActivoId}
        onSeleccionar={setChatActivoId}
      />
      {/* La key reinicia la ventana al cambiar de chat, así no se arrastra un texto sin enviar */}
      <VentanaChat key={chatActivoId} chat={chatActivo} onEnviar={enviarMensaje} />
    </div>
  )
}

export default App
