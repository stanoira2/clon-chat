import './BarraLateral.css'
import FormularioNuevoChat from './FormularioNuevoChat.jsx'
import ItemChat from './ItemChat.jsx'

function BarraLateral({ chats, chatActivoId, onSeleccionar, onCrear }) {
  return (
    <aside className="barra-lateral">
      <h1 className="barra-lateral__titulo">Chats</h1>
      <FormularioNuevoChat onCrear={onCrear} />
      <ul className="barra-lateral__lista">
        {chats.map((chat) => (
          <li key={chat.id}>
            <ItemChat
              chat={chat}
              activo={chat.id === chatActivoId}
              onSeleccionar={onSeleccionar}
            />
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default BarraLateral
