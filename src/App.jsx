import { useState } from 'react'
import './App.css'
import BarraLateral from './components/BarraLateral.jsx'
import VentanaChat from './components/VentanaChat.jsx'
import chatsIniciales from './data/chatsIniciales.js'

function App() {
  const [chatActivoId, setChatActivoId] = useState(null)

  const chatActivo = chatsIniciales.find((chat) => chat.id === chatActivoId)

  return (
    <div className="app">
      <BarraLateral
        chats={chatsIniciales}
        chatActivoId={chatActivoId}
        onSeleccionar={setChatActivoId}
      />
      <VentanaChat chat={chatActivo} />
    </div>
  )
}

export default App
