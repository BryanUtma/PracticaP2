import { TablaUsuario } from '../models/usuarios.models.js';

export const seedUsuario = async () => {
  const existe = await TablaUsuario.findOne({ correo: 'bryan@email.com' });
  if (existe) return;

  await TablaUsuario.create({
    nombre: 'Bryan',
    correo: 'bryan@email.com',
    contraseña: '123456789'
  });
};

export const login = async (req, res) => {
  try {
    const { correo, contraseña } = req.body;
    if (!correo || !contraseña) {
      return res.status(400).json({ error: 'Correo y contraseña son requeridos' });
    }

    const usuario = await TablaUsuario.findOne({ correo, contraseña });
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    res.json({
      _id: usuario._id,
      nombre: usuario.nombre,
      correo: usuario.correo
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo realizar el login' });
  }
};

export const getUsuario = async (req, res) => {
  try {
    const usuario = await TablaUsuario.findById(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ _id: usuario._id, nombre: usuario.nombre, correo: usuario.correo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'No se pudo obtener el usuario' });
  }
};