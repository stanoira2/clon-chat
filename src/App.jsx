import { useState } from 'react'
import './App.css'
import BarraLateral from './components/BarraLateral.jsx'
import VentanaChat from './components/VentanaChat.jsx'
import chatsIniciales from './data/chatsIniciales.js'
import respuestas from './data/respuestas.js'

const RETARDO_RESPUESTA = 1500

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

    // chatActivoId conserva el valor del momento del envío: si el usuario
    // cambia de chat antes de la respuesta, esta llega al chat correcto
    const respuesta = respuestas[Math.floor(Math.random() * respuestas.length)]
    setTimeout(() => {
      agregarMensaje(chatActivoId, respuesta, 'app')
    }, RETARDO_RESPUESTA)
  }

  function crearChat(nombre) {
    const chatNuevo = {
      id: chats.length + 1,
      nombre,
      estado: 'online',
      mensajes: [],
    }

    setChats((chatsPrevios) => [chatNuevo, ...chatsPrevios])
    setChatActivoId(chatNuevo.id)
  }

  return (
    <div className={chatActivo ? 'app app--chat-abierto' : 'app'}>
      <BarraLateral
        chats={chats}
        chatActivoId={chatActivoId}
        onSeleccionar={setChatActivoId}
        onCrear={crearChat}
      />
      {/* La key reinicia la ventana al cambiar de chat, así no se arrastra un texto sin enviar */}
      <VentanaChat
        key={chatActivoId}
        chat={chatActivo}
        onEnviar={enviarMensaje}
        onVolver={() => setChatActivoId(null)}
      />
    </div>
  )
}

export default App
