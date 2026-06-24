import { Schema, model } from 'mongoose';

const EsquemaVenta = new Schema({
    id_usuario: { type: Schema.Types.ObjectId, ref: 'usuarios', required: true },
    productos: [
        {
            id_producto: { type: Schema.Types.ObjectId, ref: 'productos', required: true },
            cantidad: { type: Number, required: true },
            precio_unitario: { type: Number, required: true } // Se guarda el precio del momento de la compra
        }
    ],
    total: { type: Number, required: true },
    datos_entrega: {
        direccion: { type: String, required: true },
        ciudad: { type: String, required: true },
        codigo_postal: { type: String, required: true },
        telefono: { type: String, required: true }
    },
    fecha: { type: Date, default: Date.now }
});

export const TablaVenta = model('ventas', EsquemaVenta);