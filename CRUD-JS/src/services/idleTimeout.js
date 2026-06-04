import { authService } from './authService.js';
import { session } from '../utils/session.js';

export const idleTimeout = {
    timeoutDuration: 5 * 60 * 1000, // 5 minutos en milisegundos
    timer: null,

    // Inicia la vigilancia de inactividad
    start() {
        this.resetTimer();

        // Eventos que cuentan como "actividad"
        const activityEvents = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart'];

        activityEvents.forEach(event => {
            window.addEventListener(event, () => this.resetTimer());
        });
    },

    // Reinicia el contador cada vez que el usuario hace algo
    resetTimer() {
        // Solo activamos el timer si hay un usuario logueado
        if (!session.getUser()) return;

        if (this.timer) clearTimeout(this.timer);

        this.timer = setTimeout(() => {
            this.logoutUser();
        }, this.timeoutDuration);
    },

    // Acción de cierre de sesión
    logoutUser() {
        alert('Su sesión ha expirado por inactividad. Será redirigido al login.');
        authService.logout();
    },

    // Detiene el timer (útil al hacer logout manual)
    stop() {
        if (this.timer) clearTimeout(this.timer);
    }
};