
import { API_URL } from "../config/apiModule.js";

// Consultar todos los usuarios

export async function obtenerUsuarios(token) {

    const response = await fetch(`${API_URL}/users`, {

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

    return resultado.data;

}

// Consultar usuario por ID

export async function obtenerUsuarioPorId(id, token) {

    const response = await fetch(`${API_URL}/users/${id}`, {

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

    return resultado.data;

}

// Crear usuario

export async function crearUsuario(datos, token) {

    const response = await fetch(`${API_URL}/users`, {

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

// Actualizar usuario

export async function actualizarUsuario(id, datos, token) {

    const response = await fetch(`${API_URL}/users/${id}`, {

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

// Eliminar usuario

export async function eliminarUsuario(id, token) {

    const response = await fetch(`${API_URL}/users/${id}`, {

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
