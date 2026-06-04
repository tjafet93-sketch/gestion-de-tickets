import { session } from '../utils/session.js';

export const authGuard = {
    // Verifica si el usuario está autenticado y si tiene el rol necesario
    canAccess(requiredRole) {
        const user = session.getUser();

        // 1. Si no hay usuario en sesión, no puede entrar a nada protegido
        if (!user) {
            window.location.hash = '#/login';
            return false;
        }

        // 2. Si la ruta no requiere un rol específico, cualquier usuario logueado entra
        if (!requiredRole) return true;

        // 3. Si el usuario tiene el rol requerido (o es admin, que suele tener acceso total)
        if (user.role === 'admin' || user.role === requiredRole) {
            return true;
        }

        // 4. Si no tiene permiso, redirigimos o mostramos error
        alert('Acceso denegado: No tienes permisos para ver esta sección');
        window.location.hash = '#/login'; 
        return false;
    }
};