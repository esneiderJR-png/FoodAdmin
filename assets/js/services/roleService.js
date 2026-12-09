
import { API_URL } from "../config/apiModule.js";

// Consultar roles disponibles

export async function obtenerRoles(token) {

    const response = await axios.get(

        `${API_URL}/users/roles`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data.data;

}
