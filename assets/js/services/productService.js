
import { API_URL } from "../config/apiModule.js";

// Consultar productos con filtros opcionales

export async function obtenerProductos(filtros = {}) {

    const parametros = new URLSearchParams();

    if (filtros.search) {
        parametros.append("search", filtros.search);
    }

    if (filtros.country) {
        parametros.append("country", filtros.country);
    }

    if (filtros.category) {
        parametros.append("category", filtros.category);
    }

    const response = await fetch(
        `${API_URL}/products?${parametros.toString()}`
    );

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    return resultado.data;

}

// Consultar producto por ID

export async function obtenerProductoPorId(id) {

    const response = await fetch(`${API_URL}/products/${id}`);

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    return resultado.data;

}

// Consultar países para los filtros

export async function obtenerPaisesProductos() {

    const response = await fetch(`${API_URL}/countries`);

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    return resultado.data;

}

// Consultar categorías para los filtros

export async function obtenerCategoriasProductos() {

    const response = await fetch(`${API_URL}/categories`);

    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    return resultado.data;

}


// Crear producto

export async function crearProducto(datos, token) {

    const response = await fetch(`${API_URL}/products`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },

        body: JSON.stringify(datos)

    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(
            resultado.message || `Error HTTP: ${response.status}`
        );
    }

    return resultado;

}

// Actualizar producto

export async function actualizarProducto(id, datos, token) {

    const response = await fetch(`${API_URL}/products/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },

        body: JSON.stringify(datos)

    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(
            resultado.message || `Error HTTP: ${response.status}`
        );
    }

    return resultado;

}

// Eliminar producto

export async function eliminarProducto(id, token) {

    const response = await fetch(`${API_URL}/products/${id}`, {

        method: "DELETE",

        headers: {
            Authorization: `Bearer ${token}`
        }

    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(
            resultado.message || `Error HTTP: ${response.status}`
        );
    }

    return resultado;

}
