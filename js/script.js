/* ===============================
   NAVBAR & UI TOGGLE
================================ */

// Hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
document.querySelector('#hamburger-menu')?.addEventListener('click', (e) => {
    e.preventDefault();
    navbarNav.classList.toggle('active');
});

// Search
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
document.querySelector('#search-button')?.addEventListener('click', (e) => {
    e.preventDefault();
    searchForm.classList.toggle('active');
    searchBox.focus();
});

// Shopping cart toggle
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button')?.addEventListener('click', (e) => {
    e.preventDefault();
    shoppingCart.classList.toggle('active');
});

/* ===============================
   EVENT DELEGATION
================================ */
document.addEventListener('click', function (e) {
    const target = e.target;

    // Add to cart
    if (target.closest('.add-to-cart')) {
        e.preventDefault();
        addToCart(target.closest('.add-to-cart'));
        shoppingCart.classList.add('active');
    }

    // Item detail
    if (target.closest('.item-detail-btn')) {
        e.preventDefault();
        showModal(target.closest('.item-detail-btn'));
    }

    // Remove item
    if (target.closest('.remove-item')) {
        removeFromCart(target.closest('.cart-item'));
    }
});

/* ===============================
   MODAL
================================ */
const itemDetailModal = document.querySelector('#item-detail-modal');
const closeIcon = document.querySelector('.close-icon');

function showModal(button) {
    const { name, description, price, oldprice, img } = button.dataset;

    itemDetailModal.querySelector('#modal-title').textContent = name;
    itemDetailModal.querySelector('#modal-description').textContent = description;
    itemDetailModal.querySelector('#modal-price').innerHTML =
        `IDR ${Number(price).toLocaleString('id-ID')} <span>IDR ${Number(oldprice).toLocaleString('id-ID')}</span>`;
    itemDetailModal.querySelector('#modal-image').src = img;

    const modalBtn = itemDetailModal.querySelector('#modal-add-to-cart');
    modalBtn.dataset.name = name;
    modalBtn.dataset.price = price;
    modalBtn.dataset.img = img;

    itemDetailModal.style.display = 'flex';
}

closeIcon?.addEventListener('click', () => {
    itemDetailModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === itemDetailModal) {
        itemDetailModal.style.display = 'none';
    }
});

/* ===============================
   SHOPPING CART (AKTIF)
================================ */
let cart = [];

const cartContainer = document.querySelector('.cart-item-container');
const totalEl = document.querySelector('.total span');
const emptyMsg = document.querySelector('.empty-cart-message');

function addToCart(button) {
    const item = {
        name: button.dataset.name,
        price: Number(button.dataset.price),
        img: button.dataset.img
    };

    cart.push(item);
    renderCart();
}

function removeFromCart(itemEl) {
    const name = itemEl.dataset.name;
    cart = cart.filter(item => item.name !== name);
    renderCart();
}

function renderCart() {
    cartContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        emptyMsg.style.display = 'block';
        totalEl.textContent = 'IDR 0';
        return;
    }

    emptyMsg.style.display = 'none';

    cart.forEach(item => {
        total += item.price;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.dataset.name = item.name;
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="item-detail">
                <h3>${item.name}</h3>
                <p class="item-price">IDR ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <i data-feather="trash-2" class="remove-item"></i>
        `;
        cartContainer.appendChild(div);
    });

    totalEl.textContent = `IDR ${total.toLocaleString('id-ID')}`;
    feather.replace();
}

/* ===============================
   WHATSAPP
================================ */
document.querySelector('#whatsapp-button')?.addEventListener('click', (e) => {
    e.preventDefault();

    const name = document.querySelector('#contact-name').value;
    const email = document.querySelector('#contact-email').value;
    const phone = document.querySelector('#contact-phone').value;
    const message = document.querySelector('#contact-message').value;

    if (!name || !email || !phone || !message) {
        alert('Isi semua form!');
        return;
    }

    const text = `Halo Roti Juara,%0A%0ANama: ${name}%0AEmail: ${email}%0ANo HP: ${phone}%0APesan: ${message}`;
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
});

/* ===============================
   AUTO CLOSE NAV
================================ */
document.addEventListener('click', (e) => {
    if (!e.target.closest('#hamburger-menu') && !e.target.closest('.navbar-nav')) {
        navbarNav.classList.remove('active');
    }
    if (!e.target.closest('#search-button') && !e.target.closest('.search-form')) {
        searchForm.classList.remove('active');
    }
});
