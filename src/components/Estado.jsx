import './Estado.css'

function Estado({ texto }) {
  const clase = texto === 'online' ? 'estado estado--online' : 'estado'

  return <span className={clase}>{texto}</span>
}

export default Estado
