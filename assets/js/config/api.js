
const API_URL = "http://localhost:3001/api";

const TOKEN_KEY = "token";

function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

function getHeaders() {

    const headers = {
        "Content-Type": "application/json"
    };

    const token = getToken();

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    return headers;
}

const api = axios.create({

    baseURL: API_URL,

    headers: {
        "Content-Type": "application/json"
    }

});

api.interceptors.request.use((config) => {

    const token = getToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

window.FoodAdminAPI = {
    API_URL,
    TOKEN_KEY,
    getToken,
    getHeaders,
    api
};
