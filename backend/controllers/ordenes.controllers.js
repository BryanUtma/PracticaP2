import { TablaVenta } from '../models/ventas.models.js';

export const createOrder = async (req, res) => {
  try {
    const { usuarioId, productos, datosEntrega } = req.body;
    if (!usuarioId || !Array.isArray(productos) || productos.length === 0 || !datosEntrega) {
      return res.status(400).json({ error: 'Datos de compra incompletos' });
    }

    const total = productos.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
    const orden = await TablaVenta.create({
      id_usuario: usuarioId,
      productos: productos.map((item) => ({
        id_producto: item.productoId,
        cantidad: item.cantidad,
        precio_unitario: item.precio
      })),
      total,
      datos_entrega: {
        direccion: datosEntrega.direccion,
        ciudad: datosEntrega.ciudad,
        codigo_postal: datosEntrega.codigoPostal || datosEntrega.codigo_postal,
        telefono: datosEntrega.telefono
      }
    });

    res.status(201).json(orden);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo crear la orden' });
  }
};

export const getOrders = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    const ordenes = await TablaVenta.find({ id_usuario: usuarioId }).sort({ fecha: -1 });
    res.json(ordenes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudieron obtener las órdenes' });
  }
};
