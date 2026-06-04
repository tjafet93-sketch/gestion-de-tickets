export const session = {
    
    saveUser: (user) =>{
        localStorage.setItem('user', JSON.stringify(user));
    },
    // recuperar el ususario guardado para convertir de string a objeto
    getUser:()=>{
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
    //Eliminar la session del almacenamiento local
    clearUser:()=>{
        localStorage.removeItem('user');
    }
};