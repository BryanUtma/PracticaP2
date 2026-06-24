import { Schema, model } from 'mongoose';

const EsquemaUsuario = new Schema({
  nombre: String,
  correo: String,
  contraseña: String
});

export const TablaUsuario = model('usuarios', EsquemaUsuario);