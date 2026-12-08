const authService = {

    async login(email, password) {

        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({
                email,
                password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Error al iniciar sesión");
        }

        return result.data;
    },

    async getProfile() {

        const response = await fetch(`${API_URL}/auth/profile`, {
            method: "GET",
            headers: getHeaders()
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Error al consultar perfil");
        }

        return result.data;
    }

};