import {Schema, model} from 'mongoose';

const EsquemaUsuario = new Schema({
    id: Number,
    nombre: String,
    correo: String,
    contraseña: String
});

export const TablaUsuario = model('usuarios', EsquemaUsuario);