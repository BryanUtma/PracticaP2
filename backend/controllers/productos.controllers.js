import { TablaProducto } from '../models/productos.models.js';

export const seedProductos = async () => {
  const count = await TablaProducto.countDocuments();
  if (count > 0) return;

  await TablaProducto.insertMany([
    {
      id: 1,
      nombre: 'Televisión',
      precio: 500,
      descripcion: 'Televisión de 32 pulgadas'
    },
    {
      id: 2,
      nombre: 'Celular',
      precio: 300,
      descripcion: 'Celular de última generación'
    },
    {
      id: 3,
      nombre: 'Laptop',
      precio: 1000,
      descripcion: 'Laptop para trabajo y estudio'
    },
    {
      id: 4,
      nombre: 'Audífonos',
      precio: 50,
      descripcion: 'Audífonos inalámbricos'
    },
    {
      id: 5,
      nombre: 'Cámara',
      precio: 800,
      descripcion: 'Cámara profesional para fotografía'
    }
  ]);
};

export const listarProductos = async (req, res) => {
  try {
    const productos = await TablaProducto.find().sort({ id: 1 });
    res.json(productos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudieron listar los productos' });
  }
};