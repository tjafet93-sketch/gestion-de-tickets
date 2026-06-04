import axios from "https://cdn.skypack.dev/axios";
import { API_CONFIG } from "../config/api.js";


export const userService = {
    // Obtiene solo los usuarios que son clientes
    async getClients() {
        try {
            // Traemos todos los usuarios del servidor de auth
            const response = await axios.get(`${API_CONFIG.AUTH_URL}/users`);
            const allUsers = response.data;

            // Traemos los roles para saber cuál es el ID del rol 'cliente'
            const rolesResponse = await axios.get(`${API_CONFIG.AUTH_URL}/roles`);
            const clienteRole = rolesResponse.data.find(r => r.nombre === 'cliente');

            // Filtramos: solo usuarios cuyo rolId coincida con el de 'cliente'
            return allUsers.filter(user => user.rolId === clienteRole.id);
        } catch (error) {
            console.error("Error al obtener clientes:", error);
            return [];
        }
    }
};