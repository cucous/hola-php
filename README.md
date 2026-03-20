# Mi Proyecto PHP

Demo simple de una aplicación web en PHP con Apache, usando Docker Compose. Incluye un botón interactivo que lanza confeti usando JavaScript y la librería confetti-js.

## Estructura del proyecto

```
mi-proyecto-php/
├── docker-compose.yml         # Configuración de Docker para PHP + Apache
├── index.php                  # Página principal PHP/HTML
├── css/
│   └── style.css              # Estilos CSS
├── js/
│   └── main.js                # Lógica JS (confetti)
└── README.md                  # Este archivo
```

## Requisitos

- Docker y Docker Compose

## Cómo ejecutar el proyecto

1. Clona este repositorio:
	```bash
	git clone https://github.com/cucous/hola-php.git
	cd hola-php
	```
2. Inicia el entorno con Docker Compose:
	```bash
	docker-compose up
	```
3. Abre tu navegador en [http://localhost:8080](http://localhost:8080)

## ¿Qué incluye?

- **index.php**: Página principal con un botón que lanza confeti.
- **js/main.js**: Código JavaScript para la interacción y animación de confeti (usa [confetti-js](https://www.npmjs.com/package/confetti-js)).
- **css/style.css**: Estilos modernos y responsivos.
- **docker-compose.yml**: Levanta un contenedor PHP 8.2 con Apache.

## Personalización

Puedes modificar el contenido de `index.php`, los estilos en `css/style.css` o la lógica en `js/main.js` para adaptar la demo a tus necesidades.

## Contribuciones

¡Las contribuciones son bienvenidas! Abre un issue o haz un pull request.

## Licencia

MIT