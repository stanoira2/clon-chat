const chatsIniciales = [
  {
    id: 1,
    nombre: 'Lucía Fernández',
    estado: 'online',
    mensajes: [
      { id: 1, texto: '¡Hola! ¿Cómo venís con el proyecto?', autor: 'app', hora: '10:10' },
      { id: 2, texto: 'Bien, ya casi lo termino.', autor: 'usuario', hora: '10:12' },
    ],
  },
  {
    id: 2,
    nombre: 'Martín Gómez',
    estado: 'última vez hace 2 horas',
    mensajes: [
      { id: 1, texto: '¿Nos juntamos a estudiar mañana?', autor: 'app', hora: '09:35' },
    ],
  },
  {
    id: 3,
    nombre: 'Carla Ruiz',
    estado: 'offline',
    mensajes: [],
  },
]

export default chatsIniciales
