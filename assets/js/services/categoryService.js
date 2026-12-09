import { API_URL } from "../config/apiModule.js";

// Consultar todas las categorías

export async function obtenerCategorias() {

    const response = await axios.get(`${API_URL}/categories`);

    return response.data.data;

}

// Consultar categoría por ID

export async function obtenerCategoriaPorId(id) {

    const response = await axios.get(`${API_URL}/categories/${id}`);

    return response.data.data;

}

// Crear categoría

export async function crearCategoria(datos, token) {

    const response = await axios.post(
        `${API_URL}/categories`,
        datos,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

}

// Actualizar categoría

export async function actualizarCategoria(id, datos, token) {

    const response = await axios.put(
        `${API_URL}/categories/${id}`,
        datos,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

}

// Eliminar categoría

export async function eliminarCategoria(id, token) {

    const response = await axios.delete(
        `${API_URL}/categories/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

}
