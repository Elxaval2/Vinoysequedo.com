document.addEventListener("DOMContentLoaded", () => {
    const xmlPath = 'bodegas.xml';
    let bodegasCachedData = []; 

    // Utilidades: el XML trae entidades dobles (&amp;amp;) y <br/> escapados
    const decodificador = document.createElement("textarea");
    function limpiar(txt) {
        let t = txt || "";
        for (let i = 0; i < 2; i++) { decodificador.innerHTML = t; t = decodificador.value; }
        return t.replace(/<br\s*\/?>/gi, ", ").replace(/\s+/g, " ").trim();
    }
    function esc(txt) {
        return String(txt).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function raw(row, tag) {
        return (row.getElementsByTagName(tag)[0]?.textContent || "").trim();
    }
    function campo(row, tag) {
        return limpiar(row.getElementsByTagName(tag)[0]?.textContent);
    }

    // Si una imagen externa falla, se muestra el logo de la web sobre fondo vino
    document.addEventListener("error", (e) => {
        const img = e.target;
        if (!img || img.tagName !== "IMG" || img.dataset.fallback) return;
        if (!img.closest(".item-bodega, .vineyard-side-panel") && img.id !== "modal-imagen") return;
        img.dataset.fallback = "1";
        img.classList.add("img-fallback");
        img.src = "logo.png";
    }, true);

    // Cargamos el XML para alimentar tanto la rejilla principal como la ventana modal detallada
    fetch(xmlPath)
        .then(response => { if (!response.ok) throw new Error("HTTP " + response.status); return response.text(); })
        .then(xmlText => {
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, "text/xml");
            if (xmlDoc.getElementsByTagName("parsererror").length) throw new Error("XML mal formado");
            bodegasCachedData = Array.from(xmlDoc.getElementsByTagName("row")); 
            
            // CORREGIDO: Llamamos a la función para renderizar dinámicamente las tarjetas en el DOM
            renderizarTarjetas(bodegasCachedData);

            // Actualizamos el contador dinámico del XML en la notificación secreta
            const contadorLocales = document.getElementById("contador-locales");
            if (contadorLocales) {
                contadorLocales.innerHTML = `Lugares recomendados parseados desde XML: <strong>${bodegasCachedData.length}</strong> • Actualizado en tiempo real`;
            }
        })
        .catch(error => console.error("Error al cargar el archivo XML:", error));

    const gridContainer = document.getElementById("grid-container");
    const listaCiudades = document.getElementById("lista-ciudades");

    // Renderiza las tarjetas agrupadas por municipio (A-Z) y, dentro de cada uno, por nombre del local (A-Z)
    function renderizarTarjetas(rows) {
        if (!gridContainer) return;
        gridContainer.innerHTML = "";
        if (listaCiudades) listaCiudades.innerHTML = "";

        const collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });

        // Agrupamos conservando el índice original (lo usa la ficha modal para localizar la fila)
        const grupos = new Map();
        rows.forEach((row, idx) => {
            const municipio = campo(row, "municipality") || "Sin municipio";
            if (!grupos.has(municipio)) grupos.set(municipio, []);
            grupos.get(municipio).push({ row, idx });
        });

        Array.from(grupos.keys()).sort(collator.compare).forEach((ciudad, i) => {
            const items = grupos.get(ciudad).sort((a, b) =>
                collator.compare(campo(a.row, "documentName"), campo(b.row, "documentName")));

            const seccion = document.createElement("section");
            seccion.className = "grupo-ciudad";
            seccion.id = "ciudad-" + (i + 1);

            // Entrada del desplegable de ciudades
            if (listaCiudades) {
                listaCiudades.insertAdjacentHTML("beforeend",
                    `<li><a href="#ciudad-${i + 1}">${esc(ciudad)}<span class="menu-contador">${items.length}</span></a></li>`);
            }
            seccion.innerHTML = `<h3 class="ciudad-titulo font-serif">${esc(ciudad)} <span class="ciudad-contador">${items.length}</span></h3>`;

            const grid = document.createElement("div");
            grid.className = "grid-bodegas";

            items.forEach(({ row, idx }) => {
                const nombre = campo(row, "documentName") || "Sin nombre";
                const tipo = campo(row, "restorationType") || "Bodega";
                const municipio = campo(row, "municipality") || "";
                const territorio = campo(row, "territory") || "";
                const imagen = raw(row, "image") || "";

                const card = document.createElement("div");
                card.className = "item-bodega";
                card.setAttribute("data-index", idx);

                card.innerHTML = `
                    <img src="${esc(imagen)}" alt="${esc(nombre)}" loading="lazy"/>
                    <div class="tag">${esc(tipo)}</div>
                    <h3>${esc(nombre)}</h3>
                    <div class="localizacion"><span class="pin">📍</span> ${esc(municipio)}${territorio ? ', ' + esc(territorio) : ''}</div>
                `;
                grid.appendChild(card);
            });

            seccion.appendChild(grid);
            gridContainer.appendChild(seccion);
        });
    }

    if (gridContainer) {
        gridContainer.addEventListener("click", (e) => {
            const card = e.target.closest(".item-bodega");
            if (card && bodegasCachedData.length > 0) {
                const idx = card.getAttribute("data-index");
                mostrarFichaDetallada(idx);
            }
        });
    }

    function mostrarFichaDetallada(index) {
        const row = bodegasCachedData[index];
        if (!row) return;

        const nombre = campo(row, "documentName") || "";
        const descripcion = campo(row, "documentDescription") || "Sin descripción detallada.";
        const tipo = campo(row, "restorationType") || "Bodega";
        const direccion = campo(row, "address") || "No especificada";
        const localidad = campo(row, "locality") || "";
        const municipio = campo(row, "municipality") || "";
        const territorio = campo(row, "territory") || "";
        const telefono = campo(row, "phone") || "No disponible";
        const email = campo(row, "tourismEmail") || "No disponible";
        const web = raw(row, "web") || "";
        const image = raw(row, "image") || "";

        const imgModal = document.getElementById("modal-imagen");
        if (imgModal) {
            imgModal.classList.remove("img-fallback");
            delete imgModal.dataset.fallback;
            imgModal.src = image;
            imgModal.alt = nombre;
        }

        document.getElementById("modal-titulo").innerText = nombre;
        document.getElementById("modal-tag").innerText = tipo;
        document.getElementById("modal-descripcion").innerText = descripcion;
        document.getElementById("modal-meta").innerText = `${municipio}${territorio ? ' (' + territorio + ')' : ''}`;
        
        document.getElementById("modal-direccion").innerHTML = `📍 <strong>Dirección:</strong> ${esc(direccion)}${localidad && localidad !== municipio ? ' - ' + esc(localidad) : ''}`;
        document.getElementById("modal-telefono").innerHTML = `📞 <strong>Teléfono:</strong> ${esc(telefono)}`;
        document.getElementById("modal-email").innerHTML = `✉️ <strong>Contacto:</strong> ${esc(email)}`;

        const btnWeb = document.getElementById("modal-web-btn");
        if (btnWeb) {
            if (web !== "") {
                btnWeb.href = web;
                btnWeb.style.display = "inline-block";
            } else {
                btnWeb.style.display = "none";
            }
        }

        document.getElementById("modal-visor").style.display = "flex";
    }

    // Controles estándar de cierre del modal y uva secreta
    const modalVisor = document.getElementById("modal-visor");
    const btnCerrar = document.getElementById("btn-cerrar-modal");
    
    if (btnCerrar) btnCerrar.addEventListener("click", () => modalVisor.style.display = "none");
    if (modalVisor) modalVisor.addEventListener("click", (e) => { if (e.target === modalVisor) modalVisor.style.display = "none"; });

    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modalVisor) modalVisor.style.display = "none"; });

    // Desplegable de ciudades de la cabecera
    const menuCiudades = document.getElementById("menu-ciudades");
    const btnCiudades = document.getElementById("btn-ciudades");

    function cerrarMenuCiudades() {
        if (!menuCiudades) return;
        menuCiudades.classList.remove("abierto");
        if (btnCiudades) btnCiudades.setAttribute("aria-expanded", "false");
    }

    if (menuCiudades && btnCiudades) {
        btnCiudades.addEventListener("click", (e) => {
            e.stopPropagation();
            const abierto = menuCiudades.classList.toggle("abierto");
            btnCiudades.setAttribute("aria-expanded", abierto ? "true" : "false");
        });

        if (listaCiudades) {
            listaCiudades.addEventListener("click", (e) => {
                const enlace = e.target.closest("a");
                if (!enlace) return;
                e.preventDefault();
                const destino = document.getElementById((enlace.getAttribute("href") || "").slice(1));
                if (destino) destino.scrollIntoView({ behavior: "smooth", block: "start" });
                cerrarMenuCiudades();
            });
        }

        document.addEventListener("click", (e) => { if (!menuCiudades.contains(e.target)) cerrarMenuCiudades(); });
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenuCiudades(); });
    }

    const uvaSecreta = document.getElementById("uva-secreta");
    const btnFondoXml = document.getElementById("btn-fondo-xml");
    const notificacionXml = document.getElementById("notificacion-xml-secreta");

    if (uvaSecreta && btnFondoXml) {
        uvaSecreta.addEventListener("click", (e) => {
            e.stopPropagation();
            uvaSecreta.style.transform = "scale(1.3)";
            setTimeout(() => uvaSecreta.style.transform = "scale(1)", 200);
            btnFondoXml.classList.toggle("revelado");
            if (!btnFondoXml.classList.contains("revelado") && notificacionXml) notificacionXml.style.display = "none";
        });
    }

    if (btnFondoXml && notificacionXml) {
        btnFondoXml.addEventListener("click", (e) => {
            e.stopPropagation();
            notificacionXml.style.display = (notificacionXml.style.display === "block") ? "none" : "block";
            if (notificacionXml.style.display === "block") {
                setTimeout(() => notificacionXml.style.display = "none", 6000);
            }
        });
    }
});