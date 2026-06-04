import { authService } from '../services/authService.js';

export const loginView = () => {
    // Retornamos el HTML
    const html = `
        <main class="flex items-center justify-center w-full min-h-screen px-4 bg-gradient-to-tr from-slate-50 via-slate-100/60 to-indigo-50/30">
            <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100/50">
                <form id="login-form" class="flex w-full flex-col">
                    <div class="mb-8">
                        <img src="./src/img/login.png" alt="Login Icon" class="w-16 h-16 object-contain" />
                    </div>

                    <h2 class="text-3xl font-extrabold text-slate-800 tracking-tight">Iniciar Sesión</h2>

                    <p class="mt-3 text-sm text-slate-500">
                        Ingresa tu usuario y contraseña para acceder al sistema.
                    </p>

                    <div class="mt-8">
                        <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="username">Usuario</label>
                        <input
                            placeholder="Ingresa tu usuario"
                            class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 text-slate-800 placeholder-slate-400"
                            required
                            type="text"
                            name="username"
                            id="username"
                        />
                    </div>

                    <div class="mt-5">
                        <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="password">Contraseña</label>
                        <input
                            placeholder="Ingresa tu contraseña"
                            class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 text-slate-800 placeholder-slate-400"
                            required
                            type="password"
                            name="password"
                            id="password"
                        />
                    </div>

                    <button
                        type="submit"
                        class="mt-8 py-3 w-full cursor-pointer rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-150 shadow-md shadow-indigo-100/50 hover:shadow-indigo-200"
                    >
                        Entrar
                    </button>
                    <p class='text-center mt-6 text-sm text-slate-500'>
                        ¿No tienes una cuenta aún? <a href="#/register" class="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline">Regístrate</a>
                    </p>
                </form>
            </div>
        </main>
    `;

    // Usamos setTimeout para asegurarnos de que el HTML ya se insertó en el DOM antes de buscar los elementos
    setTimeout(() => {
        const form = document.getElementById('login-form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;

                try {
                    const result = await authService.login(username, password);
                    if (result.success) {
                        // Redirección según el rol del usuario logueado
                        if (result.user.role === 'admin') window.location.hash = '#/admin';
                        else if (result.user.role === 'tecnico') window.location.hash = '#/tecnico';
                        else window.location.hash = '#/cliente';
                    } else {
                        alert(result.message);
                    }
                } catch (error) {
                    alert(error.message);
                }
            });
        }
    }, 0);

    return html;
};
