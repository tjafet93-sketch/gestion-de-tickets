import axios from "https://cdn.skypack.dev/axios"; // Importamos axios desde CDN para facilidad
import { API_CONFIG } from "../config/api.js"; //IMPORTAMOS LA CONFIGURACION DE LA API
import { session } from "../utils/session.js"; //IMPORTAMOS LA SESION

export const authService = {
  // Función para validar credenciales
  async login(username, password) {
    try {
      // Buscamos al usuario que coincida con el username en el servidor 3001
      const response = await axios.get(
        `${API_CONFIG.AUTH_URL}/users?username=${username}`,
      );

      if (response.data.length > 0) {
        const user = response.data[0];

        // Comparamos la contraseña directamente en JavaScript
        if (user.password === password) {
          // Buscamos el nombre del rol usando el rolId del usuario
          const roleResponse = await axios.get(
            `${API_CONFIG.AUTH_URL}/roles/${user.rolId}`,
          );
          const roleName = roleResponse.data.nombre;

          // Creamos un objeto de sesión simplificado
          const sessionUser = {
            id: user.id,
            nombre: user.nombre,
            role: roleName,
          };

          // Persistimos en localStorage
          session.saveUser(sessionUser);
          return { success: true, user: sessionUser };
        } else {
          return { success: false, message: "Credenciales incorrectas" };
        }
      } else {
        return { success: false, message: "Credenciales incorrectas" };
      }
    } catch (error) {
      console.error("Error en el login:", error);
      throw new Error("Error de conexión con el servidor de autenticación");
    }
  },

  // ... dentro de export const authService = { ...

  // Función para registrar un nuevo usuario como Cliente
  async register(userData) {
    try {
      // 1. Buscamos el ID del rol 'cliente' dinámicamente
      const roleResponse = await axios.get(`${API_CONFIG.AUTH_URL}/roles`);
      const clienteRole = roleResponse.data.find((r) => r.nombre === "cliente");

      if (!clienteRole) {
        throw new Error("No se encontró el rol de cliente en el servidor");
      }

      // 2. Creamos el objeto de usuario agregando el rolId de cliente
      const newUser = {
        ...userData,
        rolId: clienteRole.id, // Asignación automática según requerimiento
      };

      // 3. Enviamos el POST al servidor de usuarios
      const response = await axios.post(
        `${API_CONFIG.AUTH_URL}/users`,
        newUser,
      );

      return { success: true, user: response.data };
    } catch (error) {
      console.error("Error en el registro:", error);
      throw new Error("Error al crear la cuenta. Inténtalo más tarde.");
    }
  },

  // ... cerrar el objeto authService ...

  // Función para cerrar sesión
  logout() {
    session.clearUser();
    window.location.hash = "#/login";
  },
};
