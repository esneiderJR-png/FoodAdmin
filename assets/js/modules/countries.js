
const countries = {

    data: [],

    allowWrites: true,

    async render() {

        const content = document.getElementById("main-content");

        content.innerHTML = `
            <div class="module-heading">

                <div class="page-heading">
                    <h1>Gestión de países</h1>
                    <p>Administra los países disponibles en FoodAdmin.</p>
                </div>

                <button class="btn-primary" id="new-country">
                    <i class="fa-solid fa-plus"></i>
                    Nuevo país
                </button>

            </div>

            <div class="dashboard-panel">

                <div class="table-toolbar">

                    <div class="search-container">
                        <i class="fa-solid fa-magnifying-glass"></i>

                        <input type="search"
                            id="search-country"
                            placeholder="Buscar por nombre o código...">
                    </div>

                    <span id="country-count"></span>

                </div>

                <div class="table-responsive">

                    <table class="data-table">

                        <thead>
                            <tr>
                                <th>Bandera</th>
                                <th>Nombre</th>
                                <th>Código</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody id="countries-body">
                            <tr>
                                <td colspan="4">Cargando países...</td>
                            </tr>
                        </tbody>

                    </table>

                </div>

            </div>

            <dialog id="country-dialog" class="country-dialog">

                <div class="modal-header">

                    <h2 id="country-dialog-title"></h2>

                    <button id="close-country-dialog"
                        aria-label="Cerrar ventana">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

                <div id="country-detail"></div>

            </dialog>
        `;

        const search = document.getElementById("search-country");

        search.addEventListener("input", () => {
            this.filter(search.value);
        });

        document.getElementById("new-country")
            .addEventListener("click", () => {
                this.showForm();
            });

        document.getElementById("close-country-dialog")
            .addEventListener("click", () => {
                document.getElementById("country-dialog").close();
            });

        await this.loadCountries();

    },

    async loadCountries() {

        const tbody = document.getElementById("countries-body");

        try {

            const data = await countryService.getAll();

            if (!tbody.isConnected) return;

            this.data = data;

            this.filter(
                document.getElementById("search-country").value
            );

        } catch (error) {

            if (!tbody.isConnected) return;

            tbody.replaceChildren();

            const cell = tbody.insertRow().insertCell();

            cell.colSpan = 4;
            cell.textContent = "No se pudieron cargar los países.";

            notifications.error("Error al consultar los países");

        }

    },

    renderTable(list) {

        const tbody = document.getElementById("countries-body");

        tbody.replaceChildren();

        document.getElementById("country-count").textContent =
            `${list.length} países`;

        if (list.length === 0) {

            const cell = tbody.insertRow().insertCell();

            cell.colSpan = 4;
            cell.textContent = "No se encontraron países.";

            return;

        }

        list.forEach(country => {

            const row = tbody.insertRow();

            const flag = row.insertCell();

            flag.className = "country-flag";
            flag.textContent = country.flag || "🌐";

            row.insertCell().textContent = country.name;
            row.insertCell().textContent = country.code;

            const actions = row.insertCell();

            actions.innerHTML = `
                <div class="table-actions">

                    <button class="btn-view">
                        <i class="fa-solid fa-eye"></i>
                        Ver
                    </button>

                    <button class="btn-edit">
                        <i class="fa-solid fa-pen"></i>
                        Editar
                    </button>

                    <button class="btn-delete">
                        <i class="fa-solid fa-trash"></i>
                        Eliminar
                    </button>

                </div>
            `;

            actions.querySelector(".btn-view")
                .addEventListener("click", () => {
                    this.showDetail(country._id);
                });

            actions.querySelector(".btn-edit")
                .addEventListener("click", () => {
                    this.showForm(country);
                });

            actions.querySelector(".btn-delete")
                .addEventListener("click", () => {
                    this.confirmDelete(country);
                });

        });

    },

    filter(value) {

        const search = value.toLowerCase().trim();

        const filtered = this.data.filter(country =>
            country.name.toLowerCase().includes(search) ||
            country.code.toLowerCase().includes(search)
        );

        this.renderTable(filtered);

    },

    openDialog(title) {

        const dialog = document.getElementById("country-dialog");
        const detail = document.getElementById("country-detail");

        document.getElementById("country-dialog-title").textContent =
            title;

        detail.replaceChildren();

        if (!dialog.open) {
            dialog.showModal();
        }

        return detail;

    },

    async showDetail(id) {

        const detail = this.openDialog("Detalle del país");

        const loading = document.createElement("p");

        loading.textContent = "Cargando información...";
        detail.appendChild(loading);

        try {

            const [country, categories] = await Promise.all([
                countryService.getById(id),
                countryService.getCategories(id)
            ]);

            if (!loading.isConnected) return;

            detail.replaceChildren();

            const heading = document.createElement("h2");

            heading.textContent =
                `${country.flag || ""} ${country.name}`;

            detail.appendChild(heading);

            const code = document.createElement("p");

            code.textContent = `Código: ${country.code}`;
            detail.appendChild(code);

            const title = document.createElement("h3");

            title.textContent = "Categorías asociadas";
            detail.appendChild(title);

            if (categories.length === 0) {

                const empty = document.createElement("p");

                empty.textContent = "No tiene categorías asociadas.";
                detail.appendChild(empty);

            } else {

                categories.forEach(category => {

                    const item = document.createElement("div");

                    item.className = "category-item";
                    item.textContent = category.name;

                    detail.appendChild(item);

                });

            }

        } catch (error) {

            if (!loading.isConnected) return;

            detail.textContent = "No se pudo cargar la información.";

            notifications.error("Error al consultar el detalle");

        }

    },

    generateFlag(code) {

        const value = code.toUpperCase();

        if (!/^[A-Z]{2}$/.test(value)) {
            return "";
        }

        return [...value].map(letter =>
            String.fromCodePoint(
                127397 + letter.charCodeAt(0)
            )
        ).join("");

    },

    showForm(country = null) {

        const editing = country !== null;

        const detail = this.openDialog(
            editing ? "Editar país" : "Nuevo país"
        );

        detail.innerHTML = `
            <form id="country-form" class="country-form" novalidate>

                <label for="country-name">Nombre del país</label>

                <input type="text"
                    id="country-name"
                    placeholder="Ejemplo: Colombia"
                    required>

                <label for="country-code">Código del país</label>

                <input type="text"
                    id="country-code"
                    placeholder="Ejemplo: CO"
                    maxlength="2"
                    required>

                <label for="country-flag">Bandera</label>

                <input type="text"
                    id="country-flag"
                    placeholder="Bandera automática"
                    readonly>

                <label for="country-image">
                    URL de imagen (opcional)
                </label>

                <input type="url"
                    id="country-image"
                    placeholder="https://ejemplo.com/imagen.png">

                <div id="country-errors"
                    class="form-errors"
                    role="alert"></div>

                <div class="modal-actions">

                    <button type="button"
                        class="btn-secondary"
                        id="cancel-country">
                        Cancelar
                    </button>

                    <button type="submit"
                        class="btn-primary"
                        id="save-country">
                        ${editing ? "Guardar cambios" : "Guardar país"}
                    </button>

                </div>

            </form>
        `;

        const name = document.getElementById("country-name");
        const code = document.getElementById("country-code");
        const flag = document.getElementById("country-flag");
        const image = document.getElementById("country-image");

        if (editing) {

            name.value = country.name;
            code.value = country.code;
            flag.value = country.flag ||
                this.generateFlag(country.code);

            image.value = country.image || "";

        }

        code.addEventListener("input", () => {

            code.value = code.value.toUpperCase()
                .replace(/[^A-Z]/g, "");

            flag.value = this.generateFlag(code.value);

        });

        document.getElementById("cancel-country")
            .addEventListener("click", () => {
                document.getElementById("country-dialog").close();
            });

        document.getElementById("country-form")
            .addEventListener("submit", event => {

                event.preventDefault();

                this.saveCountry(country?._id);

            });

    },

    async saveCountry(id) {

        const country = {

            name: document.getElementById("country-name")
                .value.trim(),

            code: document.getElementById("country-code")
                .value.trim().toUpperCase(),

            flag: document.getElementById("country-flag")
                .value,

            image: document.getElementById("country-image")
                .value.trim()

        };

        const errorsContainer =
            document.getElementById("country-errors");

        const button = document.getElementById("save-country");

        const dialog = document.getElementById("country-dialog");

        errorsContainer.replaceChildren();

        const errors = validators.validateCountry(country);

        const duplicate = this.data.some(item =>
            item._id !== id && (
                item.code.toUpperCase() === country.code ||
                item.name.toLowerCase() === country.name.toLowerCase()
            )
        );

        if (duplicate) {
            errors.push("Ya existe un país con ese nombre o código.");
        }

        if (errors.length > 0) {

            errors.forEach(error => {

                const message = document.createElement("div");

                message.textContent = error;

                errorsContainer.appendChild(message);

            });

            return;

        }

        if (!this.allowWrites) {

            errorsContainer.textContent =
                "Datos válidos. El guardado está pendiente de autorización.";

            return;

        }

        try {

            button.disabled = true;

            if (id) {

                await countryService.update(id, country);

                notifications.success(
                    "País actualizado correctamente"
                );

            } else {

                await countryService.create(country);

                notifications.success(
                    "País creado correctamente"
                );

            }

            if (dialog.isConnected && button.isConnected) {

                dialog.close();

                await this.loadCountries();

            }

        } catch (error) {

            errorsContainer.textContent =
                error.response?.data?.message ||
                "No se pudo guardar el país.";

        } finally {

            button.disabled = false;

        }

    },

    confirmDelete(country) {

        const detail = this.openDialog("Eliminar país");

        detail.innerHTML = `
            <div class="delete-confirmation">

                <div class="delete-icon">
                    <i class="fa-solid fa-trash"></i>
                </div>

                <h3>¿Deseas eliminar este país?</h3>

                <p id="delete-country-name"></p>

                <p>Los países con productos asociados no pueden
                    eliminarse.</p>

                <div id="delete-error"
                    class="form-errors"
                    role="alert"></div>

                <div class="modal-actions">

                    <button class="btn-secondary"
                        id="cancel-delete">
                        Cancelar
                    </button>

                    <button class="btn-danger"
                        id="confirm-delete">
                        Eliminar
                    </button>

                </div>

            </div>
        `;

        document.getElementById("delete-country-name")
            .textContent = country.name;

        document.getElementById("cancel-delete")
            .addEventListener("click", () => {
                document.getElementById("country-dialog").close();
            });

        document.getElementById("confirm-delete")
            .addEventListener("click", () => {
                this.deleteCountry(country._id);
            });

    },

    async deleteCountry(id) {

        const errorMessage =
            document.getElementById("delete-error");

        const button =
            document.getElementById("confirm-delete");

        const dialog =
            document.getElementById("country-dialog");

        if (!this.allowWrites) {

            errorMessage.textContent =
                "La eliminación está pendiente de autorización.";

            return;

        }

        try {

            button.disabled = true;

            await countryService.remove(id);

            notifications.success(
                "País eliminado correctamente"
            );

            if (dialog.isConnected && button.isConnected) {

                dialog.close();

                await this.loadCountries();

            }

        } catch (error) {

            errorMessage.textContent =
                error.response?.data?.message ||
                "No se pudo eliminar el país.";

        } finally {

            button.disabled = false;

        }

    }

};
