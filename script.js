// === LOGIN ===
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

// === NAVEGACIÓN ===
function mostrar(sec) {
  document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
  document.getElementById(sec).classList.add('active');
}

// === PRODUCTOS ===
const productos = [
  {id:1, nombre:"Quantum Runner", precio:129.99, imagen:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80"},
  {id:2, nombre:"Neon Glide", precio:159.99, imagen:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80"},
  {id:3, nombre:"Cyber Stride", precio:199.99, imagen:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80"},
  {id:4, nombre:"Solar Step", precio:179.99, imagen:"https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=80"},
  {id:5, nombre:"Holo Flex", precio:149.99, imagen:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80"},
  {id:6, nombre:"Nano Walk", precio:169.99, imagen:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80"},
  {id:7, nombre:"Aero Boost", precio:189.99, imagen:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"},
  {id:8, nombre:"Titan Step", precio:219.99, imagen:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80"}
];

const grid = document.getElementById('gridProductos');
productos.forEach(p => {
  const div = document.createElement('div');
  div.className = 'producto';
  div.innerHTML = `
    <img src="${p.imagen}" alt="${p.nombre}"
         onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1528701800489-20be0b1e9c48?auto=format&fit=crop&w=900&q=80'">
    <h3>${p.nombre}</h3>
    <p>Zapatillas tecnológicas con diseño futurista.</p>
    <div class="precio">$${p.precio.toFixed(2)}</div>
    <button class="btn-comprar" onclick="agregarAlCarrito(${p.id})">Agregar al Carrito</button>
  `;
  grid.appendChild(div);
});

// === CARRITO ===
let carrito = [];

function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  const item = carrito.find(i => i.id === id);
  if (item) item.cantidad++;
  else carrito.push({...prod, cantidad:1});
  actualizarCarrito();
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

// === MÉTODOS DE PAGO ===
function onPaymentMethodChange(){
  const method = document.querySelector('input[name="metodoPago"]:checked').value;
  document.getElementById('tarjetaForm').classList.toggle('oculto', method !== 'tarjeta');
  document.getElementById('recogerForm').classList.toggle('oculto', method !== 'recoger');
}

// Guardar tarjeta falsa en sessionStorage (solo prueba)
function saveCard(){
  const num = document.getElementById('cardNumber').value.replace(/\s+/g,'');
  const name = document.getElementById('cardName').value.trim();
  const exp = document.getElementById('cardExp').value.trim();
  const cvv = document.getElementById('cardCVV').value.trim();

  // validaciones básicas
  if (!/^\d{15,19}$/.test(num)) { alert('Número de tarjeta inválido (debe tener 15-19 dígitos).'); return; }
  if (name.length < 3) { alert('Nombre inválido.'); return; }
  if (!/^\d{2}\/\d{2}$/.test(exp)) { alert('Expiración inválida. Use MM/AA.'); return; }
  if (!/^\d{3,4}$/.test(cvv)) { alert('CVV inválido.'); return; }

  // guardar (solo local/session) como prueba
  const card = {num: '**** **** **** ' + num.slice(-4), name, exp};
  sessionStorage.setItem('neonstride_card', JSON.stringify(card));
  document.getElementById('cardSaved').textContent = 'Tarjeta guardada (modo prueba): ' + card.num;
}

// Procesar pago (solo simulación)
function procesarPago(){
  if (carrito.length === 0) { alert('Tu carrito está vacío'); return; }

  const metodo = document.querySelector('input[name="metodoPago"]:checked').value;
  let resumenMetodo = '';

  if (metodo === 'tarjeta') {
    // verificar si hay tarjeta guardada o datos nuevos
    const saved = sessionStorage.getItem('neonstride_card');
    if (!saved) {
      // intenta validación rápida de inputs
      const num = document.getElementById('cardNumber').value.replace(/\s+/g,'');
      const name = document.getElementById('cardName').value.trim();
      const exp = document.getElementById('cardExp').value.trim();
      const cvv = document.getElementById('cardCVV').value.trim();
      if (!num || !name || !exp || !cvv) {
        alert('Debes completar los datos de la tarjeta o guardarla antes de pagar.');
        return;
      }
      // no vamos a procesar realmente — simulamos
      resumenMetodo = `Tarjeta (prueba) ****${num.slice(-4)}`;
    } else {
      const card = JSON.parse(saved);
      resumenMetodo = `Tarjeta guardada (prueba) ${card.num}`;
    }
  } else if (metodo === 'contraentrega') {
    resumenMetodo = 'Pago contra entrega (pagar en efectivo al recibir)';
  } else if (metodo === 'recoger') {
    const suc = document.getElementById('sucursalSelect').value;
    resumenMetodo = `Recoger en tienda: ${suc}`;
  }

  // Calcular total
  const total = carrito.reduce((s,i)=> s + i.precio*i.cantidad, 0);

  // Resumen de compra
  const items = carrito.map(i=> `${i.cantidad} x ${i.nombre}`).join(', ');

  const mensaje = `Resumen de compra:\nItems: ${items}\nTotal: $${total.toFixed(2)}\nMétodo de pago: ${resumenMetodo}\n\n(ESTO ES UNA SIMULACIÓN - No se procesa dinero real.)`;
  alert(mensaje);

  // limpiar carrito
  carrito = [];
  actualizarCarrito();
  // opcional: limpiar inputs de tarjeta
  // document.getElementById('cardNumber').value=''; etc.
  document.getElementById('cardSaved').textContent = '';
  sessionStorage.removeItem('neonstride_card');
  mostrar('inicio');
}
