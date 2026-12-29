import './ItemChat.css'
import Avatar from './Avatar.jsx'
import Estado from './Estado.jsx'

function ItemChat({ chat }) {
  return (
    <button type="button" className="item-chat">
      <Avatar nombre={chat.nombre} />
      <span className="item-chat__datos">
        <span className="item-chat__nombre">{chat.nombre}</span>
        <Estado texto={chat.estado} />
      </span>
    </button>
  )
}

export default ItemChat
