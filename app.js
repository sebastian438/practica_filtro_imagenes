/**
 * Práctica filtro de imágenes
 * ---------------------------
 * Aplicación que muestra una galería filtrable por categoría.
 * Usa un objeto `categorias` como base de datos local y un objeto `estado`
 * para recordar la categoría activa y la imagen seleccionada.
 * Flujo general:
 *   1. El usuario elige una categoría → se renderiza la lista de imágenes.
 *   2. El usuario selecciona una miniatura → se actualiza la imagen principal.
 */

document.addEventListener("DOMContentLoaded", () => {
    // Referencias a los elementos del DOM
    const cats = document.getElementById("cats");
    const info = document.getElementById("info");
    const principal = document.getElementById("principal");
    const relacionadas = document.getElementById("relacionadas");

    // Datos base: categorías con sus imágenes
    const categorias = {
        viajes: [
            { id: 1, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", alt: "Playa tropical al atardecer", titulo: "Atardecer en Maldivas" },
            { id: 2, src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", alt: "Montañas nevadas con lago", titulo: "Lago Louise, Canadá" },
            { id: 3, src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff", alt: "Templo en Tailandia con cielo azul", titulo: "Chiang Mai, Tailandia" },
            { id: 4, src: "https://images.unsplash.com/photo-1503264116251-35a269479413", alt: "Puente de madera en bosque otoñal", titulo: "Camino de Kioto" },
            { id: 5, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", alt: "Barco en el mar turquesa", titulo: "Islas Griegas" },
            { id: 6, src: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1", alt: "Desierto con dunas al atardecer", titulo: "Sahara, Marruecos" }
        ],
        naturaleza: [
            { id: 1, src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", alt: "Bosque con niebla", titulo: "Bosque de abetos" },
            { id: 2, src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429", alt: "Cascada en la selva", titulo: "Cataratas del Iguazú" },
            { id: 3, src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", alt: "Pradera verde bajo el sol", titulo: "Llanura de primavera" },
            { id: 4, src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", alt: "Montañas reflejadas en lago", titulo: "Lago Moraine" },
            { id: 5, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", alt: "Mar azul con olas suaves", titulo: "Océano Pacífico" },
            { id: 6, src: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c", alt: "Campo de girasoles al amanecer", titulo: "Girasoles de La Mancha" }
        ],
        ciudades: [
            { id: 1, src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b", alt: "Rascacielos en Nueva York", titulo: "Manhattan, Nueva York" },
            { id: 2, src: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade", alt: "Torre Eiffel iluminada", titulo: "París de noche" },
            { id: 3, src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c", alt: "Calle de Tokio con neones", titulo: "Shibuya, Tokio" },
            { id: 4, src: "https://images.unsplash.com/photo-1494526585095-c41746248156", alt: "Calle con tranvía en Lisboa", titulo: "Barrio Alto, Lisboa" },
            { id: 5, src: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba", alt: "Canales de Ámsterdam", titulo: "Puente de los Canales" },
            { id: 6, src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d", alt: "Horizonte de Londres con el Támesis", titulo: "Londres al amanecer" }
        ]
    };

    // Estado global: categoría activa e imagen seleccionada
    const estado = {
        categoriaActiva: null,
        idSeleccionada: null
    };

    // --- Funciones de renderizado ---

    // Pinta los botones de categoría y marca la activa
    const renderCategorias = ({ categoriaActiva }) => {
        cats.innerHTML = "";
        const fragment = document.createDocumentFragment();

        for (const categoria of Object.keys(categorias)) {
            const btnCategoria = document.createElement("button");
            btnCategoria.type = "button";
            btnCategoria.classList.add("btnCategoria");
            btnCategoria.dataset.categoria = categoria;
            btnCategoria.textContent = categoria;

            btnCategoria.setAttribute(
                "aria-pressed",
                String(categoriaActiva === categoria)
            );

            fragment.appendChild(btnCategoria);
        }

        cats.appendChild(fragment);
    };

    // Muestra el texto de resultados según la categoría activa
    const renderInfo = ({ categoriaActiva }) => {
        info.textContent = "";

        if (!categoriaActiva || !categorias[categoriaActiva]) {
            info.textContent = "Selecciona una categoría";
            return;
        }

        info.textContent =
            `Se han encontrado ${categorias[categoriaActiva].length} imágenes del tag ${categoriaActiva}`;
    };

    // Muestra la imagen principal seleccionada
    const renderPrincipal = ({ categoriaActiva, idSeleccionada }) => {
        principal.innerHTML = "";
        if (!categoriaActiva || !categorias[categoriaActiva]) return;

        const lista = categorias[categoriaActiva];
        const selId = idSeleccionada ?? lista[0].id;

        const item = lista.find(img => img.id === Number(selId));
        if (!item) return;

        const fragment = document.createDocumentFragment();
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;

        const cap = document.createElement("figcaption");
        cap.textContent = item.titulo;
        cap.setAttribute("aria-current", "true");

        fragment.appendChild(img);
        fragment.appendChild(cap);
        principal.appendChild(fragment);
    };

    // Renderiza las miniaturas relacionadas (todas menos la principal)
    const renderRelacionadas = ({ categoriaActiva, idSeleccionada }) => {
        relacionadas.innerHTML = "";
        if (!categoriaActiva || !categorias[categoriaActiva]) return;

        const lista = categorias[categoriaActiva];
        const selId = idSeleccionada ?? lista[0].id;

        const fragment = document.createDocumentFragment();

        const relacionadasLista = lista.filter(
            imagen => imagen.id !== Number(selId)
        );

        relacionadasLista.forEach(imagen => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "miniatura";
            card.dataset.id = imagen.id;

            const titulo = document.createElement("h4");
            titulo.textContent = imagen.titulo;

            const img = document.createElement("img");
            img.src = imagen.src;
            img.alt = imagen.alt;

            card.appendChild(titulo);
            card.appendChild(img);
            fragment.appendChild(card);
        });

        relacionadas.appendChild(fragment);
    };

    // Llama a todos los renders parciales en orden
    const render = (estadoActual) => {
        renderCategorias(estadoActual);
        renderInfo(estadoActual);
        renderPrincipal(estadoActual);
        renderRelacionadas(estadoActual);
    };

    // --- Listeners ---

    // Delegación: gestionar clics en los botones de categoría
    cats.addEventListener("click", (e) => {
        const btnCategoria = e.target.closest(".btnCategoria");
        if (!btnCategoria) return;

        const categoria = btnCategoria.dataset.categoria;
        if (!categorias[categoria]) return; // control de errores

        estado.categoriaActiva = categoria;
        estado.idSeleccionada = null;

        render(estado);
    });

    // Delegación: al hacer clic en una miniatura, cambiar imagen principal
    relacionadas.addEventListener("click", (e) => {
        const miniatura = e.target.closest(".miniatura");
        if (!miniatura) return;

        const id = Number(miniatura.dataset.id);
        if (!Number.isFinite(id)) return;

        estado.idSeleccionada = id;
        render(estado);
    });

    // Render inicial
    render(estado);
});
