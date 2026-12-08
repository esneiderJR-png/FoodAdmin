
const auth = {

    init() {

        document.getElementById("login-form")
            .addEventListener("submit", this.login.bind(this));

        document.getElementById("logout-button")
            .addEventListener("click", this.logout.bind(this));

        this.checkSession();

    },

    async login(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("login-message");
        const button = document.getElementById("login-button");

        try {

            button.disabled = true;
            message.textContent = "Iniciando sesión...";

            const data = await authService.login(email, password);

            if (data.user.role !== "administrador") {

                throw new Error("No tienes permisos de administrador");

            }

            localStorage.setItem(TOKEN_KEY, data.token);

            message.textContent = "";

            document.getElementById("login-form").reset();

            this.showDashboard(data.user);

        } catch (error) {

            message.textContent = error.message;

        } finally {

            button.disabled = false;

        }

    },

    async checkSession() {

        if (!getToken()) {

            this.showLogin();
            return;

        }

        try {

            const user = await authService.getProfile();

            if (user.role !== "administrador") {

                throw new Error("Acceso no autorizado");

            }

            this.showDashboard(user);

        } catch (error) {

            this.logout();

        }

    },

    showDashboard(user) {

        document.getElementById("login-view").hidden = true;
        document.getElementById("dashboard-view").hidden = false;

        document.getElementById("user-name").textContent =
            user.name;

        app.navigate("dashboard");

    },

    showLogin() {

        document.getElementById("login-view").hidden = false;
        document.getElementById("dashboard-view").hidden = true;

    },

    logout() {

        localStorage.removeItem(TOKEN_KEY);

        document.getElementById("user-name").textContent = "";
        document.getElementById("main-content").innerHTML = "";

        this.showLogin();

    }

};
