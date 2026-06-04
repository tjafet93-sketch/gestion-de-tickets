import { loginView } from '../views/loginView.js';
import { adminView } from '../views/adminView.js';
import { tecnicoView } from '../views/tecnicoView.js';
import { clienteView } from '../views/clienteView.js';
import { registerView } from '../views/registerView.js';
import { authGuard } from '../middleware/authGuard.js';
import { authService } from '../services/authService.js';
import { idleTimeout } from '../services/idleTimeout.js';
import { session } from '../utils/session.js';

// Definimos las rutas y qué ROL requiere cada una para ser vista
const routes = {
    '/': { view: loginView, role: null },
    '/login': { view: loginView, role: null },
    '/register': { view: registerView, role: null },
    '/admin': { view: adminView, role: 'admin' },
    '/tecnico': { view: tecnicoView, role: 'tecnico' },
    '/cliente': { view: clienteView, role: 'cliente' },
};

async function router() {
    const app = document.getElementById('app');
    const path = window.location.hash.slice(1) || '/login';

    if (path === '/logout') {
        authService.logout();
        return;
    }

    // Redirigir a usuarios logueados que intenten acceder al login o registro
    if (path === '/login' || path === '/register') {
        const user = session.getUser();
        if (user) {
            if (user.role === 'admin') window.location.hash = '#/admin';
            else if (user.role === 'tecnico') window.location.hash = '#/tecnico';
            else window.location.hash = '#/cliente';
            return;
        }
    }

    const route = routes[path] || routes['/login'];

    // EJECUCIÓN DEL MIDDLEWARE:
    // Si la ruta requiere un rol (o simplemente estar logueado), el guard lo verifica
    if (path !== '/login' && path !== '/register') {
        if (!authGuard.canAccess(route.role)) {
            return; // Detenemos la ejecución si el guard redirigió al login
        }
    }

    // Usamos await para soportar tanto vistas síncronas como asíncronas (async views)
    app.innerHTML = await route.view();
}

window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    router();
    idleTimeout.start();
});
