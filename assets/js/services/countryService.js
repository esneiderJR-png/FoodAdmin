
const countryService = {

    async getAll() {
        const response = await api.get("/countries");
        return response.data.data;
    },

    async getById(id) {
        const response = await api.get(`/countries/${id}`);
        return response.data.data;
    },

    async getCategories(id) {
        const response = await api.get(`/countries/${id}/categories`);
        return response.data.data;
    },

    async create(country) {
        const response = await api.post("/countries", country);
        return response.data;
    },

    async update(id, country) {
        const response = await api.put(`/countries/${id}`, country);
        return response.data;
    },

    async remove(id) {
        const response = await api.delete(`/countries/${id}`);
        return response.data;
    }

};
