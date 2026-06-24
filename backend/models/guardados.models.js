import { Schema, model } from 'mongoose';

const EsquemaGuardado = new Schema({
  usuarioId: String,
  items: [
    {
      productoId: Number,
      nombre: String,
      precio: Number,
      descripcion: String
    }
  ]
});

export const TablaGuardado = model('guardados', EsquemaGuardado);
