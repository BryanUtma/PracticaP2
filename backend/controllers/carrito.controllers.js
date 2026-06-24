import { TablaProducto } from '../models/productos.models.js';
import { TablaCarrito } from '../models/carrito.models.js';

export const getCart = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    let carrito = await TablaCarrito.findOne({ usuarioId });
    if (!carrito) {
      carrito = await TablaCarrito.create({ usuarioId, items: [] });
    }
    res.json(carrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo obtener el carrito' });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { usuarioId, productoId, cantidad = 1 } = req.body;
    const producto = await TablaProducto.findOne({ id: productoId });
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    let carrito = await TablaCarrito.findOne({ usuarioId });
    if (!carrito) {
      carrito = await TablaCarrito.create({ usuarioId, items: [] });
    }

    const existente = carrito.items.find((item) => item.productoId === productoId);
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      carrito.items.push({
        productoId,
        nombre: producto.nombre,
        precio: producto.precio,
        descripcion: producto.descripcion,
        cantidad
      });
    }

    await carrito.save();
    res.json(carrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo agregar el producto al carrito' });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { usuarioId, productoId } = req.params;
    const carrito = await TablaCarrito.findOne({ usuarioId });
    if (!carrito) return res.json({ usuarioId, items: [] });

    carrito.items = carrito.items.filter((item) => item.productoId !== Number(productoId));
    await carrito.save();
    res.json(carrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo eliminar el producto del carrito' });
  }
};

export const clearCart = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    let carrito = await TablaCarrito.findOne({ usuarioId });
    if (!carrito) {
      carrito = await TablaCarrito.create({ usuarioId, items: [] });
    } else {
      carrito.items = [];
      await carrito.save();
    }
    res.json(carrito);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo vaciar el carrito' });
  }
};
