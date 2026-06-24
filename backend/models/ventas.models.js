import {Schema, model} from 'mongoose';

const EsquemaProducto = new Schema({
});

export const TablaProducto = model('productos', EsquemaProducto);