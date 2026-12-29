import './Avatar.css'

// Muestra las iniciales del nombre, así los chats nuevos también tienen avatar
function Avatar({ nombre }) {
  const iniciales = nombre
    .split(' ')
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0).toUpperCase())
    .join('')

  return (
    <span className="avatar" aria-hidden="true">
      {iniciales}
    </span>
  )
}

export default Avatar
