import {TablaUsuario} from '../models/usuarios.models.js';

TablaUsuario.create({
    id: 1,
    nombre: "Bryan",
    correo: "bryan@email.com",
    contraseña: "123456789"
});

export const test2 = ()=> console.log("Tabla usuario creada")