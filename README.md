# Quiz Master - Cuestionario interactivo
Aplicación web de cuestionarios interactivos sobre **Redes, Hardware y Sistemas Operativos**, desarrollada con Angular y Tailwind CSS. Permite responder preguntas, consultar los resultados y repasar las preguntas falladas.

## Características
- 60 preguntas organizadas en tres temas (20 por tema).
- Selección del tema y del número de preguntas.
- Cuestionarios con temporizador de 30 segundos por pregunta.
- Corrección automática con feedback visual y explicaciones.
- Pantalla final con puntuación, porcentaje y revisión de respuestas.
- Historial de resultados guardado mediante localStorage.
- Modo de repaso con las preguntas contestadas incorrectamente.
- Diseño responsive para móviles, tablets y ordenadores.

## Tecnologías
- Angular
- TypeScript
- Tailwind CSS 4
- HTML5
- CSS3
- JSON
- localStorage

## Instalación y ejecución
Clonar el repositorio:
```bash
git clone https://github.com/AxelTheFox/tw-a2-alvaromartinez.git
cd tw-a2-alvaromartinez
```

Instalar dependencias:
```bash
npm install
```

Iniciar el proyecto:
```bash
ng serve
```

Abrir en el navegador: `http://localhost:4200`

## Estructura de componentes
- **app.ts:** componente principal y configuración de la aplicación.
- **home.ts:** pantalla inicial para seleccionar el tema y comenzar los cuestionarios.
- **quiz.ts:** gestiona las preguntas, respuestas y temporizador.
- **results.ts:** muestra los resultados, las correcciones y el historial.
- **quiz.ts (servicio):** gestiona las preguntas, la puntuación, el historial y el modo repaso mediante signals.
- **question.model.ts:** define la estructura de las preguntas.
- **questions.json:** contiene las 60 preguntas de los tres temas.
- **app.routes.ts:** define las rutas de la aplicación.
- **styles.css:** contiene los estilos globales y la configuración de Tailwind CSS.
