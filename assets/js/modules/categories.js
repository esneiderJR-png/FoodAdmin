import {
    obtenerCategorias,
    obtenerCategoriaPorId,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
} from "../services/categoryService.js";

import { getToken } from "../config/apiModule.js";


export async function cargarCategorias() {

    const mainContent = document.getElementById("main-content");

    mainContent.innerHTML = `

        <div class="page-header">

            <div>
                <h2>Categorías</h2>
                <p>Administra las categorías de tus productos.</p>
            </div>

            <button class="btn-apex" id="nuevaCategoria">

                <i class="bi bi-plus-lg"></i>
                Nueva categoría

            </button>

        </div>

        <section class="content-card">

            <div id="mensajeCategorias" class="mb-3"></div>

            <div class="table-responsive">

                <table class="table table-hover align-middle">

                    <thead class="table-light">

                        <tr>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Acciones</th>
                        </tr>

                    </thead>

                    <tbody id="tablaCategorias"></tbody>

                </table>

            </div>

        </section>

    `;

    const tabla = document.getElementById("tablaCategorias");

    const mensaje = document.getElementById("mensajeCategorias");

    let ultimaConsulta = 0;

    document.getElementById("nuevaCategoria")
        .addEventListener("click", () => {

            abrirFormularioCategoria(null, actualizarTabla);

        });


    // Consultar categorías mediante promesas

    function actualizarTabla() {

        if (!tabla.isConnected) return Promise.resolve();

        const consultaActual = ++ultimaConsulta;

        tabla.replaceChildren();

        mensaje.className = "mb-3 text-secondary";

        mensaje.textContent = "Cargando categorías...";

        tabla.setAttribute("aria-busy", "true");

        return obtenerCategorias()

            .then(categorias => {

                if (!tabla.isConnected ||
                    consultaActual !== ultimaConsulta) return;

                if (categorias.length === 0) {

                    mensaje.textContent =
                        "No existen categorías registradas.";

                    return;

                }

                categorias.forEach(categoria => {

                    tabla.appendChild(
                        crearFilaCategoria(categoria, actualizarTabla)
                    );

                });

                mensaje.textContent =
                    `Total de categorías: ${categorias.length}`;

            })

            .catch(error => {

                if (!tabla.isConnected ||
                    consultaActual !== ultimaConsulta) return;

                mensaje.className = "mb-3 text-danger";

                mensaje.textContent =
                    "Error al consultar las categorías.";

                console.error(error);

            })

            .finally(() => {

                if (consultaActual === ultimaConsulta) {

                    tabla.setAttribute("aria-busy", "false");

                }

            });

    }

    await actualizarTabla();

}


// Crear una fila de la tabla

function crearFilaCategoria(categoria, actualizarTabla) {

    const fila = document.createElement("tr");

    fila.innerHTML = `

        <td class="nombre-categoria"></td>

        <td class="descripcion-categoria"></td>

        <td>

            <div class="d-flex gap-1">

                <button class="btn btn-sm btn-outline-primary ver-categoria"
                    title="Consultar">

                    <i class="bi bi-eye"></i>

                </button>

                <button class="btn btn-sm btn-outline-warning editar-categoria"
                    title="Editar">

                    <i class="bi bi-pencil"></i>

                </button>

                <button class="btn btn-sm btn-outline-danger eliminar-categoria"
                    title="Eliminar">

                    <i class="bi bi-trash"></i>

                </button>

            </div>

        </td>

    `;

    fila.querySelector(".nombre-categoria").textContent =
        categoria.name;

    fila.querySelector(".descripcion-categoria").textContent =
        categoria.description || "Sin descripción";


    fila.querySelector(".ver-categoria")
        .addEventListener("click", () => {

            verCategoria(categoria._id);

        });


    fila.querySelector(".editar-categoria")
        .addEventListener("click", () => {

            abrirFormularioCategoria(
                categoria._id,
                actualizarTabla
            );

        });


    fila.querySelector(".eliminar-categoria")
        .addEventListener("click", () => {

            confirmarEliminarCategoria(
                categoria,
                actualizarTabla
            );

        });

    return fila;

}


// Consultar detalle de categoría

async function verCategoria(id) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";

    ventana.tabIndex = -1;

    ventana.innerHTML = `

        <div class="modal-dialog modal-dialog-centered">

            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        Detalle de categoría
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <div class="modal-body">

                    <div class="detalle-categoria">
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

    const detalle = ventana.querySelector(".detalle-categoria");

    try {

        const categoria = await obtenerCategoriaPorId(id);

        if (!ventana.isConnected) return;

        detalle.innerHTML = `

            <div class="imagen-detalle mb-3"></div>

            <p>
                <strong>Nombre:</strong>
                <span id="detalleNombre"></span>
            </p>

            <p>
                <strong>Descripción:</strong>
                <span id="detalleDescripcion"></span>
            </p>

            <p>
                <strong>Identificador:</strong>
                <span id="detalleId"></span>
            </p>

        `;

        detalle.querySelector("#detalleNombre").textContent =
            categoria.name;

        detalle.querySelector("#detalleDescripcion").textContent =
            categoria.description || "Sin descripción";

        detalle.querySelector("#detalleId").textContent =
            categoria._id;


        if (categoria.image &&
            /^https?:\/\//i.test(categoria.image)) {

            const imagen = document.createElement("img");

            imagen.className = "img-fluid rounded w-100";

            imagen.style.maxHeight = "220px";

            imagen.style.objectFit = "cover";

            imagen.alt = categoria.name;

            imagen.addEventListener("error", () => {

                imagen.replaceWith("Imagen no disponible");

            });

            imagen.src = categoria.image;

            detalle.querySelector(".imagen-detalle")
                .appendChild(imagen);

        }

    } catch (error) {

        detalle.textContent =
            "Error al consultar la categoría.";

        console.error(error);

    }

}


// Formulario de creación y edición

async function abrirFormularioCategoria(id = null, actualizarTabla) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";

    ventana.tabIndex = -1;

    ventana.innerHTML = `

        <div class="modal-dialog modal-dialog-centered">

            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">

                        ${id ? "Editar categoría" : "Nueva categoría"}

                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <form id="formularioCategoria" novalidate>

                    <div class="modal-body">

                        <div class="mb-3">

                            <label for="categoriaNombre"
                                class="form-label">

                                Nombre *

                            </label>

                            <input type="text"
                                class="form-control"
                                id="categoriaNombre"
                                placeholder="Nombre de la categoría"
                                required>

                        </div>

                        <div class="mb-3">

                            <label for="categoriaDescripcion"
                                class="form-label">

                                Descripción

                            </label>

                            <textarea class="form-control"
                                id="categoriaDescripcion"
                                rows="3"
                                placeholder="Descripción de la categoría"></textarea>

                        </div>

                        <div class="mb-3">

                            <label for="categoriaImagen"
                                class="form-label">

                                URL de imagen

                            </label>

                            <input type="url"
                                class="form-control"
                                id="categoriaImagen"
                                placeholder="https://...">

                        </div>

                        <div id="mensajeFormulario"
                            class="alert alert-info mb-0">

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
                            class="btn-apex"
                            id="guardarCategoria"
                            disabled>

                            ${id ? "Actualizar categoría" : "Guardar categoría"}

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


    const formulario = ventana.querySelector("#formularioCategoria");

    const mensaje = ventana.querySelector("#mensajeFormulario");

    const nombre = ventana.querySelector("#categoriaNombre");

    const descripcion = ventana.querySelector("#categoriaDescripcion");

    const imagen = ventana.querySelector("#categoriaImagen");

    const botonGuardar = ventana.querySelector("#guardarCategoria");

    const campos = formulario.querySelectorAll(
        "input, textarea"
    );


    // Guardar o actualizar categoría

    formulario.addEventListener("submit", async event => {

        event.preventDefault();

        if (botonGuardar.disabled) return;

        const token = getToken();

        if (!token) {

            mensaje.className = "alert alert-danger mb-0";

            mensaje.textContent =
                "Debes iniciar sesión nuevamente.";

            return;

        }

        let guardado = false;

        try {

            const datos = {

                name: nombre.value.trim(),

                description: descripcion.value.trim(),

                image: imagen.value.trim()

            };

            validarCategoria(datos);

            botonGuardar.disabled = true;

            mensaje.className = "alert alert-info mb-0";

            mensaje.textContent = id
                ? "Actualizando categoría..."
                : "Guardando categoría...";


            if (id) {

                await actualizarCategoria(id, datos, token);

            } else {

                await crearCategoria(datos, token);

            }

            guardado = true;

            notifications.success(

                id
                    ? "Categoría actualizada correctamente."
                    : "Categoría creada correctamente."

            );

            if (ventana.isConnected) {

                modal.hide();

            }

            await actualizarTabla();

        } catch (error) {

            mensaje.className = "alert alert-danger mb-0";

            mensaje.textContent =
                error.response?.data?.message ||
                error.message ||
                "Error al guardar la categoría.";

            console.error(error);

        } finally {

            if (!guardado && ventana.isConnected) {

                botonGuardar.disabled = false;

            }

        }

    });


    campos.forEach(campo => {

        campo.disabled = true;

    });

    modal.show();


    // Cargar información cuando se está editando

    try {

        if (id) {

            const categoria = await obtenerCategoriaPorId(id);

            if (!ventana.isConnected) return;

            nombre.value = categoria.name;

            descripcion.value = categoria.description || "";

            imagen.value = categoria.image || "";

        }

        campos.forEach(campo => {

            campo.disabled = false;

        });

        botonGuardar.disabled = false;

        mensaje.className = "alert alert-secondary mb-0";

        mensaje.textContent =
            "Completa los campos obligatorios.";

    } catch (error) {

        mensaje.className = "alert alert-danger mb-0";

        mensaje.textContent =
            "Error al cargar la información de la categoría.";

        console.error(error);

    }

}


// Validar los datos de categorías

function validarCategoria(datos) {

    if (!datos.name.trim()) {

        throw new Error("El nombre es obligatorio.");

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


// Confirmar eliminación de categoría

function confirmarEliminarCategoria(categoria, actualizarTabla) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";

    ventana.tabIndex = -1;

    ventana.innerHTML = `

        <div class="modal-dialog modal-dialog-centered">

            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        Eliminar categoría
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <div class="modal-body">

                    <p>

                        ¿Estás seguro de eliminar la categoría
                        <strong class="nombre-eliminar"></strong>?

                    </p>

                    <p class="text-danger">

                        Esta acción no se puede deshacer.

                    </p>

                    <p class="text-secondary">

                        La eliminación puede estar restringida
                        si existen productos asociados.

                    </p>

                    <div class="alert alert-warning mb-0"
                        id="mensajeEliminarCategoria">

                        Confirma la eliminación de la categoría.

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
                        id="confirmarEliminarCategoria">

                        Eliminar categoría

                    </button>

                </div>

            </div>

        </div>

    `;

    ventana.querySelector(".nombre-eliminar").textContent =
        categoria.name;

    document.body.appendChild(ventana);

    const modal = new bootstrap.Modal(ventana);

    ventana.addEventListener("hidden.bs.modal", () => {

        modal.dispose();

        ventana.remove();

    }, { once: true });

    const botonEliminar = ventana.querySelector(
        "#confirmarEliminarCategoria"
    );

    const mensaje = ventana.querySelector(
        "#mensajeEliminarCategoria"
    );


    // Eliminar categoría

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

        let eliminado = false;

        try {

            mensaje.className = "alert alert-info mb-0";

            mensaje.textContent =
                "Eliminando categoría...";

            await eliminarCategoria(categoria._id, token);

            eliminado = true;

            notifications.success(
                "Categoría eliminada correctamente."
            );

            if (ventana.isConnected) {

                modal.hide();

            }

            await actualizarTabla();

        } catch (error) {

            mensaje.className = "alert alert-danger mb-0";

            if (error.response?.status === 409) {

                mensaje.textContent =
                    error.response?.data?.message ||
                    "No se puede eliminar la categoría porque tiene registros asociados.";

            } else {

                mensaje.textContent =
                    error.response?.data?.message ||
                    error.message ||
                    "Error al eliminar la categoría.";

            }

            console.error(error);

        } finally {

            if (!eliminado && ventana.isConnected) {

                botonEliminar.disabled = false;

            }

        }

    });

    modal.show();

}