import {Schema, model} from 'mongoose';

const EsquemaProducto = new Schema({
    id: Number,
    nombre: String,
    precio: Number,
    descripcion: String
});


export const TablaProducto = model('productos', EsquemaProducto);