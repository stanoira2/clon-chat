import './App.css'
import BarraLateral from './components/BarraLateral.jsx'
import VentanaChat from './components/VentanaChat.jsx'
import chatsIniciales from './data/chatsIniciales.js'

function App() {
  return (
    <div className="app">
      <BarraLateral chats={chatsIniciales} />
      <VentanaChat />
    </div>
  )
}

export default App
