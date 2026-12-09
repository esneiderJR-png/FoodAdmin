import {
    obtenerProductos,
    obtenerProductoPorId,
    obtenerPaisesProductos,
    obtenerCategoriasProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../services/productService.js";

import { getToken } from "../config/apiModule.js";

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

            abrirFormularioProducto(null, actualizarTabla);

        });

    // Actualizar la tabla de productos

    async function actualizarTabla() {

        if (!tabla.isConnected) return;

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

            if (consultaActual !== ultimaConsulta ||
                !tabla.isConnected) {
                return;
            }

            if (productos.length === 0) {

                mensaje.textContent =
                    "No se encontraron productos.";

                return;

            }

            productos.forEach(producto => {

                tabla.appendChild(
                    crearFilaProducto(producto, actualizarTabla)
                );

            });

            mensaje.textContent =
                `Total de productos: ${productos.length}`;

        } catch (error) {

            if (consultaActual !== ultimaConsulta ||
                !tabla.isConnected) {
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

    // Filtrar por país

    filtroPais.addEventListener("change", actualizarTabla);

    // Filtrar por categoría

    filtroCategoria.addEventListener("change", actualizarTabla);

    // Limpiar filtros

    limpiar.addEventListener("click", () => {

        formulario.reset();

        actualizarTabla();

    });

    // Cargar países y categorías

    try {

        mensajeFiltros.textContent = "Cargando filtros...";

        const [paises, categorias] = await Promise.all([

            obtenerPaisesProductos(),

            obtenerCategoriasProductos()

        ]);

        if (!tabla.isConnected) return;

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

        mensajeFiltros.textContent =
            "Error al cargar los filtros.";

        console.error(error);

    }

    await actualizarTabla();

}


// Crear una fila de la tabla

function crearFilaProducto(producto, actualizarTabla) {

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

                <button class="btn btn-sm btn-outline-danger eliminar-producto"
                    title="Eliminar">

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

            abrirFormularioProducto(
                producto._id,
                actualizarTabla
            );

        });

    fila.querySelector(".eliminar-producto")
        .addEventListener("click", () => {

            confirmarEliminarProducto(
                producto,
                actualizarTabla
            );

        });

    return fila;

}


// Consultar detalle del producto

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

                    <button type="button"
                        class="btn btn-secondary"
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

        if (!ventana.isConnected) return;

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


// Formulario de creación y edición

async function abrirFormularioProducto(id = null, actualizarTabla) {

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
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <form id="formularioProducto" novalidate>

                    <div class="modal-body">

                        <div class="row g-3">

                            <div class="col-md-8">

                                <label class="form-label"
                                    for="productoNombre">

                                    Nombre *

                                </label>

                                <input type="text"
                                    class="form-control"
                                    id="productoNombre"
                                    required>

                            </div>

                            <div class="col-md-4">

                                <label class="form-label"
                                    for="productoPrecio">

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

                                <label class="form-label"
                                    for="productoPais">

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

                                <label class="form-label"
                                    for="productoCategoria">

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

                                <label class="form-label"
                                    for="productoDescripcion">

                                    Descripción

                                </label>

                                <textarea class="form-control"
                                    id="productoDescripcion"
                                    rows="3"></textarea>

                            </div>

                            <div class="col-12">

                                <label class="form-label"
                                    for="productoImagen">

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

                            ${id ? "Actualizar producto" : "Guardar producto"}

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

    const botonGuardar = formulario.querySelector(
        'button[type="submit"]'
    );

    // Guardar o actualizar producto

    formulario.addEventListener("submit", async event => {

        event.preventDefault();

        if (botonGuardar.disabled) return;

        const token = getToken();

        if (!token) {

            mensaje.className =
                "alert alert-danger mt-3 mb-0";

            mensaje.textContent =
                "Debes iniciar sesión nuevamente.";

            return;

        }

        try {

            const datos = {

                name: ventana.querySelector("#productoNombre")
                    .value.trim(),

                price: ventana.querySelector("#productoPrecio")
                    .valueAsNumber,

                country: selectorPais.value,

                category: selectorCategoria.value,

                description: ventana.querySelector("#productoDescripcion")
                    .value.trim(),

                image: ventana.querySelector("#productoImagen")
                    .value.trim(),

                available: ventana.querySelector("#productoDisponible")
                    .checked

            };

            validarProducto(datos);

            botonGuardar.disabled = true;

            mensaje.className =
                "alert alert-info mt-3 mb-0";

            mensaje.textContent =
                id ? "Actualizando producto..." : "Guardando producto...";

            if (id) {

                await actualizarProducto(id, datos, token);

                notifications.success(
                    "Producto actualizado correctamente."
                );

            } else {

                await crearProducto(datos, token);

                notifications.success(
                    "Producto creado correctamente."
                );

            }

            if (ventana.isConnected) {

                modal.hide();

            }

            await actualizarTabla();

        } catch (error) {

            mensaje.className =
                "alert alert-danger mt-3 mb-0";

            mensaje.textContent =
                error.message || "Error al guardar el producto.";

            console.error(error);

        } finally {

            botonGuardar.disabled = false;

        }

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

        if (!ventana.isConnected) return;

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

        // Cargar datos si estamos editando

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

        mensaje.className =
            "alert alert-secondary mt-3 mb-0";

        mensaje.textContent =
            "Completa los campos obligatorios.";

        botonGuardar.disabled = false;

    } catch (error) {

        mensaje.className =
            "alert alert-danger mt-3 mb-0";

        mensaje.textContent =
            "Error al cargar la información del formulario.";

        console.error(error);

    }

}


// Validaciones del producto

function validarProducto(datos) {

    if (!datos.name.trim()) {

        throw new Error("El nombre es obligatorio.");

    }

    if (!Number.isFinite(datos.price) || datos.price < 0) {

        throw new Error("Ingresa un precio válido.");

    }

    if (!datos.country) {

        throw new Error("Selecciona un país.");

    }

    if (!datos.category) {

        throw new Error("Selecciona una categoría.");

    }

    if (datos.image) {

        let url;

        try {

            url = new URL(datos.image);

        } catch (error) {

            throw new Error(
                "Ingresa una URL de imagen válida."
            );

        }

        if (url.protocol !== "http:" &&
            url.protocol !== "https:") {

            throw new Error(
                "La URL debe comenzar con http:// o https://."
            );

        }

    }

}


// Confirmar eliminación de producto

function confirmarEliminarProducto(producto, actualizarTabla) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";
    ventana.tabIndex = -1;

    ventana.innerHTML = `

        <div class="modal-dialog modal-dialog-centered">

            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        Eliminar producto
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <div class="modal-body">

                    <p>

                        ¿Estás seguro de eliminar el producto
                        <strong class="nombre-eliminar"></strong>?

                    </p>

                    <p class="text-danger">

                        Esta acción no se puede deshacer.

                    </p>

                    <div class="alert alert-warning mb-0"
                        id="mensajeEliminarProducto">

                        Confirma la eliminación del producto.

                    </div>

                </div>

                <div class="modal-footer">

                    <button type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal">

                        Cancelar

                    </button>

                    <button type="button"
                        class="btn btn-danger"
                        id="confirmarEliminarProducto">

                        Eliminar producto

                    </button>

                </div>

            </div>

        </div>

    `;

    ventana.querySelector(".nombre-eliminar").textContent =
        producto.name;

    document.body.appendChild(ventana);

    const modal = new bootstrap.Modal(ventana);

    ventana.addEventListener("hidden.bs.modal", () => {

        modal.dispose();
        ventana.remove();

    }, { once: true });

    const botonEliminar = ventana.querySelector(
        "#confirmarEliminarProducto"
    );

    const mensaje = ventana.querySelector(
        "#mensajeEliminarProducto"
    );

    // Eliminar producto

    botonEliminar.addEventListener("click", async () => {

        if (botonEliminar.disabled) return;

        const token = getToken();

        if (!token) {

            mensaje.className = "alert alert-danger mb-0";

            mensaje.textContent =
                "Debes iniciar sesión nuevamente.";

            return;

        }

        botonEliminar.disabled = true;

        try {

            mensaje.className = "alert alert-info mb-0";

            mensaje.textContent =
                "Eliminando producto...";

            await eliminarProducto(producto._id, token);

            notifications.success(
                "Producto eliminado correctamente."
            );

            if (ventana.isConnected) {

                modal.hide();

            }

            await actualizarTabla();

        } catch (error) {

            mensaje.className = "alert alert-danger mb-0";

            mensaje.textContent =
                error.message || "Error al eliminar el producto.";

            console.error(error);

        } finally {

            botonEliminar.disabled = false;

        }

    });

    modal.show();

}