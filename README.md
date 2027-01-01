# Clon de chat en React

## Descripción

Clon de una aplicación de chat hecho con **React**, **Vite** y **CSS nativo**. No es un sistema de mensajería real: las respuestas son automáticas y los datos se reinician al recargar la página.

## Demo

Aplicación desplegada en Vercel: https://clon-chat-liard.vercel.app

## Funcionalidades

- Lista de chats con avatar, nombre y estado (online, offline o última vez conectado).
- Vista previa del último mensaje de cada chat en la lista.
- Creación de chats nuevos.
- Historial de mensajes independiente para cada chat.
- Respuesta automática un segundo y medio después de cada mensaje. Si se cambia de chat antes de que llegue, aparece igual en la conversación correcta.
- Burbujas diferenciadas: mensajes enviados a la derecha y recibidos a la izquierda.
- Diseño responsive: dos paneles en pantallas grandes y un panel a la vez en móviles.

## Funcionalidades opcionales (bonus)

- Búsqueda de chats en la barra lateral, sin distinguir mayúsculas ni tildes.
- Animación de aparición (fade in) de los mensajes con CSS.

## Estructura del proyecto

Cada componente tiene su archivo `.css` con el mismo nombre al lado.

```
clon-chat/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Avatar.jsx
│   │   ├── BarraLateral.jsx
│   │   ├── Estado.jsx
│   │   ├── FormularioMensaje.jsx
│   │   ├── FormularioNuevoChat.jsx
│   │   ├── ItemChat.jsx
│   │   ├── Mensaje.jsx
│   │   └── VentanaChat.jsx
│   ├── data/
│   │   ├── chatsIniciales.js
│   │   └── respuestas.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── capturas/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/stanoira2/clon-chat.git
   ```

2. Entrar a la carpeta del proyecto:

   ```bash
   cd clon-chat
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Ejecutar el proyecto:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección que muestra la terminal (por defecto, http://localhost:5173).

## Uso

1. Elegir un chat de la lista, o escribir un nombre y presionar **Crear**.
2. Escribir un mensaje y presionar **Enviar** o la tecla Enter.
3. Esperar la respuesta automática.
4. En móviles, volver a la lista con la flecha del encabezado.

## Capturas de pantalla

### Escritorio

![Captura de la lista de chats y una conversación en escritorio](capturas/escritorio.png)

### Móvil

![Captura de la lista de chats en un dispositivo móvil](capturas/movil-lista.png)

![Captura de una conversación en un dispositivo móvil](capturas/movil-chat.png)

## Créditos

- **Estudiante:** Segundo Martinez Tanoira
- **Curso:** Desarrollo en React JS – Centro de e-Learning UTN BA
- **Entrega:** Trabajo Final Integrador

## Fuentes y bibliografía

- MDN Web Docs. (s.f.). *Responsive web design*. Mozilla Corporation. https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
- React. (s.f.-a). *Managing state*. https://react.dev/learn/managing-state
- React. (s.f.-b). *useEffect*. https://react.dev/reference/react/useEffect
- React. (s.f.-c). *useState*. https://react.dev/reference/react/useState
