document.addEventListener("DOMContentLoaded", () => {
    const cats = document.getElementById("cats");
    const info = document.getElementById("info");
    const principal = document.getElementById("principal");
    const relacionadas = document.getElementById("relacionadas");

    const categorias = {
        viajes: [
            {
                id: 1,
                src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                alt: "Playa tropical al atardecer",
                titulo: "Atardecer en Maldivas"
            },
            {
                id: 2,
                src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
                alt: "Montañas nevadas con lago",
                titulo: "Lago Louise, Canadá"
            },

            {
                id: 3,
                src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
                alt: "Templo en Tailandia con cielo azul",
                titulo: "Chiang Mai, Tailandia"
            },
            {
                id: 4,
                src: "https://images.unsplash.com/photo-1503264116251-35a269479413",
                alt: "Puente de madera en bosque otoñal",
                titulo: "Camino de Kioto"
            },
            {
                id: 5,
                src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                alt: "Barco en el mar turquesa",
                titulo: "Islas Griegas"
            },
            {
                id: 6,
                src: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
                alt: "Desierto con dunas al atardecer",
                titulo: "Sahara, Marruecos"
            }
        ],

        naturaleza: [
            {
                id: 1,
                src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
                alt: "Bosque con niebla",
                titulo: "Bosque de abetos"
            },
            {
                id: 2,
                src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
                alt: "Cascada en la selva",
                titulo: "Cataratas del Iguazú"
            },
            {
                id: 3,
                src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
                alt: "Pradera verde bajo el sol",
                titulo: "Llanura de primavera"
            },
            {
                id: 4,
                src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                alt: "Montañas reflejadas en lago",
                titulo: "Lago Moraine"
            },
            {
                id: 5,
                src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
                alt: "Mar azul con olas suaves",
                titulo: "Océano Pacífico"
            },
            {
                id: 6,
                src: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c",
                alt: "Campo de girasoles al amanecer",
                titulo: "Girasoles de La Mancha"
            }
        ],

        ciudades: [
            {
                id: 1,
                src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b",
                alt: "Rascacielos en Nueva York",
                titulo: "Manhattan, Nueva York"
            },
            {
                id: 2,
                src: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade",
                alt: "Torre Eiffel iluminada",
                titulo: "París de noche"
            },
            {
                id: 3,
                src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
                alt: "Calle de Tokio con neones",
                titulo: "Shibuya, Tokio"
            },
            {
                id: 4,
                src: "https://images.unsplash.com/photo-1494526585095-c41746248156",
                alt: "Calle con tranvía en Lisboa",
                titulo: "Barrio Alto, Lisboa"
            },
            {
                id: 5,
                src: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
                alt: "Canales de Ámsterdam",
                titulo: "Puente de los Canales"
            },
            {
                id: 6,
                src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
                alt: "Horizonte de Londres con el Támesis",
                titulo: "Londres al amanecer"
            }
        ]
    };

    const estado = {
        categoriaActiva: null,
        idSeleccionada: null
    };

    const renderCategorias = ({ categoriaActiva, idSeleccionada }) => {
        cats.innerHTML = "";
        const fragment = document.createDocumentFragment();

        for (const [categoria, imagen] of Object.entries(categorias)) {
            const btnCategoria = document.createElement("button");
            btnCategoria.type = "button";
            btnCategoria.classList.add("btnCategoria");
            btnCategoria.dataset.categoria = categoria;
            btnCategoria.textContent = categoria;

            btnCategoria.setAttribute("aria-pressed", "false");
            if (btnCategoria.dataset.categoria === categoriaActiva) btnCategoria.setAttribute("aria-pressed", "true");

            fragment.appendChild(btnCategoria);
        }

        cats.appendChild(fragment);
    }

    const renderInfo = ({ categoriaActiva, idSeleccionada }) => {
        info.innerHTML = "";

        if (!categoriaActiva) {
            info.textContent = "Selecciona una categoría";
        } else {
            info.textContent = `Se han encontrado ${categorias[categoriaActiva].length} imágenes del tag ${categoriaActiva}`;
        }
    }

    const renderPrincipal = ({ categoriaActiva, idSeleccionada }) => {
        principal.innerHTML = "";
        if (!categoriaActiva) return;

        const lista = categorias[categoriaActiva];
        const selId = idSeleccionada ?? lista[0].id;

        const item = lista.find(img => img.id === Number(selId));
        if (!item) return;

        const fig = document.createDocumentFragment();
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;

        // Aquí marcas la imagen principal como "actual"
        const cap = document.createElement("figcaption");
        cap.textContent = item.titulo;
        cap.setAttribute("aria-current", "true");  // ← ESTA LÍNEA

        fig.appendChild(img);
        fig.appendChild(cap);
        principal.appendChild(fig);
    };

    const renderRelacionadas = ({ categoriaActiva, idSeleccionada }) => {
        relacionadas.innerHTML = "";
        if (!categoriaActiva) return;

        const lista = categorias[categoriaActiva];
        const selId = idSeleccionada ?? lista[0].id;   // misma lógica que principal

        const fragment = document.createDocumentFragment();

        // SOLO las que NO son la seleccionada
        const arrayRelacionadas = lista.filter(imagen => imagen.id !== Number(selId));

        arrayRelacionadas.forEach(imagen => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = "miniatura";
            card.dataset.id = imagen.id;

            const titulo = document.createElement("h4");
            titulo.textContent = imagen.titulo;
            // si quieres, puedes marcar aquí cuál fue la última seleccionada,
            // pero como esta NO es la actual, no debería llevar aria-current

            const img = document.createElement("img");
            img.src = imagen.src;
            img.alt = imagen.alt;

            card.appendChild(titulo);
            card.appendChild(img);
            fragment.appendChild(card);
        });

        relacionadas.appendChild(fragment);
    };

    const render = (estado) => {
        renderCategorias(estado);
        renderInfo(estado);
        renderPrincipal(estado);
        renderRelacionadas(estado);
    }

    cats.addEventListener("click", (e) => {
        const btnCategoria = e.target.closest(".btnCategoria");
        if (!btnCategoria) return;

        estado.categoriaActiva = btnCategoria.dataset.categoria;
        estado.idSeleccionada = null;   // reseteas selección

        render(estado);
    });

    relacionadas.addEventListener("click", (e) => {
        const miniatura = e.target.closest(".miniatura");
        if (!miniatura) return;

        const id = Number(miniatura.dataset.id);
        if (!Number.isFinite(id)) return;

        estado.idSeleccionada = id;
        render(estado);
    });

    render(estado);

});