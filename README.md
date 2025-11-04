# Práctica Filtro de Imágenes

Aplicación web sencilla que muestra una galería de fotografías organizada por categoría.
Permite filtrar imágenes, ver una imagen principal y cambiarla haciendo clic en una miniatura.
Desarrollada con **HTML**, **CSS** y **JavaScript** puro.

---

## Funcionalidades

- Ver y seleccionar **categorías** de imágenes.
- Mostrar una **imagen principal** destacada.
- Cambiar la imagen principal al hacer clic en una **miniatura**.
- Texto dinámico que muestra: *"Se han encontrado X imágenes del tag Y"*.
- Navegación accesible mediante teclado (**Tab + Enter**).

---

 ## Cómo ejecutar

 1. Clona este repositorio o descarga el archivo `.zip`.
 2. Descomprime el proyecto si es necesario.
 3. Abre el archivo **`index.html`** en un navegador moderno (Chromem, Firefox, Edge).
    No requiere instalación ni servidor.

---

## Estructura de carpetas

/
├── index.html
├── styles.css
├── app.js
└── README.md

---

## Decisiones técnicas

- **Delegación de eventos:** un solo listener gestiona los clics en botones y miniaturas.
- **Estado centralizado (`estado`):** guarda la categoría activa y la imagen seleccionada.
- **Render idempotente:** cada render limpia y vuelve a contruir el contenido visible.
- **Diseño mobile-first:** los estilos priorizan pantallas pequeñas y escalan con media queries.

---

## Accesibilidad y responsive

- `aria-pressed` en botones de categoría para indicar cuál está activa.
- `aria-live="polite"` en el mensaje informativo para lectura con lectores de pantalla.
- Diseño responsive: la galería se apila en móvil y usa **grid** en escritorio.

---

## Créditos de imágenes

Imágenes obtenidas de [**Unsplash**](https://unsplash.com/) con fines educativos y demostrativos.
Todos los derechos pertenecen a sus respectivos autores.