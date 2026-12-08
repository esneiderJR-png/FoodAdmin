
const sidebar = {

    render() {
        return `
            <aside class="sidebar">

                <div class="sidebar-brand">
                    <h2>FoodAdmin</h2>
                    <span>Panel administrativo</span>
                </div>

                <nav class="sidebar-menu">

                    <span class="menu-label">GENERAL</span>

                    <button class="nav-link active" data-module="dashboard">
                        <i class="fa-solid fa-chart-pie"></i>
                        Dashboard
                    </button>

                    <span class="menu-label">GESTIÓN</span>

                    <button class="nav-link" data-module="products">
                        <i class="fa-solid fa-burger"></i>
                        Productos
                    </button>

                    <button class="nav-link" data-module="categories">
                        <i class="fa-solid fa-layer-group"></i>
                        Categorías
                    </button>

                    <button class="nav-link" data-module="countries">
                        <i class="fa-solid fa-earth-americas"></i>
                        Países
                    </button>

                    <span class="menu-label">ADMINISTRACIÓN</span>

                    <button class="nav-link" data-module="users">
                        <i class="fa-solid fa-users"></i>
                        Usuarios
                    </button>

                    <button class="nav-link" data-module="roles">
                        <i class="fa-solid fa-user-shield"></i>
                        Roles
                    </button>

                </nav>

                <div class="sidebar-footer">
                    <button id="logout-button">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        Cerrar sesión
                    </button>
                </div>

            </aside>
        `;
    }

};
