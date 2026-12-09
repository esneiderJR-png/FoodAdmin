
import { obtenerRoles } from "../services/roleService.js";

export async function cargarRoles(token = null) {

    const mainContent = document.getElementById("main-content");

    mainContent.innerHTML = `
        <div class="page-header">
            <div>
                <h2>Roles</h2>
                <p>Consulta los roles disponibles en APEX.</p>
            </div>
        </div>

        <section class="content-card">

            <div id="mensajeRoles" class="mb-3"></div>

            <div class="table-responsive">

                <table class="table table-hover align-middle">

                    <thead class="table-light">
                        <tr>
                            <th>Rol</th>
                            <th>Descripción</th>
                        </tr>
                    </thead>

                    <tbody id="tablaRoles"></tbody>

                </table>

            </div>

        </section>
    `;

    const tabla = document.getElementById("tablaRoles");
    const mensaje = document.getElementById("mensajeRoles");

    if (!token) {

        mensaje.className = "alert alert-warning";

        mensaje.textContent =
            "Se requiere iniciar sesión como administrador para consultar los roles.";

        return;

    }

    try {

        mensaje.textContent = "Cargando roles...";

        const roles = await obtenerRoles(token);

        if (roles.length === 0) {

            mensaje.textContent = "No existen roles disponibles.";

            return;

        }

        roles.forEach(rol => {

            const fila = document.createElement("tr");

            const nombre = typeof rol === "string"
                ? rol
                : rol.name;

            fila.innerHTML = `
                <td>
                    <span class="nombre-rol badge"></span>
                </td>

                <td class="descripcion-rol"></td>
            `;

            const etiqueta = fila.querySelector(".nombre-rol");

            etiqueta.textContent = nombre;

            if (nombre === "administrador") {

                etiqueta.classList.add("bg-primary");

                fila.querySelector(".descripcion-rol").textContent =
                    "Acceso a las funciones administrativas.";

            } else {

                etiqueta.classList.add("bg-secondary");

                fila.querySelector(".descripcion-rol").textContent =
                    nombre === "cliente"
                        ? "Usuario de la plataforma de comida."
                        : "Rol disponible en el sistema.";

            }

            tabla.appendChild(fila);

        });

        mensaje.textContent =
            `Total de roles: ${roles.length}`;

    } catch (error) {

        mensaje.className = "alert alert-danger";

        mensaje.textContent =
            error.response?.data?.message ||
            "Error al consultar los roles.";

        console.error(error.message);

    }

}

