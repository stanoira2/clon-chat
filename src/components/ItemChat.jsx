import './ItemChat.css'
import Avatar from './Avatar.jsx'
import Estado from './Estado.jsx'

function ItemChat({ chat, activo, onSeleccionar }) {
  return (
    <button
      type="button"
      className={activo ? 'item-chat item-chat--activo' : 'item-chat'}
      aria-current={activo}
      onClick={() => onSeleccionar(chat.id)}
    >
      <Avatar nombre={chat.nombre} />
      <span className="item-chat__datos">
        <span className="item-chat__nombre">{chat.nombre}</span>
        <Estado texto={chat.estado} />
      </span>
    </button>
  )
}

export default ItemChat
