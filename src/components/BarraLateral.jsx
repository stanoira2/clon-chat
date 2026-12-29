import { useState } from 'react'
import './BarraLateral.css'
import FormularioNuevoChat from './FormularioNuevoChat.jsx'
import ItemChat from './ItemChat.jsx'

// Ignora mayúsculas y tildes: "lucia" encuentra a "Lucía"
function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

function BarraLateral({ chats, chatActivoId, onSeleccionar, onCrear }) {
  const [busqueda, setBusqueda] = useState('')

  const chatsFiltrados = chats.filter((chat) =>
    normalizar(chat.nombre).includes(normalizar(busqueda.trim())),
  )

  function manejarCreacion(nombre) {
    onCrear(nombre)
    setBusqueda('')
  }

  return (
    <aside className="barra-lateral">
      <h1 className="barra-lateral__titulo">Chats</h1>
      <input
        className="barra-lateral__buscador"
        type="search"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
        placeholder="Buscar..."
        aria-label="Buscar chats"
      />
      <FormularioNuevoChat onCrear={manejarCreacion} />
      <ul className="barra-lateral__lista">
        {chatsFiltrados.map((chat) => (
          <li key={chat.id}>
            <ItemChat
              chat={chat}
              activo={chat.id === chatActivoId}
              onSeleccionar={onSeleccionar}
            />
          </li>
        ))}
      </ul>
      {chatsFiltrados.length === 0 && (
        <p className="barra-lateral__vacio">No se encontraron chats.</p>
      )}
    </aside>
  )
}

export default BarraLateral
