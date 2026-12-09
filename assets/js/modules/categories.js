import {
    obtenerCategorias,
    obtenerCategoriaPorId
} from "../services/categoryService.js";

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

        <!-- Modal de detalles -->

        <div class="modal fade" id="modalDetalleCategoria" tabindex="-1">

            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">

                    <div class="modal-header">
                        <h5 class="modal-title">Detalle de categoría</h5>

                        <button type="button" class="btn-close"
                            data-bs-dismiss="modal">
                        </button>
                    </div>

                    <div class="modal-body">
                        <div id="detalleCategoria"></div>
                    </div>

                    <div class="modal-footer">
                        <button class="btn btn-secondary"
                            data-bs-dismiss="modal">
                            Cerrar
                        </button>
                    </div>

                </div>
            </div>

        </div>

        <!-- Modal de creación y edición -->

        <div class="modal fade" id="modalFormularioCategoria" tabindex="-1">

            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">

                    <div class="modal-header">

                        <h5 class="modal-title" id="tituloFormulario">
                            Nueva categoría
                        </h5>

                        <button type="button" class="btn-close"
                            data-bs-dismiss="modal">
                        </button>

                    </div>

                    <form id="formularioCategoria">

                        <div class="modal-body">

                            <input type="hidden" id="categoriaId">

                            <div class="mb-3">

                                <label for="categoriaNombre" class="form-label">
                                    Nombre *
                                </label>

                                <input type="text"
                                    class="form-control"
                                    id="categoriaNombre"
                                    placeholder="Nombre de la categoría"
                                    required>

                            </div>

                            <div class="mb-3">

                                <label for="categoriaDescripcion" class="form-label">
                                    Descripción
                                </label>

                                <textarea class="form-control"
                                    id="categoriaDescripcion"
                                    rows="3"
                                    placeholder="Descripción de la categoría"></textarea>

                            </div>

                            <div class="mb-3">

                                <label for="categoriaImagen" class="form-label">
                                    URL de imagen
                                </label>

                                <input type="url"
                                    class="form-control"
                                    id="categoriaImagen"
                                    placeholder="https://...">

                            </div>

                            <div id="mensajeFormulario"
                                class="alert alert-warning mb-0">
                                Guardado pendiente de autenticación JWT.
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
                                Guardar categoría
                            </button>

                        </div>

                    </form>

                </div>
            </div>

        </div>
    `;

    const tabla = document.getElementById("tablaCategorias");
    const mensaje = document.getElementById("mensajeCategorias");

    document.getElementById("nuevaCategoria")
        .addEventListener("click", abrirFormularioNuevo);

    document.getElementById("formularioCategoria")
        .addEventListener("submit", event => {
            event.preventDefault();
        });

    try {

        mensaje.textContent = "Cargando categorías...";

        const categorias = await obtenerCategorias();

        if (categorias.length === 0) {
            mensaje.textContent = "No existen categorías registradas.";
            return;
        }

        categorias.forEach(categoria => {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td class="nombre-categoria"></td>
                <td class="descripcion-categoria"></td>

                <td>
                    <button class="btn btn-sm btn-outline-primary ver-categoria"
                        title="Consultar">
                        <i class="bi bi-eye"></i>
                    </button>

                    <button class="btn btn-sm btn-outline-warning editar-categoria"
                        title="Editar">
                        <i class="bi bi-pencil"></i>
                    </button>

                    <button class="btn btn-sm btn-outline-danger"
                        title="Eliminar" disabled>
                        <i class="bi bi-trash"></i>
                    </button>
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
                    abrirFormularioEditar(categoria._id);
                });

            tabla.appendChild(fila);

        });

        mensaje.textContent = `Total de categorías: ${categorias.length}`;

    } catch (error) {

        mensaje.textContent = "Error al consultar las categorías.";
        mensaje.classList.add("text-danger");

        console.error(error);

    }

}

// Consultar detalle

async function verCategoria(id) {

    const detalle = document.getElementById("detalleCategoria");

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalDetalleCategoria")
    );

    detalle.textContent = "Cargando información...";

    modal.show();

    try {

        const categoria = await obtenerCategoriaPorId(id);

        detalle.innerHTML = `
            <p><strong>Nombre:</strong> <span id="detalleNombre"></span></p>

            <p><strong>Descripción:</strong> <span id="detalleDescripcion"></span></p>

            <p><strong>Identificador:</strong> <span id="detalleId"></span></p>
        `;

        detalle.querySelector("#detalleNombre").textContent =
            categoria.name;

        detalle.querySelector("#detalleDescripcion").textContent =
            categoria.description || "Sin descripción";

        detalle.querySelector("#detalleId").textContent =
            categoria._id;

    } catch (error) {

        detalle.textContent = "Error al consultar la categoría.";

        console.error(error);

    }

}

// Abrir formulario de creación

function abrirFormularioNuevo() {

    document.getElementById("formularioCategoria").reset();

    document.getElementById("categoriaId").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Nueva categoría";

    const mensaje = document.getElementById("mensajeFormulario");

    mensaje.className = "alert alert-warning mb-0";
    mensaje.textContent = "Guardado pendiente de autenticación JWT.";

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalFormularioCategoria")
    );

    modal.show();

}

// Abrir formulario de edición

async function abrirFormularioEditar(id) {

    const formulario = document.getElementById("formularioCategoria");
    const mensaje = document.getElementById("mensajeFormulario");
    const nombre = document.getElementById("categoriaNombre");
    const descripcion = document.getElementById("categoriaDescripcion");
    const imagen = document.getElementById("categoriaImagen");

    formulario.reset();

    document.getElementById("categoriaId").value = "";

    document.getElementById("tituloFormulario").textContent =
        "Editar categoría";

    mensaje.className = "alert alert-info mb-0";
    mensaje.textContent = "Cargando información...";

    nombre.disabled = true;
    descripcion.disabled = true;
    imagen.disabled = true;

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalFormularioCategoria")
    );

    modal.show();

    try {

        const categoria = await obtenerCategoriaPorId(id);

        document.getElementById("categoriaId").value = categoria._id;

        nombre.value = categoria.name;
        descripcion.value = categoria.description || "";
        imagen.value = categoria.image || "";

        mensaje.className = "alert alert-warning mb-0";
        mensaje.textContent = "Guardado pendiente de autenticación JWT.";

    } catch (error) {

        mensaje.className = "alert alert-danger mb-0";
        mensaje.textContent = "Error al consultar la categoría.";

        console.error(error);

    } finally {

        nombre.disabled = false;
        descripcion.disabled = false;
        imagen.disabled = false;

    }

}

