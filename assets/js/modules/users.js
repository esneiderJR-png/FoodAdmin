import {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
} from "../services/userService.js";

import { obtenerRoles } from "../services/roleService.js";

import { getToken } from "../config/apiModule.js";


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

    const botonNuevo = document.getElementById("nuevoUsuario");

    let ultimaConsulta = 0;

    botonNuevo.addEventListener("click", () => {

        abrirFormularioUsuario(null, actualizarTabla);

    });


    // Consultar usuarios

    async function actualizarTabla() {

        if (!tabla.isConnected) return;

        const consultaActual = ++ultimaConsulta;

        const tokenActual = getToken();

        tabla.replaceChildren();

        if (!tokenActual) {

            mensaje.className = "alert alert-warning";

            mensaje.textContent =
                "Debes iniciar sesión como administrador.";

            botonNuevo.disabled = true;

            return;

        }

        try {

            mensaje.className = "mb-3 text-secondary";

            mensaje.textContent = "Cargando usuarios...";

            tabla.setAttribute("aria-busy", "true");

            const usuarios = await obtenerUsuarios(tokenActual);

            if (!tabla.isConnected ||
                consultaActual !== ultimaConsulta) return;

            if (usuarios.length === 0) {

                mensaje.textContent =
                    "No existen usuarios registrados.";

                return;

            }

            usuarios.forEach(usuario => {

                tabla.appendChild(
                    crearFilaUsuario(usuario, actualizarTabla)
                );

            });

            mensaje.textContent =
                `Total de usuarios: ${usuarios.length}`;

        } catch (error) {

            if (!tabla.isConnected ||
                consultaActual !== ultimaConsulta) return;

            mensaje.className = "alert alert-danger";

            mensaje.textContent =
                error.message || "Error al consultar los usuarios.";

            console.error(error.message);

        } finally {

            if (consultaActual === ultimaConsulta) {

                tabla.setAttribute("aria-busy", "false");

            }

        }

    }

    await actualizarTabla();

}


// Crear fila de usuario

function crearFilaUsuario(usuario, actualizarTabla) {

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

    rol.classList.add(
        usuario.role === "administrador"
            ? "bg-primary"
            : "bg-secondary"
    );


    fila.querySelector(".ver-usuario")
        .addEventListener("click", () => {

            verUsuario(usuario._id);

        });


    fila.querySelector(".editar-usuario")
        .addEventListener("click", () => {

            abrirFormularioUsuario(
                usuario._id,
                actualizarTabla
            );

        });


    fila.querySelector(".eliminar-usuario")
        .addEventListener("click", () => {

            confirmarEliminarUsuario(
                usuario,
                actualizarTabla
            );

        });

    return fila;

}


// Formulario de creación y edición

async function abrirFormularioUsuario(id = null, actualizarTabla) {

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

                <form id="formularioUsuario" novalidate>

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
                                    id="usuarioRol"
                                    required>

                                    <option value="">
                                        Seleccionar rol
                                    </option>

                                </select>

                            </div>

                            <div class="col-12">

                                <label class="form-label"
                                    for="usuarioPassword">

                                    ${id
                                        ? "Nueva contraseña"
                                        : "Contraseña *"}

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

                        <div class="alert alert-info mt-3 mb-0"
                            id="mensajeFormularioUsuario">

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
                            id="guardarUsuario"
                            disabled>

                            ${id
                                ? "Actualizar usuario"
                                : "Guardar usuario"}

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

    const mensaje = ventana.querySelector("#mensajeFormularioUsuario");

    const selectorRol = ventana.querySelector("#usuarioRol");

    const botonGuardar = ventana.querySelector("#guardarUsuario");

    const nombre = ventana.querySelector("#usuarioNombre");

    const correo = ventana.querySelector("#usuarioCorreo");

    const telefono = ventana.querySelector("#usuarioTelefono");

    const password = ventana.querySelector("#usuarioPassword");

    const campos = formulario.querySelectorAll("input, select");

    campos.forEach(campo => {

        campo.disabled = true;

    });

    modal.show();


    // Crear o actualizar usuario

    formulario.addEventListener("submit", async event => {

        event.preventDefault();

        if (botonGuardar.disabled) return;

        const token = getToken();

        if (!token) {

            mensaje.className = "alert alert-danger mt-3 mb-0";

            mensaje.textContent =
                "Debes iniciar sesión nuevamente.";

            return;

        }

        let guardado = false;

        try {

            const datos = {

                name: nombre.value.trim(),

                email: correo.value.trim(),

                phone: telefono.value.trim(),

                role: selectorRol.value

            };

            if (password.value !== "") {

                datos.password = password.value;

            }

            validarUsuario(datos, id);

            botonGuardar.disabled = true;

            mensaje.className = "alert alert-info mt-3 mb-0";

            mensaje.textContent = id
                ? "Actualizando usuario..."
                : "Guardando usuario...";


            if (id) {

                await actualizarUsuario(id, datos, token);

            } else {

                await crearUsuario(datos, token);

            }

            guardado = true;

            notifications.success(

                id
                    ? "Usuario actualizado correctamente."
                    : "Usuario creado correctamente."

            );

            if (ventana.isConnected) {

                modal.hide();

            }

            await actualizarTabla();

        } catch (error) {

            mensaje.className = "alert alert-danger mt-3 mb-0";

            mensaje.textContent =
                error.message || "Error al guardar el usuario.";

            console.error(error.message);

        } finally {

            if (!guardado && ventana.isConnected) {

                botonGuardar.disabled = false;

            }

        }

    });


    // Consultar roles y datos del usuario

    try {

        const token = getToken();

        if (!token) {

            throw new Error(
                "Debes iniciar sesión nuevamente."
            );

        }

        const [roles, usuario] = await Promise.all([

            obtenerRoles(token),

            id
                ? obtenerUsuarioPorId(id, token)
                : Promise.resolve(null)

        ]);

        if (!ventana.isConnected) return;


        roles.forEach(rol => {

            const nombreRol = typeof rol === "string"
                ? rol
                : rol.name;

            const opcion = document.createElement("option");

            opcion.value = nombreRol;

            opcion.textContent = nombreRol;

            selectorRol.appendChild(opcion);

        });


        if (usuario) {

            nombre.value = usuario.name;

            correo.value = usuario.email;

            telefono.value = usuario.phone || "";

            selectorRol.value = usuario.role;

        }

        campos.forEach(campo => {

            campo.disabled = false;

        });

        botonGuardar.disabled = false;

        mensaje.className = "alert alert-secondary mt-3 mb-0";

        mensaje.textContent =
            "Completa los campos obligatorios.";

    } catch (error) {

        mensaje.className = "alert alert-danger mt-3 mb-0";

        mensaje.textContent =
            error.message ||
            "Error al cargar la información del formulario.";

        console.error(error.message);

    }

}


// Validar los datos del usuario

function validarUsuario(datos, id) {

    if (!datos.name) {

        throw new Error("El nombre es obligatorio.");

    }

    if (!datos.email) {

        throw new Error("El correo electrónico es obligatorio.");

    }

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(datos.email)) {

        throw new Error("Ingresa un correo electrónico válido.");

    }

    if (!datos.role) {

        throw new Error("Debes seleccionar un rol.");

    }

    if (!id && !datos.password) {

        throw new Error("La contraseña es obligatoria.");

    }

    if (datos.password !== undefined &&
        !datos.password.trim()) {

        throw new Error("La contraseña no puede contener únicamente espacios.");

    }

}


// Consultar detalle del usuario

async function verUsuario(id) {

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

    const detalle = ventana.querySelector(".detalle-usuario");

    try {

        const token = getToken();

        if (!token) {

            throw new Error(
                "Debes iniciar sesión nuevamente."
            );

        }

        const usuario = await obtenerUsuarioPorId(id, token);

        if (!ventana.isConnected) return;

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

        rol.classList.add(

            usuario.role === "administrador"
                ? "bg-primary"
                : "bg-secondary"

        );

    } catch (error) {

        detalle.textContent =
            error.message || "Error al consultar el usuario.";

        console.error(error.message);

    }

}


// Confirmar eliminación del usuario

function confirmarEliminarUsuario(usuario, actualizarTabla) {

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

                    <div class="alert alert-warning mb-0"
                        id="mensajeEliminarUsuario">

                        Confirma la eliminación del usuario.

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
                        id="confirmarEliminarUsuario">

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


    const botonEliminar = ventana.querySelector(
        "#confirmarEliminarUsuario"
    );

    const mensaje = ventana.querySelector(
        "#mensajeEliminarUsuario"
    );


    // Eliminar usuario

    botonEliminar.addEventListener("click", async () => {

        if (botonEliminar.disabled) return;

        const token = getToken();

        if (!token) {

            mensaje.className = "alert alert-danger mb-0";

            mensaje.textContent =
                "Debes iniciar sesión nuevamente.";

            return;

        }

        let eliminado = false;

        botonEliminar.disabled = true;

        try {

            mensaje.className = "alert alert-info mb-0";

            mensaje.textContent = "Eliminando usuario...";

            await eliminarUsuario(usuario._id, token);

            eliminado = true;

            notifications.success(
                "Usuario eliminado correctamente."
            );

            if (ventana.isConnected) {

                modal.hide();

            }

            await actualizarTabla();

        } catch (error) {

            mensaje.className = "alert alert-danger mb-0";

            mensaje.textContent =
                error.message ||
                "Error al eliminar el usuario.";

            console.error(error.message);

        } finally {

            if (!eliminado && ventana.isConnected) {

                botonEliminar.disabled = false;

            }

        }

    });

    modal.show();

}