
const app = {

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

    navigate(module) {

        const titles = {
            dashboard: "Dashboard",
            products: "Productos",
            categories: "Categorías",
            countries: "Países",
            users: "Usuarios",
            roles: "Roles"
        };

        document.getElementById("page-title").textContent =
            titles[module];

        document.querySelectorAll(".nav-link").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.module === module
            );

        });

        if (module === "dashboard") {

            this.loadDashboard();

        } else if (module === "countries") {

            countries.render();

        } else {

            document.getElementById("main-content").innerHTML = `
                <div class="page-heading">
                    <h1>${titles[module]}</h1>
                    <p>Administración de ${titles[module].toLowerCase()}.</p>
                </div>

                <div class="dashboard-panel">
                    <p>Módulo pendiente de integración.</p>
                </div>
            `;

        }

        if (window.innerWidth <= 768) {

            document.getElementById("dashboard-view")
                .classList.remove("sidebar-collapsed");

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

        const productTotal = document.getElementById("total-products");
        const categoryTotal = document.getElementById("total-categories");
        const countryTotal = document.getElementById("total-countries");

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
