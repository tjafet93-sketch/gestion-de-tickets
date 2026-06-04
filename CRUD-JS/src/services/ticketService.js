import axios from 'https://cdn.skypack.dev/axios';
import { API_CONFIG } from '../config/api.js';

export const ticketService = {
    // Obtener todos los tickets (Usado principalmente por Admin)
    async getAllTickets() {
        const response = await axios.get(`${API_CONFIG.DATA_URL}/tickets`);
        return response.data;
    },

    // Obtener tickets filtrados por un ID específico (Cliente o Técnico)
    async getTicketsByUserId(userId) {
        // Traemos todos los tickets y filtramos en JS
        // (json-server v1 beta tiene problemas comparando IDs string con query params)
        const response = await axios.get(`${API_CONFIG.DATA_URL}/tickets`);
        const allTickets = response.data;

        // Convertimos a string para comparación segura sin importar el tipo guardado
        const id = String(userId);
        return allTickets.filter(t =>
            String(t.clienteId) === id || String(t.tecnicoId) === id
        );
    },

    // Obtener la lista de técnicos disponibles (Para el dropdown del Admin)
    async getTechnicians() {
        const response = await axios.get(`${API_CONFIG.DATA_URL}/tecnicos`);
        return response.data;
    },

    // Crear un nuevo ticket
    async createTicket(ticketData) {
        const response = await axios.post(`${API_CONFIG.DATA_URL}/tickets`, ticketData);
        return response.data;
    },

    // Editar un ticket existente
    async updateTicket(id, ticketData) {
        const response = await axios.patch(`${API_CONFIG.DATA_URL}/tickets/${id}`, ticketData);
        return response.data;
    },

    // Eliminar un ticket (Solo Admin)
    async deleteTicket(id) {
        await axios.delete(`${API_CONFIG.DATA_URL}/tickets/${id}`);
        return { success: true };
    }
};