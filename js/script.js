// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
document.querySelector('#hamburger-menu').onclick = (e) => {
    navbarNav.classList.toggle('active');
    e.preventDefault();
};

// Toggle class active untuk search formz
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

// --- Event Delegation untuk Tombol Dinamis ---
document.addEventListener('click', function (e) {
    const target = e.target;

    // Logika untuk tombol "Add to Cart"
    if (target.closest('.add-to-cart')) {
        e.preventDefault();
        const button = target.closest('.add-to-cart');
        addToCart(button);
        // Tampilkan keranjang setelah menambahkan item
        shoppingCart.classList.add('active');
    }

    // Logika untuk tombol "Item Detail" (ikon mata)
    if (target.closest('.item-detail-btn')) {
        e.preventDefault();
        const button = target.closest('.item-detail-btn');
        showModal(button);
    }
});


// --- MODAL BOX ---
const itemDetailModal = document.querySelector('#item-detail-modal');
const closeIcon = document.querySelector('.close-icon');

function showModal(button) {
    // Ambil semua data dari atribut 'data-*' pada tombol yang diklik
    const name = button.dataset.name;
    const description = button.dataset.description;
    const price = parseInt(button.dataset.price);
    const oldPrice = parseInt(button.dataset.oldprice);
    const img = button.dataset.img;

    // Isi konten modal dengan data yang didapat
    itemDetailModal.querySelector('#modal-title').textContent = name;
    itemDetailModal.querySelector('#modal-description').textContent = description;
    itemDetailModal.querySelector('#modal-price').innerHTML = `IDR ${price.toLocaleString('id-ID')} <span>IDR ${oldPrice.toLocaleString('id-ID')}</span>`;
    itemDetailModal.querySelector('#modal-image').src = img;
    
    // Atur juga data untuk tombol "add to cart" di dalam modal
    const modalAddToCartBtn = itemDetailModal.querySelector('#modal-add-to-cart');
    modalAddToCartBtn.setAttribute('data-name', name);
    modalAddToCartBtn.setAttribute('data-price', price);
    modalAddToCartBtn.setAttribute('data-img', img);

    // Tampilkan modal
    itemDetailModal.style.display = 'flex';
}

// Logika menutup modal
closeIcon.onclick = (e) => {
    itemDetailModal.style.display = 'none';
    e.preventDefault();
};
window.onclick = (e) => {
    if (e.target === itemDetailModal) {
        itemDetailModal.style.display = 'none';
    }
};



// --- WHATSAPP BUTTON ---
document.querySelector('#whatsapp-button').onclick = (e) => {
    e.preventDefault();
    const name = document.querySelector('#contact-name').value;
    const email = document.querySelector('#contact-email').value;
    const phone = document.querySelector('#contact-phone').value;
    const message = document.querySelector('#contact-message').value;

    if (!name || !email || !phone || !message) {
        alert('Mohon isi semua kolom formulir.');
        return;
    }
    
    const text = `Halo Roti Juara,\n\nSaya ingin bertanya atau memesan:\n\n*Nama:* ${name}\n*Email:* ${email}\n*No HP:* ${phone}\n*Pesan:* ${message}\n\nTerima kasih.`;
    
    const encodedText = encodeURIComponent(text);
    // Ganti 62... dengan nomor WhatsApp tujuan Anda
    window.open(`https://wa.me/6281234567890?text=${encodedText}`, '_blank');
};


// --- KLIK DI LUAR ELEMEN UNTUK MENUTUP ---
document.addEventListener('click', function(e) {
    if (!document.querySelector('#hamburger-menu').contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }
    
    if (!document.querySelector('#search-button').contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }
    
    // Shopping cart tidak perlu logika ini karena tombolnya juga ada di dalam cart
    // Menutup cart saat klik di luar bisa mengganggu jika user mau lihat produk lain
});

// Smooth scrolling untuk anchor links (opsional, bisa dihapus jika tidak suka)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// --- SHOPPING CART ---
// let cart = [];
// let total = 0;
// const cartItemsContainer = document.querySelector('.shopping-cart .cart-item-container');
// const totalElement = document.querySelector('.shopping-cart .total span');
// const emptyCartMessage = document.querySelector('.empty-cart-message');

// function addToCart(button) {
//     const name = button.dataset.name;
//     const price = parseInt(button.dataset.price);
//     const img = button.dataset.img;

//     // Cek apakah produk sudah ada di keranjang
//     const existingItem = cart.find(item => item.name === name);

//     if (existingItem) {
//         // Jika sudah ada, cukup tambahkan kuantitas (opsional, untuk saat ini kita biarkan duplikat)
//         // Untuk implementasi lebih lanjut, bisa ditambahkan properti quantity
//         alert(`Produk ${name} sudah ada di keranjang.`);
//     } else {
//         cart.push({ name, price, img });
//     }
    
//     updateCart();
// }

// // Fungsi untuk menghapus item dari keranjang
// cartItemsContainer.addEventListener('click', (e) => {
//     if (e.target.closest('.remove-item')) {
//         const itemElement = e.target.closest('.cart-item');
//         const itemName = itemElement.dataset.name;
        
//         // Cari index item yang akan dihapus
//         const itemIndex = cart.findIndex(item => item.name === itemName);

//         if (itemIndex > -1) {
//             // Hapus item dari array cart
//             cart.splice(itemIndex, 1);
//             // Update tampilan keranjang
//             updateCart();
//         }
//     }
// });


// function updateCart() {
//     // Kosongkan kontainer
//     cartItemsContainer.innerHTML = '';
//     total = 0;

//     if (cart.length === 0) {
//         // Tampilkan pesan keranjang kosong jika tidak ada item
//         cartItemsContainer.appendChild(emptyCartMessage);
//         emptyCartMessage.style.display = 'block';
//     } else {
//         emptyCartMessage.style.display = 'none';
//         cart.forEach(item => {
//             const cartItem = document.createElement('div');
//             cartItem.className = 'cart-item';
//             // tambahkan data-name untuk memudahkan identifikasi saat menghapus
//             cartItem.setAttribute('data-name', item.name); 
//             cartItem.innerHTML = `
//                 <img src="${item.img}" alt="${item.name}">
//                 <div class="item-detail">
//                     <h3>${item.name}</h3>
//                     <p class="item-price">IDR ${item.price.toLocaleString('id-ID')}</p>
//                 </div>
//                 <i data-feather="trash-2" class="remove-item"></i>
//             `;
//             cartItemsContainer.appendChild(cartItem);
//             total += item.price;
//         });
//     }

//     // Update total harga
//     totalElement.textContent = `IDR ${total.toLocaleString('id-ID')}`;
    
//     // Render ulang ikon feather
//     feather.replace();
// }
