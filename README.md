# registro_alumnos
Aplicación sencilla para el registro de alumnos de un instituto

Sistema de Gestión de Alumnos
Una aplicación web para gestionar estudiantes con interfaz intuitiva y navegación por teclado.

Características
Agregar alumnos con formulario validado

Navegación intuitiva con teclas (flechas arriba/abajo) y clicks

Eliminar alumnos de la lista

Interfaz moderna con efectos visuales

Estilos sofisticados con gradientes y transiciones

Tecnologías Utilizadas
HTML5 - Estructura semántica

CSS3 - Gradientes, Grid, Flexbox, Animaciones

JavaScript - Manipulación del DOM, Event Listeners

Estructura del Proyecto
text
gestion-alumnos/
│
├── index.html          # Página principal
├── estilos.css         # Estilos de la aplicación
├── script.js           # Lógica de la aplicación
└── README.md           # Este archivo
Funcionalidades Principales
Navegación
Teclado: Usa las flechas arriba/abajo para navegar entre alumnos

Mouse: Haz click en cualquier alumno para seleccionarlo

Circular: Al llegar al final, vuelve al inicio automáticamente

Validaciones
Campos obligatorios en el formulario

Prevención de envíos vacíos

Mensajes de alerta para el usuario

Estilos Visuales
Resaltado de elemento seleccionado con borde rojo

Efectos hover en botones y elementos de lista

Scrollbar personalizado

Gradientes modernos

Cómo Usar
Agregar alumno:

Completa los campos: Nombre, Edad y Curso

Haz click en "Agregar alumno"

Navegar entre alumnos:

Usa las flechas arriba/abajo del teclado

O haz click directamente en un alumno

Eliminar alumno:

Selecciona un alumno (debe estar resaltado)

Haz click en "Eliminar alumno"

Instalación y Ejecución
Clona o descarga este repositorio

Abre el archivo index.html en tu navegador

No se requiere servidor - funciona directamente

Estructura del Código
Archivo script.js
agregarAlumno() - Agrega nuevos alumnos a la lista

eliminarAlumno() - Elimina el alumno seleccionado

navegarElementos() - Navegación entre elementos

resaltarElemento() - Aplica estilos de resaltado

quitarResaltado() - Remueve estilos de resaltado

Archivo estilos.css
Diseño con CSS Grid para layout de dos columnas

Gradientes y sombras para efectos visuales

Transiciones suaves para interacciones

Navegación por Teclado
Flecha Abajo: Siguiente alumno

Flecha Arriba: Anterior alumno

Navegación circular automática

Desarrollado por
Luis Enrique Molina Moreno - 2025

Licencia
Proyecto de código abierto para fines educativos.
