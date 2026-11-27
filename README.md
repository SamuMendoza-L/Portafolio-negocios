# Portfolio — Software Developer

Portafolio web de estilo retrofuturista para presentar proyectos, perfil profesional y datos de contacto.

La interfaz utiliza una estética técnica basada en retículas, bordes, tipografía monoespaciada, acentos naranja y composiciones inspiradas en la exploración espacial.

## Características

- Diseño responsive para escritorio, tablet y móvil.
- Hero principal con composición visual de planeta y antena.
- Sección de proyectos con tarjetas, estados y stack tecnológico.
- Sección About Me con imagen de astronauta y elementos orbitales.
- Navegación con enlaces a proyectos, perfil y contacto.
- Placeholders automáticos cuando faltan imágenes.
- Microinteracciones, transiciones y elementos SVG decorativos.

## Tecnologías

- HTML5
- Tailwind CSS mediante CDN
- CSS personalizado en `css/styles.css`
- JavaScript vanilla en `js/main.js`
- SVG inline para iconografía y decoración

## Estructura del proyecto

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── img/
│   │   ├── astronaut.jpg       # Imagen para la sección About Me
│   │   ├── hero-antenna.png    # Antena del Hero
│   │   ├── project-1.jpg       # Imagen de Nova Dashboard
│   │   └── project-2.jpg       # Imagen de Orbit Studio
│   └── svg/
└── README.md
```

## Ejecutar el proyecto

No requiere instalación de dependencias ni proceso de compilación.

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión **Live Server**, si aún no la tienes.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

También puedes iniciar cualquier servidor local desde la raíz del proyecto. Después, abre una dirección similar a:

```text
http://127.0.0.1:5500/index.html
```

Se recomienda usar un servidor local para que Tailwind CSS cargue correctamente desde su CDN.

## Personalización

### Contenido

Edita `index.html` para cambiar:

- Nombre y textos del portafolio.
- Proyectos, descripciones y tecnologías.
- Coordenadas y etiquetas visuales.
- Correo de contacto y enlaces de navegación.

### Imágenes

Agrega las imágenes correspondientes en `assets/img/` usando estos nombres:

- `hero-antenna.png`: PNG con fondo transparente para el Hero.
- `project-1.jpg`: imagen de Nova Dashboard.
- `project-2.jpg`: imagen de Orbit Studio.
- `astronaut.jpg`: imagen en blanco y negro para About Me.

Si una imagen todavía no existe, la página mostrará un respaldo visual o un mensaje indicando la ruta pendiente.

### Estilos

Los colores de marca de Tailwind están definidos en el `<head>` de `index.html`:

```js
brandLight: '#F9F9F9'
brandDark: '#28282B'
brandOrange: '#FF4200'
```

Los estilos adicionales y las animaciones personalizadas se encuentran en `css/styles.css`.

## JavaScript

`js/main.js` controla la interactividad disponible en el proyecto, incluyendo:

- Menú responsive.
- Cierre del menú al seleccionar una sección.
- Efecto de inclinación en las tarjetas de proyectos.

## Licencia

Proyecto personal. El contenido, las imágenes y la identidad visual pueden reemplazarse o adaptarse según las necesidades del portafolio.
