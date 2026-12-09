import {
    obtenerProductos,
    obtenerProductoPorId,
    obtenerPaisesProductos,
    obtenerCategoriasProductos
} from "../services/productService.js";

export async function cargarProductos() {

    const mainContent = document.getElementById("main-content");

    mainContent.innerHTML = `
        <div class="page-header">
            <div>
                <h2>Productos</h2>
                <p>Administra los productos disponibles en APEX.</p>
            </div>

            <button class="btn-apex" id="nuevoProducto">
               <i class="bi bi-plus-lg"></i>
               Nuevo producto
            </button>
        </div>

        <section class="content-card">

            <form id="formularioFiltros" class="row g-3 mb-4">

                <div class="col-lg-4 col-md-6">

                    <label class="form-label" for="buscarProducto">
                        Buscar producto
                    </label>

                    <input type="search"
                        class="form-control"
                        id="buscarProducto"
                        placeholder="Nombre del producto...">

                </div>

                <div class="col-lg-4 col-md-6">

                    <label class="form-label" for="filtroPais">
                        País
                    </label>

                    <select class="form-select" id="filtroPais">
                        <option value="">Todos los países</option>
                    </select>

                </div>

                <div class="col-lg-4 col-md-6">

                    <label class="form-label" for="filtroCategoria">
                        Categoría
                    </label>

                    <select class="form-select" id="filtroCategoria">
                        <option value="">Todas las categorías</option>
                    </select>

                </div>

                <div class="col-12 d-flex flex-wrap gap-2">

                    <button type="submit" class="btn-apex">
                        <i class="bi bi-search"></i>
                        Buscar
                    </button>

                    <button type="button"
                        class="btn btn-outline-secondary"
                        id="limpiarFiltros">

                        <i class="bi bi-arrow-clockwise"></i>
                        Limpiar filtros

                    </button>

                </div>

            </form>

            <div id="mensajeFiltros" class="mb-3"></div>

            <div id="mensajeProductos" class="mb-3"></div>

            <div class="table-responsive">

                <table class="table table-hover align-middle">

                    <thead class="table-light">
                        <tr>
                            <th>Imagen</th>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>País</th>
                            <th>Categoría</th>
                            <th>Disponibilidad</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody id="tablaProductos"></tbody>

                </table>

            </div>

        </section>
    `;

    const formulario = document.getElementById("formularioFiltros");
    const buscar = document.getElementById("buscarProducto");
    const filtroPais = document.getElementById("filtroPais");
    const filtroCategoria = document.getElementById("filtroCategoria");
    const limpiar = document.getElementById("limpiarFiltros");
    const mensajeFiltros = document.getElementById("mensajeFiltros");
    const tabla = document.getElementById("tablaProductos");
    const mensaje = document.getElementById("mensajeProductos");

    let ultimaConsulta = 0;

document.getElementById("nuevoProducto")
    .addEventListener("click", () => {
        abrirFormularioProducto();
    });

    // Actualizar la tabla con los filtros seleccionados

    async function actualizarTabla() {

        const consultaActual = ++ultimaConsulta;

        const filtros = {
            search: buscar.value.trim(),
            country: filtroPais.value,
            category: filtroCategoria.value
        };

        tabla.replaceChildren();

        mensaje.className = "mb-3 text-secondary";
        mensaje.textContent = "Cargando productos...";

        try {

            const productos = await obtenerProductos(filtros);

            if (consultaActual !== ultimaConsulta) {
                return;
            }

            if (productos.length === 0) {

                mensaje.textContent =
                    "No se encontraron productos.";

                return;

            }

            productos.forEach(producto => {

                tabla.appendChild(crearFilaProducto(producto));

            });

            mensaje.textContent =
                `Total de productos: ${productos.length}`;

        } catch (error) {

            if (consultaActual !== ultimaConsulta) {
                return;
            }

            mensaje.className = "mb-3 text-danger";

            mensaje.textContent =
                "Error al consultar los productos.";

            console.error(error);

        }

    }

    // Buscar productos

    formulario.addEventListener("submit", event => {

        event.preventDefault();

        actualizarTabla();

    });

    // Filtrar automáticamente al seleccionar un país

    filtroPais.addEventListener("change", actualizarTabla);

    // Filtrar automáticamente al seleccionar una categoría

    filtroCategoria.addEventListener("change", actualizarTabla);

    // Limpiar todos los filtros

    limpiar.addEventListener("click", () => {

        formulario.reset();

        actualizarTabla();

    });

    // Cargar opciones de países y categorías

    try {

        mensajeFiltros.textContent = "Cargando filtros...";

        const [paises, categorias] = await Promise.all([

            obtenerPaisesProductos(),
            obtenerCategoriasProductos()

        ]);

        paises.forEach(pais => {

            const opcion = document.createElement("option");

            opcion.value = pais._id;
            opcion.textContent = pais.name;

            filtroPais.appendChild(opcion);

        });

        categorias.forEach(categoria => {

            const opcion = document.createElement("option");

            opcion.value = categoria._id;
            opcion.textContent = categoria.name;

            filtroCategoria.appendChild(opcion);

        });

        mensajeFiltros.textContent = "";

    } catch (error) {

        mensajeFiltros.className = "mb-3 text-danger";
        mensajeFiltros.textContent = "Error al cargar los filtros.";

        console.error(error);

    }

    await actualizarTabla();

}

// Crear una fila de la tabla

function crearFilaProducto(producto) {

    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td class="imagen-producto"></td>
        <td class="nombre-producto"></td>
        <td class="precio-producto"></td>
        <td class="pais-producto"></td>
        <td class="categoria-producto"></td>

        <td>
            <span class="estado-producto badge"></span>
        </td>

        <td>
            <div class="d-flex gap-1">

                <button class="btn btn-sm btn-outline-primary ver-producto"
                   title="Consultar">
                   <i class="bi bi-eye"></i>
                </button>

                <button class="btn btn-sm btn-outline-warning editar-producto"
                   title="Editar">
                   <i class="bi bi-pencil"></i>
                </button>

                <button class="btn btn-sm btn-outline-danger"
                    title="Eliminar" disabled>
                    <i class="bi bi-trash"></i>
                </button>

            </div>
        </td>
    `;

    const imagen = document.createElement("img");

    imagen.alt = producto.name;
    imagen.className = "imagen-tabla";
    imagen.loading = "lazy";

    if (producto.image && /^https?:\/\//i.test(producto.image)) {

        imagen.addEventListener("error", () => {

            imagen.replaceWith("Sin imagen");

        });

        imagen.src = producto.image;

        fila.querySelector(".imagen-producto")
            .appendChild(imagen);

    } else {

        fila.querySelector(".imagen-producto")
            .textContent = "Sin imagen";

    }

    fila.querySelector(".nombre-producto").textContent =
        producto.name;

    fila.querySelector(".precio-producto").textContent =
        "$" + Number(producto.price).toLocaleString("es-CO");

    fila.querySelector(".pais-producto").textContent =
        producto.country?.name || "Sin país";

    fila.querySelector(".categoria-producto").textContent =
        producto.category?.name || "Sin categoría";

    const estado = fila.querySelector(".estado-producto");

    if (producto.available) {

        estado.textContent = "Disponible";
        estado.classList.add("bg-success");

    } else {

        estado.textContent = "No disponible";
        estado.classList.add("bg-danger");

    }

    fila.querySelector(".ver-producto")
    .addEventListener("click", () => {
        verProducto(producto._id);
    });

    fila.querySelector(".editar-producto")
    .addEventListener("click", () => {
        abrirFormularioProducto(producto._id);
    });

    return fila;

}


async function verProducto(id) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";
    ventana.tabIndex = -1;

    ventana.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title">
                        Detalle del producto
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>
                </div>

                <div class="modal-body">

                    <div class="detalle-producto">
                        Cargando información...
                    </div>

                </div>

                <div class="modal-footer">

                    <button class="btn btn-secondary"
                        data-bs-dismiss="modal">
                        Cerrar
                    </button>

                </div>

            </div>
        </div>
    `;

    document.body.appendChild(ventana);

    const modal = new bootstrap.Modal(ventana);

    ventana.addEventListener("hidden.bs.modal", () => {
        modal.dispose();
        ventana.remove();
    }, { once: true });

    modal.show();

    const detalle = ventana.querySelector(".detalle-producto");

    try {

        const producto = await obtenerProductoPorId(id);

        detalle.innerHTML = `
            <div class="mb-3 imagen-detalle"></div>

            <h4 class="detalle-nombre"></h4>

            <h3 class="detalle-precio"
                style="color: #ff7420;">
            </h3>

            <p class="detalle-descripcion"></p>

            <hr>

            <p>
                <strong>País:</strong>
                <span class="detalle-pais"></span>
            </p>

            <p>
                <strong>Categoría:</strong>
                <span class="detalle-categoria"></span>
            </p>

            <p>
                <strong>Disponibilidad:</strong>
                <span class="detalle-estado badge"></span>
            </p>

            <p>
                <strong>ID:</strong>
                <span class="detalle-id"></span>
            </p>
        `;

        if (producto.image &&
            /^https?:\/\//i.test(producto.image)) {

            const imagen = document.createElement("img");

            imagen.className = "img-fluid rounded w-100";
            imagen.style.height = "220px";
            imagen.style.objectFit = "cover";
            imagen.alt = producto.name;

            imagen.addEventListener("error", () => {
                imagen.replaceWith("Sin imagen");
            });

            imagen.src = producto.image;

            detalle.querySelector(".imagen-detalle")
                .appendChild(imagen);

        }

        detalle.querySelector(".detalle-nombre").textContent =
            producto.name;

        detalle.querySelector(".detalle-precio").textContent =
            "$" + Number(producto.price).toLocaleString("es-CO");

        detalle.querySelector(".detalle-descripcion").textContent =
            producto.description || "Sin descripción";

        detalle.querySelector(".detalle-pais").textContent =
            producto.country?.name || "Sin país";

        detalle.querySelector(".detalle-categoria").textContent =
            producto.category?.name || "Sin categoría";

        detalle.querySelector(".detalle-id").textContent =
            producto._id;

        const estado = detalle.querySelector(".detalle-estado");

        if (producto.available) {

            estado.textContent = "Disponible";
            estado.classList.add("bg-success");

        } else {

            estado.textContent = "No disponible";
            estado.classList.add("bg-danger");

        }

    } catch (error) {

        detalle.textContent =
            "Error al consultar el producto.";

        console.error(error);

    }

}


async function abrirFormularioProducto(id = null) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";
    ventana.tabIndex = -1;

    ventana.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        ${id ? "Editar producto" : "Nuevo producto"}
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal">
                    </button>

                </div>

                <form id="formularioProducto">

                    <div class="modal-body">

                        <div class="row g-3">

                            <div class="col-md-8">
                                <label class="form-label">
                                    Nombre *
                                </label>

                                <input type="text"
                                    class="form-control"
                                    id="productoNombre"
                                    required>
                            </div>

                            <div class="col-md-4">
                                <label class="form-label">
                                    Precio *
                                </label>

                                <input type="number"
                                    class="form-control"
                                    id="productoPrecio"
                                    min="0"
                                    step="0.01"
                                    required>
                            </div>

                            <div class="col-md-6">
                                <label class="form-label">
                                    País *
                                </label>

                                <select class="form-select"
                                    id="productoPais" required>

                                    <option value="">
                                        Seleccionar país
                                    </option>

                                </select>
                            </div>

                            <div class="col-md-6">
                                <label class="form-label">
                                    Categoría *
                                </label>

                                <select class="form-select"
                                    id="productoCategoria" required>

                                    <option value="">
                                        Seleccionar categoría
                                    </option>

                                </select>
                            </div>

                            <div class="col-12">
                                <label class="form-label">
                                    Descripción
                                </label>

                                <textarea class="form-control"
                                    id="productoDescripcion"
                                    rows="3"></textarea>
                            </div>

                            <div class="col-12">
                                <label class="form-label">
                                    URL de imagen
                                </label>

                                <input type="url"
                                    class="form-control"
                                    id="productoImagen"
                                    placeholder="https://...">
                            </div>

                            <div class="col-12">

                                <div class="form-check form-switch">

                                    <input type="checkbox"
                                        class="form-check-input"
                                        id="productoDisponible"
                                        checked>

                                    <label class="form-check-label"
                                        for="productoDisponible">

                                        Producto disponible

                                    </label>

                                </div>

                            </div>

                        </div>

                        <div class="alert alert-info mt-3 mb-0"
                            id="mensajeFormularioProducto">

                            Cargando información...

                        </div>

                    </div>

                    <div class="modal-footer">

                        <button type="button"
                            class="btn btn-secondary"
                            data-bs-dismiss="modal">

                            Cancelar

                        </button>

                        <button type="submit"
                            class="btn-apex" disabled>

                            Guardar producto

                        </button>

                    </div>

                </form>

            </div>
        </div>
    `;

    document.body.appendChild(ventana);

    const modal = new bootstrap.Modal(ventana);

    ventana.addEventListener("hidden.bs.modal", () => {
        modal.dispose();
        ventana.remove();
    }, { once: true });

    const formulario = ventana.querySelector("#formularioProducto");

    const mensaje = ventana.querySelector("#mensajeFormularioProducto");

    const selectorPais = ventana.querySelector("#productoPais");

    const selectorCategoria = ventana.querySelector("#productoCategoria");

    formulario.addEventListener("submit", event => {
        event.preventDefault();
    });

    modal.show();

    const campos = formulario.querySelectorAll(
        "input, select, textarea"
    );

    campos.forEach(campo => {
        campo.disabled = true;
    });

    try {

        const [paises, categorias, producto] = await Promise.all([

            obtenerPaisesProductos(),

            obtenerCategoriasProductos(),

            id ? obtenerProductoPorId(id) : Promise.resolve(null)

        ]);

        paises.forEach(pais => {

            const opcion = document.createElement("option");

            opcion.value = pais._id;
            opcion.textContent = pais.name;

            selectorPais.appendChild(opcion);

        });

        categorias.forEach(categoria => {

            const opcion = document.createElement("option");

            opcion.value = categoria._id;
            opcion.textContent = categoria.name;

            selectorCategoria.appendChild(opcion);

        });

        // Cargar los datos si estamos editando

        if (producto) {

            ventana.querySelector("#productoNombre").value =
                producto.name;

            ventana.querySelector("#productoPrecio").value =
                producto.price;

            selectorPais.value =
                producto.country?._id || producto.country || "";

            selectorCategoria.value =
                producto.category?._id || producto.category || "";

            ventana.querySelector("#productoDescripcion").value =
                producto.description || "";

            ventana.querySelector("#productoImagen").value =
                producto.image || "";

            ventana.querySelector("#productoDisponible").checked =
                producto.available;

        }

        campos.forEach(campo => {
            campo.disabled = false;
        });

        mensaje.className = "alert alert-warning mt-3 mb-0";

        mensaje.textContent =
            "Guardado pendiente de autenticación JWT.";

    } catch (error) {

        mensaje.className = "alert alert-danger mt-3 mb-0";

        mensaje.textContent =
            "Error al cargar la información del formulario.";

        console.error(error);

    }

}

