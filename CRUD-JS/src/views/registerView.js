import { authService } from "../services/authService.js";

export const registerView = () => {
  const html = `
        <main class="flex items-center justify-center w-full min-h-screen px-4 bg-gradient-to-tr from-slate-50 via-slate-100/60 to-indigo-50/30">
            <div class="w-full max-w-md bg-white p-8 md:p-10 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100/50">
                <form id="register-form" class="flex w-full flex-col">
                    <div class="mb-8">
                        <img src="./src/img/registro.png" alt="Registro Icon" class="w-16 h-16 object-contain" />
                    </div>

                    <h2 class="text-3xl font-extrabold text-slate-800 tracking-tight">Registrarse</h2>

                    <p class="mt-3 text-sm text-slate-500">
                        Crea tu cuenta de cliente para acceder.
                    </p>

                    <div class="mt-8">
                        <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="reg-nombre">Nombre Completo</label>
                        <input
                            placeholder="Ej. Juan Pérez"
                            class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 text-slate-800 placeholder-slate-400"
                            required
                            type="text"
                            name="nombre"
                            id="reg-nombre"
                        />
                    </div>

                    <div class="mt-5">
                        <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="reg-username">Usuario</label>
                        <input
                            placeholder="Ej. juan123"
                            class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 text-slate-800 placeholder-slate-400"
                            required
                            type="text"
                            name="username"
                            id="reg-username"
                        />
                    </div>

                    <div class="mt-5">
                        <label class="font-semibold text-xs text-slate-500 uppercase tracking-wider" for="reg-password">Contraseña</label>
                        <input
                            placeholder="******"
                            class="mt-2 rounded-lg border border-slate-200 outline-none px-3.5 py-2.5 w-full focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition duration-150 text-slate-800 placeholder-slate-400"
                            required
                            type="password"
                            name="password"
                            id="reg-password"
                        />
                    </div>

                    <button
                        type="submit"
                        class="mt-8 py-3 w-full cursor-pointer rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-150 shadow-md shadow-indigo-100/50 hover:shadow-indigo-200"
                    >
                        Crear Cuenta
                    </button>
                    <p class='text-center mt-6 text-sm text-slate-500'>
                        ¿Ya tienes cuenta? <a href="#/login" class="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline">Inicia sesión</a>
                    </p>
                </form>
            </div>
        </main>
    `;

  // Lógica de eventos
  setTimeout(() => {
    const form = document.getElementById("register-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Recolectamos los datos del formulario
        const userData = {
          nombre: document.getElementById("reg-nombre").value,
          username: document.getElementById("reg-username").value,
          password: document.getElementById("reg-password").value,
        };

        try {
          const result = await authService.register(userData);
          if (result.success) {
            alert("Cuenta creada exitosamente. Ahora puedes iniciar sesión.");
            window.location.hash = "#/login"; // Redirección al login
          }
        } catch (error) {
          alert(error.message);
        }
      });
    }
  }, 0);

  return html;
};
