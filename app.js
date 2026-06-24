import mongoose from 'mongoose';
import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import { seedProductos, listarProductos } from './backend/controllers/productos.controllers.js';
import { seedUsuario, getUsuario, login } from './backend/controllers/usuarios.controllers.js';
import { getCart, addToCart, removeFromCart, clearCart } from './backend/controllers/carrito.controllers.js';
import { getSavedItems, saveForLater, removeSavedItem } from './backend/controllers/guardados.controllers.js';
import { createOrder, getOrders } from './backend/controllers/ordenes.controllers.js';

dotenv.config();

const mongoUrl = process.env.url_bd || 'mongodb://127.0.0.1:27017/practicap2';

mongoose.connect(mongoUrl)
  .then(async () => {
    console.log('Conectado a la base de datos');
    await seedProductos();
    await seedUsuario();

    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use(express.static('frontend'));

    app.post('/api/login', login);
    app.get('/api/productos', listarProductos);
    app.get('/api/usuario/:id', getUsuario);

    app.get('/api/cart/:usuarioId', getCart);
    app.post('/api/cart', addToCart);
    app.delete('/api/cart/:usuarioId/:productoId', removeFromCart);
    app.delete('/api/cart/:usuarioId', clearCart);

    app.get('/api/saved/:usuarioId', getSavedItems);
    app.post('/api/saved', saveForLater);
    app.delete('/api/saved/:usuarioId/:productoId', removeSavedItem);

    app.post('/api/orders', createOrder);
    app.get('/api/orders/:usuarioId', getOrders);

    app.listen(4000, () => console.log('Servidor escuchando en el puerto 4000'));
  })
  .catch((error) => console.error('Error al conectar a la base de datos:', error));