import './BarraLateral.css'
import ItemChat from './ItemChat.jsx'

function BarraLateral({ chats }) {
  return (
    <aside className="barra-lateral">
      <h1 className="barra-lateral__titulo">Chats</h1>
      <ul className="barra-lateral__lista">
        {chats.map((chat) => (
          <li key={chat.id}>
            <ItemChat chat={chat} />
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default BarraLateral
