let carrito = [];
let categoriaActual = "todos";

const productos = [
    {nombre: "Guitarra", precio: 4500, categoria: "cuerdas", img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d"},
    {nombre: "Piano", precio: 8000, categoria: "cuerdas", img: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf"},
    {nombre: "Batería", precio: 10000, categoria: "percusion", img: "https://images.unsplash.com/photo-1507838153414-b4b713384a76"},
    {nombre: "Violín", precio: 3000, categoria: "cuerdas", img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0"}
];

// Cargar productos
function cargarProductos() {
    const grid = document.getElementById("productos-grid");
    if (!grid) return;

    grid.innerHTML = "";

    productos.forEach(p => {
        if (categoriaActual === "todos" || p.categoria === categoriaActual) {
            grid.innerHTML += `
                <div class="card">
                    <img src="${p.img}">
                    <h3>${p.nombre}</h3>
                    <p>$${p.precio}</p>
                    <button onclick="agregarCarrito('${p.nombre}')">Comprar</button>
                </div>
            `;
        }
    });
}

// FILTROS
function filtrarCategoria(cat) {
    categoriaActual = cat;
    cargarProductos();
}

// BUSCADOR
function filtrarProductos() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let texto = card.innerText.toLowerCase();
        card.style.display = texto.includes(input) ? "block" : "none";
    });
}

// CARRITO
function agregarCarrito(producto) {
    carrito.push(producto);
    actualizarCarrito();
}

function actualizarCarrito() {
    let lista = document.getElementById("cart-items");
    if (!lista) return;

    lista.innerHTML = "";
    carrito.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
}

// CURSOS
function verCurso(nombre) {
    alert("Entrando al curso de " + nombre);
}

// CONTACTO
function enviarFormulario(e) {
    e.preventDefault();
    alert("Mensaje enviado 🚀");
}

// INIT
document.addEventListener("DOMContentLoaded", cargarProductos);