
import {
    obtenerUsuarios,
    obtenerUsuarioPorId
} from "../services/userService.js";

import { obtenerRoles } from "../services/roleService.js";

export async function cargarUsuarios(token = null) {

    const mainContent = document.getElementById("main-content");

    mainContent.innerHTML = `
        <div class="page-header">
            <div>
                <h2>Usuarios</h2>
                <p>Administra los usuarios registrados en APEX.</p>
            </div>

            <button class="btn-apex" id="nuevoUsuario">
              <i class="bi bi-plus-lg"></i>
              Nuevo usuario
            </button>
        </div>

        <section class="content-card">

            <div id="mensajeUsuarios" class="mb-3"></div>

            <div class="table-responsive">

                <table class="table table-hover align-middle">

                    <thead class="table-light">
                        <tr>
                            <th>Nombre</th>
                            <th>Correo electrónico</th>
                            <th>Teléfono</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody id="tablaUsuarios"></tbody>

                </table>

            </div>

        </section>
    `;

    const tabla = document.getElementById("tablaUsuarios");
    const mensaje = document.getElementById("mensajeUsuarios");

document.getElementById("nuevoUsuario")
    .addEventListener("click", () => {
        abrirFormularioUsuario(null, token);
    });
    if (!token) {

        mensaje.className = "alert alert-warning";

        mensaje.textContent =
            "Se requiere iniciar sesión como administrador para consultar los usuarios.";

        return;

    }

    try {

        mensaje.textContent = "Cargando usuarios...";

        const usuarios = await obtenerUsuarios(token);

        if (usuarios.length === 0) {

            mensaje.textContent = "No existen usuarios registrados.";

            return;

        }

        usuarios.forEach(usuario => {

            tabla.appendChild(crearFilaUsuario(usuario, token));

        });

        mensaje.textContent =
            `Total de usuarios: ${usuarios.length}`;

    } catch (error) {

        mensaje.className = "alert alert-danger";

        mensaje.textContent =
            error.message || "Error al consultar los usuarios.";

        console.error(error.message);

    }

}

function crearFilaUsuario(usuario, token) {

    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td class="nombre-usuario"></td>
        <td class="correo-usuario"></td>
        <td class="telefono-usuario"></td>

        <td>
            <span class="rol-usuario badge"></span>
        </td>

        <td>
           <div class="d-flex gap-1">

    <button class="btn btn-sm btn-outline-primary ver-usuario"
        title="Consultar">
        <i class="bi bi-eye"></i>
    </button>

    <button class="btn btn-sm btn-outline-warning editar-usuario"
        title="Editar">
        <i class="bi bi-pencil"></i>
    </button>

    <button class="btn btn-sm btn-outline-danger eliminar-usuario"
    title="Eliminar">
    <i class="bi bi-trash"></i>
</button>

</div>
        </td>
    `;

    fila.querySelector(".nombre-usuario").textContent =
        usuario.name;

    fila.querySelector(".correo-usuario").textContent =
        usuario.email;

    fila.querySelector(".telefono-usuario").textContent =
        usuario.phone || "Sin teléfono";

    const rol = fila.querySelector(".rol-usuario");

    rol.textContent = usuario.role;

    if (usuario.role === "administrador") {

        rol.classList.add("bg-primary");

    } else {

        rol.classList.add("bg-secondary");

    }

    fila.querySelector(".ver-usuario")
    .addEventListener("click", () => {
        verUsuario(usuario._id, token);
    });

    fila.querySelector(".editar-usuario")
    .addEventListener("click", () => {
        abrirFormularioUsuario(usuario._id, token);
    });

fila.querySelector(".eliminar-usuario")
    .addEventListener("click", () => {
        confirmarEliminarUsuario(usuario, token);
    });

return fila;

}


async function abrirFormularioUsuario(id = null, token = null) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";
    ventana.tabIndex = -1;

    ventana.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        ${id ? "Editar usuario" : "Nuevo usuario"}
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <form id="formularioUsuario">

                    <div class="modal-body">

                        <div class="row g-3">

                            <div class="col-md-6">

                                <label class="form-label"
                                    for="usuarioNombre">
                                    Nombre *
                                </label>

                                <input type="text"
                                    class="form-control"
                                    id="usuarioNombre"
                                    required>

                            </div>

                            <div class="col-md-6">

                                <label class="form-label"
                                    for="usuarioCorreo">
                                    Correo electrónico *
                                </label>

                                <input type="email"
                                    class="form-control"
                                    id="usuarioCorreo"
                                    required>

                            </div>

                            <div class="col-md-6">

                                <label class="form-label"
                                    for="usuarioTelefono">
                                    Teléfono
                                </label>

                                <input type="tel"
                                    class="form-control"
                                    id="usuarioTelefono">

                            </div>

                            <div class="col-md-6">

                                <label class="form-label"
                                    for="usuarioRol">
                                    Rol *
                                </label>

                                <select class="form-select"
                                    id="usuarioRol" required>

                                    <option value="">
                                        Seleccionar rol
                                    </option>

                                </select>

                            </div>

                            <div class="col-12">

                                <label class="form-label"
                                    for="usuarioPassword">

                                    ${id ? "Nueva contraseña" : "Contraseña *"}

                                </label>

                                <input type="password"
                                    class="form-control"
                                    id="usuarioPassword"
                                    autocomplete="new-password"
                                    ${id ? "" : "required"}>

                                <small class="text-secondary">

                                    ${id
                                        ? "Dejar vacío para conservar la contraseña actual."
                                        : "Ingresa una contraseña para el usuario."}

                                </small>

                            </div>

                        </div>

                        <div class="alert alert-warning mt-3 mb-0"
                            id="mensajeFormularioUsuario">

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

                            Guardar usuario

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

    const formulario = ventana.querySelector("#formularioUsuario");

    formulario.addEventListener("submit", event => {

        event.preventDefault();

    });


    modal.show();

    const mensaje = ventana.querySelector(
        "#mensajeFormularioUsuario"
    );

    const selectorRol = ventana.querySelector(
        "#usuarioRol"
    );

    if (!token) {

        return;

    }

    try {

        mensaje.className = "alert alert-info mt-3 mb-0";
        mensaje.textContent = "Cargando información...";

        const [roles, usuario] = await Promise.all([

            obtenerRoles(token),

            id
                ? obtenerUsuarioPorId(id, token)
                : Promise.resolve(null)

        ]);

        roles.forEach(rol => {

            const nombre = typeof rol === "string"
                ? rol
                : rol.name;

            const opcion = document.createElement("option");

            opcion.value = nombre;
            opcion.textContent = nombre;

            selectorRol.appendChild(opcion);

        });

        if (usuario) {

            ventana.querySelector("#usuarioNombre").value =
                usuario.name;

            ventana.querySelector("#usuarioCorreo").value =
                usuario.email;

            ventana.querySelector("#usuarioTelefono").value =
                usuario.phone || "";

            selectorRol.value = usuario.role;

        }

        mensaje.className = "alert alert-warning mt-3 mb-0";

        mensaje.textContent =
            "Operación de guardado pendiente de integración.";

    } catch (error) {

        mensaje.className = "alert alert-danger mt-3 mb-0";

        mensaje.textContent =
            "Error al cargar la información del formulario.";

        console.error(error.message);

    }

}


async function verUsuario(id, token) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";
    ventana.tabIndex = -1;

    ventana.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        Detalle del usuario
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <div class="modal-body">

                    <div class="detalle-usuario">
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

    const detalle = ventana.querySelector(".detalle-usuario");

    try {

        const usuario = await obtenerUsuarioPorId(id, token);

        detalle.innerHTML = `

            <h4 class="detalle-nombre"></h4>

            <hr>

            <p>
                <strong>Correo electrónico:</strong>
                <span class="detalle-correo"></span>
            </p>

            <p>
                <strong>Teléfono:</strong>
                <span class="detalle-telefono"></span>
            </p>

            <p>
                <strong>Rol:</strong>
                <span class="detalle-rol badge"></span>
            </p>

            <p>
                <strong>ID:</strong>
                <span class="detalle-id"></span>
            </p>
        `;

        detalle.querySelector(".detalle-nombre").textContent =
            usuario.name;

        detalle.querySelector(".detalle-correo").textContent =
            usuario.email;

        detalle.querySelector(".detalle-telefono").textContent =
            usuario.phone || "Sin teléfono";

        detalle.querySelector(".detalle-id").textContent =
            usuario._id;

        const rol = detalle.querySelector(".detalle-rol");

        rol.textContent = usuario.role;

        if (usuario.role === "administrador") {

            rol.classList.add("bg-primary");

        } else {

            rol.classList.add("bg-secondary");

        }

    } catch (error) {

        detalle.textContent =
            error.message || "Error al consultar el usuario.";

        console.error(error.message);

    }

}


function confirmarEliminarUsuario(usuario, token) {

    const ventana = document.createElement("div");

    ventana.className = "modal fade";
    ventana.tabIndex = -1;

    ventana.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">

                    <h5 class="modal-title">
                        Eliminar usuario
                    </h5>

                    <button type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Cerrar">
                    </button>

                </div>

                <div class="modal-body">

                    <p>
                        ¿Estás seguro de eliminar al usuario
                        <strong class="nombre-eliminar"></strong>?
                    </p>

                    <p class="text-danger">
                        Esta acción no se puede deshacer.
                    </p>

                    <div class="alert alert-warning mb-0">

                        Eliminación pendiente de integración.

                    </div>

                </div>

                <div class="modal-footer">

                    <button type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal">

                        Cancelar

                    </button>

                    <button type="button"
                        class="btn btn-danger" disabled>

                        Eliminar usuario

                    </button>

                </div>

            </div>
        </div>
    `;

    ventana.querySelector(".nombre-eliminar").textContent =
        usuario.name;

    document.body.appendChild(ventana);

    const modal = new bootstrap.Modal(ventana);

    ventana.addEventListener("hidden.bs.modal", () => {

        modal.dispose();
        ventana.remove();

    }, { once: true });

    modal.show();

}



