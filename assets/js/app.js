
const app = {

    navigationId: 0,

    init() {

        document.getElementById("sidebar-container").innerHTML =
            sidebar.render();

        document.getElementById("navbar-container").innerHTML =
            navbar.render();

        this.initNavigation();

        auth.init();

    },

    initNavigation() {

        document.querySelectorAll(".nav-link").forEach(button => {

            button.addEventListener("click", () => {

                this.navigate(button.dataset.module);

            });

        });

        document.getElementById("menu-toggle")
            .addEventListener("click", () => {

                document.getElementById("dashboard-view")
                    .classList.toggle("sidebar-collapsed");

            });

    },

    async navigate(module) {

        if (!getToken()) return;

        const navigationId = ++this.navigationId;

        const titles = {
            dashboard: "Dashboard",
            products: "Productos",
            categories: "Categorías",
            countries: "Países",
            users: "Usuarios",
            roles: "Roles"
        };

        const content =
            document.getElementById("main-content");

        document.getElementById("page-title").textContent =
            titles[module];

        document.querySelectorAll(".nav-link").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.module === module
            );

        });

        if (window.innerWidth <= 768) {

            document.getElementById("dashboard-view")
                .classList.remove("sidebar-collapsed");

        }

        try {

            switch (module) {

                case "dashboard":

                    await this.loadDashboard();

                    break;

                case "countries":

                    await countries.render();

                    break;

                case "products": {

                    content.textContent = "Cargando productos...";

                    const { cargarProductos } =
                        await import("./modules/products.js");

                    if (navigationId !== this.navigationId ||
                        !getToken()) return;

                    await cargarProductos();

                    break;

                }

                case "categories": {

                    content.textContent = "Cargando categorías...";

                    const { cargarCategorias } =
                        await import("./modules/categories.js");

                    if (navigationId !== this.navigationId ||
                        !getToken()) return;

                    await cargarCategorias();

                    break;

                }

                case "users": {

                    content.textContent = "Cargando usuarios...";

                    const { cargarUsuarios } =
                        await import("./modules/users.js");

                    if (navigationId !== this.navigationId ||
                        !getToken()) return;

                    await cargarUsuarios(getToken());

                    break;

                }

                case "roles": {

                    content.textContent = "Cargando roles...";

                    const { cargarRoles } =
                        await import("./modules/roles.js");

                    if (navigationId !== this.navigationId ||
                        !getToken()) return;

                    await cargarRoles(getToken());

                    break;

                }

                default:

                    content.textContent = "Módulo no disponible.";

            }

        } catch (error) {

            if (navigationId !== this.navigationId ||
                !getToken()) return;

            console.error(error);

            content.textContent =
                "No se pudo cargar el módulo seleccionado.";

            notifications.error(
                "Error al cargar " + titles[module]
            );

        }

    },

    async loadDashboard() {

        const content = document.getElementById("main-content");

        content.innerHTML = `

            <div class="page-heading">
                <h1>Dashboard</h1>
                <p>Bienvenido al panel de administración de FoodAdmin.</p>
            </div>

            <div class="stats-grid">

                <article class="stat-card">

                    <div class="stat-icon orange">
                        <i class="fa-solid fa-burger"></i>
                    </div>

                    <h2 id="total-products">...</h2>
                    <p>Productos</p>

                </article>

                <article class="stat-card">

                    <div class="stat-icon blue">
                        <i class="fa-solid fa-layer-group"></i>
                    </div>

                    <h2 id="total-categories">...</h2>
                    <p>Categorías</p>

                </article>

                <article class="stat-card">

                    <div class="stat-icon green">
                        <i class="fa-solid fa-earth-americas"></i>
                    </div>

                    <h2 id="total-countries">...</h2>
                    <p>Países</p>

                </article>

            </div>

            <div class="dashboard-panel">

                <h2>Accesos rápidos</h2>

                <div class="quick-actions">

                    <button data-target="products">
                        <i class="fa-solid fa-burger"></i>
                        Gestionar productos
                    </button>

                    <button data-target="categories">
                        <i class="fa-solid fa-layer-group"></i>
                        Gestionar categorías
                    </button>

                    <button data-target="countries">
                        <i class="fa-solid fa-earth-americas"></i>
                        Gestionar países
                    </button>

                    <button data-target="users">
                        <i class="fa-solid fa-users"></i>
                        Gestionar usuarios
                    </button>

                </div>

            </div>

        `;

        const productTotal =
            document.getElementById("total-products");

        const categoryTotal =
            document.getElementById("total-categories");

        const countryTotal =
            document.getElementById("total-countries");

        document.querySelectorAll("[data-target]").forEach(button => {

            button.addEventListener("click", () => {

                this.navigate(button.dataset.target);

            });

        });

        try {

            const [products, categories, countriesResponse] =
                await Promise.all([
                    api.get("/products"),
                    api.get("/categories"),
                    api.get("/countries")
                ]);

            if (!productTotal.isConnected) return;

            productTotal.textContent = products.data.total;

            categoryTotal.textContent = categories.data.total;

            countryTotal.textContent = countriesResponse.data.total;

        } catch (error) {

            if (!productTotal.isConnected) return;

            productTotal.textContent = "—";
            categoryTotal.textContent = "—";
            countryTotal.textContent = "—";

            notifications.error(
                "No se pudieron cargar las estadísticas"
            );

        }

    }

};

document.addEventListener("DOMContentLoaded", () => {

    app.init();

});
