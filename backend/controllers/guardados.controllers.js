import { TablaProducto } from '../models/productos.models.js';
import { TablaGuardado } from '../models/guardados.models.js';

export const getSavedItems = async (req, res) => {
  try {
    const { usuarioId } = req.params;
    let guardados = await TablaGuardado.findOne({ usuarioId });
    if (!guardados) {
      guardados = await TablaGuardado.create({ usuarioId, items: [] });
    }
    res.json(guardados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudieron obtener los guardados' });
  }
};

export const saveForLater = async (req, res) => {
  try {
    const { usuarioId, productoId } = req.body;
    const producto = await TablaProducto.findOne({ id: productoId });
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    let guardados = await TablaGuardado.findOne({ usuarioId });
    if (!guardados) {
      guardados = await TablaGuardado.create({ usuarioId, items: [] });
    }

    if (!guardados.items.some((item) => item.productoId === productoId)) {
      guardados.items.push({
        productoId,
        nombre: producto.nombre,
        precio: producto.precio,
        descripcion: producto.descripcion
      });
      await guardados.save();
    }

    res.json(guardados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo guardar el producto para más tarde' });
  }
};

export const removeSavedItem = async (req, res) => {
  try {
    const { usuarioId, productoId } = req.params;
    const guardados = await TablaGuardado.findOne({ usuarioId });
    if (!guardados) return res.json({ usuarioId, items: [] });

    guardados.items = guardados.items.filter((item) => item.productoId !== Number(productoId));
    await guardados.save();
    res.json(guardados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo eliminar el producto guardado' });
  }
};
