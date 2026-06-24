import { Schema, model } from 'mongoose';

const EsquemaCarrito = new Schema({
  usuarioId: String,
  items: [
    {
      productoId: Number,
      nombre: String,
      precio: Number,
      descripcion: String,
      cantidad: Number
    }
  ]
});

export const TablaCarrito = model('carritos', EsquemaCarrito);