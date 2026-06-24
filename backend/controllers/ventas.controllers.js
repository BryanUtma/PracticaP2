import { TablaCarrito } from '../models/carrito.models.js';
import { TablaVenta } from '../models/ventas.models.js';
import { TablaProducto } from '../models/productos.models.js';

// 1. Añadir producto al carrito / guardar para el futuro
export const agregarAlCarrito = async (req, res) => {
    try {
        const { id_usuario, id_producto, cantidad } = req.body;
        
        // Verificar si ya está en el carrito para solo sumar la cantidad
        let item = await TablaCarrito.findOne({ id_usuario, id_producto });
        if (item) {
            item.cantidad += cantidad || 1;
            await item.save();
        } else {
            item = await TablaCarrito.create({ id_usuario, id_producto, cantidad });
        }
        
        res.status(200).json({ mensaje: "Producto guardado/agregado", item });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Ver el carrito de un usuario y calcular el Total a Pagar
export const obtenerCarrito = async (req, res) => {
    try {
        const { id_usuario } = req.params;
        // El .populate trae la información detallada del producto
        const carrito = await TablaCarrito.find({ id_usuario }).populate('id_producto');
        
        // Calcular el total a pagar dinámicamente
        const total = carrito.reduce((acc, item) => {
            return acc + (item.id_producto.precio * item.cantidad);
        }, 0);

        res.status(200).json({ carrito, total_a_pagar: total });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Finalizar Compra (Crear Venta, guardar datos de entrega y vaciar carrito)
export const finalizarCompra = async (req, res) => {
    try {
        const { id_usuario, datos_entrega } = req.body;

        // Obtener los productos actuales del carrito
        const carrito = await TablaCarrito.find({ id_usuario }).populate('id_producto');
        if (carrito.length === 0) {
            return res.status(400).json({ mensaje: "El carrito está vacío" });
        }

        // Estructurar los productos para la venta y calcular total
        let total = 0;
        const productosVenta = carrito.map(item => {
            const subtotal = item.id_producto.precio * item.cantidad;
            total += subtotal;
            return {
                id_producto: item.id_producto._id,
                cantidad: item.cantidad,
                precio_unitario: item.id_producto.precio
            };
        });

        // Crear el registro de la venta
        const nuevaVenta = await TablaVenta.create({
            id_usuario,
            productos: productosVenta,
            total,
            datos_entrega
        });

        // Vaciar el carrito del usuario tras la compra exitosa
        await TablaCarrito.deleteMany({ id_usuario });

        res.status(201).json({ mensaje: "Compra realizada con éxito", venta: nuevaVenta });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};