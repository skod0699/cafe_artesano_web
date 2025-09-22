// ==============================
// HEADER PREMIUM SCROLL
// ==============================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ==============================
// SMOOTH SCROLL MENU
// ==============================
const menuLinks = document.querySelectorAll('nav ul li a');

menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// ==============================
// CARRITO DE COMPRAS
// ==============================
const cartBtn = document.getElementById('cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');
const addCartBtns = document.querySelectorAll('.add-cart');
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

let cart = [];

// Abrir carrito
cartBtn.addEventListener('click', () => {
    cartOverlay.style.display = 'flex';
});

// Cerrar carrito
closeCart.addEventListener('click', () => {
    cartOverlay.style.display = 'none';
});

// Cerrar carrito al hacer click fuera del contenedor
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
        cartOverlay.style.display = 'none';
    }
});

// Agregar productos al carrito
addCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, qty: 1 });
        }

        updateCart();
    });
});

// Actualizar carrito
function updateCart() {
    cartItemsList.innerHTML = '';

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;

        const li = document.createElement('li');
        li.textContent = `${item.name} x${item.qty} - $${(item.price * item.qty).toFixed(2)}`;
        cartItemsList.appendChild(li);
    });

    cartCount.textContent = count;
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Finalizar compra
document.getElementById('checkout').addEventListener('click', () => {
    if(cart.length === 0){
        alert('El carrito está vacío');
        return;
    }
    alert('Gracias por su compra!');
    cart = [];
    updateCart();
    cartOverlay.style.display = 'none';
});
