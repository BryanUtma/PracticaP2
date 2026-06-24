const API_URL = 'http://localhost:4000/api';
let usuarioActual = null;
let productos = [];

window.onload = () => {
  verificarSesion();
  document.getElementById('login-form').addEventListener('submit', realizarLogin);
  document.getElementById('logout-btn').addEventListener('click', cerrarSesion);
  document.getElementById('form-compra').addEventListener('submit', realizarCompra);
};

// Verificar si hay sesión activa
function verificarSesion() {
  const usuarioGuardado = localStorage.getItem('usuarioActual');
  if (usuarioGuardado) {
    usuarioActual = JSON.parse(usuarioGuardado);
    mostrarPaginaTienda();
  } else {
    mostrarPaginaLogin();
  }
}

// Mostrar página de login
function mostrarPaginaLogin() {
  document.getElementById('login-page').style.display = 'block';
  document.getElementById('shop-page').style.display = 'none';
}

// Mostrar página de tienda
function mostrarPaginaTienda() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('shop-page').style.display = 'block';
  document.getElementById('user-info').textContent = `Bienvenido, ${usuarioActual.nombre}`;
  obtenerProductos();
  obtenerCarrito();
}

// Realizar login
async function realizarLogin(event) {
  event.preventDefault();
  const correo = document.getElementById('login-correo').value;
  const contraseña = document.getElementById('login-contraseña').value;

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, contraseña })
    });

    if (response.ok) {
      usuarioActual = await response.json();
      localStorage.setItem('usuarioActual', JSON.stringify(usuarioActual));
      document.getElementById('login-form').reset();
      mostrarPaginaTienda();
    } else {
      alert('Correo o contraseña inválidos');
    }
  } catch (error) {
    console.error('Error en login:', error);
    alert('Error al iniciar sesión');
  }
}

// Cerrar sesión
function cerrarSesion() {
  localStorage.removeItem('usuarioActual');
  usuarioActual = null;
  mostrarPaginaLogin();
}

// Obtener productos
async function obtenerProductos() {
  try {
    const response = await fetch(`${API_URL}/productos`);
    productos = await response.json();
    renderProductos();
  } catch (error) {
    console.error('Error al obtener productos:', error);
  }
}

// Renderizar productos
function renderProductos() {
  const contenedor = document.getElementById('lista-productos');
  contenedor.innerHTML = '';

  if (productos.length === 0) {
    contenedor.innerHTML = '<p>No hay productos disponibles</p>';
    return;
  }

  productos.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'producto';
    div.innerHTML = `
      <div>
        <strong>${prod.nombre}</strong> - $${prod.precio}<br>
        <small>${prod.descripcion || ''}</small>
      </div>
      <button class="btn-agregar" data-id="${prod.id}">Agregar al Carrito</button>
    `;
    contenedor.appendChild(div);

    div.querySelector('.btn-agregar').addEventListener('click', () => {
      agregarAlCarrito(prod.id);
    });
  });
}

// Agregar al carrito
async function agregarAlCarrito(productoId) {
  try {
    const response = await fetch(`${API_URL}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuarioId: usuarioActual._id,
        productoId,
        cantidad: 1
      })
    });
    await response.json();
    obtenerCarrito();
  } catch (error) {
    console.error('Error al agregar al carrito:', error);
  }
}

// Obtener carrito
async function obtenerCarrito() {
  try {
    const response = await fetch(`${API_URL}/cart/${usuarioActual._id}`);
    const carrito = await response.json();
    renderCarrito(carrito);
  } catch (error) {
    console.error('Error al obtener carrito:', error);
  }
}

// Renderizar carrito
function renderCarrito(carrito) {
  const contenedor = document.getElementById('carrito-items');
  contenedor.innerHTML = '';

  if (!carrito.items || carrito.items.length === 0) {
    contenedor.innerHTML = '<p>Tu carrito está vacío</p>';
    document.getElementById('total').textContent = 'Total a Pagar: $0.00';
    return;
  }

  let total = 0;
  carrito.items.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    const div = document.createElement('div');
    div.className = 'item-carrito';
    div.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span><strong>${item.nombre}</strong> x${item.cantidad} - $${subtotal.toFixed(2)}</span>
        <button class="btn-eliminar" data-id="${item.productoId}">Eliminar</button>
      </div>
    `;
    contenedor.appendChild(div);

    div.querySelector('.btn-eliminar').addEventListener('click', () => {
      eliminarDelCarrito(item.productoId);
    });
  });

  document.getElementById('total').textContent = `Total a Pagar: $${total.toFixed(2)}`;
}

// Eliminar del carrito
async function eliminarDelCarrito(productoId) {
  try {
    const response = await fetch(`${API_URL}/cart/${usuarioActual._id}/${productoId}`, {
      method: 'DELETE'
    });
    await response.json();
    obtenerCarrito();
  } catch (error) {
    console.error('Error al eliminar del carrito:', error);
  }
}

// Realizar compra
async function realizarCompra(event) {
  event.preventDefault();

  const carrito = await fetch(`${API_URL}/cart/${usuarioActual._id}`).then(r => r.json());
  if (!carrito.items || carrito.items.length === 0) {
    alert('Tu carrito está vacío');
    return;
  }

  const datosEntrega = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    telefono: document.getElementById('telefono').value,
    direccion: document.getElementById('direccion').value,
    ciudad: document.getElementById('ciudad').value,
    codigoPostal: document.getElementById('codigoPostal').value
  };

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuarioId: usuarioActual._id,
        productos: carrito.items,
        datosEntrega
      })
    });

    if (response.ok) {
      alert('¡Compra realizada con éxito!');
      document.getElementById('form-compra').reset();
      
      // Vaciar carrito
      await fetch(`${API_URL}/cart/${usuarioActual._id}`, { method: 'DELETE' });
      obtenerCarrito();
    } else {
      alert('Error al procesar la compra');
    }
  } catch (error) {
    console.error('Error en compra:', error);
    alert('Error al procesar la compra');
  }
}
