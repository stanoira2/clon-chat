import './Mensaje.css'

function Mensaje({ texto, autor, hora }) {
  return (
    <li className={autor === 'usuario' ? 'mensaje mensaje--usuario' : 'mensaje'}>
      <p className="mensaje__texto">{texto}</p>
      <span className="mensaje__hora">{hora}</span>
    </li>
  )
}

export default Mensaje
