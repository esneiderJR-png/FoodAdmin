
const navbar = {

    render() {
        return `
            <header class="navbar">

                <div class="navbar-left">

                    <button id="menu-toggle" aria-label="Abrir menú">
                        <i class="fa-solid fa-bars"></i>
                    </button>

                    <h3 id="page-title">Dashboard</h3>

                </div>

                <div class="navbar-user">

                    <div class="user-avatar">
                        <i class="fa-solid fa-user"></i>
                    </div>

                    <div class="user-info">
                        <strong id="user-name"></strong>
                        <span>Administrador</span>
                    </div>

                </div>

            </header>
        `;
    }

};
