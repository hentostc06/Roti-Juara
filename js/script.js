// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
document.querySelector('#hamburger-menu').onclick = (e) => {
    navbarNav.classList.toggle('active');
    e.preventDefault();
};

// Toggle class active untuk search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
document.querySelector('#search-button').onclick = (e) => {
    searchForm.classList.toggle('active');
    searchBox.focus();
    e.preventDefault();
};

// Toggle class active shopping cart
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
    shoppingCart.classList.toggle('active');
    e.preventDefault();
};

// Modal Box
const itemDetailModal = document.querySelector('#item-detail-modal');
const itemDetailButtons = document.querySelectorAll('.item-detail-btn');
const closeIcon = document.querySelector('.close-icon');

// Product data
const products = {
    1: {
        name: "Brownies Premium",
        price: "IDR 30K",
        oldPrice: "IDR 55K",
        image: "img/products/1.jpg",
        description: "Brownies premium dengan coklat belgia asli, tekstur lembut dan rasa yang kaya. Dibuat dengan bahan-bahan pilihan tanpa pengawet."
    },
    2: {
        name: "Roti Keju Spesial",
        price: "IDR 35K",
        oldPrice: "IDR 60K",
        image: "img/products/2.jpg",
        description: "Roti dengan taburan keju cheddar premium yang melimpah. Setiap gigitan memberikan sensasi gurih yang sempurna."
    },
    3: {
        name: "Roti Coklat Lumer",
        price: "IDR 32K",
        oldPrice: "IDR 58K",
        image: "img/products/3.jpg",
        description: "Roti dengan isian coklat yang lumer ketika dipanaskan. Cocok untuk dinikmati saat hangat dengan segelas susu."
    }
};

// Show modal when item detail button clicked
itemDetailButtons.forEach(btn => {
    btn.onclick = (e) => {
        const productId = btn.getAttribute('data-id');
        const product = products[productId];
        
        document.querySelector('#modal-title').textContent = product.name;
        document.querySelector('#modal-image').src = product.image;
        document.querySelector('#modal-description').textContent = product.description;
        document.querySelector('#modal-price').innerHTML = `${product.price} <span>${product.oldPrice}</span>`;
        document.querySelector('#modal-add-to-cart').setAttribute('data-name', product.name);
        document.querySelector('#modal-add-to-cart').setAttribute('data-price', product.price.replace(/\D/g, ''));
        document.querySelector('#modal-add-to-cart').setAttribute('data-img', product.image);
        
        itemDetailModal.style.display = 'flex';
        e.preventDefault();
    };
});

// Close modal
closeIcon.onclick = (e) => {
    itemDetailModal.style.display = 'none';
    e.preventDefault();
};

// Close modal when clicking outside
window.onclick = (e) => {
    if (e.target === itemDetailModal) {
        itemDetailModal.style.display = 'none';
    }
};

// Add to cart functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.querySelector('.shopping-cart');
const totalElement = document.querySelector('.total span');

let cart = [];
let total = 0;

addToCartButtons.forEach(button => {
    button.onclick = (e) => {
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));
        const img = button.getAttribute('data-img');
        
        // Add item to cart
        cart.push({ name, price, img });
        total += price;
        
        // Update cart display
        updateCart();
        
        // Show cart
        shoppingCart.classList.add('active');
        
        e.preventDefault();
    };
});

// Remove item from cart
document.querySelector('.shopping-cart').addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-item') || e.target.parentElement.classList.contains('remove-item')) {
        const itemElement = e.target.closest('.cart-item');
        const itemIndex = Array.from(document.querySelectorAll('.cart-item')).indexOf(itemElement);
        
        // Update total
        total -= cart[itemIndex].price;
        
        // Remove item from cart
        cart.splice(itemIndex, 1);
        
        // Update cart display
        updateCart();
    }
});

// Update cart display
function updateCart() {
    // Clear current items
    const currentItems = document.querySelectorAll('.cart-item');
    currentItems.forEach(item => item.remove());
    
    // Add all items from cart
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="item-detail">
                <h3>${item.name}</h3>
                <p class="item-price">IDR ${item.price.toLocaleString('id-ID')}</p>
            </div>
            <i data-feather="trash-2" class="remove-item"></i>
        `;
        cartItemsContainer.insertBefore(cartItem, document.querySelector('.total'));
    });
    
    // Update total
    totalElement.textContent = `IDR ${total.toLocaleString('id-ID')}`;
    
    // Update feather icons
    feather.replace();
}

// WhatsApp button functionality
document.querySelector('#whatsapp-button').onclick = (e) => {
    const name = document.querySelector('#contact-name').value;
    const email = document.querySelector('#contact-email').value;
    const phone = document.querySelector('#contact-phone').value;
    const message = document.querySelector('#contact-message').value;
    
    const text = `Halo Roti Juara,\n\nSaya ${name} ingin memesan:\n\n*Nama:* ${name}\n*Email:* ${email}\n*No HP:* ${phone}\n*Pesan:* ${message}\n\nTerima kasih.`;
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/6281389876383?text=${encodedText}`, '_blank');
    
    e.preventDefault();
};

// Close elements when clicking outside
document.addEventListener('click', function(e) {
    // Hamburger menu
    if (!document.querySelector('#hamburger-menu').contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
    
    // Search form
    if (!document.querySelector('#search-button').contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }
    
    // Shopping cart
    if (!document.querySelector('#shopping-cart-button').contains(e.target) && !shoppingCart.contains(e.target)) {
        shoppingCart.classList.remove('active');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});