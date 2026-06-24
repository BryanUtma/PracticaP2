import mongoose from 'mongoose';
import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import { test } from './backend/controllers/productos.controllers.js';
import { test2 }  from './backend/controllers/usuarios.controllers.js';

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log('Conectado a la base de datos'))
.catch((error) => console.error('Error al conectar a la base de datos:', error));

const app = express();
app.use(cors());
app.listen(4000, () => console.log('Servidor escuchando en el puerto 4000'));
test();
test2();