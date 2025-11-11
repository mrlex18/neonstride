// LOGIN
function login() {
  const u = document.getElementById('usuario').value;
  const p = document.getElementById('clave').value;
  if (u === 'alumno' && p === '2025') {
    document.getElementById('login').classList.add('oculto');
    document.getElementById('contenido').classList.remove('oculto');
  } else {
    alert('Credenciales incorrectas (Usuario: alumno / Contraseña: 2025)');
  }
}
function cerrarSesion() {
  document.getElementById('login').classList.remove('oculto');
  document.getElementById('contenido').classList.add('oculto');
  document.getElementById('usuario').value = '';
  document.getElementById('clave').value = '';
}

// NAVEGACIÓN
function mostrar(sec) {
  document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
  document.getElementById(sec).classList.add('active');
}

// PRODUCTOS
const productos = [
  {id:1, nombre:"Quantum Runner", precio:129.99, imagen:"https://images.unsplash.com/photo-1549298916-b41d501d3772"},
  {id:2, nombre:"Neon Glide", precio:159.99, imagen:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa"},
  {id:3, nombre:"Cyber Stride", precio:199.99, imagen:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"},
  {id:4, nombre:"Solar Step", precio:179.99, imagen:"https://images.unsplash.com/photo-1605348532760-6753d2c43329"},
  {id:5, nombre:"Holo Flex", precio:149.99, imagen:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"},
  {id:6, nombre:"Nano Walk", precio:169.99, imagen:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa"},
  {id:7, nombre:"Aero Boost", precio:189.99, imagen:"https://images.unsplash.com/photo-1606813902785-cb9b55bdb755"},
  {id:8, nombre:"Titan Step", precio:219.99, imagen:"https://images.unsplash.com/photo-1589187155473-5ec8818e661b"}
];
const grid = document.getElementById('gridProductos');
productos.forEach(p => {
  const div = document.createElement('div');
  div.className = 'producto';
  div.innerHTML = `
    <img src="${p.imagen}" alt="${p.nombre}">
    <h3>${p.nombre}</h3>
    <p>Zapatillas tecnológicas con diseño futurista.</p>
    <div class="precio">$${p.precio.toFixed(2)}</div>
    <button class="btn-comprar" onclick="agregarAlCarrito(${p.id})">Agregar al Carrito</button>
  `;
  grid.appendChild(div);
});

// CARRITO
let carrito = [];
function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  const item = carrito.find(i => i.id === id);
  if (item) item.cantidad++;
  else carrito.push({...prod, cantidad:1});
  actualizarCarrito();
  alert(`${prod.nombre} agregado al carrito`);
}
function actualizarCarrito() {
  const lista = document.getElementById('lista-carrito');
  lista.innerHTML = '';
  let total = 0;
  carrito.forEach(item => {
    const div = document.createElement('div');
    div.className = 'carrito-item';
    div.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <div class="carrito-info">
        <h3>${item.nombre}</h3>
        <div class="carrito-precio">$${item.precio.toFixed(2)}</div>
      </div>
      <div class="carrito-cantidad">
        <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
        <span>${item.cantidad}</span>
        <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
      </div>
      <div class="carrito-precio">$${(item.precio*item.cantidad).toFixed(2)}</div>
      <button class="btn-comprar" style="width:auto;padding:5px 10px" onclick="eliminarDelCarrito(${item.id})">X</button>
    `;
    lista.appendChild(div);
    total += item.precio * item.cantidad;
  });
  document.getElementById('total-carrito').textContent = total.toFixed(2);
}
function cambiarCantidad(id, cambio) {
  const item = carrito.find(i => i.id === id);
  if (item) {
    item.cantidad += cambio;
    if (item.cantidad <= 0) eliminarDelCarrito(id);
    else actualizarCarrito();
  }
}
function eliminarDelCarrito(id) {
  carrito = carrito.filter(i => i.id !== id);
  actualizarCarrito();
}
function finalizarCompra() {
  if (carrito.length === 0) { alert('Tu carrito está vacío'); return; }
  const total = carrito.reduce((sum, i) => sum + i.precio*i.cantidad, 0);
  alert(`¡Compra finalizada!\nTotal: $${total.toFixed(2)}\nGracias por elegir NeonStride ⚡`);
  carrito = [];
  actualizarCarrito();
}
